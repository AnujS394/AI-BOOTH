/**
 * Authentication Utilities
 * Handles token management and user data from Google OAuth and other auth methods
 * Supports both real OAuth and demo mode for testing
 */

interface AuthToken {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  expiresAt: number;
  provider: 'google' | 'email' | 'phone' | 'demo';
}

interface UserData {
  id: string;
  name: string;
  email: string;
  picture?: string;
  provider: string;
  authenticatedAt: number;
}

const TOKEN_STORAGE_KEY = 'auth_token';
const USER_STORAGE_KEY = 'user_data';

// Demo user data for testing
const DEMO_USERS = [
  {
    id: 'demo_user_001',
    name: 'Demo User',
    email: 'demo@example.com',
    picture: 'https://ui-avatars.com/api/?name=Demo+User&background=0D8ABC&color=fff',
  },
  {
    id: 'demo_user_002',
    name: 'Test Account',
    email: 'test@example.com',
    picture: 'https://ui-avatars.com/api/?name=Test+Account&background=FF6B6B&color=fff',
  },
  {
    id: 'demo_user_003',
    name: 'Political Intelligence',
    email: 'political@intelligence.com',
    picture: 'https://ui-avatars.com/api/?name=Political&background=4ECDC4&color=fff',
  },
];

/**
 * Store authentication token in localStorage
 */
export const storeAuthToken = (token: AuthToken) => {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(token));
  } catch (error) {
    console.error('Failed to store auth token:', error);
  }
};

/**
 * Retrieve authentication token from localStorage
 */
export const getAuthToken = (): AuthToken | null => {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) return null;

    const parsed = JSON.parse(token) as AuthToken;

    // Check if token has expired
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      clearAuthToken();
      return null;
    }

    return parsed;
  } catch (error) {
    console.error('Failed to retrieve auth token:', error);
    return null;
  }
};

/**
 * Clear authentication token
 */
export const clearAuthToken = () => {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear auth token:', error);
  }
};

/**
 * Store user data in localStorage
 */
export const storeUserData = (user: UserData) => {
  try {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Failed to store user data:', error);
  }
};

/**
 * Retrieve user data from localStorage
 */
export const getUserData = (): UserData | null => {
  try {
    const user = localStorage.getItem(USER_STORAGE_KEY);
    if (!user) return null;
    return JSON.parse(user) as UserData;
  } catch (error) {
    console.error('Failed to retrieve user data:', error);
    return null;
  }
};

/**
 * Clear user data
 */
export const clearUserData = () => {
  try {
    localStorage.removeItem(USER_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear user data:', error);
  }
};

/**
 * Logout user - clear all auth data
 */
export const logout = () => {
  clearAuthToken();
  clearUserData();
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  const token = getAuthToken();
  const user = getUserData();
  return !!token && !!user;
};

/**
 * Get Bearer token for API requests
 */
export const getBearerToken = (): string | null => {
  const token = getAuthToken();
  if (!token) return null;
  return `${token.tokenType} ${token.accessToken}`;
};

/**
 * Handle demo/test mode authentication
 */
export const handleDemoGoogleAuth = () => {
  try {
    // Select random demo user
    const user = DEMO_USERS[Math.floor(Math.random() * DEMO_USERS.length)];

    // Create token
    const token: AuthToken = {
      accessToken: `demo_token_${Date.now()}`,
      tokenType: 'Bearer',
      expiresIn: 3600,
      expiresAt: Date.now() + 3600000,
      provider: 'demo',
    };
    storeAuthToken(token);

    // Store user data
    const userData: UserData = {
      ...user,
      provider: 'demo',
      authenticatedAt: Date.now(),
    };
    storeUserData(userData);

    return {
      success: true,
      user: userData,
      token,
      isDemoMode: true,
    };
  } catch (error) {
    console.error('Demo authentication error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Demo authentication failed',
      isDemoMode: true,
    };
  }
};

/**
 * Handle Google OAuth response
 */
export const handleGoogleAuthResponse = (response: any) => {
  try {
    const { credential } = response;
    if (!credential) {
      throw new Error('No credential received from Google');
    }

    // Decode JWT token (Google returns a JWT, not a direct access token)
    const decoded = decodeJWT(credential);

    // Store the token
    const token: AuthToken = {
      accessToken: credential,
      tokenType: 'Bearer',
      expiresIn: 3600, // Google OAuth tokens expire in 1 hour
      expiresAt: Date.now() + 3600000,
      provider: 'google',
    };
    storeAuthToken(token);

    // Store user data
    const user: UserData = {
      id: decoded.sub,
      name: decoded.name,
      email: decoded.email,
      picture: decoded.picture,
      provider: 'google',
      authenticatedAt: Date.now(),
    };
    storeUserData(user);

    return {
      success: true,
      user,
      token,
    };
  } catch (error) {
    console.error('Google authentication error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Authentication failed',
    };
  }
};

/**
 * Decode JWT token (simplified - doesn't verify signature)
 * In production, verify the token on the backend
 */
export const decodeJWT = (token: string) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid JWT format');
    }

    const payload = parts[1];
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch (error) {
    console.error('Failed to decode JWT:', error);
    return {};
  }
};

export type { AuthToken, UserData };
