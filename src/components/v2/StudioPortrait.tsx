'use client';

import { MouseEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { portfolio } from '@/data/portfolio';
import { cn } from '@/lib/utils';

interface StudioPortraitProps {
  lampOn?: boolean;
}

const lowerBadges = [
  {
    label: 'B.Tech CS & AI · NST',
    position: 'bottom-[18%] -left-2 sm:-left-6',
    depth: 28,
    delay: 0,
    dotClass: 'bg-sky-400',
  },
  {
    label: '18.1× DB Speedup',
    position: 'bottom-[10%] -right-2 sm:-right-6',
    depth: 34,
    delay: 1.4,
    dotClass: 'bg-emerald-400',
  },
] as const;

export function StudioPortrait({ lampOn = true }: StudioPortraitProps) {
  const [tiltEnabled, setTiltEnabled] = useState(false);

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotateX = useSpring(rawRotX, { stiffness: 150, damping: 24, mass: 0.55 });
  const rotateY = useSpring(rawRotY, { stiffness: 150, damping: 24, mass: 0.55 });

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(36);
  const smoothSpotX = useSpring(spotX, { stiffness: 130, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 130, damping: 24 });
  const cursorRimBg = useMotionTemplate`radial-gradient(320px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(16,185,129,0.34), rgba(99,102,241,0.18) 46%, transparent 74%)`;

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
    spotX.set(px * 100);
    spotY.set(py * 100);

    if (tiltEnabled) {
      rawRotX.set((0.5 - py) * 9);
      rawRotY.set((px - 0.5) * 9);
    }
  };

  const handleLeave = () => {
    rawRotX.set(0);
    rawRotY.set(0);
    spotX.set(50);
    spotY.set(36);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[440px] [perspective:1200px]"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        style={
          tiltEnabled
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="relative will-change-transform"
      >
        {/* Multi-layered volumetric emerald-to-indigo studio backlight behind shoulders */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-[-14%] top-[8%] bottom-[12%] rounded-full blur-3xl transition-opacity duration-700',
            lampOn ? 'opacity-100' : 'opacity-25'
          )}
          style={{
            background:
              'radial-gradient(ellipse 60% 54% at 44% 46%, rgba(16,185,129,0.28) 0%, rgba(56,189,248,0.16) 36%, rgba(99,102,241,0.22) 62%, transparent 82%)',
          }}
        />
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-[4%] top-[18%] h-[58%] rounded-full blur-2xl transition-opacity duration-700',
            lampOn ? 'opacity-90' : 'opacity-20'
          )}
          style={{
            background:
              'radial-gradient(circle at 62% 38%, rgba(129,140,248,0.26), rgba(16,185,129,0.18) 48%, transparent 76%)',
          }}
        />

        {/* Cursor-tracking specular studio rim glow */}
        <motion.div
          aria-hidden="true"
          style={{ background: cursorRimBg }}
          className={cn(
            'pointer-events-none absolute -inset-8 rounded-full blur-2xl transition-opacity duration-500',
            lampOn ? 'opacity-100' : 'opacity-25'
          )}
        />

        {/* Transparent RGBA suit cutout — zero card/box background, smooth bottom waist fade */}
        <div
          className="relative aspect-[1224/1637] w-full"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, #000 75%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, #000 75%, transparent 100%)',
          }}
        >
          <Image
            src="/profile.png"
            alt={`${portfolio.profile.name} studio portrait`}
            fill
            priority
            sizes="(max-width: 640px) 340px, (max-width: 1024px) 420px, 440px"
            className={cn(
              'object-contain object-bottom transition-all duration-700',
              lampOn
                ? 'drop-shadow-[0_-4px_24px_rgba(16,185,129,0.16)] dark:drop-shadow-[0_-2px_28px_rgba(56,189,248,0.22)] brightness-[1.03] contrast-[1.04]'
                : 'brightness-[0.65] contrast-[1.06] saturate-[0.75]'
            )}
          />
        </div>

        {/* Two minimal liquid-glass telemetry pills anchored around lower frame */}
        {lowerBadges.map((badge) => (
          <motion.div
            key={badge.label}
            style={
              tiltEnabled
                ? { transform: `translateZ(${badge.depth}px)` }
                : undefined
            }
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 5.4,
              delay: badge.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={cn(
              'liquid-glass-strong pointer-events-none absolute z-20 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-tight text-slate-900 dark:text-white/90 whitespace-nowrap',
              badge.position
            )}
          >
            <span className={cn('h-1.5 w-1.5 rounded-full shrink-0', badge.dotClass)} />
            <span>{badge.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
