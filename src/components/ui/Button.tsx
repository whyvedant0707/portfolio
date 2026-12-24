'use client';

import * as React from 'react';
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'ghost'
    | 'default'
    | 'accent'
    | 'success'
    | 'warning'
    | 'error';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary:
        'bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-500/20 focus-visible:ring-primary-500 dark:bg-primary-500 dark:text-slate-950 dark:hover:bg-primary-400',
      secondary:
        'bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-500 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/[0.1] dark:border dark:border-white/[0.08]',
      outline:
        'border border-slate-300 text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-500 dark:border-white/[0.12] dark:text-slate-200 dark:hover:bg-white/[0.06]',
      ghost:
        'text-slate-700 hover:bg-slate-100 focus-visible:ring-primary-500 dark:text-slate-300 dark:hover:bg-white/[0.06]',
      default:
        'bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-500 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/[0.1]',
      accent:
        'bg-accent-600 text-white hover:bg-accent-500 focus-visible:ring-accent-500 dark:bg-accent-500 dark:text-slate-950 dark:hover:bg-accent-400',
      success:
        'bg-emerald-600 text-white hover:bg-emerald-500 focus-visible:ring-emerald-500',
      warning:
        'bg-amber-500 text-slate-950 hover:bg-amber-400 focus-visible:ring-amber-500',
      error:
        'bg-rose-600 text-white hover:bg-rose-500 focus-visible:ring-rose-500',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-6 py-3 text-sm sm:text-base',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
