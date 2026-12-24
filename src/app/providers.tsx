'use client';

import { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider, ThemeCustomizer, useTheme } from '@/components/ui/ThemeCustomizer';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { Toaster } from '@/components/ui/sonner';
import { SmoothScrollProvider } from '@/components/v2/SmoothScrollProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SmoothScrollProvider>
          {children}
          <CommandPalette />
          <Toaster />
        </SmoothScrollProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export { useTheme, ThemeCustomizer };
