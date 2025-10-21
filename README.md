# nextjs-dashboard-kit

A modern, full-featured content management portal built with Next.js, featuring complete authentication, dashboard layout, and mock API capabilities for rapid development.

## ✨ Features

- 🔐 **Complete Authentication System** - Login, register, logout with JWT tokens
- 🎭 **Mock API Integration** - Development-ready with mock data and responses
- 📱 **Responsive Dashboard Layout** - Header, sidebar, and content areas
- 🛡️ **Route Protection** - Middleware and client-side guards
- 🎨 **Modern UI Components** - Built with Tailwind CSS and custom components
- 🔄 **State Management** - Redux Toolkit with RTK Query
- 🌙 **Dark/Light Theme** - Theme toggle with system preference detection
- 📊 **Dashboard Analytics** - Stats cards and activity feeds
- 🚀 **Development Tools** - Hot reload, debugging, and dev helpers

## Tech Stack

- **Next.js 15.5.5** - React framework with App Router
- **React 19** - UI library with hooks and modern patterns
- **TypeScript 5** - Type-safe JavaScript with strict mode enabled
- **Tailwind CSS 4** - Utility-first CSS framework
- **Redux Toolkit 2.9** - State management with RTK Query support
- **Axios** - HTTP client with mock adapter integration
- **React Hook Form** - Form handling with Zod validation
- **ESLint** - Code linting with Next.js rules
- **Prettier** - Code formatting
- **Bun** - Fast JavaScript runtime and package manager

## Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd nextjs-dashboard-kit-content-portal
bun install
```

### 2. Environment Setup

```bash
# Copy environment template
cp ENVIRONMENT_CONFIG.md .env.local

# Or run the setup script
powershell -ExecutionPolicy Bypass -File setup-env.ps1
```

### 3. Start Development

```bash
bun dev
```

### 4. Access the Application

- **Home**: [http://localhost:3000](http://localhost:3000) → Redirects to auth
- **Login**: [http://localhost:3000/auth](http://localhost:3000/auth)
- **Dashboard**: [http://localhost:3000/dashboard](http://localhost:3000/dashboard) (after login)

### 5. Demo Credentials

- **Email**: `demo@example.com`
- **Password**: `password`

## Development Workflow

### Available Scripts

- `bun dev` - Start development server with Turbopack
- `bun run build` - Build production application
- `bun start` - Start production server
- `bun run lint` - Run ESLint
- `bun run format` - Format code with Prettier
- `bun run format:check` - Check code formatting without making changes

### Development Features

#### 🎭 **Mock API Mode**

- **Instant Setup** - No backend required
- **Realistic Data** - Complete user profiles and responses
- **Easy Testing** - Demo credentials ready to use
- **Toggle Support** - Switch between mock and real APIs

#### 🛠️ **Development Tools**

- **DevHelper** - Debug panel with API status
- **Hot Reload** - Instant updates with Turbopack
- **Type Safety** - Full TypeScript support
- **Code Formatting** - Automatic Prettier integration

#### 🔧 **Customization**

- **Theme System** - Dark/light mode support
- **Component Library** - Reusable UI components
- **Layout System** - Flexible dashboard structure
- **Route Protection** - Configurable auth guards

## Project Structure

```
nextjs-dashboard-kit-content-portal/
├── app/                          # Next.js App Router directory
│   ├── auth/                     # Authentication pages
│   │   └── page.tsx             # Login/Register page
│   ├── dashboard/                # Protected dashboard pages
│   │   └── page.tsx             # Main dashboard
│   ├── layout.tsx               # Root layout with auth initialization
│   ├── page.tsx                 # Home page with redirects
│   └── globals.css              # Global styles
├── src/                          # Source code directory
│   ├── components/               # Reusable UI components
│   │   ├── dashboard/           # Dashboard layout components
│   │   │   ├── dashboard-layout.tsx
│   │   │   ├── dashboard-header.tsx
│   │   │   ├── dashboard-sidebar.tsx
│   │   │   └── dashboard-content.tsx
│   │   ├── ui/                  # Base UI components
│   │   ├── auth-guard.tsx       # Route protection component
│   │   ├── auth-initializer.tsx # Auth state initialization
│   │   └── dev-helper.tsx       # Development utilities
│   ├── features/                # Feature-based modules
│   │   └── auth/               # Authentication feature
│   │       ├── api.ts          # RTK Query endpoints
│   │       ├── components/     # Auth-specific components
│   │       ├── hooks/          # Custom auth hooks
│   │       ├── slice.ts        # Redux auth slice
│   │       └── types.ts        # Auth type definitions
│   ├── lib/                     # Utility libraries
│   │   ├── api/                # API configuration
│   │   │   ├── config.ts       # API settings
│   │   │   ├── mock-adapter.ts # Mock API setup
│   │   │   ├── mock-handlers.ts # Mock response handlers
│   │   │   ├── rtk-query.ts    # RTK Query configuration
│   │   │   └── token-manager.ts # JWT token management
│   │   └── store/              # Redux store configuration
│   └── hooks/                  # Custom React hooks
├── middleware.ts                # Next.js middleware for route protection
├── .env.local                  # Environment variables (create from template)
├── .prettierrc.json           # Prettier configuration
├── .prettierignore            # Prettier ignore patterns
├── eslint.config.mjs          # ESLint configuration
├── next.config.ts             # Next.js configuration
├── postcss.config.mjs         # PostCSS configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration (strict mode)
└── package.json               # Dependencies and scripts
```

## Configuration

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Application Environment
NODE_ENV=development

# API Configuration
NEXT_PUBLIC_API_MODE=mock
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_USE_MOCK_API=true

# Authentication
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret-key-here
NEXT_PUBLIC_JWT_EXPIRES_IN=3600

# Development Settings
NEXT_PUBLIC_DEBUG=true
NEXT_PUBLIC_VERBOSE_LOGGING=true

# Demo Credentials
NEXT_PUBLIC_DEMO_EMAIL=demo@example.com
NEXT_PUBLIC_DEMO_PASSWORD=password
```

### Authentication System

The portal includes a complete authentication system with:

#### 🔐 **Features**

- **JWT Token Management** - Access and refresh tokens with automatic renewal
- **Route Protection** - Middleware and client-side guards
- **Mock Authentication** - Development-ready with demo credentials
- **Form Validation** - React Hook Form with Zod schemas
- **State Management** - Redux Toolkit for auth state

#### 🎭 **Mock API Mode**

- **Demo Credentials**: `demo@example.com` / `password`
- **Instant Authentication** - No backend required
- **Realistic Responses** - Complete user data and tokens
- **Development Tools** - Debug helpers and API testing

#### 🛡️ **Route Protection**

- **Middleware** - Server-side route protection
- **AuthGuard** - Client-side component protection
- **Automatic Redirects** - Seamless user experience

### Dashboard Layout

The dashboard features a modern, responsive layout:

#### 📱 **Components**

- **DashboardHeader** - Top navigation with user menu
- **DashboardSidebar** - Left navigation with menu items
- **DashboardContent** - Main content area
- **DashboardLayout** - Layout wrapper and state management

#### 🎨 **Features**

- **Responsive Design** - Mobile-first with desktop optimization
- **Theme Support** - Dark/light mode with system preference
- **Navigation** - Active state highlighting and smooth transitions
- **User Menu** - Profile, settings, and logout options

### TypeScript

TypeScript is configured with **strict mode enabled** in `tsconfig.json`. Path aliases are set up with `@/*` mapping to the root directory.

### Redux Toolkit & API Integration

**Redux Toolkit** with **RTK Query** is fully configured and integrated with Axios for comprehensive API management.

#### ✅ Authentication Hooks (Recommended)

```typescript
import { useAuth } from '@/features/auth';

function LoginForm() {
  const { login, isLoggingIn, isAuthenticated } = useAuth();

  const handleLogin = async (credentials) => {
    await login(credentials);
    // Automatic redirect handled by auth system
  };

  return <div>{/* Your UI */}</div>;
}
```

#### ✅ Mock API Integration

```typescript
// Automatic mock bypass when NEXT_PUBLIC_USE_MOCK_API=true
const { login } = useAuth();

// Uses mock data with demo credentials
await login({ email: 'demo@example.com', password: 'password' });
```

#### ✅ API Features

- **Environment-based** - Toggle between mock and real APIs
- **Mock data included** - Complete user data and responses
- **No backend required** - Start building immediately
- **Token management** - Automatic JWT handling
- **Route protection** - Middleware and guards integrated

### Prettier

Prettier is configured with the following settings:

- Single quotes
- Semicolons enabled
- 2-space indentation
- 80 character line width
- LF line endings

Code is automatically formatted when you run `bun run format`.

### ESLint

ESLint is configured to work with:

- Next.js best practices
- TypeScript
- Prettier integration

## Learn More

To learn more about the technologies and patterns used:

### Core Technologies

- [Next.js Documentation](https://nextjs.org/docs) - App Router, middleware, and deployment
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/) - State management and RTK Query
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Utility-first styling
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - Type safety and strict mode
- [Bun Documentation](https://bun.sh/docs) - Fast runtime and package manager

### Authentication & Security

- [Next.js Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware) - Route protection
- [JWT Best Practices](https://auth0.com/blog/a-look-at-the-latest-draft-for-jwt-bcp/) - Token management
- [React Hook Form](https://react-hook-form.com/) - Form handling and validation
- [Zod Validation](https://zod.dev/) - Schema validation

### UI & Styling

- [Tailwind CSS Components](https://tailwindcss.com/docs/components) - Component patterns
- [CSS Grid & Flexbox](https://css-tricks.com/snippets/css/complete-guide-grid/) - Layout techniques
- [Responsive Design](https://web.dev/responsive-web-design-basics/) - Mobile-first approach

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
