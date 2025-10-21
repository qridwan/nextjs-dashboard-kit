# Source Directory

This directory contains all the source code for the nextjs-dashboard-kit application.

## Directory Structure

```
src/
├── components/       # React components
│   ├── ui/          # Reusable UI components
│   ├── layout/      # Layout components
│   └── README.md
├── features/         # Feature-based modules
│   ├── auth/        # Authentication feature
│   └── README.md
├── hooks/            # Custom React hooks
│   └── README.md
├── lib/              # Utilities and helpers
│   └── README.md
├── store/            # Redux store configuration
│   ├── store.ts
│   ├── hooks.ts
│   ├── provider.tsx
│   └── index.ts
├── types/            # TypeScript type definitions
│   └── README.md
└── README.md         # This file
```

## Architecture Overview

This project follows a **folder-by-feature** architecture combined with **atomic design principles**.

### Core Principles

1. **Feature-Based Organization**
   - Related code stays together
   - Each feature is self-contained
   - Easy to find and maintain code

2. **Separation of Concerns**
   - UI components separate from business logic
   - Type definitions centralized
   - Utilities reusable across features

3. **Type Safety**
   - Full TypeScript coverage
   - Strict mode enabled
   - No implicit any

4. **Scalability**
   - Clear patterns for adding features
   - Reusable components
   - Consistent file structure

## Directory Descriptions

### `/components`

Contains all React components, organized by purpose:

- **ui/**: Atomic, reusable UI components (Button, Input, Card)
- **layout/**: Layout structure components (Header, Footer)
- **theme-\*.tsx**: Theme-related components

**When to use:**

- Creating new reusable UI components
- Building layout structures
- Adding shared visual elements

### `/features`

Feature-based modules that encapsulate related functionality.

**Structure:**

```
features/
└── {feature-name}/
    ├── components/    # Feature-specific components
    ├── hooks/         # Feature-specific hooks
    ├── types.ts       # Feature types
    └── index.ts       # Public API
```

**When to use:**

- Adding new business features
- Grouping related functionality
- Building domain-specific logic

### `/hooks`

Custom React hooks shared across the application.

**Examples:**

- `use-theme`: Theme management
- `use-local-storage`: LocalStorage sync
- `use-media-query`: Responsive breakpoints

**When to use:**

- Creating reusable stateful logic
- Sharing hooks across features
- Building custom React patterns

### `/lib`

Utility functions, helpers, and configuration.

**Examples:**

- `utils.ts`: General utilities
- `api-client.ts`: HTTP client
- `constants.ts`: App constants
- `validators.ts`: Validation functions

**When to use:**

- Creating pure utility functions
- Adding app-wide configuration
- Building helper functions

### `/store`

Redux Toolkit configuration and setup.

**Files:**

- `store.ts`: Store configuration
- `hooks.ts`: Typed Redux hooks
- `provider.tsx`: Redux Provider component

**When to use:**

- Configuring Redux store
- Adding new slices
- Managing global state

### `/types`

Shared TypeScript type definitions.

**Examples:**

- `index.ts`: Global types
- `theme.ts`: Theme types
- `api.ts`: API types

**When to use:**

- Defining shared interfaces
- Creating utility types
- Typing API responses

## File Naming Conventions

- **Components**: `kebab-case.tsx` (e.g., `user-profile.tsx`)
- **Hooks**: `use-{name}.ts` (e.g., `use-auth.ts`)
- **Types**: `kebab-case.ts` (e.g., `user-types.ts`)
- **Utils**: `kebab-case.ts` (e.g., `api-client.ts`)
- **Tests**: `{name}.test.ts` (e.g., `utils.test.ts`)

## Import Aliases

TypeScript path aliases are configured for clean imports:

```typescript
// ✅ Good: Using aliases
import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth';
import { cn } from '@/lib/utils';
import type { User } from '@/types';

// ❌ Bad: Relative imports
import { Button } from '../../../components/ui/button';
```

## Code Organization Best Practices

### 1. Component Structure

```typescript
// Imports - grouped and sorted
import type { ReactNode } from 'react';
import { useState } from 'react';

import { cn } from '@/lib/utils';

// Types
interface Props {
  children: ReactNode;
}

// Component
export function MyComponent({ children }: Props) {
  const [state, setState] = useState();

  return <div>{children}</div>;
}
```

### 2. Feature Structure

```
feature-name/
├── components/       # UI components
├── hooks/           # Custom hooks
├── types.ts         # Type definitions
├── constants.ts     # Feature constants
├── utils.ts         # Feature utilities
├── index.ts         # Public exports
└── README.md        # Documentation
```

### 3. Export Pattern

```typescript
// feature/index.ts - Public API
export * from './components/user-list';
export * from './hooks/use-users';
export type * from './types';

// Internal utilities not exported
```

## Adding New Features

1. Create feature directory: `src/features/my-feature/`
2. Add standard structure:
   ```
   my-feature/
   ├── components/
   ├── hooks/
   ├── types.ts
   ├── index.ts
   └── README.md
   ```
3. Document the feature
4. Export public APIs
5. Update feature README

## Testing Strategy

- **Unit Tests**: For utilities and hooks
- **Component Tests**: For UI components
- **Integration Tests**: For features
- **E2E Tests**: For critical user flows

Test files should be co-located with source files:

```
components/
├── button.tsx
└── button.test.tsx
```

## Performance Considerations

1. **Code Splitting**: Use dynamic imports for large features
2. **Tree Shaking**: Export only what's needed
3. **Memoization**: Use React.memo, useMemo, useCallback appropriately
4. **Bundle Size**: Monitor and optimize imports

## Documentation

Each directory has a README explaining:

- Purpose and scope
- Structure and organization
- Best practices
- Examples

## Questions?

Refer to the README in each directory for detailed guidelines and examples.
