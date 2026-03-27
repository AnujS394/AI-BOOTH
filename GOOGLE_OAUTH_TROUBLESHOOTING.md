# Google OAuth Troubleshooting Guide

## ⚠️ Why Google Sign-In Isn't Working: Quick Fix

### The Issue
The `.env.local` file contains a **placeholder value** instead of your actual Google Client ID.

### The Fix (3 Steps)

**Step 1: Get Your Google Client ID**
1. Open [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Click **Create Credentials** → **OAuth client ID**
3. If prompted for consent screen, select **External** and fill required fields
4. Choose **Web application**
5. Under "Authorized JavaScript origins", add:
   - `http://localhost:*`
6. Click **Create**
7. **Copy your Client ID** (format: `xxxxx.apps.googleusercontent.com`)

**Step 2: Update .env.local**
1. Open `.env.local` in project root
2. Change this:
   ```
   VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
   ```
   To this:
   ```
   VITE_GOOGLE_CLIENT_ID=YOUR_ACTUAL_CLIENT_ID.apps.googleusercontent.com
   ```

**Step 3: Restart Dev Server**
1. Stop running `npm run dev` (Ctrl+C)
2. Run `npm run dev` again
3. Google Sign-In button should now be active

---

## Detailed Troubleshooting

### Scenario 1: "Google Sign-In Not Configured" Message Shows

**In the Login page, you see:**
```
⚠️ Google Sign-In Not Configured
To enable Google Sign-In, get your Client ID from Google Cloud Console...
```

**Solutions:**
- Client ID is still a placeholder
- You need to:
  1. Get actual Client ID from Google Cloud
  2. Update `.env.local` 
  3. Restart dev server
  4. Check that value contains `apps.googleusercontent.com`

### Scenario 2: Google Login Button Appears But Doesn't Work

**What happens:** Click button → Nothing happens or error in console

**Check:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for errors mentioning "invalid_client" or "access denied"

**Common Causes & Fixes:**

| ERROR | FIX |
|-------|-----|
| `invalid_client` | Client ID is wrong or has typos |
| `access_denied` | Domain not in authorized origins |
| `popup blocked` | Browser blocked popup (allow it) |
| `Failed to load script` | Client ID is invalid format |

**Steps to Fix:**
- Verify Client ID in `.env.local` exactly matches what Google gave you
- Go to Google Cloud Console → OAuth client → edit
- Add `http://localhost:5175` (or your port) to "Authorized JavaScript origins"
- Save and restart dev server

### Scenario 3: Login Works But Doesn't Redirect

**What happens:** Google popup works → you sign in → page doesn't navigate

**Check Browser Storage:**
1. Open DevTools (F12)
2. Go to Application tab
3. Click Local Storage
4. Look for `auth_token` and `user_data` keys

**Solutions:**
- Check console for JavaScript errors
- Clear browser cache (Ctrl+Shift+Delete)
- Verify `handleGoogleSignInSuccess` function is being called (add breakpoint in DevTools)

### Scenario 4: "Callback is not a function" or Similar Errors

**Cause:** The GoogleLogin component isn't properly connected

**Fix:**
1. Ensure `import { GoogleLogin } from '@react-oauth/google';` is in Login.tsx
2. Verify App.tsx wraps app with `<GoogleOAuthProvider clientId={...}>`
3. Check Console for React errors

---

## Which Login Method Works Now?

| Method | Status |
|--------|--------|
| Email/Password | ✅ Works (no config needed) |
| Phone OTP | ✅ Works (no config needed) |
| Google Sign-In | ❌ Not working = needs Client ID |

**For now, you can use Email/Password or Phone OTP while setting up Google OAuth.**

---

## Console Commands to Debug

Run these in browser console (F12 → Console):

```javascript
// Check if Client ID is configured
console.log(import.meta.env.VITE_GOOGLE_CLIENT_ID);

// Check if tokens are stored
console.log(localStorage.getItem('auth_token'));
console.log(localStorage.getItem('user_data'));

// Check if GoogleOAuthProvider is loaded
console.log(window.google?.accounts);
```

---

## Files Involved

```
.env.local                           ← UPDATE THIS (replace placeholder)
src/app/App.tsx                      ← Has GoogleOAuthProvider
src/app/pages/Login.tsx              ← Has GoogleLogin component  
src/utils/authUtils.ts               ← Handles tokens
```

---

## Still Not Working? Checklist

- [ ] `.env.local` contains actual Client ID (not placeholder)
- [ ] Client ID ends with `.apps.googleusercontent.com`
- [ ] Dev server restarted after `.env.local` change
- [ ] Client ID added to Google Cloud Console authorized origins
- [ ] Browser DevTools console shows NO errors
- [ ] You're using localhost (not IP address)
- [ ] No typos in Client ID
- [ ] `.env.local` file saved (not just opened)

---

## For Google Cloud Console Issues

**Can't find "Create Credentials":**
1. Go to https://console.cloud.google.com/
2. Click project dropdown (top left)
3. Create new project
4. Go to Credentials section

**OAuth Consent Screen errors:**
- Select "External" user type (unless you have Google Workspace)
- Fill app name and support email (minimum required)
- Save and you'll then be able to create OAuth credentials

**Can't see authorized redirect URIs field:**
- Make sure you select "Web application" type
- Then the authorized field should appear

---

## Production Deployment Notes

When deploying to production:
1. Create new OAuth client for production domain
2. Add production domain to authorized origins
3. Create `.env.production` with production Client ID
4. Never commit `.env.local` or `.env.production` to git
5. Implement backend JWT verification (don't just trust frontend)

---

Need more help? Check:
- [Google OAuth Docs](https://developers.google.com/identity/gsi/web)
- [@react-oauth/google](https://www.npmjs.com/package/@react-oauth/google)
- Browser console errors (most informative!)
