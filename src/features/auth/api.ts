/**
 * Auth API Endpoints
 * RTK Query endpoints for authentication
 */

import { api } from '@/lib/api';

import type {
  AuthResponse,
  LoginCredentials,
  RegisterData,
  User,
} from './types';

/**
 * Extended API with auth endpoints
 */
export const authApi = api.injectEndpoints({
  endpoints: builder => ({
    // Login
    login: builder.mutation<AuthResponse, LoginCredentials>({
      query: credentials => ({
        url: '/auth/login',
        method: 'POST',
        data: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),

    // Register
    register: builder.mutation<AuthResponse, RegisterData>({
      query: userData => ({
        url: '/auth/register',
        method: 'POST',
        data: userData,
      }),
      invalidatesTags: ['Auth'],
    }),

    // Logout
    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth'],
    }),

    // Get current user
    getCurrentUser: builder.query<{ data: User }, void>({
      query: () => ({
        url: '/auth/me',
        method: 'GET',
      }),
      providesTags: ['Auth'],
    }),

    // Update profile
    updateProfile: builder.mutation<{ data: User }, Partial<User>>({
      query: userData => ({
        url: '/auth/profile',
        method: 'PATCH',
        data: userData,
      }),
      invalidatesTags: ['Auth'],
    }),

    // Change password
    changePassword: builder.mutation<
      void,
      { currentPassword: string; newPassword: string }
    >({
      query: passwords => ({
        url: '/auth/change-password',
        method: 'POST',
        data: passwords,
      }),
    }),

    // Forgot password
    forgotPassword: builder.mutation<void, { email: string }>({
      query: ({ email }) => ({
        url: '/auth/forgot-password',
        method: 'POST',
        data: { email },
      }),
    }),

    // Reset password
    resetPassword: builder.mutation<void, { token: string; password: string }>({
      query: ({ token, password }) => ({
        url: '/auth/reset-password',
        method: 'POST',
        data: { token, password },
      }),
    }),
  }),
  overrideExisting: true,
});

// Export hooks
export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
