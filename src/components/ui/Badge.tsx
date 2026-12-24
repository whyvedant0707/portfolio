'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?:
    | 'default'
    | 'primary'
    | 'accent'
    | 'success'
    | 'emerald'
    | 'warning'
    | 'amber'
    | 'error'
    | 'gray';
  size?: 'sm' | 'md';
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variants = {
      default:
        'bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-white/[0.05] dark:text-slate-300 dark:border-white/[0.08]',
      gray:
        'bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-white/[0.05] dark:text-slate-300 dark:border-white/[0.08]',
      primary:
        'bg-primary-500/10 text-primary-700 border border-primary-500/20 dark:bg-primary-500/15 dark:text-primary-300 dark:border-primary-400/25',
      accent:
        'bg-accent-500/10 text-accent-700 border border-accent-500/20 dark:bg-accent-500/15 dark:text-accent-300 dark:border-accent-400/25',
      success:
        'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25',
      emerald:
        'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25',
      warning:
        'bg-amber-500/10 text-amber-700 border border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25',
      amber:
        'bg-amber-500/10 text-amber-700 border border-amber-500/20 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25',
      error:
        'bg-rose-500/10 text-rose-700 border border-rose-500/20 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-[11px]',
      md: 'px-2.5 py-0.5 text-xs',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full font-medium leading-tight whitespace-nowrap',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
