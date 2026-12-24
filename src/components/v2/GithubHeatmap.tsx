'use client';

import { useState } from 'react';
import { Github, ArrowUpRight, Activity } from 'lucide-react';
import { TerminalEmulator } from '@/components/ui/TerminalEmulator';
import { portfolio } from '@/data/portfolio';
import type { ContributionData, ContributionDay } from '@/lib/github';
import { cn } from '@/lib/utils';

const levelColors: Record<ContributionDay['level'], string> = {
  0: 'bg-slate-200/80 dark:bg-white/[0.055]',
  1: 'bg-emerald-300 dark:bg-emerald-900/90',
  2: 'bg-emerald-400 dark:bg-emerald-700',
  3: 'bg-emerald-500 dark:bg-emerald-500',
  4: 'bg-emerald-600 dark:bg-emerald-300',
};

export function GithubHeatmap({ data }: { data: ContributionData }) {
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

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
              Activity // Telemetry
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
          {/* Real GitHub Contribution Heatmap */}
          <div className="liquid-glass min-w-0 w-full max-w-full overflow-hidden lg:col-span-7 rounded-[2rem] p-5 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Activity className="h-4 w-4 text-emerald-500" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    GitHub Contribution Calendar
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-white/40">
                    {data.source === 'live-api'
                      ? 'Live GitHub GraphQL · Hourly ISR'
                      : 'Verified Public GitHub Snapshot'}
                  </p>
                </div>
              </div>

              <div className="font-mono text-xs text-slate-600 dark:text-white/70">
                {hovered ? (
                  <span>
                    <strong className="text-slate-950 dark:text-white">{hovered.count}</strong>{' '}
                    {hovered.count === 1 ? 'contribution' : 'contributions'} on {hovered.date}
                  </span>
                ) : (
                  <span>
                    <strong className="text-slate-950 dark:text-white">
                      {data.totalContributions}
                    </strong>{' '}
                    contributions (last year)
                  </span>
                )}
              </div>
            </div>

            {/* 53-week Grid */}
            <div className="w-full max-w-full overflow-x-auto pb-2">
              <div className="inline-flex gap-[3px]">
                {data.weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <button
                        key={day.date}
                        type="button"
                        onMouseEnter={() => setHovered(day)}
                        onFocus={() => setHovered(day)}
                        onMouseLeave={() => setHovered(null)}
                        aria-label={`${day.count} contributions on ${day.date}`}
                        className={cn(
                          'h-[11px] w-[11px] rounded-[2px] transition-transform hover:scale-125 focus:scale-125 focus:outline-none focus:ring-1 focus:ring-white',
                          levelColors[day.level]
                        )}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Metrics + Legend */}
            <div className="pt-4 border-t border-slate-900/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-5 font-mono text-[11px] text-slate-600 dark:text-white/60">
                <span>
                  <strong className="text-slate-950 dark:text-white">{data.totalCommits}</strong>{' '}
                  commits
                </span>
                <span>
                  <strong className="text-slate-950 dark:text-white">{data.totalRepos}</strong>{' '}
                  repos
                </span>
                <span>
                  <strong className="text-slate-950 dark:text-white">{data.activeDays}</strong>{' '}
                  active days
                </span>
                <span>
                  <strong className="text-slate-950 dark:text-white">{data.maxInDay}</strong> max/day
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 dark:text-white/40">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className={cn('h-2.5 w-2.5 rounded-[2px]', levelColors[lvl])}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Interactive Shell Terminal */}
          <div className="min-w-0 w-full max-w-full lg:col-span-5">
            <TerminalEmulator />
          </div>
        </div>
      </div>
    </section>
  );
}
