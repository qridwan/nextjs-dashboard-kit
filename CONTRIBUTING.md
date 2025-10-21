# Contributing to nextjs-dashboard-kit

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## 🚀 Getting Started

### Prerequisites

- **Bun** >= 1.0 (or Node.js >= 18)
- **Git**
- **VS Code** (recommended)

### Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/nextjs-dashboard-kit-content-portal.git
   cd nextjs-dashboard-kit-content-portal
   ```
3. Install dependencies:
   ```bash
   bun install
   ```
4. Copy environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
5. Start development server:
   ```bash
   bun dev
   ```

## 📝 Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

Branch naming conventions:

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `test/` - Adding tests
- `chore/` - Maintenance tasks

### 2. Make Your Changes

- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Update documentation as needed

### 3. Run Checks

Before committing, ensure all checks pass:

```bash
# Type checking
bun run type-check

# Linting
bun run lint

# Format checking
bun run format:check

# Run all checks
bun run validate
```

### 4. Commit Your Changes

We use **Husky** and **lint-staged** for pre-commit checks.

```bash
git add .
git commit -m "feat: add amazing feature"
```

The pre-commit hook will automatically:

- ✅ Run ESLint and fix issues
- ✅ Format code with Prettier
- ✅ Run TypeScript type checking

#### Commit Message Convention

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `perf:` - Performance improvements
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks
- `ci:` - CI/CD changes

**Examples:**

```bash
git commit -m "feat(auth): add password reset functionality"
git commit -m "fix(ui): correct button hover state"
git commit -m "docs: update API documentation"
```

### 5. Push and Create PR

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## 🧪 Testing Guidelines

### Writing Tests

```typescript
// Example test structure
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

### Running Tests

```bash
# Run all tests
bun test

# Run tests in watch mode
bun test --watch

# Run tests with coverage
bun test --coverage
```

## 📋 Code Standards

### TypeScript

- Use strict mode
- Avoid `any` type
- Provide proper type annotations
- Use type inference when obvious

```typescript
// ✅ Good
function calculateTotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// ❌ Bad
function calculateTotal(items: any): any {
  return items.reduce((sum: any, item: any) => sum + item.price, 0);
}
```

### Component Structure

```typescript
// 1. Imports (grouped and sorted)
import type { ReactNode } from 'react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// 2. Types/Interfaces
interface Props {
  children: ReactNode;
  className?: string;
}

// 3. Component
export function MyComponent({ children, className }: Props) {
  const [state, setState] = useState();

  return (
    <div className={cn('base-class', className)}>
      {children}
    </div>
  );
}
```

### Naming Conventions

- **Components**: PascalCase (`UserProfile.tsx`)
- **Hooks**: camelCase with `use` prefix (`useAuth.ts`)
- **Utilities**: camelCase (`formatDate.ts`)
- **Types**: PascalCase (`User`, `ApiResponse`)
- **Constants**: UPPER_SNAKE_CASE (`API_URL`, `MAX_RETRIES`)

### File Organization

```
feature/
├── components/        # Feature-specific components
├── hooks/            # Feature-specific hooks
├── types.ts          # Type definitions
├── api.ts            # API endpoints
├── slice.ts          # Redux slice
├── validation.ts     # Zod schemas
├── utils.ts          # Utility functions
├── index.ts          # Public exports
└── README.md         # Documentation
```

## 🎨 UI/UX Guidelines

### Accessibility

- Use semantic HTML
- Provide proper ARIA labels
- Ensure keyboard navigation works
- Maintain color contrast ratios (WCAG AA)
- Test with screen readers

```typescript
// ✅ Good
<button
  aria-label="Close dialog"
  onClick={handleClose}
>
  <CloseIcon />
</button>

// ❌ Bad
<div onClick={handleClose}>
  <CloseIcon />
</div>
```

### Responsive Design

- Mobile-first approach
- Use Tailwind breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Test on multiple screen sizes

```typescript
// ✅ Good
<div className="w-full md:w-1/2 lg:w-1/3">
  Content
</div>
```

### Performance

- Lazy load components when appropriate
- Optimize images (use Next.js Image component)
- Minimize bundle size
- Use memoization when needed

```typescript
// ✅ Good
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
});
```

## 🐛 Bug Reports

### Before Submitting

1. Check existing issues
2. Verify it's reproducible
3. Test on latest version

### Bug Report Template

```markdown
**Describe the bug**
A clear description of the bug.

**To Reproduce**
Steps to reproduce:

1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**

- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Version: [e.g., 0.1.0]

**Additional context**
Any other relevant information.
```

## 💡 Feature Requests

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
A clear description of the problem.

**Describe the solution**
A clear description of what you want.

**Describe alternatives**
Alternative solutions you've considered.

**Additional context**
Mockups, examples, etc.
```

## 📖 Documentation

### When to Update Docs

- Adding new features
- Changing public APIs
- Modifying configuration
- Updating dependencies

### Documentation Standards

- Use clear, concise language
- Include code examples
- Add screenshots when helpful
- Keep README.md updated

## 🔍 Code Review Process

### For Contributors

- Respond to feedback promptly
- Make requested changes
- Keep PR focused and small
- Update PR description if scope changes

### For Reviewers

- Be respectful and constructive
- Focus on code, not the person
- Explain reasoning for suggestions
- Approve when ready

## 📦 Release Process

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create release tag
4. Publish to npm (if applicable)

## 🙏 Recognition

Contributors will be:

- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation

## 📫 Communication

- **GitHub Issues** - Bug reports and feature requests
- **GitHub Discussions** - Questions and ideas
- **Pull Requests** - Code contributions

## 📜 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone.

### Our Standards

**Positive behavior:**

- Using welcoming language
- Being respectful of differing viewpoints
- Accepting constructive criticism
- Focusing on what's best for the community

**Unacceptable behavior:**

- Trolling or insulting comments
- Public or private harassment
- Publishing others' private information
- Other unprofessional conduct

### Enforcement

Instances of abusive behavior may be reported to the project team. All complaints will be reviewed and investigated.

## ❓ Questions?

- Check [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- Read [ARCHITECTURE.md](./ARCHITECTURE.md)
- Open a [GitHub Discussion](https://github.com/yourusername/nextjs-dashboard-kit-content-portal/discussions)

---

Thank you for contributing to nextjs-dashboard-kit! 🎉
