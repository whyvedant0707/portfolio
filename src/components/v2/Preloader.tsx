'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, animate, AnimatePresence } from 'framer-motion';
import { portfolio } from '@/data/portfolio';

const BOOT_STEPS = [
  'INITIALIZING SYSTEM // LOADING MODULES',
  'MOUNTING LIQUID GLASS // SHADERS READY',
  'SYNCING TELEMETRY // GITHUB GRAPHQL',
  'SYSTEM READY // REVEALING SHOWCASE',
];

export function Preloader() {
  const [phase, setPhase] = useState<'loading' | 'revealing' | 'done'>('loading');
  const countMV = useMotionValue(1);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setPhase('done');
      window.dispatchEvent(new CustomEvent('va-preloader-active', { detail: false }));
      return;
    }

    // Lock scroll & pause Lenis only while curtain is active
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('va-preloader-active', { detail: true }));

    const controls = animate(countMV, 100, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const value = Math.min(100, Math.max(1, Math.round(latest)));
        if (counterRef.current) {
          counterRef.current.textContent = String(value).padStart(2, '0');
        }
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${value / 100})`;
        }
        if (statusRef.current) {
          const stepIndex =
            value < 32 ? 0 : value < 66 ? 1 : value < 96 ? 2 : 3;
          statusRef.current.textContent = BOOT_STEPS[stepIndex];
        }
      },
      onComplete: () => {
        setPhase('revealing');
        html.style.overflow = prevOverflow;
        window.dispatchEvent(new CustomEvent('va-preloader-active', { detail: false }));
      },
    });

    return () => {
      controls.stop();
      html.style.overflow = prevOverflow;
      window.dispatchEvent(new CustomEvent('va-preloader-active', { detail: false }));
    };
  }, [countMV]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={
            phase === 'revealing'
              ? { clipPath: 'inset(0% 0% 100% 0%)' }
              : { clipPath: 'inset(0% 0% 0% 0%)' }
          }
          transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => {
            if (phase === 'revealing') {
              setPhase('done');
            }
          }}
          className="fixed inset-0 z-[400] flex flex-col justify-between bg-[#050505] text-white p-6 sm:p-10 will-change-[clip-path]"
        >
          {/* Ambient subtle backdrop inside curtain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.12),transparent_55%)]"
          />
          <div aria-hidden="true" className="ambient-noise pointer-events-none absolute inset-0 opacity-[0.03]" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-white/50">
            <span>{portfolio.profile.name}</span>
            <span>{portfolio.profile.university}</span>
          </div>

          {/* Center Razor-Thin 1px Glowing Progress Hairline */}
          <div className="relative z-10 w-full">
            <div className="relative h-px w-full bg-white/10 overflow-hidden">
              <div
                ref={barRef}
                style={{ transform: 'scaleX(0.01)' }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-sky-400 via-white to-emerald-300 shadow-[0_0_16px_rgba(56,189,248,0.85)] will-change-transform"
              />
            </div>
            <p
              ref={statusRef}
              className="mt-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/45"
            >
              {BOOT_STEPS[0]}
            </p>
          </div>

          {/* Bottom Tabular Counter */}
          <div className="relative z-10 flex items-end justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 hidden sm:inline">
              Portfolio Runtime // v3.0
            </span>

            <div className="ml-auto flex items-baseline tabular-nums leading-none">
              <span
                ref={counterRef}
                className="font-serif italic text-7xl sm:text-9xl tracking-[-0.04em] text-white"
              >
                01
              </span>
              <span className="font-mono text-xl sm:text-3xl text-white/45 ml-1.5">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
