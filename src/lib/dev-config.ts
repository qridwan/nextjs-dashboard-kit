/**
 * Development Configuration
 * Settings for development environment with mock API
 */

export const DEV_CONFIG = {
  // Mock API Settings
  MOCK_API_ENABLED: process.env.NEXT_PUBLIC_USE_MOCK_API === 'true',
  MOCK_DELAY: Number(process.env.NEXT_PUBLIC_MOCK_DELAY) || 500,

  // Debug Settings
  DEBUG_ENABLED: process.env.NEXT_PUBLIC_DEBUG === 'true',
  VERBOSE_LOGGING: process.env.NEXT_PUBLIC_VERBOSE_LOGGING === 'true',

  // Demo Credentials from environment
  DEMO_CREDENTIALS: {
    email: process.env.NEXT_PUBLIC_DEMO_EMAIL || 'demo@example.com',
    password: process.env.NEXT_PUBLIC_DEMO_PASSWORD || 'password',
    name: process.env.NEXT_PUBLIC_DEMO_NAME || 'Demo User',
  },

  // Additional Test Users from environment
  TEST_USERS: [
    {
      email: process.env.NEXT_PUBLIC_TEST_USER_1_EMAIL || 'john@example.com',
      password: process.env.NEXT_PUBLIC_TEST_USER_1_PASSWORD || 'password123',
      name: process.env.NEXT_PUBLIC_TEST_USER_1_NAME || 'John Doe',
    },
    {
      email: process.env.NEXT_PUBLIC_TEST_USER_2_EMAIL || 'jane@example.com',
      password: process.env.NEXT_PUBLIC_TEST_USER_2_PASSWORD || 'password123',
      name: process.env.NEXT_PUBLIC_TEST_USER_2_NAME || 'Jane Smith',
    },
  ],

  // Mock API Messages
  MESSAGES: {
    LOGIN_SUCCESS: 'Login successful',
    LOGIN_ERROR: 'Invalid credentials',
    REGISTER_SUCCESS: 'Registration successful',
    LOGOUT_SUCCESS: 'Logout successful',
    PROFILE_UPDATE_SUCCESS: 'Profile updated successfully',
    PASSWORD_CHANGE_SUCCESS: 'Password changed successfully',
    FORGOT_PASSWORD_SUCCESS: 'Password reset email sent',
    RESET_PASSWORD_SUCCESS: 'Password reset successfully',
  },
} as const;

/**
 * Development utilities
 */
export const DEV_UTILS = {
  /**
   * Log mock API activity
   */
  logMockActivity: (action: string, data?: any) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`🎭 Mock API: ${action}`, data || '');
    }
  },

  /**
   * Get demo credentials for testing
   */
  getDemoCredentials: () => DEV_CONFIG.DEMO_CREDENTIALS,

  /**
   * Get test users for development
   */
  getTestUsers: () => DEV_CONFIG.TEST_USERS,
};
