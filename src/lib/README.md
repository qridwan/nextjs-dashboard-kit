# Lib Directory

This directory contains utility functions, helpers, and configuration shared across the application.

## Structure

```
lib/
├── utils.ts              # General utility functions
├── theme-config.ts       # Theme configuration
├── theme-utils.ts        # Theme utility functions
├── constants.ts          # Application constants
├── api-client.ts         # HTTP client
├── validators.ts         # Validation functions
├── index.ts              # Library exports
└── README.md             # This file
```

## Module Categories

### Utilities (`utils.ts`)

General-purpose utility functions that don't fit into other categories.

- String manipulation
- Array operations
- Object operations
- Date formatting
- Class name merging

### Constants (`constants.ts`)

Application-wide constants and configuration values.

- API endpoints
- Route paths
- Storage keys
- Feature flags
- Validation rules

### API Client (`api-client.ts`)

HTTP client for making API requests.

- Request/response handling
- Error handling
- Authentication
- Interceptors

### Validators (`validators.ts`)

Validation functions for forms and data.

- Email validation
- Password strength
- URL validation
- Phone number validation

## Best Practices

### 1. Pure Functions

Utility functions should be pure (no side effects):

```typescript
// ✅ Good: Pure function
export function formatDate(date: Date): string {
  return date.toLocaleDateString();
}

// ❌ Bad: Has side effects
export function formatDate(date: Date): string {
  console.log('Formatting date'); // Side effect!
  return date.toLocaleDateString();
}
```

### 2. TypeScript Types

Always add proper types:

```typescript
export function chunk<T>(array: T[], size: number): T[][] {
  return array.reduce((chunks, item, index) => {
    const chunkIndex = Math.floor(index / size);
    if (!chunks[chunkIndex]) chunks[chunkIndex] = [];
    chunks[chunkIndex].push(item);
    return chunks;
  }, [] as T[][]);
}
```

### 3. Documentation

Document complex functions:

```typescript
/**
 * Debounces a function call
 * @param func - The function to debounce
 * @param wait - The number of milliseconds to delay
 * @returns A debounced version of the function
 *
 * @example
 * const debouncedSearch = debounce(search, 300);
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  // Implementation
}
```

### 4. Error Handling

Handle errors appropriately:

```typescript
export function parseJSON<T>(json: string): T | null {
  try {
    return JSON.parse(json);
  } catch (error) {
    console.error('Failed to parse JSON:', error);
    return null;
  }
}
```

### 5. Testing

Every utility function should be tested:

```typescript
// utils.test.ts
import { formatCurrency } from './utils';

describe('formatCurrency', () => {
  it('formats USD correctly', () => {
    expect(formatCurrency(1234.56, 'USD')).toBe('$1,234.56');
  });
});
```

## Common Utility Patterns

### String Utilities

```typescript
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.slice(0, length) + '...' : str;
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}
```

### Array Utilities

```typescript
export function unique<T>(array: T[]): T[] {
  return [...new Set(array)];
}

export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce(
    (groups, item) => {
      const value = String(item[key]);
      groups[value] = groups[value] || [];
      groups[value].push(item);
      return groups;
    },
    {} as Record<string, T[]>
  );
}
```

### Object Utilities

```typescript
export function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> {
  return keys.reduce(
    (result, key) => {
      if (key in obj) result[key] = obj[key];
      return result;
    },
    {} as Pick<T, K>
  );
}

export function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  const result = { ...obj };
  keys.forEach(key => delete result[key]);
  return result;
}
```

## Organization Guidelines

1. **One Module, One Purpose**: Each file should have a clear, focused purpose
2. **Logical Grouping**: Group related functions together
3. **Alphabetical Order**: Order exports alphabetically for easy finding
4. **Tree Shaking**: Export individual functions for better tree shaking
5. **No Default Exports**: Use named exports for better IDE support

## When to Create a New Utility

Create a new utility when:

- The function is used in 3+ places
- The logic is complex and needs testing
- The function encapsulates common business logic
- The function provides cross-cutting functionality

Don't create utilities for:

- Single-use functions (keep them local)
- Trivial one-liners
- Feature-specific logic (use features/)
