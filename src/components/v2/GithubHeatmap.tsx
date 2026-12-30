'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Github, ArrowUpRight, Rocket, Code2, GitCommitHorizontal, Gauge } from 'lucide-react';
import { TerminalEmulator } from '@/components/ui/TerminalEmulator';
import { useTheme } from '@/components/ui/ThemeCustomizer';
import { HudTiltCard } from '@/components/v2/HudTiltCard';
import { WebGLErrorBoundary } from '@/components/v2/WebGLErrorBoundary';
import { portfolio } from '@/data/portfolio';
import type { ContributionData } from '@/lib/github';

const LocationGlobe = dynamic(() => import('@/components/v2/LocationGlobe'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="liquid-glass h-full min-h-[340px] w-full rounded-[2rem] bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.14),transparent_65%)]"
    />
  ),
});

const engineeringMetrics = [
  {
    value: '5',
    label: 'Shipped Projects',
    detail: 'Owned, hackathon & team builds live in production',
    icon: Rocket,
    tone: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20',
  },
  {
    value: '200+',
    label: 'DSA Problems Solved',
    detail: 'Graphs, Dynamic Programming, Trees & Binary Search',
    icon: Code2,
    tone: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    value: '50+',
    label: 'Team Commits',
    detail: 'Across LeadGen & DBMS collaborator repositories',
    icon: GitCommitHorizontal,
    tone: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    value: '18.1×',
    label: 'Peak DB Speedup',
    detail: '13,552 ms → 748 ms on PostgreSQL (R19: 311.1×)',
    icon: Gauge,
    tone: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
] as const;

export function GithubHeatmap({ data }: { data?: ContributionData }) {
  const { resolvedMode } = useTheme();
  void data;

  return (
    <section
      id="activity"
      className="relative py-24 sm:py-32 bg-transparent border-t border-slate-900/[0.08] dark:border-white/[0.08]"
      aria-labelledby="activity-heading"
    >
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-slate-500 dark:text-white/40 mb-3">
              Engineering Output
            </p>
            <h2
              id="activity-heading"
              className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white"
            >
              Code <span className="font-serif italic font-normal">&amp; presence.</span>
            </h2>
          </div>

          <a
            href={portfolio.profile.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs text-slate-700 dark:text-white/75 hover:border-slate-900/25 dark:hover:border-white/25 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>@{portfolio.profile.githubHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="space-y-6">
          {/* Full-Width Optical Glass KPI Ribbon */}
          <HudTiltCard tiltMax={1.6} className="w-full rounded-[2rem]">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {engineeringMetrics.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-slate-900/[0.07] dark:border-white/[0.07] bg-slate-900/[0.02] dark:bg-white/[0.02] p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl border ${metric.tone}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white tabular-nums">
                          {metric.value}
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                          {metric.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-600 dark:text-white/55 leading-relaxed">
                          {metric.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-5 border-t border-slate-900/[0.08] dark:border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {portfolio.featuredProjects.map((project) => (
                    <Link
                      key={project.id}
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-900/[0.025] dark:bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-slate-700 dark:text-white/75 hover:border-sky-500/40 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                      <span>{project.title}</span>
                      <span className="text-slate-400 dark:text-white/35">
                        · {project.primaryLanguage}
                      </span>
                    </Link>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-white/45 md:text-right max-w-sm">
                  Aggregates personal, hackathon, and collaborator team repositories across GitHub.
                </p>
              </div>
            </div>
          </HudTiltCard>

          {/* Interactive zsh Terminal + Draggable cobe 3D Globe Side-by-Side */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="min-w-0 w-full max-w-full lg:col-span-7">
              <TerminalEmulator />
            </div>

            <div className="min-w-0 w-full max-w-full lg:col-span-5">
              <WebGLErrorBoundary
                fallback={
                  <div className="liquid-glass rounded-[2rem] p-8 h-full flex flex-col items-center justify-center text-center font-mono text-xs text-slate-600 dark:text-white/70">
                    <p className="text-emerald-600 dark:text-emerald-300 font-semibold">
                      Sonipat, India · Open to Remote
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500 dark:text-white/50">
                      28.99° N, 77.01° E
                    </p>
                  </div>
                }
              >
                <LocationGlobe isDark={resolvedMode === 'dark'} />
              </WebGLErrorBoundary>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
