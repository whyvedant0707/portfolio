'use client';

import { useState, useEffect, useRef, MouseEvent } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useScroll,
  useTransform,
} from 'framer-motion';
import { toast } from 'sonner';
import { Lightbulb, LightbulbOff, ArrowDownRight, FileDown, Copy, Check } from 'lucide-react';
import { useTheme } from '@/components/ui/ThemeCustomizer';
import { MagneticButton } from '@/components/v2/MagneticButton';
import { StudioPortrait } from '@/components/v2/StudioPortrait';
import { WebGLErrorBoundary } from '@/components/v2/WebGLErrorBoundary';
import { portfolio } from '@/data/portfolio';
import { cn } from '@/lib/utils';

const HeroNeuralCore = dynamic(() => import('@/components/v2/HeroNeuralCore'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(16,185,129,0.12),rgba(56,189,248,0.08)_38%,transparent_72%)]"
    />
  ),
});

export function StudioHero() {
  const { resolvedMode } = useTheme();
  const heroRef = useRef<HTMLElement>(null);
  const [lampOn, setLampOn] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(35);
  const smoothX = useSpring(cursorX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(cursorY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(680px circle at ${smoothX}% ${smoothY}%, rgba(255,255,255,0.08), transparent 62%)`;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 46]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % portfolio.editorialRoles.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onToggle = () => setLampOn((prev) => !prev);
    window.addEventListener('toggle-studio-light', onToggle);
    return () => window.removeEventListener('toggle-studio-light', onToggle);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cursorX.set(((e.clientX - rect.left) / rect.width) * 100);
    cursorY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
      toast.success('Email copied to clipboard', { description: portfolio.profile.email });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy automatically', { description: portfolio.profile.email });
    }
  };

  const activeRole = portfolio.editorialRoles[roleIndex];

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-transparent pt-28 pb-20 transition-colors duration-500"
    >
      {/* Quiet architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-25 dark:opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_42%,black_20%,transparent_100%)]"
      />

      {/* Interactive 3D Iridescent Liquid-Glass Shader Core */}
      <WebGLErrorBoundary
        fallback={
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,rgba(16,185,129,0.14),rgba(56,189,248,0.08)_40%,transparent_72%)]"
          />
        }
      >
        <HeroNeuralCore isDark={resolvedMode === 'dark'} lampOn={lampOn} />
      </WebGLErrorBoundary>

      {/* Interactive cursor spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-500 hidden dark:block',
          lampOn ? 'opacity-100' : 'opacity-25'
        )}
      />

      {/* Subtle Overhead Studio Beam */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700',
          lampOn ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-24 w-[420px] rounded-full bg-white/20 dark:bg-sky-100/20 blur-3xl" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[88vh] w-[min(1150px,130vw)]"
          style={{
            clipPath: 'polygon(36% 0%, 64% 0%, 96% 100%, 4% 100%)',
            background:
              'linear-gradient(180deg, rgba(226,238,255,0.12) 0%, rgba(186,216,255,0.045) 45%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>

      {/* Top-Left Studio Light Switch */}
      <button
        type="button"
        onClick={() => setLampOn((prev) => !prev)}
        aria-pressed={lampOn}
        className="liquid-glass absolute top-20 left-4 sm:top-6 sm:left-6 z-20 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium tracking-tight text-slate-700 dark:text-white/80 hover:border-slate-900/25 dark:hover:border-white/25 transition-all"
      >
        {lampOn ? (
          <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
        ) : (
          <LightbulbOff className="h-3.5 w-3.5 text-slate-400 dark:text-white/40" />
        )}
        <span>{lampOn ? 'Studio Light' : 'Ambient'}</span>
      </button>

      {/* Main Content */}
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <motion.div
            style={{ y: textParallaxY }}
            className="lg:col-span-7 text-center lg:text-left will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-slate-700 dark:text-white/75 mb-8"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span>{portfolio.profile.university} · 2nd Year</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="text-4xl sm:text-6xl xl:text-[4.65rem] font-semibold tracking-[-0.045em] leading-[1.03] text-slate-950 dark:text-white"
            >
              <span className="block text-slate-500 dark:text-white/50 text-xl sm:text-2xl xl:text-3xl font-normal tracking-[-0.02em] mb-3">
                Hi, I&apos;m{' '}
                <span className="font-serif italic text-slate-950 dark:text-white text-2xl sm:text-3xl xl:text-4xl">
                  {portfolio.profile.name}
                </span>{' '}
                —
              </span>

              <span className="relative block min-h-[1.22em] pb-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${activeRole.prefix}-${activeRole.accent}`}
                    initial={{ y: '85%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-85%', opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex flex-wrap items-baseline justify-center lg:justify-start gap-x-3"
                  >
                    <span>{activeRole.prefix}</span>
                    <span className="font-serif italic font-normal text-[1.12em] text-slate-900/90 dark:text-sky-100">
                      {activeRole.accent}.
                    </span>
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14 }}
              className="mt-6 text-base sm:text-lg text-slate-600 dark:text-white/60 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {portfolio.profile.valueProposition}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <MagneticButton strength={0.22}>
                <a
                  href={portfolio.profile.resumePath}
                  download={portfolio.profile.resumeFileName}
                  onClick={() =>
                    toast.success('Downloading resume', {
                      description: portfolio.profile.resumeFileName,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-white px-6 py-3 text-sm font-medium text-white dark:text-[#050505] shadow-lg hover:opacity-90 transition-opacity"
                >
                  <FileDown className="h-4 w-4" />
                  Download Resume
                </a>
              </MagneticButton>

              <MagneticButton strength={0.22}>
                <Link
                  href="/#work"
                  className="liquid-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-slate-900 dark:text-white hover:bg-slate-900/5 dark:hover:bg-white/[0.08] transition-colors"
                >
                  <span>View Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </Link>
              </MagneticButton>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-mono text-slate-600 dark:text-white/60 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>

          {/* Right Interactive 3D Masked Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: portraitParallaxY }}
            className="lg:col-span-5 flex justify-center will-change-transform"
          >
            <StudioPortrait lampOn={lampOn} />
          </motion.div>
        </div>

        {/* Clean Editorial Spec Ribbon */}
        <div className="mt-16 pt-7 border-t border-slate-900/[0.08] dark:border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          {[
            { label: 'Shipped Projects', val: '5 Verified Repos' },
            { label: 'Education', val: 'NST · 2nd Yr CS & AI' },
            { label: 'DB Optimization', val: '18.1× Query Speedup' },
            { label: 'Availability', val: 'Internships & Roles' },
          ].map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-[11px] font-medium tracking-wide text-slate-500 dark:text-white/40">
                {item.label}
              </p>
              <p className="text-sm sm:text-base font-medium tracking-tight text-slate-900 dark:text-white/90">
                {item.val}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
