/**
 * API Configuration
 * Centralized API settings and endpoints
 */

export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  TIMEOUT: Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 30000, // 30 seconds
  RETRY_ATTEMPTS: Number(process.env.NEXT_PUBLIC_API_RETRY_ATTEMPTS) || 3,
  RETRY_DELAY: Number(process.env.NEXT_PUBLIC_API_RETRY_DELAY) || 1000, // 1 second
} as const;

/**
 * API Mode Configuration
 * Toggle between real API and mock API
 */
export const API_MODE =
  (process.env.NEXT_PUBLIC_API_MODE as 'real' | 'mock') || 'mock';

/**
 * Enable/Disable API mocking
 * Uses environment variables with fallbacks
 */
export const USE_MOCK_API =
  process.env.NEXT_PUBLIC_USE_MOCK_API === 'true' ||
  process.env.NEXT_PUBLIC_API_MODE === 'mock' ||
  process.env.NODE_ENV === 'development' ||
  (typeof window !== 'undefined' && window.location.hostname === 'localhost');

/**
 * Mock API Configuration
 */
export const MOCK_CONFIG = {
  DELAY: Number(process.env.NEXT_PUBLIC_MOCK_DELAY) || 500,
  VERBOSE: process.env.NEXT_PUBLIC_VERBOSE_LOGGING === 'true',
} as const;

// Debug logging
if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_DEBUG === 'true') {
  console.log('🔧 API Configuration:', {
    NODE_ENV: process.env.NODE_ENV,
    API_MODE: API_MODE,
    USE_MOCK_API: USE_MOCK_API,
    BASE_URL: API_CONFIG.BASE_URL,
    TIMEOUT: API_CONFIG.TIMEOUT,
    MOCK_DELAY: MOCK_CONFIG.DELAY,
    hostname: window.location.hostname,
  });
}

/**
 * API Endpoints
 */
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  // Users
  USERS: {
    LIST: '/users',
    DETAIL: (id: string) => `/users/${id}`,
    CREATE: '/users',
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },
  // Content
  CONTENT: {
    LIST: '/content',
    DETAIL: (id: string) => `/content/${id}`,
    CREATE: '/content',
    UPDATE: (id: string) => `/content/${id}`,
    DELETE: (id: string) => `/content/${id}`,
  },
} as const;

/**
 * Storage Keys for tokens
 */
export const TOKEN_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
} as const;
