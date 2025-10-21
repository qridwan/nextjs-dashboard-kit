# nextjs-dashboard-kit - Architecture Documentation

## Overview

This document describes the architecture, design patterns, and best practices used in the nextjs-dashboard-kit.

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Project Structure](#project-structure)
3. [Architecture Patterns](#architecture-patterns)
4. [Design System](#design-system)
5. [State Management](#state-management)
6. [Routing & Navigation](#routing--navigation)
7. [API Integration](#api-integration)
8. [Type System](#type-system)
9. [Testing Strategy](#testing-strategy)
10. [Performance Optimization](#performance-optimization)
11. [Security](#security)
12. [Deployment](#deployment)

## Tech Stack

### Core Technologies

- **Next.js 15.5.5** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework

### State Management

- **Redux Toolkit 2.9** - Global state management
- **RTK Query** - Data fetching and caching
- **React Context** - Component-level state

### Development Tools

- **Bun** - Fast JavaScript runtime and package manager
- **ESLint** - Code linting with TypeScript, Prettier, and Tailwind plugins
- **Prettier** - Code formatting
- **TypeScript Strict Mode** - Maximum type safety

### Additional Libraries

- **clsx** - Conditional class names
- **tailwind-merge** - Merge Tailwind classes intelligently

## Project Structure

```
nextjs-dashboard-kit-content-portal/
├── app/                      # Next.js App Router
│   ├── (features)/          # Feature-based routes
│   ├── globals.css          # Global styles & design system
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # Reusable UI components
│   │   ├── layout/         # Layout components
│   │   └── theme-*.tsx     # Theme components
│   ├── features/           # Feature modules
│   │   └── auth/           # Authentication feature
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utilities and helpers
│   ├── store/              # Redux configuration
│   └── types/              # TypeScript types
├── public/                  # Static assets
├── .vscode/                 # VS Code settings
├── ARCHITECTURE.md          # This file
├── DESIGN_SYSTEM.md         # Design system docs
└── README.md                # Project readme
```

## Architecture Patterns

### 1. Folder-by-Feature

We organize code by features rather than technical layers:

```
features/
└── auth/
    ├── components/      # Auth-specific UI
    ├── hooks/          # Auth hooks
    ├── types.ts        # Auth types
    └── index.ts        # Public API
```

**Benefits:**

- Co-located related code
- Easy to find and understand
- Scalable as features grow
- Clear boundaries between features

### 2. Atomic Design for Components

UI components follow atomic design principles:

- **Atoms**: Basic building blocks (Button, Input)
- **Molecules**: Simple component groups (SearchBar, LoginForm)
- **Organisms**: Complex components (Header, Footer)
- **Templates**: Page layouts
- **Pages**: Complete pages

### 3. Custom Hooks Pattern

Extract reusable logic into custom hooks:

```typescript
// Encapsulates auth logic
export function useAuth() {
  const [user, setUser] = useState(null);
  // ... auth logic
  return { user, login, logout };
}
```

### 4. Composition over Inheritance

Build complex UIs through component composition:

```typescript
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

### 5. Type-Safe API Client

Centralized API client with TypeScript:

```typescript
const user = await apiClient.get<User>('/users/1');
// user is typed as User
```

## Design System

Our design system is defined in `app/globals.css` with three layers:

### 1. Base Layer

- CSS variables for theming
- Typography styles
- Focus states
- Reset styles

### 2. Components Layer

- Reusable component classes
- Button variants
- Card styles
- Form elements

### 3. Utilities Layer

- Custom utilities
- Animations
- Scrollbar styles
- Gradient backgrounds

### Theme System

**Features:**

- Light/Dark mode
- System preference detection
- No flash on load
- Persistent preferences

**Implementation:**

```typescript
const { theme, setTheme, toggleTheme } = useTheme();
```

## State Management

### Local State (useState)

Use for:

- Component-specific state
- UI state (modals, dropdowns)
- Form inputs

### Context

Use for:

- Theme state
- Authentication state
- Shared component state

### Redux Toolkit

Use for:

- Global application state
- Complex state logic
- State that needs persistence
- State shared across many components

### Server State (RTK Query)

Use for:

- API data fetching
- Data caching
- Background updates
- Optimistic updates

## Routing & Navigation

### App Router Structure

```
app/
├── (auth)/          # Auth routes
│   ├── login/
│   └── register/
├── (dashboard)/     # Dashboard routes
│   ├── layout.tsx   # Dashboard layout
│   └── page.tsx
└── page.tsx         # Home page
```

### Route Groups

Use `(folder)` syntax for:

- Shared layouts
- Logical grouping
- URL structure

### Navigation

```typescript
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Declarative
<Link href="/dashboard">Dashboard</Link>

// Programmatic
const router = useRouter();
router.push('/dashboard');
```

## API Integration

### API Client

Centralized HTTP client in `src/lib/api-client.ts`:

```typescript
export const apiClient = new ApiClient();

// Usage
const users = await apiClient.get<User[]>('/users');
const user = await apiClient.post<User>('/users', data);
```

### Error Handling

```typescript
try {
  const data = await apiClient.get('/api/data');
} catch (error) {
  if (error instanceof ApiError) {
    console.error(error.status, error.message);
  }
}
```

### RTK Query (Future)

For complex data fetching needs:

- Automatic caching
- Background refetching
- Optimistic updates
- Normalized data

## Type System

### Type Organization

- **Global types**: `src/types/index.ts`
- **Domain types**: `src/types/{domain}.ts`
- **Feature types**: `src/features/{feature}/types.ts`

### Type Patterns

**Utility Types:**

```typescript
type Nullable<T> = T | null;
type Optional<T> = T | undefined;
```

**API Types:**

```typescript
interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
```

**Component Props:**

```typescript
interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}
```

## Testing Strategy

### Unit Tests

- Utility functions
- Custom hooks
- Pure functions

### Component Tests

- UI components
- User interactions
- Accessibility

### Integration Tests

- Feature workflows
- API integration
- State management

### E2E Tests

- Critical user journeys
- Cross-browser testing
- Performance testing

## Performance Optimization

### Code Splitting

```typescript
// Dynamic imports
const DynamicComponent = dynamic(() => import('./Component'));
```

### Memoization

```typescript
const MemoizedComponent = memo(MyComponent);
const cachedValue = useMemo(() => compute(), [deps]);
const cachedCallback = useCallback(() => {}, [deps]);
```

### Image Optimization

```typescript
import Image from 'next/image';
<Image src="/image.jpg" alt="..." width={500} height={300} />
```

### Font Optimization

```typescript
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });
```

## Security

### Authentication

- JWT tokens
- HTTP-only cookies
- Refresh token rotation

### Authorization

- Role-based access control
- Route protection
- API endpoint security

### Data Validation

- Input validation
- Type checking
- Sanitization

### XSS Prevention

- React auto-escaping
- DOMPurify for HTML
- Content Security Policy

### CSRF Protection

- CSRF tokens
- SameSite cookies
- Origin validation

## Deployment

### Build Process

```bash
bun run build  # Production build
bun start      # Start production server
```

### Environment Variables

```env
NEXT_PUBLIC_API_URL=https://api.example.com
NODE_ENV=production
```

### Deployment Platforms

- **Vercel**: Recommended for Next.js
- **Docker**: Containerized deployment
- **Traditional hosting**: Node.js server

### CI/CD Pipeline

1. Lint code
2. Type check
3. Run tests
4. Build production
5. Deploy

## Best Practices

### Code Style

- Use TypeScript strict mode
- Follow ESLint rules
- Format with Prettier
- Write meaningful comments

### Component Guidelines

- Single responsibility
- Prop destructuring
- TypeScript props
- JSDoc comments

### Performance

- Lazy load components
- Optimize images
- Minimize bundle size
- Use production build

### Accessibility

- Semantic HTML
- ARIA attributes
- Keyboard navigation
- Screen reader support

### Git Workflow

- Feature branches
- Conventional commits
- Pull request reviews
- CI checks before merge

## Future Enhancements

- [ ] Add comprehensive test suite
- [ ] Implement RTK Query for data fetching
- [ ] Add internationalization (i18n)
- [ ] Implement analytics
- [ ] Add error boundary
- [ ] Performance monitoring
- [ ] PWA support
- [ ] Add Storybook for components

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

---

Last Updated: 2025-10-14
