/**
 * useAuth Hook
 * Centralized hook for authentication operations with mock bypass
 */

'use client';

import { useCallback } from 'react';

import { tokenManager } from '@/lib/api';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import {
  useGetCurrentUserQuery,
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
} from '../api';
import { clearUser, setUser } from '../slice';
import type { LoginCredentials, RegisterData } from '../types';

// Mock user data for bypass
const MOCK_USERS = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
    role: 'admin' as const,
    avatar: 'https://i.pravatar.cc/150?img=1',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'john@example.com',
    name: 'John Doe',
    role: 'editor' as const,
    avatar: 'https://i.pravatar.cc/150?img=2',
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    email: 'jane@example.com',
    name: 'Jane Smith',
    role: 'viewer' as const,
    avatar: 'https://i.pravatar.cc/150?img=3',
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z',
  },
];

// Check if mock API is enabled
const isMockEnabled = () => {
  return (
    process.env.NEXT_PUBLIC_USE_MOCK_API === 'true' ||
    process.env.NEXT_PUBLIC_API_MODE === 'mock' ||
    process.env.NODE_ENV === 'development'
  );
};

export function useAuth() {
  const dispatch = useAppDispatch();
  const authState = useAppSelector(state => state.auth);

  // RTK Query hooks
  const [loginMutation, { isLoading: isLoggingIn }] = useLoginMutation();
  const [registerMutation, { isLoading: isRegistering }] =
    useRegisterMutation();
  const [logoutMutation] = useLogoutMutation();
  const {
    data: currentUserData,
    refetch: refetchUser,
    isLoading: isLoadingUser,
  } = useGetCurrentUserQuery(undefined, {
    skip: !tokenManager.isAuthenticated() || isMockEnabled(),
  });

  // Debug logging
  if (process.env.NODE_ENV === 'development') {
    console.log('🔐 useAuth: Current state:', {
      isAuthenticated: authState.isAuthenticated,
      hasUser: !!authState.user,
      hasTokens: tokenManager.isAuthenticated(),
      isLoadingUser,
    });
  }

  /**
   * Login user with mock bypass
   */
  const login = useCallback(
    async (credentials: LoginCredentials) => {
      // If mock is enabled, bypass API and use Redux directly
      if (isMockEnabled()) {
        console.log('🎭 Mock bypass: Processing login with Redux');

        // Find user in mock data
        const user = MOCK_USERS.find(
          u =>
            u.email === credentials.email &&
            (credentials.password === 'password' ||
              credentials.password === 'password123')
        );

        if (!user) {
          throw new Error('Invalid credentials');
        }

        // Generate mock tokens
        const mockTokens = {
          accessToken: `mock-access-token-${user.id}`,
          refreshToken: `mock-refresh-token-${user.id}`,
          expiresIn: 3600,
        };

        // Store tokens
        tokenManager.setTokens(mockTokens.accessToken, mockTokens.refreshToken);

        // Update Redux state directly
        dispatch(setUser(user));

        // Return mock response
        return {
          success: true,
          message: 'Login successful (mock)',
          data: {
            user,
            tokens: mockTokens,
          },
        };
      }

      // Real API call
      try {
        const response = await loginMutation(credentials).unwrap();

        // Store tokens
        tokenManager.setTokens(
          response.data.tokens.accessToken,
          response.data.tokens.refreshToken
        );

        // Update Redux state
        dispatch(setUser(response.data.user));

        return response;
      } catch (error) {
        throw error;
      }
    },
    [loginMutation, dispatch]
  );

  /**
   * Register new user with mock bypass
   */
  const register = useCallback(
    async (userData: RegisterData) => {
      // If mock is enabled, bypass API and use Redux directly
      if (isMockEnabled()) {
        console.log('🎭 Mock bypass: Processing registration with Redux');

        // Create new user
        const newUser = {
          id: String(MOCK_USERS.length + 1),
          email: userData.email,
          name: userData.name,
          role: 'viewer' as const,
          avatar: `https://i.pravatar.cc/150?img=${MOCK_USERS.length + 1}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        // Add to mock users
        MOCK_USERS.push(newUser);

        // Generate mock tokens
        const mockTokens = {
          accessToken: `mock-access-token-${newUser.id}`,
          refreshToken: `mock-refresh-token-${newUser.id}`,
          expiresIn: 3600,
        };

        // Store tokens
        tokenManager.setTokens(mockTokens.accessToken, mockTokens.refreshToken);

        // Update Redux state directly
        dispatch(setUser(newUser));

        // Return mock response
        return {
          success: true,
          message: 'Registration successful (mock)',
          data: {
            user: newUser,
            tokens: mockTokens,
          },
        };
      }

      // Real API call
      try {
        const response = await registerMutation(userData).unwrap();

        // Store tokens
        tokenManager.setTokens(
          response.data.tokens.accessToken,
          response.data.tokens.refreshToken
        );

        // Update Redux state
        dispatch(setUser(response.data.user));

        return response;
      } catch (error) {
        throw error;
      }
    },
    [registerMutation, dispatch]
  );

  /**
   * Logout user with mock bypass
   */
  const logout = useCallback(async () => {
    // If mock is enabled, bypass API and use Redux directly
    if (isMockEnabled()) {
      console.log('🎭 Mock bypass: Processing logout with Redux');

      // Clear tokens and Redux state directly
      tokenManager.clearTokens();
      dispatch(clearUser());

      return;
    }

    // Real API call
    try {
      await logoutMutation().unwrap();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear tokens and Redux state regardless of API response
      tokenManager.clearTokens();
      dispatch(clearUser());
    }
  }, [logoutMutation, dispatch]);

  /**
   * Refresh current user data with mock bypass
   */
  const refreshUser = useCallback(async () => {
    // If mock is enabled, bypass API and use Redux directly
    if (isMockEnabled()) {
      console.log('🎭 Mock bypass: Refreshing user with Redux');

      // Get current user from Redux state
      const currentUser = authState.user;

      if (currentUser && currentUser.id !== 'temp') {
        // Update Redux state with current user (no API call needed)
        dispatch(setUser(currentUser));
      } else {
        // If no user or temp user, set demo user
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
      }

      return;
    }

    // Real API call
    await refetchUser();
  }, [refetchUser, dispatch, authState.user]);

  return {
    // State
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
    isLoading: authState.isLoading || isLoadingUser,
    error: authState.error,

    // Loading states
    isLoggingIn,
    isRegistering,
    isLoadingUser,

    // Actions
    login,
    register,
    logout,
    refreshUser,

    // Current user from API
    currentUser: currentUserData?.data,
  };
}
