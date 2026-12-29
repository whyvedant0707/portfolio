'use client';

import Link from 'next/link';
import { Github, ArrowUpRight, Layers, Rocket, Code2, GitCommitHorizontal, Gauge } from 'lucide-react';
import { TerminalEmulator } from '@/components/ui/TerminalEmulator';
import { HudTiltCard } from '@/components/v2/HudTiltCard';
import { ScrambleText } from '@/components/v2/ScrambleText';
import { portfolio } from '@/data/portfolio';
import type { ContributionData } from '@/lib/github';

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
  return (
    <section
      id="activity"
      className="relative py-24 sm:py-32 bg-transparent border-t border-slate-900/10 dark:border-white/10"
      aria-labelledby="activity-heading"
    >
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 dark:text-white/40 mb-3">
              <ScrambleText text="Activity // Telemetry" />
            </p>
            <h2
              id="activity-heading"
              className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-slate-950 dark:text-white"
            >
              Code <span className="font-serif italic font-normal">&amp; shell.</span>
            </h2>
          </div>

          <a
            href={portfolio.profile.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-white/60 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>@{portfolio.profile.githubHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* High-Signal Engineering Output Card */}
          <HudTiltCard
            tiltMax={2.5}
            hudTag="TELEMETRY // LIVE"
            hudCoords="28.99N · 77.01E"
            className="min-w-0 w-full max-w-full lg:col-span-7 rounded-[2rem]"
          >
          <div className="min-w-0 w-full max-w-full overflow-hidden rounded-[2rem] p-5 sm:p-7 h-full flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    Engineering Output
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-white/40">
                    {data?.source === 'live-api'
                      ? 'Public, Team & Private Work · Synced'
                      : 'Public, Team & Coursework Summary'}
                  </p>
                </div>
              </div>

              <a
                href={portfolio.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/12 bg-slate-900/[0.04] dark:bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-slate-700 dark:text-white/80 hover:border-emerald-500/40 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              >
                <Github className="h-3 w-3" />
                <span>@{portfolio.profile.githubHandle}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            {/* 2x2 Engineering Output KPI Grid */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              {engineeringMetrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-900/[0.025] dark:bg-white/[0.03] p-4 flex flex-col justify-between gap-3 transition-colors hover:border-slate-900/20 dark:hover:border-white/20"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border ${metric.tone}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-white tabular-nums">
                        {metric.value}
                      </span>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                        {metric.label}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-white/55 leading-relaxed">
                        {metric.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Shipped Repositories Strip */}
            <div className="pt-4 border-t border-slate-900/10 dark:border-white/10 space-y-3">
              <div className="flex flex-wrap gap-2">
                {portfolio.featuredProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-700 dark:text-white/75 hover:border-sky-500/40 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span>{project.title}</span>
                    <span className="text-slate-400 dark:text-white/35">
                      · {project.primaryLanguage}
                    </span>
                  </Link>
                ))}
              </div>
              <p className="font-mono text-[10px] text-slate-500 dark:text-white/45 leading-relaxed">
                Aggregates shipped personal, hackathon, and collaborator team repositories whose
                commits live outside a single public profile graph.
              </p>
            </div>
          </div>
          </HudTiltCard>

          {/* Interactive Shell Terminal */}
          <div className="min-w-0 w-full max-w-full lg:col-span-5">
            <TerminalEmulator />
          </div>
        </div>
      </div>
    </section>
  );
}
