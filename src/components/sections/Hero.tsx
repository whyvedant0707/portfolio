'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  ArrowRight,
  Github,
  Linkedin,
  FileDown,
  Copy,
  Check,
  Sparkles,
  GraduationCap,
} from 'lucide-react';
import { RoleSwitcher } from '@/components/ui/RoleSwitcher';
import { TiltCard } from '@/components/ui/TiltCard';
import { GlitchText } from '@/components/ui/GlitchText';
import { NeuralBackground } from '@/components/ui/NeuralBackground';
import { XLogoIcon } from '@/components/ui/SocialIcons';
import { profile } from '@/data/profile';

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success('Email copied to clipboard', {
        description: profile.email,
      });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy automatically', {
        description: profile.email,
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle architectural backdrop + constellation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-80 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_38%,black_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[540px] w-[900px] rounded-full bg-primary-500/15 blur-[130px] dark:bg-primary-500/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 h-[420px] w-[420px] rounded-full bg-accent-500/10 blur-[120px] dark:bg-accent-500/15"
      />
      <NeuralBackground className="opacity-80" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{profile.availability}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/[0.1] bg-white/70 dark:bg-white/[0.04] px-3 py-1.5 text-xs font-mono text-slate-600 dark:text-slate-300">
                <GraduationCap className="h-3.5 w-3.5 text-primary-500" />
                <span>{profile.university}</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.05 }}
            >
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.03] text-slate-900 dark:text-white">
                <span className="block">{profile.firstName}</span>
                <span className="block text-gradient mt-1">
                  <GlitchText text={profile.lastName.toUpperCase()} />
                </span>
              </h1>

              <div className="mt-4 text-xl sm:text-2xl lg:text-3xl">
                <RoleSwitcher />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {profile.valueProposition}
            </motion.p>

            {/* Exact Requested CTA Set */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                onClick={() =>
                  toast.success('Downloading resume', {
                    description: profile.resumeFileName,
                  })
                }
                className="btn-primary px-6 py-3"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>

              <a href="#projects" className="btn-secondary px-6 py-3">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="btn-outline px-5 py-3"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={profile.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repositories"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-400 hover:border-primary-500/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-400 hover:border-primary-500/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={profile.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.03] text-slate-600 dark:text-slate-400 hover:border-primary-500/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                <XLogoIcon className="h-4 w-4" />
              </a>

              <span className="hidden sm:inline-block h-4 w-px bg-slate-300 dark:bg-white/[0.12] mx-1" />

              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                {profile.email}
              </span>
            </motion.div>
          </div>

          {/* Right Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[350px] sm:max-w-[390px]">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary-500/20 via-transparent to-accent-500/20 blur-2xl opacity-75"
              />

              <TiltCard maxTilt={8}>
                <div className="relative rounded-[1.75rem] border border-slate-200/90 dark:border-white/[0.12] bg-white/75 dark:bg-[#0C101A]/90 p-2.5 shadow-2xl shadow-slate-900/20 dark:shadow-black/50 backdrop-blur-xl">
                  <span aria-hidden="true" className="absolute -top-px -left-px h-5 w-5 rounded-tl-[1.75rem] border-t-2 border-l-2 border-primary-400" />
                  <span aria-hidden="true" className="absolute -top-px -right-px h-5 w-5 rounded-tr-[1.75rem] border-t-2 border-r-2 border-accent-400" />
                  <span aria-hidden="true" className="absolute -bottom-px -left-px h-5 w-5 rounded-bl-[1.75rem] border-b-2 border-l-2 border-accent-400" />
                  <span aria-hidden="true" className="absolute -bottom-px -right-px h-5 w-5 rounded-br-[1.75rem] border-b-2 border-r-2 border-primary-400" />

                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-slate-900">
                    <Image
                      src="/profile.png"
                      alt={`${profile.name} portrait`}
                      fill
                      priority
                      sizes="(max-width: 640px) 340px, 390px"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090F]/90 via-[#07090F]/35 to-transparent"
                    />
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/[0.14] bg-[#07090F]/80 backdrop-blur-md px-3.5 py-2.5 text-white">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{profile.name}</p>
                        <p className="text-[11px] text-slate-300 font-mono truncate">
                          2nd Yr · CS &amp; AI · Sonipat
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary-500/20 border border-primary-400/30 px-2 py-0.5 text-[10px] font-mono text-primary-300 shrink-0">
                        <Sparkles className="h-3 w-3" />
                        NST
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>
        </div>

        {/* Grounded Stats Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.28 }}
          className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/75 dark:bg-[#0C101A]/75 backdrop-blur-md px-5 py-4 transition-colors hover:border-primary-500/35"
            >
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                {stat.label}
              </p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-500 mt-0.5">
                {stat.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
