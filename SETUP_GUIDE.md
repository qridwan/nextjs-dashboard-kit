# nextjs-dashboard-kit - Setup Guide

Complete setup guide for environment configuration and the auth feature module.

## 📦 Installed Packages

### Core Dependencies

- `@reduxjs/toolkit` - State management
- `axios` - HTTP client
- `clsx` & `tailwind-merge` - Class name utilities
- `react-redux` - React bindings for Redux
- `react-hook-form` - Form management
- `zod` - Schema validation
- `@hookform/resolvers` - React Hook Form + Zod integration

### Dev Dependencies

- `axios-mock-adapter` - Mock API responses
- `eslint` + plugins - Code linting
- `prettier` - Code formatting
- `typescript` - Type safety

## 🔧 Environment Configuration

### 1. Setup .env.local

Created `.env.local` file with all necessary variables:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_API_MODE=mock

# App Configuration
NEXT_PUBLIC_APP_NAME=nextjs-dashboard-kit
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_MOCK_API=true

# Environment
NODE_ENV=development
```

### 2. Config Loader (`src/lib/config.ts`)

Type-safe configuration loader that:

- ✅ Validates required environment variables
- ✅ Throws typed errors for missing keys
- ✅ Provides defaults for optional variables
- ✅ Caches configuration for performance
- ✅ Works on both server and client-side

**Usage:**

```typescript
import { getConfig, EnvConfigError } from '@/lib/config';

try {
  const config = getConfig();
  console.log(config.apiUrl); // http://localhost:3000/api
  console.log(config.isDevelopment); // true
} catch (error) {
  if (error instanceof EnvConfigError) {
    console.error('Missing keys:', error.missingKeys);
  }
}
```

## 🔐 Auth Feature Module

### Structure

```
features/auth/
├── components/
│   ├── login-form.tsx           # Login with validation
│   ├── register-form.tsx        # Registration
│   ├── forgot-password-form.tsx # Password reset
│   └── index.ts
├── hooks/
│   └── use-auth.ts             # Main auth hook
├── api.ts                       # RTK Query endpoints
├── slice.ts                     # Redux state slice
├── validation.ts                # Zod schemas
├── types.ts                     # TypeScript types
├── index.ts                     # Exports
└── README.md                    # Documentation
```

### Features

#### ✅ Form Validation with Zod

**Login Schema:**

```typescript
{
  email: string (required, valid email)
  password: string (min 8 characters)
  rememberMe?: boolean
}
```

**Register Schema:**

```typescript
{
  name: string (2-50 characters)
  email: string (required, valid email)
  password: string (min 8 chars + uppercase + lowercase + number)
  confirmPassword: string (must match password)
  acceptTerms: boolean (must be true)
}
```

#### ✅ React Hook Form Integration

All forms use React Hook Form for:

- Real-time validation
- Field-level errors
- Form state management
- Optimized re-renders

#### ✅ RTK Query Endpoints

Type-safe API calls:

- `useLoginMutation` - User login
- `useRegisterMutation` - User registration
- `useLogoutMutation` - User logout
- `useGetCurrentUserQuery` - Get current user
- `useUpdateProfileMutation` - Update profile
- `useChangePasswordMutation` - Change password
- `useForgotPasswordMutation` - Request password reset
- `useResetPasswordMutation` - Reset password

#### ✅ Redux State Management

Auth slice with actions:

- `setUser` - Set authenticated user
- `clearUser` - Clear user on logout
- `updateUser` - Update user data
- `setLoading` - Set loading state
- `setError` - Set error state
- `clearError` - Clear error

### Usage Examples

#### Login Form

```typescript
import { LoginForm } from '@/features/auth';

export default function LoginPage() {
  return (
    <div className="container max-w-md py-12">
      <h1 className="mb-6 text-3xl font-bold">Sign In</h1>
      <LoginForm />
    </div>
  );
}
```

#### Register Form

```typescript
import { RegisterForm } from '@/features/auth';

export default function RegisterPage() {
  return (
    <div className="container max-w-md py-12">
      <h1 className="mb-6 text-3xl font-bold">Create Account</h1>
      <RegisterForm />
    </div>
  );
}
```

#### Using the Auth Hook

```typescript
import { useAuth } from '@/features/auth';

function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      <h1>Welcome, {user?.name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

#### Protected Route

```typescript
'use client';

import { useAuth } from '@/features/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
```

## 🎯 Quick Start

### 1. Clone and Install

```bash
cd nextjs-dashboard-kit-content-portal
bun install
```

### 2. Setup Environment

Copy `.env.local.example` to `.env.local` (already created)

### 3. Run Development Server

```bash
bun dev
```

### 4. Test Mock API

The mock API is automatically enabled in development mode.

**Test Credentials:**

```
Email: demo@example.com
Password: password
```

### 5. Create Auth Pages

Create the following pages in your `app/` directory:

**app/auth/login/page.tsx:**

```typescript
import { LoginForm } from '@/features/auth';

export default function LoginPage() {
  return (
    <div className="container mx-auto max-w-md py-12">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Sign In</h1>
          <p className="card-description">
            Enter your credentials to access your account
          </p>
        </div>
        <div className="card-content">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
```

**app/auth/register/page.tsx:**

```typescript
import { RegisterForm } from '@/features/auth';

export default function RegisterPage() {
  return (
    <div className="container mx-auto max-w-md py-12">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Create Account</h1>
          <p className="card-description">
            Sign up to get started with nextjs-dashboard-kit
          </p>
        </div>
        <div className="card-content">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
```

**app/auth/forgot-password/page.tsx:**

```typescript
import { ForgotPasswordForm } from '@/features/auth';

export default function ForgotPasswordPage() {
  return (
    <div className="container mx-auto max-w-md py-12">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Forgot Password</h1>
          <p className="card-description">
            We'll send you a link to reset your password
          </p>
        </div>
        <div className="card-content">
          <ForgotPasswordForm />
        </div>
      </div>
    </div>
  );
}
```

## 🧪 Testing

### Test Login Flow

1. Navigate to `/auth/login`
2. Enter: `demo@example.com` / `password`
3. Click "Sign in"
4. Should redirect to `/dashboard`

### Test Registration Flow

1. Navigate to `/auth/register`
2. Fill in all fields
3. Accept terms
4. Click "Create account"
5. Should create account and redirect

### Test Validation

1. Try submitting empty forms
2. Try invalid email
3. Try short password
4. Try mismatched passwords
5. All should show appropriate errors

## 📊 State Flow

```
User Action → Form Validation (Zod)
            ↓
      React Hook Form
            ↓
      RTK Query Mutation
            ↓
      API Call (Axios)
            ↓
      Response Handler
            ↓
      Token Storage (localStorage)
            ↓
      Redux State Update
            ↓
      UI Update
```

## 🔒 Security Features

### Implemented

- ✅ Form validation (client-side)
- ✅ Password complexity requirements
- ✅ HTTPS recommended for production
- ✅ Token-based authentication
- ✅ Automatic token refresh
- ✅ Secure token storage

### Recommended for Production

- [ ] httpOnly cookies for tokens
- [ ] CSRF protection
- [ ] Rate limiting
- [ ] Account lockout after failed attempts
- [ ] Email verification
- [ ] Two-factor authentication (2FA)
- [ ] Password history
- [ ] Security notifications

## 📚 Additional Resources

- **API_SETUP.md** - Complete API documentation
- **ARCHITECTURE.md** - System architecture
- **DESIGN_SYSTEM.md** - Design system guide
- **src/features/auth/README.md** - Auth feature details

## 🐛 Troubleshooting

### Environment Variables Not Loading?

1. Check `.env.local` exists
2. Restart development server
3. Verify variable names start with `NEXT_PUBLIC_`
4. Check console for `EnvConfigError`

### Forms Not Validating?

1. Check Zod schemas in `validation.ts`
2. Verify React Hook Form resolver
3. Check console for validation errors

### API Calls Failing?

1. Check `NEXT_PUBLIC_API_MODE=mock`
2. Verify mock API is initialized
3. Look for console logs: `🎭 Mock API enabled`
4. Check network tab for requests

### Authentication Not Working?

1. Check localStorage for tokens
2. Verify token manager is working
3. Check Redux state in devtools
4. Try clearing localStorage and retry

## 🚀 Next Steps

1. ✅ Environment configuration - DONE
2. ✅ Auth feature module - DONE
3. ✅ Form validation - DONE
4. ✅ RTK Query integration - DONE
5. ⏳ Create auth pages (follow examples above)
6. ⏳ Implement protected routes
7. ⏳ Add error boundaries
8. ⏳ Implement toast notifications
9. ⏳ Add loading skeletons
10. ⏳ Write tests

---

**Last Updated**: 2025-10-14
**Version**: 1.0.0
