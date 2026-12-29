'use client';

import { ReactNode, MouseEvent, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HudTiltCardProps {
  children: ReactNode;
  className?: string;
  hudTag?: string;
  hudCoords?: string;
  tiltMax?: number;
  strong?: boolean;
}

export function HudTiltCard({
  children,
  className,
  hudTag,
  hudCoords,
  tiltMax = 4.5,
  strong = false,
}: HudTiltCardProps) {
  const [tiltEnabled, setTiltEnabled] = useState(false);

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotateX = useSpring(rawRotX, { stiffness: 180, damping: 22, mass: 0.45 });
  const rotateY = useSpring(rawRotY, { stiffness: 180, damping: 22, mass: 0.45 });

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
    <div className={cn('relative [perspective:1100px]', className)}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={
          tiltEnabled
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className={cn(
          'group/hud laser-beam-card liquid-glass-sheen relative h-full w-full rounded-[inherit] will-change-transform transition-colors duration-300',
          strong ? 'liquid-glass-strong' : 'liquid-glass'
        )}
      >
        {/* Sci-fi HUD Corner Brackets */}
        <span aria-hidden="true" className="hud-corner hud-corner-tl" />
        <span aria-hidden="true" className="hud-corner hud-corner-tr" />
        <span aria-hidden="true" className="hud-corner hud-corner-bl" />
        <span aria-hidden="true" className="hud-corner hud-corner-br" />

        {hudTag && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-4 z-20 hidden sm:inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-emerald-500/70 dark:text-emerald-300/60 opacity-0 group-hover/hud:opacity-100 transition-opacity duration-300"
          >
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            {hudTag}
          </span>
        )}

        {hudCoords && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-4 z-20 hidden sm:inline font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500/60 dark:text-sky-300/45 opacity-0 group-hover/hud:opacity-100 transition-opacity duration-300"
          >
            {hudCoords}
          </span>
        )}

        <div className="relative z-10 h-full w-full">{children}</div>
      </motion.div>
    </div>
  );
}
