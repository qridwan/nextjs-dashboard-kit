# Features Directory

This directory contains feature-based modules that encapsulate related functionality.

## Structure

Each feature should be self-contained with its own components, hooks, types, and logic.

```
features/
├── auth/
│   ├── components/    # Auth-specific components
│   ├── hooks/         # Auth-specific hooks
│   ├── types.ts       # Auth-related types
│   ├── index.ts       # Feature exports
│   └── README.md      # Feature documentation
├── content/
│   ├── components/
│   ├── hooks/
│   ├── types.ts
│   └── index.ts
└── README.md          # This file
```

## Feature Organization

### What belongs in a feature?

1. **Components**: UI components specific to this feature
2. **Hooks**: Custom hooks used only by this feature
3. **Types**: TypeScript types/interfaces for this feature
4. **Utils**: Helper functions specific to this feature
5. **Constants**: Feature-specific constants

### What doesn't belong in a feature?

1. **Shared UI Components**: These go in `src/components/ui/`
2. **Global Hooks**: These go in `src/hooks/`
3. **Shared Types**: These go in `src/types/`
4. **Shared Utils**: These go in `src/lib/`

## Creating a New Feature

1. Create a new directory: `src/features/my-feature/`
2. Add standard subdirectories:
   ```
   my-feature/
   ├── components/
   ├── hooks/
   ├── types.ts
   ├── index.ts
   └── README.md
   ```
3. Document the feature in README.md
4. Export public APIs through index.ts

## Example Feature Structure

```typescript
// features/users/types.ts
export interface User {
  id: string;
  name: string;
  email: string;
}

// features/users/hooks/use-users.ts
export function useUsers() {
  // Hook implementation
}

// features/users/components/user-list.tsx
export function UserList() {
  // Component implementation
}

// features/users/index.ts
export * from './components/user-list';
export * from './hooks/use-users';
export * from './types';
```

## Best Practices

1. **Single Responsibility**: Each feature should have a clear, focused purpose
2. **Encapsulation**: Features should be self-contained and not tightly coupled
3. **Public API**: Export only what's needed externally through index.ts
4. **Documentation**: Include README.md explaining the feature
5. **Testing**: Each feature should have comprehensive tests
6. **Types**: Define clear interfaces and types
7. **Naming**: Use descriptive, feature-specific names

## Inter-Feature Communication

- Use Redux/Context for state sharing between features
- Use events/callbacks for loose coupling
- Avoid direct imports between features when possible
- Share common types through `src/types/`

## Examples of Features

- **auth**: Authentication and authorization
- **users**: User management
- **content**: Content creation and management
- **dashboard**: Dashboard analytics and widgets
- **settings**: Application settings
- **notifications**: Notification system
- **search**: Search functionality
- **analytics**: Analytics tracking
