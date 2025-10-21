# API Setup Guide

This document explains the comprehensive API system implemented in the nextjs-dashboard-kit.

## 🚀 Features

### ✅ Axios Configuration

- **Centralized Instance**: Single Axios instance with consistent configuration
- **Request Interceptors**: Automatic token injection and request logging
- **Response Interceptors**: Error handling and response transformation
- **Token Refresh**: Automatic token refresh on 401 errors with request queuing
- **Error Logging**: Comprehensive error logging in development mode
- **Request Duration Tracking**: Performance monitoring for API calls

### ✅ RTK Query Integration

- **Type-Safe Endpoints**: Fully typed API calls with TypeScript
- **Automatic Caching**: Built-in caching with tag-based invalidation
- **Background Refetching**: Keep data fresh automatically
- **Optimistic Updates**: Instant UI updates before server confirmation
- **Polling Support**: Auto-refresh data at intervals
- **React Hooks**: Easy-to-use hooks for components

### ✅ Mock API System

- **Development Mode**: Toggle between real and mock APIs
- **Realistic Data**: Comprehensive mock responses
- **Network Simulation**: Configurable delay to simulate real network
- **Easy Testing**: Test UI without backend
- **Environment-Based**: Automatically enabled in development

### ✅ Token Management

- **Secure Storage**: LocalStorage with easy migration to httpOnly cookies
- **Auto-Refresh**: Seamless token refresh flow
- **Token Lifecycle**: Set, get, check, and clear tokens
- **Queue Management**: Handle multiple failed requests during refresh

## 📁 File Structure

```
src/lib/api/
├── axios-instance.ts     # Configured Axios instance
├── config.ts             # API configuration and endpoints
├── interceptors.ts       # Request/Response interceptors
├── token-manager.ts      # Token storage and management
├── types.ts              # TypeScript type definitions
├── rtk-query.ts          # RTK Query API setup
├── mock-adapter.ts       # Mock API adapter configuration
├── mock-handlers.ts      # Mock response handlers
├── init.ts               # API initialization
├── api-toggle.tsx        # Dev mode API toggle component
├── example-usage.tsx     # Usage examples
├── index.ts              # Module exports
└── README.md             # Detailed documentation
```

## 🛠️ Setup Instructions

### 1. Environment Variables

Create `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_API_MODE=mock  # 'mock' or 'real'
NODE_ENV=development
```

### 2. Dependencies

Already installed:

- `axios` - HTTP client
- `axios-mock-adapter` - Mock API responses
- `@reduxjs/toolkit` - RTK Query

### 3. Redux Store

The RTK Query API is already integrated into the Redux store:

```typescript
// src/store/store.ts
import { api } from '@/lib/api';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(api.middleware),
});
```

## 📖 Usage Examples

### Using RTK Query Hooks

```typescript
import { useGetUsersQuery, useLoginMutation } from '@/lib/api';

function MyComponent() {
  // Query with auto-caching
  const { data, isLoading, error, refetch } = useGetUsersQuery({
    page: 1,
    pageSize: 10
  });

  // Mutation
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();

  const handleLogin = async () => {
    try {
      const result = await login({
        email: 'demo@example.com',
        password: 'password'
      }).unwrap();
      console.log('Success:', result);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error occurred</p>}
      {data && <ul>{/* Render data */}</ul>}
    </div>
  );
}
```

### Direct Axios Usage

```typescript
import { axiosInstance } from '@/lib/api';

async function fetchData() {
  try {
    const response = await axiosInstance.get('/users');
    console.log(response.data);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

### Token Management

```typescript
import { tokenManager } from '@/lib/api';

// After login
tokenManager.setTokens(accessToken, refreshToken);

// Check auth status
const isAuth = tokenManager.isAuthenticated();

// On logout
tokenManager.clearTokens();
```

## 🎭 Mock API

### Toggle Mock API (Dev Mode Only)

Add the toggle component to your layout:

```typescript
import { APIToggle } from '@/lib/api';

export default function Layout() {
  return (
    <div>
      {/* Your app */}
      <APIToggle /> {/* Shows in bottom-right corner */}
    </div>
  );
}
```

### Mock API Credentials

```
Email: demo@example.com
Password: password
```

### Adding New Mock Endpoints

Edit `src/lib/api/mock-handlers.ts`:

```typescript
export function setupMockHandlers(mock: MockAdapter) {
  // Add your endpoint
  mock.onGet('/my-endpoint').reply(() => {
    return [
      200,
      {
        success: true,
        data: {
          /* your mock data */
        },
      },
    ];
  });
}
```

## 🔐 Security Features

### Token Refresh Flow

```
1. Request fails with 401
2. Interceptor catches error
3. Attempts token refresh
4. Queues failed requests
5. Retries all queued requests with new token
6. Redirects to login if refresh fails
```

### Request Authentication

```typescript
// Auto-adds token to headers
axios.get('/protected-route');

// Skip auth for public routes
axios.get('/public-route', { skipAuth: true });
```

## 📊 Available Endpoints

### Authentication

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh access token
- `GET /auth/me` - Get current user

### Users

- `GET /users` - List users (paginated)
- `GET /users/:id` - Get user by ID
- `POST /users` - Create user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Content

- `GET /content` - List content (paginated)
- `GET /content/:id` - Get content by ID
- `POST /content` - Create content
- `PUT /content/:id` - Update content
- `DELETE /content/:id` - Delete content

## 🧪 Testing

### Unit Tests

```typescript
import { tokenManager } from '@/lib/api';

describe('TokenManager', () => {
  it('should store tokens', () => {
    tokenManager.setAccessToken('test-token');
    expect(tokenManager.getAccessToken()).toBe('test-token');
  });
});
```

### Integration Tests with Mock

```typescript
import MockAdapter from 'axios-mock-adapter';
import { axiosInstance } from '@/lib/api';

const mock = new MockAdapter(axiosInstance);

test('should fetch users', async () => {
  mock.onGet('/users').reply(200, {
    success: true,
    data: [{ id: '1', name: 'John' }],
  });

  const response = await axiosInstance.get('/users');
  expect(response.data.data).toHaveLength(1);
});
```

## 🐛 Troubleshooting

### Mock API Not Working?

1. Check environment variables:

   ```
   NEXT_PUBLIC_API_MODE=mock
   NODE_ENV=development
   ```

2. Look for console logs:

   ```
   🎭 Mock API enabled
   ```

3. Verify mock adapter is initialized in `app/layout.tsx`

### Token Refresh Issues?

1. Check refresh endpoint in `mock-handlers.ts`
2. Verify token storage in localStorage
3. Check interceptor logs in console

### CORS Errors?

1. Configure API server CORS headers
2. Check `NEXT_PUBLIC_API_URL` variable
3. Ensure proper request headers

## 🔄 Migration to Production

### 1. Environment Variables

```env
NEXT_PUBLIC_API_URL=https://api.production.com
NEXT_PUBLIC_API_MODE=real
NODE_ENV=production
```

### 2. Security Enhancements

```typescript
// Use httpOnly cookies instead of localStorage
// Implement CSRF protection
// Add request signing
// Enable HTTPS only
```

### 3. Remove Development Tools

```typescript
// Remove APIToggle component
// Disable mock adapter
// Remove console logs
```

## 📚 Resources

- [Axios Documentation](https://axios-http.com/)
- [RTK Query Documentation](https://redux-toolkit.js.org/rtk-query/overview)
- [axios-mock-adapter](https://github.com/ctimmerm/axios-mock-adapter)

## 🎯 Next Steps

- [ ] Implement error boundary for API errors
- [ ] Add retry logic for failed requests
- [ ] Implement request cancellation
- [ ] Add upload/download progress tracking
- [ ] Implement request queuing for offline support
- [ ] Add GraphQL support (optional)
- [ ] Implement WebSocket integration (optional)

---

**Last Updated**: 2025-10-14
**Version**: 1.0.0
