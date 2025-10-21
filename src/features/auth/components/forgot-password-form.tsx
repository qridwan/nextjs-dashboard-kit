/**
 * Forgot Password Form Component
 */

'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { useForgotPasswordMutation } from '../api';
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from '../validation';

export function ForgotPasswordForm() {
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      setServerError('');
      await forgotPassword(data).unwrap();
      setSuccess(true);
    } catch (error: any) {
      const message =
        error?.data?.error?.message ||
        error?.data?.message ||
        'Failed to send reset email. Please try again.';
      setServerError(message);
    }
  };

  if (success) {
    return (
      <div className="space-y-4">
        <div className="rounded-md bg-success/10 p-4 text-sm text-success">
          <h3 className="mb-2 font-semibold">Check your email</h3>
          <p>
            We&apos;ve sent a password reset link to your email address. Please
            check your inbox and follow the instructions.
          </p>
        </div>

        <Link
          href="/auth/login"
          className="block text-center text-sm text-primary hover:underline"
        >
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Enter your email address and we&apos;ll send you a link to reset your
        password.
      </p>

      <div>
        <Input
          {...register('email')}
          type="email"
          label="Email"
          placeholder="john@example.com"
          error={errors.email?.message}
          disabled={isLoading}
          autoComplete="email"
        />
      </div>

      {serverError && (
        <div className="rounded-md bg-error/10 p-3 text-sm text-error">
          {serverError}
        </div>
      )}

      <Button type="submit" className="w-full" isLoading={isLoading}>
        {isLoading ? 'Sending...' : 'Send reset link'}
      </Button>

      <Link
        href="/auth/login"
        className="block text-center text-sm text-primary hover:underline"
      >
        Back to login
      </Link>
    </form>
  );
}
