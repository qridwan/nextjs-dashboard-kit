# Components Directory

This directory contains all React components organized by type.

## Structure

```
components/
├── ui/              # Reusable UI components (Button, Input, Card, etc.)
├── layout/          # Layout components (Header, Footer, Sidebar, etc.)
├── theme-provider.tsx   # Theme management
├── theme-toggle.tsx     # Theme switching UI
├── index.ts        # Component exports
└── README.md       # This file
```

## Component Types

### UI Components (`ui/`)

Reusable, atomic UI components that follow the design system. These are the building blocks of the application.

**Examples:**

- Button
- Input
- Card
- Badge
- Modal
- Dropdown

**Guidelines:**

- Should be highly reusable
- Should follow design system tokens
- Should be fully typed with TypeScript
- Should support all necessary variants and sizes
- Should be accessible (WCAG AA)

### Layout Components (`layout/`)

Components that define the structure and layout of pages.

**Examples:**

- Header
- Footer
- Sidebar
- Navigation
- Container

**Guidelines:**

- Should be composition-based
- Should handle responsive behavior
- Should integrate with routing

### Feature-Specific Components

Components specific to a feature should live in `src/features/{feature}/components/`

## Best Practices

1. **Component Naming**: Use PascalCase for component names
2. **File Naming**: Use kebab-case for file names
3. **Props Interface**: Always define props interface with TypeScript
4. **Documentation**: Add JSDoc comments explaining component purpose
5. **Exports**: Export components through index files
6. **Composition**: Prefer composition over prop drilling
7. **Accessibility**: Always include proper ARIA attributes

## Example Component

```tsx
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Button Component
 * A reusable button with multiple variants
 */
export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn('btn', `btn-${variant}`, `btn-${size}`, className)}
      {...props}
    >
      {children}
    </button>
  );
}
```

## Testing

Components should have corresponding test files:

- `button.tsx` → `button.test.tsx`

Use React Testing Library for component tests.
