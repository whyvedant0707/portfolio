'use client';

import { useState, useEffect, MouseEvent } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { toast } from 'sonner';
import { Lightbulb, LightbulbOff, ArrowDownRight, FileDown, Copy, Check } from 'lucide-react';
import { useTheme } from '@/components/ui/ThemeCustomizer';
import { MagneticButton } from '@/components/v2/MagneticButton';
import { ScrambleText } from '@/components/v2/ScrambleText';
import { WebGLErrorBoundary } from '@/components/v2/WebGLErrorBoundary';
import { portfolio } from '@/data/portfolio';
import { cn } from '@/lib/utils';

const HeroNeuralCore = dynamic(() => import('@/components/v2/HeroNeuralCore'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(16,185,129,0.08),rgba(56,189,248,0.05)_38%,transparent_70%)]"
    />
  ),
});

export function StudioHero() {
  const { resolvedMode } = useTheme();
  const [lampOn, setLampOn] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(35);
  const smoothX = useSpring(cursorX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(cursorY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(255,255,255,0.085), transparent 60%)`;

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
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-transparent pt-28 pb-20 transition-colors duration-500"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_25%,transparent_100%)]"
      />

      {/* Interactive 3D WebGL Neural / Particle Core (ErrorBoundary + CSS fallback) */}
      <WebGLErrorBoundary
        fallback={
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(16,185,129,0.11),rgba(56,189,248,0.06)_40%,transparent_72%)]"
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

      {/* Volumetric Overhead Studio Lamp Beam */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700',
          lampOn ? 'opacity-100' : 'opacity-0'
        )}
      >
        {/* Fixture glow */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-24 w-[420px] rounded-full bg-white/25 dark:bg-sky-100/30 blur-3xl" />
        {/* Volumetric trapezoid cone */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[88vh] w-[min(1150px,130vw)]"
          style={{
            clipPath: 'polygon(36% 0%, 64% 0%, 96% 100%, 4% 100%)',
            background:
              'linear-gradient(180deg, rgba(226,238,255,0.16) 0%, rgba(186,216,255,0.065) 42%, rgba(255,255,255,0) 100%)',
          }}
        />
        {/* Studio rim wash on portrait/headline center */}
        <div className="absolute top-[14%] left-1/2 -translate-x-1/2 h-[520px] w-[760px] rounded-full bg-sky-200/[0.08] blur-[120px]" />
      </div>

      {/* Top-Left Tactile Studio Light Switch */}
      <button
        type="button"
        onClick={() => setLampOn((prev) => !prev)}
        aria-pressed={lampOn}
        className="absolute top-20 left-4 sm:top-6 sm:left-6 z-20 inline-flex items-center gap-2 rounded-full border border-slate-900/10 dark:border-white/15 bg-white/75 dark:bg-[#0A0A0A]/80 px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.14em] text-slate-700 dark:text-white/80 backdrop-blur-md hover:border-slate-900/25 dark:hover:border-white/30 transition-all"
      >
        {lampOn ? (
          <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
        ) : (
          <LightbulbOff className="h-3.5 w-3.5 text-slate-400 dark:text-white/40" />
        )}
        <span>{lampOn ? 'Light On' : 'Toggle Light'}</span>
      </button>

      {/* Main Content */}
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-slate-900/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-slate-600 dark:text-white/65 mb-8"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{portfolio.profile.university} · 2nd Year</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="text-4xl sm:text-6xl xl:text-[4.6rem] font-semibold tracking-[-0.04em] leading-[1.04] text-slate-950 dark:text-white"
            >
              <span className="block text-slate-500 dark:text-white/55 text-xl sm:text-2xl xl:text-3xl font-normal tracking-[-0.02em] mb-3">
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
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-white px-6 py-3 text-sm font-medium text-white dark:text-[#050505] hover:opacity-90 transition-opacity"
                >
                  <FileDown className="h-4 w-4" />
                  Download Resume
                </a>
              </MagneticButton>

              <MagneticButton strength={0.22}>
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 dark:border-white/15 bg-white/70 dark:bg-white/[0.04] px-6 py-3 text-sm font-medium text-slate-900 dark:text-white hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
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
          </div>

          {/* Right Studio-Lit Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[330px] sm:max-w-[380px]">
              {/* Rim glow controlled by overhead lamp */}
              <div
                aria-hidden="true"
                className={cn(
                  'absolute -inset-6 rounded-[2.2rem] bg-gradient-to-b from-white/25 via-sky-300/10 to-transparent blur-2xl transition-opacity duration-700',
                  lampOn ? 'opacity-100' : 'opacity-15'
                )}
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-900/10 dark:border-white/15 bg-slate-900 dark:bg-[#0B0B0D] p-2 shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.3rem]">
                  <Image
                    src="/profile.png"
                    alt={`${portfolio.profile.name} studio portrait`}
                    fill
                    priority
                    sizes="(max-width: 640px) 320px, 380px"
                    className={cn(
                      'object-cover object-top transition-all duration-700',
                      lampOn
                        ? 'brightness-105 contrast-[1.03] saturate-100'
                        : 'brightness-[0.38] contrast-110 saturate-50'
                    )}
                  />
                  {/* Bottom subtle label strip */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505]/90 via-[#050505]/30 to-transparent" />
                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between text-white">
                    <div>
                      <p className="text-xs font-medium tracking-tight">
                        {portfolio.profile.name}
                      </p>
                      <p className="text-[10px] font-mono text-white/55">
                        Sonipat, IN · B.Tech CS &amp; AI
                      </p>
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md">
                      {lampOn ? 'Studio' : 'Dim'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Editorial Spec Ribbon */}
        <div className="mt-16 pt-6 border-t border-slate-900/10 dark:border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          {[
            { k: '01', label: 'Shipped Projects', val: '5 Verified Repos' },
            { k: '02', label: 'Education', val: 'NST · 2nd Yr CS & AI' },
            { k: '03', label: 'DB Optimization', val: '18.1× Query Speedup' },
            { k: '04', label: 'Availability', val: 'Internships & Roles' },
          ].map((item) => (
            <div key={item.k} className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 dark:text-white/35">
                <ScrambleText text={`${item.k} // ${item.label}`} />
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white/90">
                {item.val}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
