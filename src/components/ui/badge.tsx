import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'error'
    | 'outline';
  children: ReactNode;
}

/**
 * Badge Component
 * A small labeled status indicator
 *
 * @example
 * <Badge variant="success">Active</Badge>
 */
export function Badge({
  variant = 'primary',
  className,
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    success: 'badge-success',
    warning: 'badge-warning',
    error: 'badge-error',
    outline: 'badge-outline',
  };

  return (
    <span className={cn('badge', variantStyles[variant], className)} {...props}>
      {children}
    </span>
  );
}
