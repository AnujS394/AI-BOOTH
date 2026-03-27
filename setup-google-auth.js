#!/usr/bin/env node

/**
 * Google OAuth Setup Helper
 * This script helps you configure Google OAuth for the Political Intelligence Platform
 */

import fs from 'fs';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const envPath = path.join(__dirname, '.env.local');

console.log('\n🔐 Google OAuth Setup Helper\n');
console.log('This script will help you configure Google Sign-In for your application.\n');

// Check if .env.local exists
if (!fs.existsSync(envPath)) {
  console.error('❌ Error: .env.local file not found!');
  console.log('\nCreating .env.local...');
  fs.writeFileSync(envPath, 'VITE_GOOGLE_CLIENT_ID=\n');
  console.log('✅ .env.local created\n');
}

// Read current env
const envContent = fs.readFileSync(envPath, 'utf-8');
const currentClientId = envContent.match(/VITE_GOOGLE_CLIENT_ID=(.+)/)?.[1]?.trim() || '';

if (currentClientId && !currentClientId.includes('YOUR_GOOGLE_CLIENT_ID') && currentClientId.includes('apps.googleusercontent.com')) {
  console.log('✅ Google Client ID already configured!');
  console.log(`📌 Current Client ID: ${currentClientId.substring(0, 20)}...`);
  console.log('\nTo test:\n');
  console.log('  1. Run: npm run dev');
  console.log('  2. Open: http://localhost:5175');
  console.log('  3. Click "Sign in with Google" button\n');
  rl.close();
  process.exit(0);
}

console.log('📋 Setup Instructions:\n');
console.log('1. Go to: https://console.cloud.google.com/apis/credentials');
console.log('2. Click "Create Credentials" → "OAuth client ID"');
console.log('3. Choose "Web application"');
console.log('4. Add "http://localhost:5175" to authorized origins');
console.log('5. Click "Create"');
console.log('6. Copy your Client ID (format: XXXXX.apps.googleusercontent.com)\n');

rl.question('📝 Paste your Google Client ID here: ', (clientId) => {
  clientId = clientId.trim();

  // Validate Client ID format
  if (!clientId) {
    console.error('\n❌ Client ID cannot be empty');
    rl.close();
    process.exit(1);
  }

  if (!clientId.includes('apps.googleusercontent.com')) {
    console.error('\n⚠️  Warning: Client ID should contain "apps.googleusercontent.com"');
    console.log('Please verify you copied the correct value.\n');
    
    rl.question('Continue anyway? (y/n): ', (answer) => {
      if (answer.toLowerCase() !== 'y') {
        rl.close();
        process.exit(1);
      }
      updateEnv(clientId);
    });
  } else {
    updateEnv(clientId);
  }
});

function updateEnv(clientId) {
  try {
    let newContent = fs.readFileSync(envPath, 'utf-8');
    
    // Update or create VITE_GOOGLE_CLIENT_ID
    if (newContent.includes('VITE_GOOGLE_CLIENT_ID=')) {
      newContent = newContent.replace(
        /VITE_GOOGLE_CLIENT_ID=.*/,
        `VITE_GOOGLE_CLIENT_ID=${clientId}`
      );
    } else {
      newContent += `VITE_GOOGLE_CLIENT_ID=${clientId}\n`;
    }

    fs.writeFileSync(envPath, newContent);
    
    console.log('\n✅ Configuration saved to .env.local!');
    console.log(`📌 Client ID: ${clientId}\n`);
    console.log('🚀 Next steps:\n');
    console.log('  1. Restart your dev server (Ctrl+C, then npm run dev)');
    console.log('  2. Refresh your browser');
    console.log('  3. Click "Sign in with Google"\n');
    
    rl.close();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error saving .env.local:', error.message);
    rl.close();
    process.exit(1);
  }
}
