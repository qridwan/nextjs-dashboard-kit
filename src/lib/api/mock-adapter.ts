/**
 * Mock Adapter Setup
 * Configures axios-mock-adapter for development
 */

import MockAdapter from 'axios-mock-adapter';

import type { AxiosInstance } from 'axios';

import { USE_MOCK_API, MOCK_CONFIG } from './config';
import { setupMockHandlers } from './mock-handlers';

/**
 * Setup mock adapter for Axios instance
 */
export function setupMockAdapter(
  axiosInstance: AxiosInstance
): MockAdapter | null {
  console.log('🔧 Mock Adapter Setup:', {
    USE_MOCK_API,
    NODE_ENV: process.env.NODE_ENV,
    isClient: typeof window !== 'undefined',
  });

  if (!USE_MOCK_API) {
    console.log('🌐 Using real API - Mock disabled');
    return null;
  }

  console.log('🎭 Setting up Mock Adapter...');

  // Create mock adapter with delayed responses to simulate network latency
  const mock = new MockAdapter(axiosInstance, {
    delayResponse: MOCK_CONFIG.DELAY, // Configurable delay to simulate network
    onNoMatch: 'passthrough', // Pass through unmatched requests to real API
  });

  // Setup mock handlers
  setupMockHandlers(mock);

  console.log('✅ Mock Adapter setup complete');
  return mock;
}

/**
 * Disable mock adapter and use real API
 */
export function disableMockAdapter(mock: MockAdapter | null): void {
  if (mock) {
    mock.restore();
    console.log('🌐 Mock API disabled, using real API');
  }
}

/**
 * Re-enable mock adapter
 */
export function enableMockAdapter(
  axiosInstance: AxiosInstance
): MockAdapter | null {
  return setupMockAdapter(axiosInstance);
}
