/**
 * useAuthInit Hook
 * Handles authentication initialization with proper SSR handling
 */

'use client';

import { useEffect, useRef } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { clearUser, setUser } from '@/features/auth/slice';
import { tokenManager } from '@/lib/api';

// Check if mock API is enabled
const isMockEnabled = () => {
  return (
    process.env.NEXT_PUBLIC_USE_MOCK_API === 'true' ||
    process.env.NEXT_PUBLIC_API_MODE === 'mock' ||
    process.env.NODE_ENV === 'development'
  );
};

export function useAuthInit() {
  const dispatch = useAppDispatch();
  const initialized = useRef(false);

  useEffect(() => {
    // Prevent multiple initializations
    if (initialized.current) {
      return;
    }

    // Only run on client side
    if (typeof window === 'undefined') {
      return;
    }

    console.log('🔐 Auth Init: Checking authentication state...');

    // Check if user has valid tokens on app load
    if (tokenManager.isAuthenticated()) {
      console.log('🔐 Auth Init: Tokens found, initializing user data...');

      if (isMockEnabled()) {
        console.log('🎭 Mock bypass: Initializing auth with Redux');
        // For mock mode, set user directly without API calls
        dispatch(
          setUser({
            id: '1',
            email: 'demo@example.com',
            name: 'Demo User',
            role: 'admin',
            avatar: 'https://i.pravatar.cc/150?img=1',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
          })
        );
      } else {
        // Real API call - set temporary state first
        dispatch(
          setUser({
            id: 'temp',
            email: 'loading...',
            name: 'Loading...',
            role: 'viewer',
            avatar: '',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
          })
        );
      }
    } else {
      console.log('🔐 Auth Init: No tokens found, user not authenticated');
      // Ensure Redux state is cleared if no tokens
      dispatch(clearUser());
    }

    // Mark as initialized
    initialized.current = true;
  }, []); // Empty dependency array to run only once

  return null;
}
