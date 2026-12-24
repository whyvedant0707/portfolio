'use client';

import { Toaster as Sonner } from 'sonner';
import { useTheme } from '@/components/ui/ThemeCustomizer';

export function Toaster() {
  const { resolvedMode } = useTheme();

  return (
    <Sonner
      theme={resolvedMode}
      position="bottom-right"
      richColors
      closeButton
      toastOptions={{
        classNames: {
          toast:
            'rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white/95 dark:bg-[#0C101A]/95 backdrop-blur-xl text-slate-900 dark:text-slate-100 shadow-xl',
          description: 'text-xs text-slate-500 dark:text-slate-400',
        },
      }}
    />
  );
}
