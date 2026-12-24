'use client';

import { useRef, ReactNode, MouseEvent, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface GlassSurfaceProps {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}

export function GlassSurface({
  children,
  className,
  strong = false,
}: GlassSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pendingRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (!pendingRef.current || !ref.current) return;
        ref.current.style.setProperty('--mouse-x', `${pendingRef.current.x}px`);
        ref.current.style.setProperty('--mouse-y', `${pendingRef.current.y}px`);
        ref.current.style.setProperty('--sheen-opacity', '1');
      });
    }
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.setProperty('--sheen-opacity', '0');
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'rounded-2xl liquid-glass-sheen transition-colors duration-300',
        strong ? 'liquid-glass-strong' : 'liquid-glass',
        className
      )}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
