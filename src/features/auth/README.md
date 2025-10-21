# Authentication Feature

Comprehensive authentication module with RTK Query, React Hook Form, and Zod validation.

## Structure

```
auth/
├── components/
│   ├── login-form.tsx          # Login form with validation
│   ├── register-form.tsx       # Registration form
│   ├── forgot-password-form.tsx # Password reset request
│   └── index.ts
├── hooks/
│   └── use-auth.ts             # Main auth hook
├── api.ts                       # RTK Query endpoints
├── slice.ts                     # Redux slice for auth state
├── validation.ts                # Zod validation schemas
├── types.ts                     # TypeScript types
├── index.ts                     # Feature exports
└── README.md                    # This file
```

## Features

### ✅ Form Validation with Zod

All forms use Zod schemas for validation:

```typescript
import { loginSchema, registerSchema } from '@/features/auth';

// Login validation
const loginData = loginSchema.parse({
  email: 'user@example.com',
  password: 'password123',
});

// Register validation with password confirmation
const registerData = registerSchema.parse({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'Password123',
  confirmPassword: 'Password123',
  acceptTerms: true,
});
```

### ✅ React Hook Form Integration

Forms use React Hook Form with Zod resolver:

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/features/auth';

const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(loginSchema),
});
```

### ✅ RTK Query API Integration

Type-safe API calls with auto-caching:

```typescript
import { useLoginMutation, useRegisterMutation } from '@/features/auth';

function MyComponent() {
  const [login, { isLoading }] = useLoginMutation();

  const handleLogin = async data => {
    await login(data).unwrap();
  };
}
```

### ✅ Redux State Management

Centralized auth state:

```typescript
import { useAppSelector } from '@/store/hooks';

const user = useAppSelector(state => state.auth.user);
const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
```

## Usage

### Login Flow

```typescript
import { LoginForm, useAuth } from '@/features/auth';

function LoginPage() {
  return (
    <div>
      <h1>Sign In</h1>
      <LoginForm />
    </div>
  );
}
```

### Registration Flow

```typescript
import { RegisterForm } from '@/features/auth';

function RegisterPage() {
  return (
    <div>
      <h1>Create Account</h1>
      <RegisterForm />
    </div>
  );
}
```

### Using the Auth Hook

```typescript
import { useAuth } from '@/features/auth';

function ProtectedPage() {
  const {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
  } = useAuth();

  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  return (
    <div>
      <h1>Welcome, {user?.name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

## Validation Schemas

### Login Schema

```typescript
{
  email: string (required, valid email)
  password: string (min 8 characters)
  rememberMe?: boolean
}
```

### Register Schema

```typescript
{
  name: string (2-50 characters)
  email: string (required, valid email)
  password: string (min 8 chars, uppercase, lowercase, number)
  confirmPassword: string (must match password)
  acceptTerms: boolean (must be true)
}
```

### Forgot Password Schema

```typescript
{
  email: string (required, valid email)
}
```

### Update Profile Schema

```typescript
{
  name: string (2-50 characters)
  email: string (valid email)
  avatar?: string (valid URL)
}
```

### Change Password Schema

```typescript
{
  currentPassword: string (required)
  newPassword: string (min 8 chars, must be different)
  confirmPassword: string (must match newPassword)
}
```

## API Endpoints

All endpoints automatically handled by RTK Query:

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user
- `PATCH /auth/profile` - Update user profile
- `POST /auth/change-password` - Change password
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password with token

## Mock Credentials

For development with mock API:

```
Email: demo@example.com
Password: password
```

## Redux Actions

Available actions from the slice:

```typescript
import { setUser, clearUser, updateUser } from '@/features/auth';
import { useAppDispatch } from '@/store/hooks';

const dispatch = useAppDispatch();

// Set authenticated user
dispatch(setUser(userData));

// Clear user on logout
dispatch(clearUser());

// Update user data
dispatch(updateUser({ name: 'New Name' }));
```

## Protected Routes

Create a protected route wrapper:

```typescript
import { useAuth } from '@/features/auth';
import { useRouter } from 'next/navigation';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    router.push('/auth/login');
    return null;
  }

  return <>{children}</>;
}
```

## Error Handling

All forms handle errors gracefully:

```typescript
try {
  await login(credentials);
  // Success - redirect
} catch (error) {
  // Error is automatically shown in the form
  // Can also handle globally
  console.error('Login failed:', error);
}
```

## Form Features

- ✅ Real-time validation
- ✅ Field-level error messages
- ✅ Server error display
- ✅ Loading states
- ✅ Disabled states during submission
- ✅ Auto-complete attributes
- ✅ Accessibility (ARIA labels)
- ✅ Password strength requirements
- ✅ Terms acceptance
- ✅ Remember me option

## Testing

```typescript
import { loginSchema } from '@/features/auth/validation';

describe('loginSchema', () => {
  it('validates correct data', () => {
    const result = loginSchema.parse({
      email: 'test@example.com',
      password: 'password123',
    });
    expect(result.email).toBe('test@example.com');
  });

  it('rejects invalid email', () => {
    expect(() => {
      loginSchema.parse({
        email: 'invalid',
        password: 'password123',
      });
    }).toThrow();
  });
});
```

## Best Practices

1. **Always use the useAuth hook** for auth operations
2. **Validate on client and server** - don't trust client validation alone
3. **Handle errors gracefully** - show user-friendly messages
4. **Store tokens securely** - use httpOnly cookies in production
5. **Implement rate limiting** - prevent brute force attacks
6. **Use strong passwords** - enforce complexity requirements
7. **Implement 2FA** - for additional security (future enhancement)

## Future Enhancements

- [ ] Two-factor authentication (2FA)
- [ ] OAuth providers (Google, GitHub, etc.)
- [ ] Session management
- [ ] Email verification
- [ ] Account lockout after failed attempts
- [ ] Password history
- [ ] Security notifications
- [ ] Biometric authentication

---

**Last Updated**: 2025-10-14
