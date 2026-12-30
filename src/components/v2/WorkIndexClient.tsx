'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Github, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import { HudTiltCard } from '@/components/v2/HudTiltCard';
import type { ProjectItem } from '@/data/projects';
import type { LiveRepoStat } from '@/lib/github';
import { cn } from '@/lib/utils';

type FilterKey = 'all' | 'nextjs' | 'postgres' | 'ai';

const FILTERS: { id: FilterKey; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'nextjs', label: 'Next.js / TypeScript' },
  { id: 'postgres', label: 'PostgreSQL / Systems' },
  { id: 'ai', label: 'AI / Automation' },
];

function matchesFilter(project: ProjectItem, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  const hay = [
    ...project.stack,
    ...project.languages,
    project.category,
    project.primaryLanguage,
  ]
    .join(' ')
    .toLowerCase();

  if (filter === 'nextjs') {
    return hay.includes('next.js') || hay.includes('typescript') || hay.includes('react');
  }
  if (filter === 'postgres') {
    return (
      hay.includes('postgresql') ||
      hay.includes('plpgsql') ||
      hay.includes('supabase') ||
      hay.includes('database') ||
      hay.includes('prisma')
    );
  }
  if (filter === 'ai') {
    return (
      hay.includes('ai') ||
      hay.includes('gemini') ||
      hay.includes('playwright') ||
      hay.includes('axe-core') ||
      hay.includes('zod')
    );
  }
  return true;
}

interface WorkIndexClientProps {
  shippedProjects: ProjectItem[];
  roadmapProjects: ProjectItem[];
  repoStats: Record<string, LiveRepoStat>;
}

export function WorkIndexClient({
  shippedProjects,
  roadmapProjects,
  repoStats,
}: WorkIndexClientProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredShipped = useMemo(
    () => shippedProjects.filter((p) => matchesFilter(p, activeFilter)),
    [shippedProjects, activeFilter]
  );

  const filteredRoadmap = useMemo(
    () => roadmapProjects.filter((p) => matchesFilter(p, activeFilter)),
    [roadmapProjects, activeFilter]
  );

  return (
    <div className="space-y-14">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by technology"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTERS.map((f) => {
          const active = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(f.id)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-medium transition-all border',
                active
                  ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-[#050505] dark:border-white shadow-sm'
                  : 'liquid-glass text-slate-600 dark:text-white/65 border-slate-900/10 dark:border-white/10 hover:text-slate-950 dark:hover:text-white'
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Shipped Projects */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-900/[0.08] dark:border-white/[0.08] pb-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500 dark:text-white/45">
            Shipped Builds
          </h2>
          <span className="font-mono text-[11px] text-slate-500 dark:text-white/45">
            {filteredShipped.length} shown
          </span>
        </div>

        {filteredShipped.length === 0 ? (
          <div className="liquid-glass rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-white/55">
            No shipped projects match this filter yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredShipped.map((project, idx) => {
              const stat =
                project.repoOwner && project.repoName
                  ? repoStats[`${project.repoOwner}/${project.repoName}`]
                  : undefined;
              const stars = stat?.stars ?? project.stars ?? 0;

              return (
                <HudTiltCard
                  key={project.id}
                  tiltMax={2.8}
                  className={cn(
                    'group rounded-[2rem]',
                    idx === 0 && activeFilter === 'all' && 'md:col-span-2'
                  )}
                >
                  <article
                    className={cn(
                      'h-full rounded-[2rem] overflow-hidden flex flex-col',
                      idx === 0 && activeFilter === 'all' && 'lg:grid lg:grid-cols-12'
                    )}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      className={cn(
                        'block relative overflow-hidden border-b border-slate-900/[0.08] dark:border-white/[0.08]',
                        idx === 0 && activeFilter === 'all'
                          ? 'h-56 lg:h-auto lg:min-h-[290px] lg:col-span-6 lg:border-b-0 lg:border-r'
                          : 'h-48 sm:h-52'
                      )}
                    >
                      <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                        <ProjectVisual type={project.visual} />
                      </div>
                    </Link>

                    <div
                      className={cn(
                        'p-6 sm:p-7 flex flex-col justify-between gap-4 flex-1',
                        idx === 0 && activeFilter === 'all' && 'lg:col-span-6'
                      )}
                    >
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="default" size="sm">
                              {project.ownershipLabel ?? 'Shipped'}
                            </Badge>
                            <Badge variant="primary" size="sm">
                              {stat?.primaryLanguage ?? project.primaryLanguage}
                            </Badge>
                          </div>

                          <div className="flex items-center gap-2.5 font-mono text-[11px] text-slate-500 dark:text-white/50">
                            {stars > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <Star className="h-3 w-3" />
                                {stars}
                              </span>
                            )}
                            <span>
                              {stars > 0 ? project.timeline : `${project.timeline} · Shipped`}
                            </span>
                          </div>
                        </div>

                        <div>
                          <Link href={`/work/${project.slug}`}>
                            <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors">
                              {project.title}
                            </h3>
                          </Link>
                          <p className="text-sm text-slate-500 dark:text-white/55 mt-0.5">
                            {project.tagline}
                          </p>
                        </div>

                        <p className="text-sm text-slate-600 dark:text-white/65 leading-relaxed">
                          {project.description}
                        </p>

                        {project.metrics && (
                          <div className="flex flex-wrap gap-1.5">
                            {project.metrics.map((m) => (
                              <span
                                key={m}
                                className="rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-900/[0.08] dark:border-white/[0.08]">
                        <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-white/55">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Code
                          </a>
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white transition-colors"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live
                            </a>
                          )}
                        </div>

                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors"
                        >
                          <span>View Case Study</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </HudTiltCard>
              );
            })}
          </div>
        )}
      </div>

      {/* Upcoming Roadmap Specs */}
      {filteredRoadmap.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-900/[0.08] dark:border-white/[0.08] pb-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500 dark:text-white/45">
              Upcoming Roadmap Specs
            </h2>
            <span className="font-mono text-[11px] text-slate-500 dark:text-white/45">
              {filteredRoadmap.length} queued
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredRoadmap.map((r) => (
              <Link
                key={r.id}
                href={`/work/${r.slug}`}
                className="liquid-glass rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-slate-900/25 dark:hover:border-white/25 transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-white/45">
                    {r.status === 'building' ? 'In Progress' : 'Planned'}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-slate-950 dark:text-white">
                    {r.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-white/60 leading-relaxed">
                    {r.description}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-800 dark:text-white/80">
                  <span>{r.primaryLanguage}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
