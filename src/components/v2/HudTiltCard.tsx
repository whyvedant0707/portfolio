'use client';

import { ReactNode, MouseEvent, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HudTiltCardProps {
  children: ReactNode;
  className?: string;
  tiltMax?: number;
  strong?: boolean;
}

export function HudTiltCard({
  children,
  className,
  tiltMax = 3.5,
  strong = false,
}: HudTiltCardProps) {
  const [tiltEnabled, setTiltEnabled] = useState(false);

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotateX = useSpring(rawRotX, { stiffness: 170, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotY, { stiffness: 170, damping: 24, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setTiltEnabled(finePointer.matches && !reduced.matches);
    sync();
    finePointer.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    e.currentTarget.style.setProperty('--sheen-opacity', '1');

    if (tiltEnabled) {
      rawRotX.set((0.5 - py) * 2 * tiltMax);
      rawRotY.set((px - 0.5) * 2 * tiltMax);
    }
  };

  const handleLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--sheen-opacity', '0');
    rawRotX.set(0);
    rawRotY.set(0);
  };

  return (
    <div className={cn('relative [perspective:1200px]', className)}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={
          tiltEnabled
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className={cn(
          'laser-beam-card liquid-glass-sheen relative h-full w-full rounded-[inherit] will-change-transform transition-colors duration-300',
          strong ? 'liquid-glass-strong' : 'liquid-glass'
        )}
      >
        <div className="relative z-10 h-full w-full">{children}</div>
      </motion.div>
    </div>
  );
}
