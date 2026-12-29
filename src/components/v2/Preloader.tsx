'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, animate, AnimatePresence } from 'framer-motion';

const BOOT_LOGS = [
  { threshold: 1, tag: '[  OK  ]', text: 'Initializing Next.js App Router & TypeScript runtime...' },
  { threshold: 26, tag: '[  OK  ]', text: 'Loading liquid glass shaders & Framer Motion physics...' },
  { threshold: 51, tag: '[  OK  ]', text: 'Mounting project architecture & GitHub telemetry...' },
  { threshold: 79, tag: '[  OK  ]', text: 'Verifying production build & security headers...' },
] as const;

const COMPLETE_MESSAGE = "> SYSTEM ONLINE. WELCOME TO VEDANT'S WORKSPACE.";
const DURATION_SECONDS = 1.4;

export function Preloader() {
  const [phase, setPhase] = useState<'loading' | 'revealing' | 'done'>('loading');
  const countMV = useMotionValue(1);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const logLineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const readyLineRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const releasedRef = useRef(false);
  const prevOverflowRef = useRef('');

  const finishBoot = useCallback(() => {
    if (releasedRef.current) return;
    releasedRef.current = true;
    controlsRef.current?.stop();

    // Snap UI to 100% cleanly before curtain wipes upward
    if (counterRef.current) counterRef.current.textContent = '100';
    if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
    logLineRefs.current.forEach((el) => {
      if (el) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
    if (readyLineRef.current) {
      readyLineRef.current.style.opacity = '1';
      readyLineRef.current.style.transform = 'translateY(0)';
    }

    document.documentElement.style.overflow = prevOverflowRef.current;
    window.dispatchEvent(new CustomEvent('va-preloader-active', { detail: false }));
    setPhase('revealing');
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      releasedRef.current = true;
      setPhase('done');
      window.dispatchEvent(new CustomEvent('va-preloader-active', { detail: false }));
      return;
    }

    prevOverflowRef.current = html.style.overflow;
    html.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('va-preloader-active', { detail: true }));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finishBoot();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const updateFrame = (latest: number) => {
      const value = Math.min(100, Math.max(1, Math.round(latest)));

      if (counterRef.current) {
        counterRef.current.textContent = String(value).padStart(2, '0');
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${value / 100})`;
      }

      BOOT_LOGS.forEach((entry, idx) => {
        const el = logLineRefs.current[idx];
        if (!el) return;
        if (value >= entry.threshold) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      });

      if (readyLineRef.current && value >= 100) {
        readyLineRef.current.style.opacity = '1';
        readyLineRef.current.style.transform = 'translateY(0)';
      }
    };

    updateFrame(1);

    const controls = animate(countMV, 100, {
      duration: DURATION_SECONDS,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: updateFrame,
      onComplete: finishBoot,
    });
    controlsRef.current = controls;

    return () => {
      controls.stop();
      window.removeEventListener('keydown', handleKeyDown);
      html.style.overflow = prevOverflowRef.current;
      window.dispatchEvent(new CustomEvent('va-preloader-active', { detail: false }));
    };
  }, [countMV, finishBoot]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="System boot sequence loading portfolio"
          onClick={finishBoot}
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
          className={`fixed inset-0 z-[400] flex flex-col justify-between bg-[#050505]/95 backdrop-blur-2xl font-mono text-white p-5 sm:p-10 select-none will-change-[clip-path] ${
            phase === 'loading' ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Subtle CRT / terminal ambient glow + noise */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(16,185,129,0.09),transparent_48%),radial-gradient(circle_at_85%_85%,rgba(255,255,255,0.05),transparent_50%)]"
          />
          <div
            aria-hidden="true"
            className="ambient-noise pointer-events-none absolute inset-0 opacity-[0.03]"
          />

          {/* Top Terminal Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <p className="text-xs text-emerald-400/80 truncate">
                vedant@portfolio:~$ <span className="text-white/85">./boot-system.sh --env=production</span>
              </p>
            </div>

            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white/55 hover:text-emerald-300 transition-colors shrink-0">
              [ESC / CLICK TO BYPASS]
            </span>
          </div>

          {/* Center Kernel / Build Log Feed */}
          <div className="relative z-10 my-auto w-full max-w-3xl py-8">
            <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
              {BOOT_LOGS.map((entry, idx) => (
                <div
                  key={entry.text}
                  ref={(el) => {
                    logLineRefs.current[idx] = el;
                  }}
                  style={{
                    opacity: idx === 0 ? 1 : 0,
                    transform: idx === 0 ? 'translateY(0)' : 'translateY(6px)',
                  }}
                  className="flex items-start gap-2.5 transition-[opacity,transform] duration-200 will-change-[opacity,transform]"
                >
                  <span className="text-emerald-400 font-semibold whitespace-pre shrink-0">
                    {entry.tag}
                  </span>
                  <span className="text-white/75">{entry.text}</span>
                </div>
              ))}

              <div
                ref={readyLineRef}
                style={{ opacity: 0, transform: 'translateY(6px)' }}
                className="pt-3 flex items-center gap-2 text-emerald-300 font-semibold tracking-wide transition-[opacity,transform] duration-200 will-change-[opacity,transform]"
              >
                <span>{COMPLETE_MESSAGE}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-3.5 w-2 bg-emerald-400 animate-pulse"
                />
              </div>
            </div>
          </div>

          {/* Bottom Progress Hairline + Large Tabular Counter */}
          <div className="relative z-10 space-y-5">
            <div className="relative h-px w-full bg-white/10 overflow-hidden">
              <div
                ref={barRef}
                style={{ transform: 'scaleX(0.01)' }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-emerald-500 via-emerald-300 to-white shadow-[0_0_16px_rgba(16,185,129,0.9)] will-change-transform"
              />
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/40">
                <p>Kernel // Next.js 14 App Router</p>
                <p className="hidden sm:block text-emerald-400/70">Status // Booting Workspace</p>
              </div>

              <div className="ml-auto flex items-baseline tabular-nums leading-none">
                <span
                  ref={counterRef}
                  className="text-6xl sm:text-8xl font-semibold tracking-[-0.05em] text-white tabular-nums"
                >
                  01
                </span>
                <span className="text-lg sm:text-2xl text-emerald-400/80 ml-1">%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
