# nextjs-dashboard-kit Design System Documentation

## Overview

The nextjs-dashboard-kit features a comprehensive design system built with Tailwind CSS 4, providing a consistent and professional user experience with full light/dark mode support.

## 🎨 Brand Colors

### Primary Colors

- **Primary**: `hsl(221, 83%, 53%)` (Light) / `hsl(217, 91%, 60%)` (Dark)
  - Vibrant blue representing trust and professionalism
  - Used for primary actions and key UI elements

- **Secondary**: `hsl(262, 83%, 58%)` (Light) / `hsl(262, 80%, 65%)` (Dark)
  - Purple/violet accent color
  - Used for secondary actions and highlights

- **Accent**: `hsl(174, 62%, 47%)` (Light) / `hsl(174, 55%, 52%)` (Dark)
  - Teal accent color
  - Used for special highlights and interactive elements

### Semantic Colors

- **Success**: `hsl(142, 76%, 36%)` - Green for success states
- **Warning**: `hsl(38, 92%, 50%)` - Orange for warnings
- **Error**: `hsl(0, 84%, 60%)` - Red for errors
- **Info**: `hsl(199, 89%, 48%)` - Blue for informational messages

### Neutral Colors

- **Background**: White (light) / Dark slate (dark)
- **Foreground**: Dark text (light) / Light text (dark)
- **Muted**: Subtle background colors
- **Border**: Subtle borders and dividers

## 🎭 Theme System

### Theme Modes

1. **Light Mode**: Clean, bright interface with excellent readability
2. **Dark Mode**: Reduced eye strain with carefully calibrated colors
3. **System**: Automatically follows system preferences

### Usage

```tsx
import { useTheme } from '@/hooks/use-theme';

function MyComponent() {
  const { theme, setTheme, toggleTheme, resolvedTheme } = useTheme();

  // Change theme
  setTheme('dark');

  // Toggle between light/dark
  toggleTheme();

  // Get current resolved theme
  console.log(resolvedTheme); // 'light' or 'dark'
}
```

### Theme Components

- **ThemeToggle**: Full toggle with light/dark/system options
- **SimpleThemeToggle**: Simple light/dark toggle
- **ThemeSelect**: Dropdown selector for theme mode

## 📐 Component Library

### Buttons

```tsx
// Primary button
<button className="btn btn-primary btn-md">Click me</button>

// Secondary button
<button className="btn btn-secondary btn-md">Click me</button>

// Outline button
<button className="btn btn-outline btn-md">Click me</button>

// Ghost button
<button className="btn btn-ghost btn-md">Click me</button>

// Sizes
<button className="btn btn-primary btn-sm">Small</button>
<button className="btn btn-primary btn-md">Medium</button>
<button className="btn btn-primary btn-lg">Large</button>
<button className="btn btn-primary btn-icon">Icon</button>
```

### Cards

```tsx
<div className="card">
  <div className="card-header">
    <h3 className="card-title">Card Title</h3>
    <p className="card-description">Card description text</p>
  </div>
  <div className="card-content">Card content goes here</div>
  <div className="card-footer">Footer content</div>
</div>
```

### Inputs

```tsx
<input type="text" className="input" placeholder="Enter text..." />
```

### Badges

```tsx
<span className="badge badge-primary">Primary</span>
<span className="badge badge-secondary">Secondary</span>
<span className="badge badge-success">Success</span>
<span className="badge badge-warning">Warning</span>
<span className="badge badge-error">Error</span>
<span className="badge badge-outline">Outline</span>
```

## 🎯 Utility Classes

### Gradients

```tsx
<div className="bg-gradient-primary">Primary gradient</div>
<div className="bg-gradient-accent">Accent gradient</div>
```

### Glassmorphism

```tsx
<div className="glass">Glass effect</div>
```

### Scrollbars

```tsx
<div className="scrollbar-thin">Custom scrollbar</div>
```

### Animations

```tsx
<div className="animate-fade-in">Fade in</div>
<div className="animate-slide-in">Slide in</div>
```

## 📝 Typography

### Headings

All headings use the `font-semibold` weight and have responsive sizing:

- `h1`: 2.25rem (36px) → 3rem (48px)
- `h2`: 1.875rem (30px) → 2.25rem (36px)
- `h3`: 1.5rem (24px) → 1.875rem (30px)
- `h4`: 1.25rem (20px) → 1.5rem (24px)
- `h5`: 1.125rem (18px) → 1.25rem (20px)
- `h6`: 1rem (16px) → 1.125rem (18px)

### Font Families

- **Sans**: Inter (default)
- **Mono**: JetBrains Mono (code)

### Usage

```tsx
<h1>Main Heading</h1>
<h2>Section Heading</h2>
<p className="text-muted-foreground">Muted text</p>
<code className="font-mono">Code text</code>
```

## 🔧 CSS Variables

All colors are defined as CSS variables for easy theming:

```css
/* Light mode */
--primary: 221 83% 53%;
--secondary: 262 83% 58%;
--accent: 174 62% 47%;

/* Use in Tailwind */
bg-primary
text-primary
border-primary
```

## 📦 File Structure

```
src/
├── components/
│   ├── theme-provider.tsx    # Theme initialization
│   ├── theme-toggle.tsx       # Theme toggle components
│   └── index.ts               # Component exports
├── hooks/
│   ├── use-theme.ts           # Theme management hook
│   └── index.ts
├── lib/
│   ├── theme-config.ts        # Theme configuration
│   ├── theme-utils.ts         # Theme utilities
│   ├── utils.ts               # General utilities
│   └── index.ts
└── types/
    ├── theme.ts               # Theme types
    └── index.ts               # General types
```

## 🚀 Getting Started

### Installation

The design system is already integrated. Just import and use:

```tsx
import { ThemeToggle } from '@/components/theme-toggle';
import { useTheme } from '@/hooks/use-theme';
import { cn } from '@/lib/utils';

function App() {
  return (
    <div>
      <ThemeToggle />
      {/* Your content */}
    </div>
  );
}
```

### Customization

To customize colors, edit `app/globals.css`:

```css
:root {
  --primary: 221 83% 53%; /* Change primary color */
  --secondary: 262 83% 58%; /* Change secondary color */
  /* ... */
}
```

## 🎨 Theme Presets

The system includes three built-in theme presets:

1. **nextjs-dashboard-kit** (Default): Professional blue/purple/teal palette
2. **Ocean**: Deep blue ocean-inspired theme
3. **Sunset**: Warm sunset-inspired theme

Access presets in `src/lib/theme-config.ts`.

## ♿ Accessibility

- All components support keyboard navigation
- Focus states are clearly visible
- Color contrast meets WCAG AA standards
- Dark mode reduces eye strain
- Semantic HTML throughout

## 📱 Responsive Design

All components are fully responsive with mobile-first design:

- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Container max-width: 1280px
- Responsive typography scales automatically

## 🧪 Testing

Components are designed to be easily testable with proper aria labels and data-testid attributes.

```tsx
<button
  data-testid="theme-toggle"
  aria-label="Toggle theme"
  className="btn btn-primary"
>
  Toggle
</button>
```

## 📚 Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

Built with ❤️ by the nextjs-dashboard-kit team
