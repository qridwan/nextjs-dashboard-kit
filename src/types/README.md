# Types Directory

This directory contains shared TypeScript type definitions used across the application.

## Structure

```
types/
├── index.ts         # Global types and utilities
├── theme.ts         # Theme-related types
├── api.ts           # API-related types (to be created)
├── models.ts        # Data model types (to be created)
└── README.md        # This file
```

## Type Categories

### Global Types (`index.ts`)

Common utility types and interfaces used throughout the app:

- Utility types (`Nullable`, `Optional`, `Maybe`)
- API response wrappers
- Pagination types
- Loading states
- Base entity interfaces

### Domain Types

Types specific to business domains:

- `theme.ts`: Theme and color scheme types
- `auth.ts`: Authentication types (in features/auth/)
- `user.ts`: User-related types
- `content.ts`: Content types

## Best Practices

### 1. Naming Conventions

```typescript
// ✅ Good: Clear, descriptive names
export interface UserProfile {
  id: string;
  email: string;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// ❌ Bad: Vague names
export interface Data {
  value: unknown;
}

export type State = string;
```

### 2. Prefer Interfaces for Objects

```typescript
// ✅ Good: Use interface for object shapes
export interface User {
  id: string;
  name: string;
}

// ✅ Good: Use type for unions, intersections, primitives
export type UserId = string;
export type UserRole = 'admin' | 'user';
```

### 3. Use Utility Types

```typescript
// Make properties optional
export type PartialUser = Partial<User>;

// Make properties required
export type RequiredUser = Required<User>;

// Pick specific properties
export type UserPreview = Pick<User, 'id' | 'name'>;

// Omit properties
export type UserWithoutPassword = Omit<User, 'password'>;
```

### 4. Generic Types

```typescript
// Create reusable generic types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
}

// Usage
type UsersResponse = ApiResponse<User[]>;
type PostsResponse = PaginatedResponse<Post>;
```

### 5. Discriminated Unions

```typescript
// Use for state machines or variants
export type AsyncState<T, E = Error> =
  | { status: 'idle'; data: null; error: null }
  | { status: 'loading'; data: null; error: null }
  | { status: 'success'; data: T; error: null }
  | { status: 'error'; data: null; error: E };

// Type-safe state checking
function handleState<T>(state: AsyncState<T>) {
  if (state.status === 'success') {
    // TypeScript knows state.data is T
    console.log(state.data);
  }
}
```

### 6. Extend Native Types

```typescript
// Extend HTMLAttributes for components
import type { HTMLAttributes } from 'react';

export interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}
```

## Common Type Patterns

### Request/Response Types

```typescript
// Request types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
}

// Response types
export interface LoginResponse {
  user: User;
  token: string;
}

export interface ErrorResponse {
  message: string;
  code: string;
  details?: Record<string, unknown>;
}
```

### Form Types

```typescript
export interface FormState<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean;
  isValid: boolean;
}

export interface FormField {
  value: string;
  error?: string;
  touched: boolean;
}
```

### Config Types

```typescript
export interface AppConfig {
  apiUrl: string;
  environment: 'development' | 'staging' | 'production';
  features: {
    analytics: boolean;
    darkMode: boolean;
  };
}
```

## Advanced Type Techniques

### Template Literal Types

```typescript
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';
type ApiRoute = `/api/${string}`;
type Endpoint = `${HttpMethod} ${ApiRoute}`;

// Usage: 'GET /api/users', 'POST /api/posts', etc.
```

### Conditional Types

```typescript
type IsArray<T> = T extends unknown[] ? true : false;
type ArrayElement<T> = T extends (infer E)[] ? E : never;

// Usage
type Test1 = IsArray<string[]>; // true
type Test2 = ArrayElement<User[]>; // User
```

### Mapped Types

```typescript
type ReadonlyFields<T> = {
  readonly [K in keyof T]: T[K];
};

type NullableFields<T> = {
  [K in keyof T]: T[K] | null;
};
```

## Type Organization

### When to Create New Type Files

Create a new type file when:

- Types are domain-specific (e.g., `user.ts`, `product.ts`)
- File has 100+ lines
- Types are only used together
- Types represent a cohesive concept

### File Naming

```
types/
├── index.ts          # Global utilities
├── api.ts            # API-related
├── models/           # Data models
│   ├── user.ts
│   ├── post.ts
│   └── comment.ts
└── components/       # Component props
    └── form.ts
```

## Import/Export Strategy

```typescript
// types/user.ts
export interface User {
  id: string;
  name: string;
}

export type UserId = string;

// types/index.ts
export * from './user';
export * from './theme';

// Usage in components
import type { User, UserId } from '@/types';
```

## Type Safety Best Practices

1. **Avoid `any`**: Use `unknown` instead
2. **Use `const` assertions**: For literal types
3. **Strict null checks**: Always enable in tsconfig
4. **No implicit any**: Configure TypeScript strict mode
5. **Type guards**: Create custom type guards when needed

```typescript
// Type guard example
export function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value
  );
}
```
