/**
 * Axios Interceptors
 * Request and response interceptors for API calls
 */

import type {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';

import { API_ENDPOINTS } from './config';
import { tokenManager } from './token-manager';
import type { ApiResponse } from './types';

/**
 * Request Interceptor
 * Adds authentication token and logs requests
 */
export const requestInterceptor = {
  onFulfilled: (config: InternalAxiosRequestConfig) => {
    // Add timestamp for request logging
    config.metadata = { startTime: Date.now() };

    // Add auth token if available and not skipped
    if (!config.skipAuth) {
      const token = tokenManager.getAccessToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      console.log('🚀 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        params: config.params,
        data: config.data,
      });
    }

    return config;
  },

  onRejected: (error: unknown) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  },
};

/**
 * Response Interceptor
 * Handles response transformation and error handling
 */
export const responseInterceptor = {
  onFulfilled: (response: AxiosResponse) => {
    // Calculate response time
    const startTime = response.config.metadata?.startTime;
    const duration = startTime ? Date.now() - startTime : 0;

    // Log response in development
    if (process.env.NODE_ENV === 'development') {
      console.log('✅ API Response:', {
        method: response.config.method?.toUpperCase(),
        url: response.config.url,
        status: response.status,
        duration: `${duration}ms`,
        data: response.data,
      });
    }

    // Transform response to standard format if needed
    return response;
  },

  onRejected: async (error: AxiosError<ApiResponse>) => {
    // Calculate response time
    const startTime = error.config?.metadata?.startTime;
    const duration = startTime ? Date.now() - startTime : 0;

    // Log error
    console.error('❌ API Error:', {
      method: error.config?.method?.toUpperCase(),
      url: error.config?.url,
      status: error.response?.status,
      duration: `${duration}ms`,
      message: error.response?.data?.message || error.message,
      error: error.response?.data?.error,
    });

    // Handle specific error cases
    if (error.response) {
      const { status } = error.response;

      // Handle 401 Unauthorized - attempt token refresh
      if (status === 401 && !error.config?.skipAuth) {
        return handleTokenRefresh(error);
      }

      // Handle 403 Forbidden
      if (status === 403) {
        console.error('Access Forbidden:', error.response.data);
      }

      // Handle 404 Not Found
      if (status === 404) {
        console.error('Resource Not Found:', error.config?.url);
      }

      // Handle 500 Internal Server Error
      if (status >= 500) {
        console.error('Server Error:', error.response.data);
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('No Response:', error.request);
    } else {
      // Something else happened
      console.error('Request Setup Error:', error.message);
    }

    return Promise.reject(error);
  },
};

/**
 * Token Refresh Handler
 * Attempts to refresh the access token when it expires
 */
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (
  error: AxiosError | null,
  token: string | null = null
) => {
  failedQueue.forEach(promise => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

async function handleTokenRefresh(error: AxiosError) {
  const originalRequest = error.config;
  if (!originalRequest) return Promise.reject(error);

  if (isRefreshing) {
    // Wait for token refresh to complete
    return new Promise((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    })
      .then(token => {
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${token}`;
        }
        return originalRequest;
      })
      .catch(err => Promise.reject(err));
  }

  isRefreshing = true;

  const refreshToken = tokenManager.getRefreshToken();

  if (!refreshToken) {
    // No refresh token available, clear tokens and redirect to login
    tokenManager.clearTokens();
    processQueue(error, null);
    isRefreshing = false;

    // Redirect to login (you can customize this)
    if (typeof window !== 'undefined') {
      window.location.href = '/auth/login';
    }

    return Promise.reject(error);
  }

  try {
    // Attempt to refresh token
    const { default: axios } = await import('axios');
    const response = await axios.post(API_ENDPOINTS.AUTH.REFRESH, {
      refreshToken,
    });

    const { accessToken, refreshToken: newRefreshToken } = response.data.data;

    // Update tokens
    tokenManager.setTokens(accessToken, newRefreshToken);

    // Update the original request with new token
    if (originalRequest.headers) {
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
    }

    processQueue(null, accessToken);
    isRefreshing = false;

    // Retry the original request
    return axios(originalRequest);
  } catch (refreshError) {
    // Refresh failed, clear tokens and redirect
    tokenManager.clearTokens();
    processQueue(error, null);
    isRefreshing = false;

    if (typeof window !== 'undefined') {
      window.location.href = '/auth/login';
    }

    return Promise.reject(refreshError);
  }
}

/**
 * Custom type extensions for Axios config
 */
declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    metadata?: {
      startTime: number;
    };
    skipAuth?: boolean;
  }
}
