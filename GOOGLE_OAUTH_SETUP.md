# Google OAuth Setup Guide

## Overview
This guide will help you set up Google OAuth authentication for the Political Intelligence Platform Dashboard.

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select an existing one)
3. Enable the following APIs:
   - Google+ API
   - OAuth 2.0 Consent Screen

## Step 2: Create OAuth 2.0 Credentials

1. Go to **Credentials** → **Create Credentials** → **OAuth client ID**
2. Choose **Web Application** as the application type
3. Add the following **Authorized redirect URIs**:
   ```
   http://localhost:5173
   http://localhost:3000
   https://yourdomain.com
   https://yourdomain.com/dashboard
   ```
4. Copy the **Client ID** (looks like: `YOUR_CLIENT_ID.apps.googleusercontent.com`)

## Step 3: Configure Your Environment

1. Open `.env.local` file in your project root
2. Replace `YOUR_GOOGLE_CLIENT_ID_HERE` with your actual Client ID:
   ```
   VITE_GOOGLE_CLIENT_ID=YOUR_CLIENT_ID.apps.googleusercontent.com
   ```

## Step 4: Test Google Sign-In

1. Run your development server:
   ```bash
   npm run dev
   ```
2. Navigate to the Login page
3. Click the **"Sign in with Google"** button
4. You should see the Google sign-in popup

## File Changes Made

### New Files Created:
- `.env.local` - Environment configuration for Google Client ID
- `src/utils/authUtils.ts` - Authentication utilities for token/user management

### Modified Files:
- `src/app/App.tsx` - Added GoogleOAuthProvider wrapper
- `src/app/pages/Login.tsx` - Integrated real Google OAuth with GoogleLogin component

## Features Implemented

### Authentication Utilities (`authUtils.ts`)
- `handleGoogleAuthResponse()` - Processes Google OAuth response
- `storeAuthToken()` / `getAuthToken()` - Token management
- `storeUserData()` / `getUserData()` - User data persistence
- `isAuthenticated()` - Check authentication status
- `logout()` - Clear all auth data
- `getBearerToken()` - Get token for API requests

### Login Component Updates
- Replaced mock Google button with real GoogleLogin component
- Added error handling and user feedback
- Automatic redirect to dashboard on successful login
- Toast notifications for sign-in status

## API Integration

To use the authentication token in API requests:

```typescript
import { getBearerToken } from '@/utils/authUtils';

const token = getBearerToken();
const response = await fetch('/api/data', {
  headers: {
    'Authorization': token
  }
});
```

## Troubleshooting

### "Google Client ID not configured" Warning
- Make sure `.env.local` file exists
- Verify `VITE_GOOGLE_CLIENT_ID` is set correctly
- Restart the development server after updating `.env.local`

### "Sign In with Google" button doesn't appear
- Check browser console for errors
- Verify Google Client ID is valid
- Check that the domain is in authorized redirect URIs

### Token Issues
- Tokens are stored in `localStorage` with automatic expiration handling
- Clear browser storage if tokens seem corrupted
- Check browser console for detailed error messages

## Security Notes

⚠️ **Production Deployment:**
1. **Never commit** `.env.local` to version control
2. Verify JWT tokens on the backend (the current implementation decodes but doesn't verify)
3. Use HTTPS in production
4. Store sensitive data server-side, not in localStorage
5. Implement refresh token logic for long-lived sessions
6. Add CSRF protection

## Next Steps

1. Create backend endpoint to verify JWT tokens
2. Implement automatic token refresh
3. Add additional OAuth providers (GitHub, Microsoft, etc.)
4. Implement role-based access control (RBAC)
5. Add logout functionality to dashboard
