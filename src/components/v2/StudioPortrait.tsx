'use client';

import { MouseEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { portfolio } from '@/data/portfolio';
import { cn } from '@/lib/utils';

interface StudioPortraitProps {
  lampOn?: boolean;
}

const orbitBadges = [
  {
    label: 'B.Tech CS & AI · NST',
    position: 'top-[14%] -left-3 sm:-left-9',
    depth: 36,
    delay: 0,
    dotClass: 'bg-sky-400',
  },
  {
    label: '18.1× DB Speedup',
    position: 'top-[46%] -right-3 sm:-right-10',
    depth: 44,
    delay: 1.1,
    dotClass: 'bg-emerald-400',
  },
  {
    label: 'Open to SWE Roles',
    position: 'bottom-[15%] -left-2 sm:-left-6',
    depth: 30,
    delay: 2.2,
    dotClass: 'bg-emerald-400 animate-pulse',
  },
] as const;

export function StudioPortrait({ lampOn = true }: StudioPortraitProps) {
  const [tiltEnabled, setTiltEnabled] = useState(false);

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotateX = useSpring(rawRotX, { stiffness: 150, damping: 22, mass: 0.55 });
  const rotateY = useSpring(rawRotY, { stiffness: 150, damping: 22, mass: 0.55 });

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(35);
  const smoothSpotX = useSpring(spotX, { stiffness: 130, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 130, damping: 24 });
  const rimLightBg = useMotionTemplate`radial-gradient(280px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(56,189,248,0.28), rgba(16,185,129,0.16) 40%, transparent 72%)`;
  const sheenBg = useMotionTemplate`radial-gradient(260px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(255,255,255,0.18), rgba(56,189,248,0.08) 38%, transparent 70%)`;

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
      rawRotX.set((0.5 - py) * 12);
      rawRotY.set((px - 0.5) * 12);
    }
  };

  const handleLeave = () => {
    rawRotX.set(0);
    rawRotY.set(0);
    spotX.set(50);
    spotY.set(35);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[360px] sm:max-w-[430px] [perspective:1200px]"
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
        {/* Dynamic emerald/cyan cursor-tracking studio rim-light behind portrait */}
        <motion.div
          aria-hidden="true"
          style={{ background: rimLightBg }}
          className={cn(
            'pointer-events-none absolute -inset-10 rounded-full blur-3xl transition-opacity duration-700',
            lampOn ? 'opacity-100' : 'opacity-25'
          )}
        />

        {/* Soft ambient halo anchoring the silhouette */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(16,185,129,0.22),rgba(56,189,248,0.12)_48%,transparent_76%)] blur-2xl transition-opacity duration-700',
            lampOn ? 'opacity-90' : 'opacity-20'
          )}
        />

        {/* Seamless masked portrait — zero harsh box borders or visible corners */}
        <div className="relative aspect-[4/4.6] w-full">
          <div
            className="relative h-full w-full"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 52% 62% at 50% 46%, #000 32%, rgba(0,0,0,0.72) 50%, transparent 74%)',
              maskImage:
                'radial-gradient(ellipse 52% 62% at 50% 46%, #000 32%, rgba(0,0,0,0.72) 50%, transparent 74%)',
            }}
          >
            <Image
              src="/profile.png"
              alt={`${portfolio.profile.name} studio portrait`}
              fill
              priority
              sizes="(max-width: 640px) 350px, 440px"
              className={cn(
                'object-cover object-[50%_14%] scale-[1.06] transition-all duration-700',
                lampOn
                  ? 'dark:brightness-[0.82] dark:contrast-[1.1] dark:saturate-[0.58] brightness-100 contrast-[1.03]'
                  : 'brightness-[0.42] contrast-110 saturate-[0.35]'
              )}
            />

            {/* Obsidian tonal studio veil blending warm studio wall seamlessly into #050505 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_62%_at_50%_40%,transparent_28%,rgba(5,5,5,0.72)_64%,rgba(5,5,5,0.98)_86%)] hidden dark:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-50 via-slate-50/30 to-transparent dark:from-[#050505] dark:via-[#050505]/60 dark:to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-50 via-slate-50/50 to-transparent dark:from-[#050505] dark:via-[#050505]/80 dark:to-transparent"
            />

            {/* Subtle cursor-tracking specular wash over silhouette */}
            <motion.div
              aria-hidden="true"
              style={{ background: sheenBg }}
              className="pointer-events-none absolute inset-0 mix-blend-screen opacity-75"
            />
          </div>
        </div>

        {/* Floating Liquid Glass Orbit Badges */}
        {orbitBadges.map((badge) => (
          <motion.div
            key={badge.label}
            style={
              tiltEnabled
                ? { transform: `translateZ(${badge.depth}px)` }
                : undefined
            }
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 5.2,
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

        {/* Quiet caption below silhouette fade */}
        <div className="relative z-10 -mt-5 text-center">
          <p className="text-xs font-medium tracking-tight text-slate-700 dark:text-white/75">
            {portfolio.profile.name}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-white/45 mt-0.5">
            Sonipat, India
          </p>
        </div>
      </motion.div>
    </div>
  );
}
