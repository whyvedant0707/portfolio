'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Github,
  Star,
  GitFork,
  Lightbulb,
  Wrench,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import { Badge } from '@/components/ui/Badge';
import { HudTiltCard } from '@/components/v2/HudTiltCard';
import { SystemArchitectureDiagram } from '@/components/v2/SystemArchitectureDiagram';
import type { ProjectItem } from '@/data/projects';
import type { LiveRepoStat } from '@/lib/github';
import { cn } from '@/lib/utils';

interface SelectedWorkProps {
  projects: ProjectItem[];
  roadmapProjects: ProjectItem[];
  repoStats: Record<string, LiveRepoStat>;
}

// Asymmetric editorial Bento spans giving Primordial & Netflix Streaming DB flagship hierarchy
const bentoSpanById: Record<string, string> = {
  primordial: 'lg:col-span-7',
  leadgen: 'lg:col-span-5',
  'netflix-db': 'lg:col-span-8',
  netglass: 'lg:col-span-4',
  'snw-capstone': 'lg:col-span-7',
};

export function SelectedWork({ projects, roadmapProjects, repoStats }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const smoothCx = useSpring(cx, { stiffness: 320, damping: 28, mass: 0.35 });
  const smoothCy = useSpring(cy, { stiffness: 320, damping: 28, mass: 0.35 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const gridParallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    cx.set(e.clientX);
    cy.set(e.clientY);
  };

  const selectedStat =
    selected?.repoOwner && selected?.repoName
      ? repoStats[`${selected.repoOwner}/${selected.repoName}`]
      : undefined;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-transparent border-t border-slate-900/[0.08] dark:border-white/[0.08] py-24 sm:py-32"
      aria-labelledby="work-heading"
    >
      {/* Magnetic Cursor-Following Pill (desktop fine-pointer) */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothCx, y: smoothCy }}
        animate={{
          scale: cursorVisible ? 1 : 0,
          opacity: cursorVisible ? 1 : 0,
        }}
        transition={{ duration: 0.16 }}
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden lg:flex -ml-14 -mt-14 h-28 w-28 items-center justify-center rounded-full bg-white text-[#050505] text-[10px] font-semibold uppercase tracking-[0.16em] text-center leading-tight shadow-2xl"
      >
        View
        <br />
        Project
      </motion.div>

      <div className="container-custom">
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-slate-500 dark:text-white/40 mb-3">
              Selected Work
            </p>
            <h2
              id="work-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white"
            >
              Featured <span className="font-serif italic font-normal">projects.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600 dark:text-white/55 leading-relaxed">
            Production web applications, hackathon AI tooling, and benchmarked PostgreSQL systems
            shipped across owned and team repositories.
          </p>
        </div>

        {/* Asymmetric 12-Column Editorial Bento Grid */}
        <motion.div
          style={{ y: gridParallaxY }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch will-change-transform"
        >
          {projects.map((project) => {
            const stat =
              project.repoOwner && project.repoName
                ? repoStats[`${project.repoOwner}/${project.repoName}`]
                : undefined;
            const stars = stat?.stars ?? project.stars ?? 0;
            const spanClass = bentoSpanById[project.id] ?? 'lg:col-span-6';
            const isFlagshipWide = project.id === 'netflix-db';
            const isFlagshipPrimary = project.id === 'primordial';

            return (
              <HudTiltCard
                key={project.id}
                tiltMax={isFlagshipPrimary || isFlagshipWide ? 2.5 : 3.5}
                className={cn(
                  'group relative rounded-[2rem] cursor-pointer lg:cursor-none',
                  spanClass
                )}
              >
                <article
                  onClick={() => setSelected(project)}
                  onMouseEnter={() => setCursorVisible(true)}
                  onMouseLeave={() => setCursorVisible(false)}
                  onMouseMove={handleCardMove}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  aria-label={`Open case study for ${project.title}`}
                  className={cn(
                    'relative h-full w-full overflow-hidden rounded-[2rem] flex flex-col',
                    isFlagshipWide && 'md:grid md:grid-cols-12'
                  )}
                >
                  {/* Visual Preview */}
                  <div
                    className={cn(
                      'relative overflow-hidden border-b border-slate-900/[0.08] dark:border-white/[0.08]',
                      isFlagshipWide
                        ? 'h-56 md:h-auto md:min-h-[280px] md:col-span-6 md:border-b-0 md:border-r'
                        : isFlagshipPrimary
                          ? 'h-56 sm:h-64'
                          : 'h-48 sm:h-52'
                    )}
                  >
                    <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                      <ProjectVisual type={project.visual} />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div
                    className={cn(
                      'relative z-10 p-6 sm:p-7 flex flex-col justify-between gap-4 flex-1',
                      isFlagshipWide && 'md:col-span-6'
                    )}
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="default" size="sm">
                            {project.ownershipLabel ?? 'Shipped'}
                          </Badge>
                          <Badge variant="primary" size="sm">
                            {stat?.primaryLanguage ?? project.primaryLanguage}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-white/50">
                          {stars > 0 && (
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3" />
                              {stars}
                            </span>
                          )}
                          <span>
                            {stars > 0
                              ? project.timeline
                              : `${project.timeline} · ${
                                  project.status === 'shipped'
                                    ? 'Shipped'
                                    : project.status === 'building'
                                      ? 'In Progress'
                                      : 'Planned'
                                }`}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h3
                          className={cn(
                            'font-semibold tracking-[-0.03em] text-slate-950 dark:text-white',
                            isFlagshipPrimary || isFlagshipWide
                              ? 'text-2xl sm:text-3xl'
                              : 'text-xl sm:text-2xl'
                          )}
                        >
                          {project.title}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-white/55 mt-1">
                          {project.tagline}
                        </p>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-white/65 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {project.metrics && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-900/[0.08] dark:border-white/[0.08]">
                        {project.stack.slice(0, isFlagshipPrimary || isFlagshipWide ? 5 : 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-slate-900/[0.08] dark:border-white/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:text-white/60"
                          >
                            {tech}
                          </span>
                        ))}
                        <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-900 dark:text-white">
                          Case study
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </HudTiltCard>
            );
          })}

          {/* Upcoming Roadmap Bento Panel */}
          <div className="liquid-glass lg:col-span-5 rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-slate-500 dark:text-white/40 mb-2">
                Upcoming Roadmap
              </p>
              <h3 className="text-2xl font-serif italic text-slate-950 dark:text-white mb-5">
                Next explorations.
              </h3>
              <div className="space-y-2.5">
                {roadmapProjects.map((r) => (
                  <Link
                    key={r.id}
                    href={`/projects/${r.id}`}
                    className="flex items-center justify-between rounded-xl border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-900/[0.02] dark:bg-white/[0.025] px-4 py-3 text-sm hover:border-slate-900/20 dark:hover:border-white/20 transition-colors"
                  >
                    <span className="font-medium text-slate-900 dark:text-white">{r.title}</span>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-white/45">
                      {r.status === 'building' ? 'In Progress' : 'Planned'}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-white/45">
              Preserved engineering specifications queued behind shipped projects.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Deep-Dive Case Study Modal (shadcn/ui Dialog) */}
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        {selected && (
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Badge variant="primary" size="sm">
                  {selected.category}
                </Badge>
                {selected.ownershipLabel && (
                  <Badge variant="default" size="sm">
                    {selected.ownershipLabel}
                  </Badge>
                )}
              </div>
              <DialogTitle className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {selected.title}{' '}
                <span className="font-serif italic font-normal text-slate-500 dark:text-white/55">
                  — case study
                </span>
              </DialogTitle>
              <DialogDescription>{selected.tagline}</DialogDescription>
            </DialogHeader>

            {/* Live GitHub Repo Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-50/70 dark:bg-white/[0.03] px-4 py-3 font-mono text-xs text-slate-600 dark:text-white/70">
              <span>
                {selected.repoOwner && selected.repoName
                  ? `${selected.repoOwner}/${selected.repoName}`
                  : selected.id}
              </span>
              <div className="flex items-center gap-4">
                {(selectedStat?.stars ?? selected.stars ?? 0) > 0 && (
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" />
                    {selectedStat?.stars ?? selected.stars}
                  </span>
                )}
                {(selectedStat?.forks ?? selected.forks ?? 0) > 0 && (
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" />
                    {selectedStat?.forks ?? selected.forks}
                  </span>
                )}
                <span>{selectedStat?.primaryLanguage ?? selected.primaryLanguage}</span>
              </div>
            </div>

            {/* Live Interactive System Architecture & Data Flow Diagram */}
            <SystemArchitectureDiagram
              nodes={selected.systemNodes}
              projectTitle={selected.title}
            />

            <div className="space-y-4">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white mb-1.5">
                  <Lightbulb className="h-4 w-4 text-amber-400" />
                  Key Engineering Challenge
                </h4>
                <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed">
                  {selected.architectureChallenge.problem}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white mb-1.5">
                  <Wrench className="h-4 w-4 text-sky-400" />
                  Solution Architecture
                </h4>
                <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed">
                  {selected.architectureChallenge.solution}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white mb-1.5">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  Key Takeaways
                </h4>
                <ul className="space-y-1.5">
                  {selected.architectureChallenge.takeaways.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-white/70"
                    >
                      <span className="mt-2 h-1 w-1 rounded-full bg-emerald-400 shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {selected.collaborators && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-50/70 dark:bg-white/[0.02] px-4 py-2.5 text-xs text-slate-600 dark:text-white/70">
                <Users className="h-4 w-4 text-sky-400 shrink-0" />
                <span className="font-semibold">Team:</span>
                <span>{selected.collaborators.join(', ')}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-900/[0.08] dark:border-white/[0.08]">
              <Link
                href={`/projects/${selected.id}`}
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-300 hover:underline"
              >
                Open full page
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <div className="flex items-center gap-2">
                {selected.demo && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-[#050505] hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 dark:border-white/15 px-4 py-2 text-xs font-semibold text-slate-900 dark:text-white hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Code
                </a>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
