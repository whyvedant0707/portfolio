'use client';

import { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider, ThemeCustomizer, useTheme } from '@/components/ui/ThemeCustomizer';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { Toaster } from '@/components/ui/sonner';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        {children}
        <CommandPalette />
        <Toaster />
      </ThemeProvider>
    </MotionConfig>
  );
}

export { useTheme, ThemeCustomizer };
