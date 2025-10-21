/**
 * Login Form Component
 * Form with React Hook Form and Zod validation
 */

'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Resolver, useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { useAuth } from '../hooks/use-auth';
import { loginSchema, type LoginFormData } from '../validation';

export function LoginForm() {
  const router = useRouter();
  const { login, isLoggingIn, isAuthenticated } = useAuth();
  const [serverError, setServerError] = useState<string>('');

  // Redirect when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema) as Resolver<LoginFormData>,
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setServerError('');
      const response = await login(data);
      console.log('Login response:', response);
      // Redirect will be handled by useEffect when isAuthenticated becomes true
    } catch (error: any) {
      const message =
        error?.data?.error?.message ||
        error?.data?.message ||
        'Invalid email or password';
      setServerError(message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input
          {...register('email')}
          type="email"
          label="Email"
          placeholder="john@example.com"
          error={errors.email?.message}
          disabled={isLoggingIn}
          autoComplete="email"
        />
      </div>

      <div>
        <Input
          {...register('password')}
          type="password"
          label="Password"
          placeholder="••••••••"
          error={errors.password?.message}
          disabled={isLoggingIn}
          autoComplete="current-password"
        />
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2">
          <input
            {...register('rememberMe')}
            type="checkbox"
            className="h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring focus:ring-offset-2"
            disabled={isLoggingIn}
          />
          <span className="text-sm text-muted-foreground">Remember me</span>
        </label>

        <Link
          href="/auth/forgot-password"
          className="text-sm text-primary hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      {serverError && (
        <div className="rounded-md bg-error/10 p-3 text-sm text-error">
          {serverError}
        </div>
      )}

      <Button type="submit" className="w-full" isLoading={isLoggingIn}>
        {isLoggingIn ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  );
}
