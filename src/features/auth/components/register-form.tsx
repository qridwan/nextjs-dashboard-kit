/**
 * Register Form Component
 * Registration form with React Hook Form and Zod validation
 */

'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { useAuth } from '../hooks/use-auth';
import { registerSchema, type RegisterFormData } from '../validation';

export function RegisterForm() {
  const router = useRouter();
  const { register: registerUser, isRegistering } = useAuth();
  const [serverError, setServerError] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setServerError('');
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      router.push('/dashboard');
    } catch (error: any) {
      const message =
        error?.data?.error?.message ||
        error?.data?.message ||
        'Registration failed. Please try again.';
      setServerError(message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input
          {...register('name')}
          type="text"
          label="Full Name"
          placeholder="John Doe"
          error={errors.name?.message}
          disabled={isRegistering}
          autoComplete="name"
        />
      </div>

      <div>
        <Input
          {...register('email')}
          type="email"
          label="Email"
          placeholder="john@example.com"
          error={errors.email?.message}
          disabled={isRegistering}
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
          disabled={isRegistering}
          autoComplete="new-password"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Must contain at least 8 characters, one uppercase, one lowercase, and
          one number
        </p>
      </div>

      <div>
        <Input
          {...register('confirmPassword')}
          type="password"
          label="Confirm Password"
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          disabled={isRegistering}
          autoComplete="new-password"
        />
      </div>

      <div>
        <label className="flex items-start gap-2">
          <input
            {...register('acceptTerms')}
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-input text-primary focus:ring-2 focus:ring-ring focus:ring-offset-2"
            disabled={isRegistering}
          />
          <span className="text-sm text-muted-foreground">
            I accept the{' '}
            <Link href="/terms" className="text-primary hover:underline">
              Terms and Conditions
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </span>
        </label>
        {errors.acceptTerms && (
          <p className="mt-1 text-sm text-error">
            {errors.acceptTerms.message}
          </p>
        )}
      </div>

      {serverError && (
        <div className="rounded-md bg-error/10 p-3 text-sm text-error">
          {serverError}
        </div>
      )}

      <Button type="submit" className="w-full" isLoading={isRegistering}>
        {isRegistering ? 'Creating account...' : 'Create account'}
      </Button>
    </form>
  );
}
