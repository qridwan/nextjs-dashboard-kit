/**
 * Mock API Handlers
 * Define mock responses for development and testing
 */

import type MockAdapter from 'axios-mock-adapter';

import { API_ENDPOINTS } from './config';
import { DEV_UTILS } from '@/lib/dev-config';
import type { ApiResponse, PaginatedResponse, TokenResponse } from './types';

/**
 * Mock user data
 */
const mockUsers = [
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

/**
 * Mock content data
 */
const mockContent = [
  {
    id: '1',
    title: 'Getting Started with Next.js',
    description: 'A comprehensive guide to Next.js',
    content: 'Lorem ipsum dolor sit amet...',
    author: mockUsers[0],
    status: 'published' as const,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    title: 'TypeScript Best Practices',
    description: 'Learn TypeScript the right way',
    content: 'Lorem ipsum dolor sit amet...',
    author: mockUsers[1],
    status: 'draft' as const,
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
];

/**
 * Setup mock handlers
 */
export function setupMockHandlers(mock: MockAdapter): void {
  console.log('🎭 Mock API enabled');
  DEV_UTILS.logMockActivity('Mock API initialized');

  // Auth endpoints
  mock.onPost(API_ENDPOINTS.AUTH.LOGIN).reply(config => {
    const { email, password } = JSON.parse(config.data);
    DEV_UTILS.logMockActivity('Login attempt', { email });

    // Check against demo credentials and test users
    const validCredentials = [
      { email: 'demo@example.com', password: 'password' },
      { email: 'john@example.com', password: 'password123' },
      { email: 'jane@example.com', password: 'password123' },
    ];

    const isValid = validCredentials.some(
      cred => cred.email === email && cred.password === password
    );

    if (isValid) {
      const user = mockUsers.find(u => u.email === email) || mockUsers[0];
      const response: ApiResponse<{
        user: typeof user;
        tokens: TokenResponse;
      }> = {
        success: true,
        message: 'Login successful',
        data: {
          user,
          tokens: {
            accessToken: `mock-access-token-${user.id}`,
            refreshToken: `mock-refresh-token-${user.id}`,
            expiresIn: 3600,
          },
        },
      };
      DEV_UTILS.logMockActivity('Login successful', { email, userId: user.id });
      return [200, response];
    }

    DEV_UTILS.logMockActivity('Login failed', {
      email,
      reason: 'Invalid credentials',
    });
    return [
      401,
      {
        success: false,
        message: 'Invalid credentials',
        error: {
          code: 'INVALID_CREDENTIALS',
          message: 'Email or password is incorrect',
        },
      },
    ];
  });

  mock.onPost(API_ENDPOINTS.AUTH.REGISTER).reply(config => {
    const { email, password, name } = JSON.parse(config.data);

    if (!email || !password || !name) {
      return [
        400,
        {
          success: false,
          message: 'Missing required fields',
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Email, password, and name are required',
          },
        },
      ];
    }

    const newUser = {
      id: String(mockUsers.length + 1),
      email,
      name,
      role: 'viewer' as const,
      avatar: `https://i.pravatar.cc/150?img=${mockUsers.length + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockUsers.push(newUser);

    const response: ApiResponse<{
      user: typeof newUser;
      tokens: TokenResponse;
    }> = {
      success: true,
      message: 'Registration successful',
      data: {
        user: newUser,
        tokens: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
          expiresIn: 3600,
        },
      },
    };

    return [201, response];
  });

  mock.onPost(API_ENDPOINTS.AUTH.LOGOUT).reply(() => {
    return [
      200,
      {
        success: true,
        message: 'Logout successful',
        data: null,
      },
    ];
  });

  mock.onPost(API_ENDPOINTS.AUTH.REFRESH).reply(() => {
    const response: ApiResponse<TokenResponse> = {
      success: true,
      message: 'Token refreshed',
      data: {
        accessToken: 'new-mock-access-token',
        refreshToken: 'new-mock-refresh-token',
        expiresIn: 3600,
      },
    };
    return [200, response];
  });

  mock.onGet(API_ENDPOINTS.AUTH.ME).reply(() => {
    const response: ApiResponse<(typeof mockUsers)[0]> = {
      success: true,
      data: mockUsers[0],
    };
    return [200, response];
  });

  // Additional auth endpoints
  mock.onPatch('/auth/profile').reply(config => {
    const data = JSON.parse(config.data);
    const updatedUser = {
      ...mockUsers[0],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    const response: ApiResponse<typeof updatedUser> = {
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser,
    };
    return [200, response];
  });

  mock.onPost('/auth/change-password').reply(config => {
    const { currentPassword, newPassword } = JSON.parse(config.data);

    if (currentPassword !== 'password') {
      return [
        400,
        {
          success: false,
          message: 'Current password is incorrect',
          error: {
            code: 'INVALID_PASSWORD',
            message: 'The current password you entered is incorrect',
          },
        },
      ];
    }

    return [
      200,
      {
        success: true,
        message: 'Password changed successfully',
        data: null,
      },
    ];
  });

  mock.onPost('/auth/forgot-password').reply(config => {
    const { email } = JSON.parse(config.data);

    if (!email) {
      return [
        400,
        {
          success: false,
          message: 'Email is required',
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Email field is required',
          },
        },
      ];
    }

    return [
      200,
      {
        success: true,
        message: 'Password reset email sent',
        data: null,
      },
    ];
  });

  mock.onPost('/auth/reset-password').reply(config => {
    const { token, password } = JSON.parse(config.data);

    if (!token || !password) {
      return [
        400,
        {
          success: false,
          message: 'Token and password are required',
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Token and password fields are required',
          },
        },
      ];
    }

    return [
      200,
      {
        success: true,
        message: 'Password reset successfully',
        data: null,
      },
    ];
  });

  // Users endpoints
  mock.onGet(API_ENDPOINTS.USERS.LIST).reply(config => {
    const page = Number(config.params?.page) || 1;
    const pageSize = Number(config.params?.pageSize) || 10;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    const paginatedData = mockUsers.slice(start, end);

    const response: ApiResponse<PaginatedResponse<(typeof mockUsers)[0]>> = {
      success: true,
      data: {
        data: paginatedData,
        pagination: {
          page,
          pageSize,
          totalPages: Math.ceil(mockUsers.length / pageSize),
          totalItems: mockUsers.length,
          hasNextPage: end < mockUsers.length,
          hasPrevPage: page > 1,
        },
      },
    };

    return [200, response];
  });

  mock.onGet(/\/users\/\d+/).reply(config => {
    const id = config.url?.split('/').pop();
    const user = mockUsers.find(u => u.id === id);

    if (!user) {
      return [
        404,
        {
          success: false,
          message: 'User not found',
          error: {
            code: 'NOT_FOUND',
            message: `User with id ${id} not found`,
          },
        },
      ];
    }

    return [
      200,
      {
        success: true,
        data: user,
      },
    ];
  });

  // Content endpoints
  mock.onGet(API_ENDPOINTS.CONTENT.LIST).reply(config => {
    const page = Number(config.params?.page) || 1;
    const pageSize = Number(config.params?.pageSize) || 10;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    const paginatedData = mockContent.slice(start, end);

    const response: ApiResponse<PaginatedResponse<(typeof mockContent)[0]>> = {
      success: true,
      data: {
        data: paginatedData,
        pagination: {
          page,
          pageSize,
          totalPages: Math.ceil(mockContent.length / pageSize),
          totalItems: mockContent.length,
          hasNextPage: end < mockContent.length,
          hasPrevPage: page > 1,
        },
      },
    };

    return [200, response];
  });

  mock.onGet(/\/content\/\d+/).reply(config => {
    const id = config.url?.split('/').pop();
    const content = mockContent.find(c => c.id === id);

    if (!content) {
      return [
        404,
        {
          success: false,
          message: 'Content not found',
          error: {
            code: 'NOT_FOUND',
            message: `Content with id ${id} not found`,
          },
        },
      ];
    }

    return [
      200,
      {
        success: true,
        data: content,
      },
    ];
  });

  mock.onPost(API_ENDPOINTS.CONTENT.CREATE).reply(config => {
    const data = JSON.parse(config.data);
    const newContent = {
      id: String(mockContent.length + 1),
      ...data,
      author: mockUsers[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockContent.push(newContent);

    return [
      201,
      {
        success: true,
        message: 'Content created successfully',
        data: newContent,
      },
    ];
  });

  // Catch all for unhandled requests
  mock.onAny().reply(config => {
    console.warn('⚠️ Unhandled mock request:', config.method, config.url);
    return [
      501,
      {
        success: false,
        message: 'Mock endpoint not implemented',
        error: {
          code: 'NOT_IMPLEMENTED',
          message: `Mock handler for ${config.method} ${config.url} is not implemented`,
        },
      },
    ];
  });
}
