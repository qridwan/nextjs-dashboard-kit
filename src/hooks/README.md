# Hooks Directory

This directory contains custom React hooks that are shared across the application.

## Structure

```
hooks/
├── use-theme.ts           # Theme management hook
├── use-local-storage.ts   # LocalStorage sync hook
├── use-media-query.ts     # Media query matching hook
├── use-mounted.ts         # Component mount detection
├── index.ts               # Hook exports
└── README.md              # This file
```

## Hook Categories

### State Management Hooks

- `use-local-storage`: Sync state with localStorage
- `use-session-storage`: Sync state with sessionStorage

### UI/UX Hooks

- `use-theme`: Theme state and toggle
- `use-media-query`: Responsive breakpoint detection
- `use-mounted`: Prevent hydration mismatches
- `use-scroll-position`: Track scroll position
- `use-click-outside`: Detect clicks outside element

### Data Fetching Hooks

- `use-api`: Generic API fetching
- `use-debounce`: Debounce values
- `use-throttle`: Throttle function calls

### Form Hooks

- `use-form`: Form state management
- `use-validation`: Form validation

## Creating Custom Hooks

### Hook Template

```typescript
'use client'; // If using client-side features

import { useState, useEffect } from 'react';

/**
 * Custom Hook Name
 * Brief description of what the hook does
 *
 * @param param1 - Description of parameter
 * @returns Description of return value
 *
 * @example
 * const value = useCustomHook(initialValue);
 */
export function useCustomHook<T>(initialValue: T): T {
  const [state, setState] = useState<T>(initialValue);

  useEffect(() => {
    // Effect logic
  }, []);

  return state;
}
```

## Best Practices

1. **Naming Convention**:
   - Always start with `use` prefix
   - Use camelCase
   - Be descriptive (e.g., `useUserAuthentication` not `useAuth`)

2. **TypeScript**:
   - Always type your hooks
   - Use generics when appropriate
   - Export type definitions

3. **Documentation**:
   - Add JSDoc comments
   - Include usage examples
   - Document parameters and return values

4. **Dependencies**:
   - Be mindful of dependency arrays
   - Use `useCallback` and `useMemo` appropriately
   - Avoid unnecessary re-renders

5. **Error Handling**:
   - Handle errors gracefully
   - Return error states when appropriate
   - Use try-catch blocks

6. **Testing**:
   - Write tests for custom hooks
   - Use `@testing-library/react-hooks`
   - Test edge cases

## Example Hooks

### Data Fetching Hook

```typescript
export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}
```

### Debounce Hook

```typescript
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

## Hook Composition

Hooks can be composed to create more complex functionality:

```typescript
export function useAuthenticatedUser() {
  const { user } = useAuth();
  const { data } = useFetch(`/api/users/${user?.id}`);
  const preferences = useLocalStorage('user-prefs', {});

  return { user, data, preferences };
}
```

## Common Pitfalls

1. **Conditional Hooks**: Never call hooks conditionally
2. **Infinite Loops**: Be careful with dependency arrays
3. **Memory Leaks**: Always cleanup in useEffect
4. **Stale Closures**: Be aware of closure issues
5. **Over-optimization**: Don't use useMemo/useCallback everywhere
