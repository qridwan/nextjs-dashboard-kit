'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuth } from '@/features/auth';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.push('/dashboard');
      } else {
        router.push('/auth');
      }
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Show nothing while redirecting
  return null;
}

function HomeContent() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary"></div>
            <h1 className="text-xl font-bold text-foreground">
              nextjs-dashboard-kit Portal
            </h1>
          </div>
          <nav className="flex items-center gap-4">
            <ThemeToggle />
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-sm">
            <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-success"></span>
            <span className="text-muted-foreground">
              Design System Initialized
            </span>
          </div>

          <h1 className="mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Welcome to nextjs-dashboard-kit
          </h1>

          <p className="mb-8 text-lg text-muted-foreground">
            A modern, scalable content portal built with Next.js 15, TypeScript,
            Tailwind CSS 4, and Redux Toolkit. Features a comprehensive design
            system with light/dark mode support.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="btn btn-primary btn-lg">Get Started</button>
            <button className="btn btn-outline btn-lg">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container py-12">
        <h2 className="mb-8 text-center">Design System Features</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Feature Card 1 */}
          <div className="card">
            <div className="card-header">
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="card-title text-xl">Tailwind CSS 4</h3>
              <p className="card-description">
                Latest Tailwind with custom design tokens and utility classes
              </p>
            </div>
          </div>

          {/* Feature Card 2 */}
          <div className="card">
            <div className="card-header">
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              </div>
              <h3 className="card-title text-xl">Dark Mode</h3>
              <p className="card-description">
                Seamless light/dark mode with system preference support
              </p>
            </div>
          </div>

          {/* Feature Card 3 */}
          <div className="card">
            <div className="card-header">
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <h3 className="card-title text-xl">TypeScript</h3>
              <p className="card-description">
                Full type safety with strict mode enabled throughout
              </p>
            </div>
          </div>

          {/* Feature Card 4 */}
          <div className="card">
            <div className="card-header">
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-success/10 text-success">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"
                  />
                </svg>
              </div>
              <h3 className="card-title text-xl">Redux Toolkit</h3>
              <p className="card-description">
                State management with RTK Query for API calls
              </p>
            </div>
          </div>

          {/* Feature Card 5 */}
          <div className="card">
            <div className="card-header">
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="card-title text-xl">Best Practices</h3>
              <p className="card-description">
                ESLint, Prettier, and strict TypeScript configuration
              </p>
            </div>
          </div>

          {/* Feature Card 6 */}
          <div className="card">
            <div className="card-header">
              <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-info/10 text-info">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="card-title text-xl">Performance</h3>
              <p className="card-description">
                Optimized with Next.js 15 App Router and Turbopack
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Color Palette */}
      <section className="container py-12">
        <h2 className="mb-8 text-center">Brand Colors</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 h-16 rounded-md bg-primary"></div>
            <h4 className="mb-1 font-semibold">Primary</h4>
            <p className="text-sm text-muted-foreground">Brand primary color</p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 h-16 rounded-md bg-secondary"></div>
            <h4 className="mb-1 font-semibold">Secondary</h4>
            <p className="text-sm text-muted-foreground">
              Secondary accent color
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 h-16 rounded-md bg-accent"></div>
            <h4 className="mb-1 font-semibold">Accent</h4>
            <p className="text-sm text-muted-foreground">Accent color</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 h-12 rounded-md bg-success"></div>
            <h5 className="text-sm font-semibold">Success</h5>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 h-12 rounded-md bg-warning"></div>
            <h5 className="text-sm font-semibold">Warning</h5>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 h-12 rounded-md bg-error"></div>
            <h5 className="text-sm font-semibold">Error</h5>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 h-12 rounded-md bg-info"></div>
            <h5 className="text-sm font-semibold">Info</h5>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 nextjs-dashboard-kit. Built with Next.js & TypeScript.</p>
        </div>
      </footer>
    </div>
  );
}
