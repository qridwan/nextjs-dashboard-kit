# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial project setup with Next.js 15.5
- TypeScript strict mode configuration
- Tailwind CSS 4 with custom design system
- Redux Toolkit with RTK Query integration
- Complete authentication system with:
  - Login/Register forms with validation
  - Password reset flow
  - JWT token management
  - Redux state management
- React Hook Form + Zod validation
- Axios HTTP client with interceptors
- Mock API system for development
- Environment configuration loader
- Husky pre-commit hooks
- lint-staged for code quality
- GitHub Actions CI/CD workflow
- Comprehensive folder-by-feature architecture
- Custom UI component library:
  - Button, Input, Card, Badge
  - Header, Footer layouts
  - Theme toggle (light/dark mode)
- Custom hooks:
  - useAuth for authentication
  - useTheme for theme management
  - useLocalStorage for state persistence
  - useMediaQuery for responsive design
- Utility functions and helpers
- Path aliases for clean imports
- VS Code workspace settings
- Comprehensive documentation:
  - README.md
  - SETUP_GUIDE.md
  - ARCHITECTURE.md
  - DESIGN_SYSTEM.md
  - API_SETUP.md
  - CONTRIBUTING.md

### Developer Experience

- ESLint with TypeScript, Prettier, and Tailwind plugins
- Auto-format on save
- Import sorting and organization
- Pre-commit hooks for linting and type checking
- Hot reload with Turbopack
- Mock API toggle for development

### Security

- Secure token storage
- Automatic token refresh
- Password complexity requirements
- Form validation (client-side)

## [0.1.0] - 2025-10-14

### Added

- Initial release
- Basic project structure
- Authentication system
- Design system
- API integration
- Documentation

---

## Version History

- **[Unreleased]** - Current development
- **[0.1.0]** - 2025-10-14 - Initial release
