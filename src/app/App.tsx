import { RouterProvider } from 'react-router';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { router } from './routes';
import { Toaster } from './components/ui/sonner';
import { UserProvider } from './context/UserContext';
import { DataProvider } from './context/DataContext';
import { LanguageProvider } from './context/LanguageContext';

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const isTestMode = import.meta.env.VITE_GOOGLE_TEST_MODE === 'true';

// Check if Client ID is configured properly
const isGoogleConfigured = 
  googleClientId && 
  googleClientId !== 'GOOGLE_CLIENT_ID_NOT_SET' &&
  googleClientId !== 'YOUR_GOOGLE_CLIENT_ID_HERE' &&
  !googleClientId.includes('PLACEHOLDER') &&
  (googleClientId.includes('apps.googleusercontent.com') || isTestMode);

export default function App() {
  if (!isGoogleConfigured && !isTestMode) {
    console.warn(
      '⚠️ Google OAuth not fully configured.\n' +
      'Demo mode is active. For production:\n' +
      '1. Get Client ID from https://console.cloud.google.com/\n' +
      '2. Update .env.local with your Client ID\n' +
      '3. Set VITE_GOOGLE_TEST_MODE=false'
    );
  }

  if (isTestMode) {
    console.log('✅ Demo mode active - Click "Continue with Google" to test');
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId || 'GOOGLE_OAUTH_DISABLED'}>
      <UserProvider>
        <DataProvider>
          <LanguageProvider>
            <RouterProvider router={router} />
            <Toaster />
          </LanguageProvider>
        </DataProvider>
      </UserProvider>
    </GoogleOAuthProvider>
  );
}