/**
 * Authentication Page
 * Main auth page with login and register forms
 */

'use client';

import { useState } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { DevHelper } from '@/components/dev-helper';
import { LoginForm, RegisterForm } from '@/features/auth/components';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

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

      {/* Auth Content */}
      <main className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-8">
        <div className="w-full max-w-md">
          {/* Auth Card */}
          <div className="card">
            <div className="card-header text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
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
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h2 className="card-title text-2xl">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="card-description">
                {isLogin
                  ? 'Sign in to your account to continue'
                  : 'Sign up for a new account to get started'}
              </p>
            </div>

            <div className="card-content">
              {/* Auth Forms */}
              {isLogin ? <LoginForm /> : <RegisterForm />}

              {/* Toggle between login/register */}
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-primary hover:underline"
                >
                  {isLogin
                    ? "Don't have an account? Sign up"
                    : 'Already have an account? Sign in'}
                </button>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>
              By continuing, you agree to our{' '}
              <a href="#" className="text-primary hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-primary hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* Development Helper */}
      <DevHelper />
    </div>
  );
}
