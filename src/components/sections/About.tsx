'use client';

import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  Code2,
  Layers,
  Database,
  Cloud,
  GraduationCap,
  MapPin,
  Copy,
  Brain,
  Code,
  Award,
  Target,
} from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Badge } from '@/components/ui/Badge';
import { TerminalEmulator } from '@/components/ui/TerminalEmulator';
import { profile } from '@/data/profile';
import { bentoSkillGroups, marqueeTechnologies } from '@/data/skills';

const groupIcons = {
  languages: Code2,
  frontend: Layers,
  backend: Database,
  tools: Cloud,
} as const;

const timelineIcons = {
  education: GraduationCap,
  engineering: Code,
  algorithms: Brain,
} as const;

const valueIcons = {
  code: Code,
  brain: Brain,
  award: Award,
  target: Target,
} as const;

export function About() {
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success('Email copied to clipboard', { description: profile.email });
    } catch {
      toast.error('Could not copy automatically', { description: profile.email });
    }
  };

  return (
    <section
      id="about"
      className="section border-t border-slate-200/70 dark:border-white/[0.06]"
      aria-labelledby="about-heading"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.32 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <p className="section-eyebrow">01 / About &amp; Tech Stack</p>
          <h2 id="about-heading" className="section-title">
            Engineering fundamentals meets modern web craft
          </h2>
          <p className="section-subtitle mx-auto">
            {profile.githubBio} Currently pursuing my {profile.degree} at{' '}
            <span className="text-slate-900 dark:text-white font-medium">{profile.university}</span>.
          </p>
        </motion.div>

        {/* Bento Grid Row 1: Education & Bio + Interactive Terminal */}
        <div className="grid lg:grid-cols-12 gap-5 mb-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="h-full p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="primary" className="gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education
                  </Badge>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-primary-500" />
                    Sonipat, India
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {profile.university}
                  </h3>
                  <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mt-1">
                    {profile.degree} · {profile.degreeDuration}
                  </p>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  I focus on building practical, deployed software—from AI-powered accessibility
                  auditing with Playwright and Axe-core to responsive API-driven web apps—while
                  sharpening core Data Structures &amp; Algorithms.
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  {profile.values.map((val) => {
                    const Icon = valueIcons[val.icon];
                    return (
                      <div
                        key={val.title}
                        className="rounded-xl border border-slate-200/70 dark:border-white/[0.06] bg-slate-50/70 dark:bg-white/[0.02] p-3"
                      >
                        <Icon className="h-4 w-4 text-primary-500 mb-1.5" />
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {val.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-600 dark:text-slate-300 truncate">
                  {profile.email}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-slate-50 dark:bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-primary-500/40 transition-colors shrink-0"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </button>
              </div>
            </SpotlightCard>
          </motion.div>

          <div className="lg:col-span-7">
            <TerminalEmulator />
          </div>
        </div>

        {/* Bento Grid Row 2: Exact 4 Requested Tech Stack Groups */}
        <div id="skills" className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {bentoSkillGroups.map((group, idx) => {
            const Icon = groupIcons[group.id];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-start gap-3.5 mb-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary-500/25 bg-primary-500/10 text-primary-600 dark:text-primary-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {group.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-100/80 dark:bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-700 dark:text-slate-200 hover:border-primary-500/40 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Subtle Tech Marquee */}
        <div
          aria-hidden="true"
          className="relative mt-8 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
            {[...marqueeTechnologies, ...marqueeTechnologies].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 dark:border-white/[0.07] bg-white/70 dark:bg-white/[0.02] px-4 py-1.5 font-mono text-[11px] text-slate-600 dark:text-slate-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500/70" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Compact Journey Timeline */}
        <div className="mt-14">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 text-center">
            Journey Highlights
          </h3>
          <div className="grid md:grid-cols-3 gap-5">
            {profile.timeline.map((item, idx) => {
              const Icon = timelineIcons[item.type];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                >
                  <SpotlightCard className="h-full p-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary-500/20 bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[11px] text-primary-600 dark:text-primary-400">
                        {item.year}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5 mb-2.5">
                      {item.institution}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
