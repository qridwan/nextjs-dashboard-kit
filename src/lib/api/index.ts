/**
 * API Module Exports
 * Centralized exports for API-related functionality
 */

// Axios instance
export { default as axiosInstance } from './axios-instance';

// API Configuration
export * from './config';

// Token Manager
export * from './token-manager';

// Types
export type * from './types';

// RTK Query
export * from './rtk-query';

// Mock Adapter (for development)
export * from './mock-adapter';

// Interceptors (if needed externally)
export * from './interceptors';

// Initialization
export * from './init';

// API Toggle Component
export * from './api-toggle';
