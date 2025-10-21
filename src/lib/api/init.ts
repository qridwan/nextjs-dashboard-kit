/**
 * API Initialization
 * Initialize API with mock adapter if needed
 */

import type MockAdapter from 'axios-mock-adapter';

import axiosInstance from './axios-instance';
import { setupMockAdapter } from './mock-adapter';

let mockAdapter: MockAdapter | null = null;

/**
 * Initialize API system
 * Call this once at app startup
 */
export function initializeAPI(): void {
  console.log('🚀 Initializing API system...');

  // Setup mock adapter if in development
  mockAdapter = setupMockAdapter(axiosInstance);

  if (mockAdapter) {
    console.log('✅ Mock API initialized successfully');
  } else {
    console.log('⚠️ Mock API not initialized - using real API');
  }
}

/**
 * Get current mock adapter instance
 */
export function getMockAdapter(): MockAdapter | null {
  return mockAdapter;
}

/**
 * Toggle between mock and real API
 */
export function toggleMockAPI(useMock: boolean): void {
  if (useMock && !mockAdapter) {
    mockAdapter = setupMockAdapter(axiosInstance);
  } else if (!useMock && mockAdapter) {
    mockAdapter.restore();
    mockAdapter = null;
    console.log('🌐 Switched to real API');
  }
}
