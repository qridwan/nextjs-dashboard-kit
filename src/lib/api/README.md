# API Module

Comprehensive API handling with Axios, RTK Query, and mock API support.

## Structure

```
api/
├── axios-instance.ts    # Configured Axios instance
├── config.ts            # API configuration
├── interceptors.ts      # Request/Response interceptors
├── token-manager.ts     # Token storage and refresh
├── types.ts             # API-related types
├── rtk-query.ts         # RTK Query setup
├── mock-adapter.ts      # Mock API adapter
├── mock-handlers.ts     # Mock API handlers
├── index.ts             # Module exports
└── README.md            # This file
```

## Features

### ✅ Axios Configuration

- Centralized Axios instance
- Request/Response interceptors
- Automatic token injection
- Error handling and logging
- Request/Response transformation

### ✅ Token Management

- Secure token storage
- Automatic token refresh
- Token expiration handling
- Authentication state

### ✅ RTK Query Integration

- Axios-based base query
- Type-safe API endpoints
- Automatic caching
- Optimistic updates
- Tag-based invalidation

### ✅ Mock API System

- Toggle between real and mock APIs
- Comprehensive mock handlers
- Network latency simulation
- Development mode only
- Easy to extend

## Usage

### Basic Axios Usage

```typescript
import { axiosInstance } from '@/lib/api';

// GET request
const response = await axiosInstance.get('/users');

// POST request
const response = await axiosInstance.post('/users', {
  name: 'John Doe',
  email: 'john@example.com',
});

// With custom config
const response = await axiosInstance.get('/users', {
  params: { page: 1, pageSize: 10 },
  skipAuth: true, // Skip auth token
});
```

### RTK Query Usage

```typescript
import { useGetUsersQuery, useLoginMutation } from '@/lib/api';

function UsersComponent() {
  // Query with auto-refetching and caching
  const { data, isLoading, error } = useGetUsersQuery({
    page: 1,
    pageSize: 10
  });

  // Mutation with optimistic updates
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();

  const handleLogin = async () => {
    try {
      const result = await login({
        email: 'user@example.com',
        password: 'password'
      }).unwrap();

      console.log('Logged in:', result);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    // Your component JSX
  );
}
```

### Token Management

```typescript
import { tokenManager } from '@/lib/api';

// Set tokens after login
tokenManager.setTokens(accessToken, refreshToken);

// Get tokens
const accessToken = tokenManager.getAccessToken();
const refreshToken = tokenManager.getRefreshToken();

// Check authentication
const isAuthenticated = tokenManager.isAuthenticated();

// Clear tokens on logout
tokenManager.clearTokens();
```

### Mock API Toggle

Set environment variables:

```env
# .env.local
NEXT_PUBLIC_API_MODE=mock  # or 'real'
NODE_ENV=development
```

The system automatically:

- Uses mock API in development when `API_MODE=mock`
- Uses real API in production or when `API_MODE=real`
- Logs API mode on startup

### Adding New Endpoints

#### 1. Add to Config

```typescript
// config.ts
export const API_ENDPOINTS = {
  // ... existing endpoints
  POSTS: {
    LIST: '/posts',
    DETAIL: (id: string) => `/posts/${id}`,
    CREATE: '/posts',
    UPDATE: (id: string) => `/posts/${id}`,
    DELETE: (id: string) => `/posts/${id}`,
  },
} as const;
```

#### 2. Add Mock Handler

```typescript
// mock-handlers.ts
export function setupMockHandlers(mock: MockAdapter): void {
  // ... existing handlers

  mock.onGet(API_ENDPOINTS.POSTS.LIST).reply(() => {
    return [
      200,
      {
        success: true,
        data: mockPosts,
      },
    ];
  });
}
```

#### 3. Add RTK Query Endpoint

```typescript
// rtk-query.ts
export const api = createApi({
  // ... existing config
  endpoints: builder => ({
    // ... existing endpoints

    getPosts: builder.query<ApiResponse<Post[]>, void>({
      query: () => ({
        url: '/posts',
        method: 'GET',
      }),
      providesTags: ['Posts'],
    }),
  }),
});

export const { useGetPostsQuery } = api;
```

## Interceptors

### Request Interceptor

- Adds authentication token
- Logs requests (dev mode)
- Adds request metadata
- Custom headers

### Response Interceptor

- Logs responses (dev mode)
- Calculates request duration
- Handles errors
- Automatic token refresh on 401
- Standard error format

## Token Refresh Flow

```
1. Request fails with 401
2. Interceptor catches error
3. Checks if refresh is in progress
4. If not, attempts token refresh
5. Queues failed requests
6. On success: Retry all queued requests
7. On failure: Clear tokens and redirect
```

## Error Handling

```typescript
try {
  const response = await axiosInstance.get('/data');
} catch (error) {
  if (error.response) {
    // Server responded with error
    console.error(error.response.status);
    console.error(error.response.data);
  } else if (error.request) {
    // Request made but no response
    console.error('No response');
  } else {
    // Request setup error
    console.error(error.message);
  }
}
```

## Configuration

### Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_API_MODE=mock  # 'mock' or 'real'

# Production
NODE_ENV=production
```

### Timeout Configuration

```typescript
// config.ts
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL,
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
};
```

## Testing

### Unit Tests

```typescript
import { tokenManager } from '@/lib/api';

describe('TokenManager', () => {
  it('should store and retrieve tokens', () => {
    tokenManager.setAccessToken('test-token');
    expect(tokenManager.getAccessToken()).toBe('test-token');
  });
});
```

### Mock API Tests

```typescript
import MockAdapter from 'axios-mock-adapter';
import axiosInstance from '@/lib/api';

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

## Best Practices

1. **Use RTK Query for components** - Better caching and state management
2. **Use Axios directly for one-off requests** - Simpler for non-UI logic
3. **Always handle errors** - Use try/catch or error callbacks
4. **Type your responses** - Use TypeScript generics
5. **Keep mock data realistic** - Helps catch issues early
6. **Log in development** - Use interceptors for debugging
7. **Secure tokens** - Store in httpOnly cookies in production
8. **Test with mocks** - Faster and more reliable tests

## Troubleshooting

### Mock API not working?

- Check `NEXT_PUBLIC_API_MODE=mock`
- Check `NODE_ENV=development`
- Look for console logs

### Token refresh failing?

- Check refresh endpoint exists
- Verify token format
- Check localStorage availability

### CORS errors?

- Configure API server CORS
- Check API_URL environment variable
- Verify request headers

## Future Enhancements

- [ ] Request retry logic
- [ ] Request cancellation
- [ ] Upload progress tracking
- [ ] Download progress tracking
- [ ] Request queuing
- [ ] Offline support
- [ ] GraphQL support
- [ ] WebSocket integration
