/**
 * Axios Instance
 * Configured Axios instance with interceptors
 */

import axios from 'axios';

import { API_CONFIG } from './config';
import { requestInterceptor, responseInterceptor } from './interceptors';

/**
 * Create Axios instance with default config
 */
export const axiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Add request interceptor
 */
axiosInstance.interceptors.request.use(
  requestInterceptor.onFulfilled,
  requestInterceptor.onRejected
);

/**
 * Add response interceptor
 */
axiosInstance.interceptors.response.use(
  responseInterceptor.onFulfilled,
  responseInterceptor.onRejected
);

/**
 * Export configured instance
 */
export default axiosInstance;
