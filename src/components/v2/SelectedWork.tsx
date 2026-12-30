'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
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
  Layers,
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

gsap.registerPlugin(ScrollTrigger);

interface SelectedWorkProps {
  projects: ProjectItem[];
  roadmapProjects: ProjectItem[];
  repoStats: Record<string, LiveRepoStat>;
}

export function SelectedWork({ projects, roadmapProjects, repoStats }: SelectedWorkProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  const cx = useMotionValue(-100);
  const cy = useMotionValue(-100);
  const smoothCx = useSpring(cx, { stiffness: 320, damping: 28, mass: 0.35 });
  const smoothCy = useSpring(cy, { stiffness: 320, damping: 28, mass: 0.35 });

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const wrapper = wrapperRef.current;
        if (!track || !wrapper) return;

        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: () => `+=${Math.max(getDistance(), 480)}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    },
    { scope: wrapperRef }
  );

  const handleGalleryMove = (e: React.MouseEvent<HTMLElement>) => {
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
      ref={wrapperRef}
      className="relative bg-transparent border-t border-slate-900/[0.08] dark:border-white/[0.08] lg:min-h-screen lg:flex lg:flex-col lg:justify-center py-20 lg:py-16 overflow-x-clip"
      aria-labelledby="work-heading"
    >
      {/* Magnetic Cursor-Following Circular Pill (desktop fine-pointer) */}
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
        Case
        <br />
        Study
      </motion.div>

      <div className="container-custom mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

        <div className="flex items-center gap-5">
          <p className="text-xs font-medium text-slate-500 dark:text-white/40 hidden lg:block">
            Scroll to glide 01 → 0{projects.length}
          </p>
          <Link
            href="/work"
            className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-slate-800 dark:text-white/85 hover:border-slate-900/25 dark:hover:border-white/25 transition-colors"
          >
            <span>All Work ({projects.length + roadmapProjects.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Track: GSAP horizontal pin on desktop (>=1024px), vertical touch stack below 1024px */}
      <div
        ref={trackRef}
        className="px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row gap-6 lg:gap-8 lg:w-max will-change-transform"
      >
        {projects.map((project) => {
          const stat =
            project.repoOwner && project.repoName
              ? repoStats[`${project.repoOwner}/${project.repoName}`]
              : undefined;
          const stars = stat?.stars ?? project.stars ?? 0;

          return (
            <HudTiltCard
              key={project.id}
              tiltMax={3}
              className="group relative w-full lg:w-[610px] xl:w-[660px] shrink-0 rounded-[2rem]"
            >
              <article
                onMouseEnter={() => setCursorVisible(true)}
                onMouseLeave={() => setCursorVisible(false)}
                onMouseMove={handleGalleryMove}
                className="relative h-full w-full overflow-hidden rounded-[2rem] flex flex-col"
              >
                {/* Oversized numbered index watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute right-4 -bottom-4 font-serif italic text-[7rem] sm:text-[8.5rem] leading-none text-slate-950/[0.04] dark:text-white/[0.04]"
                >
                  {project.indexLabel}
                </span>

                {/* Visual Header */}
                <Link
                  href={`/work/${project.slug}`}
                  className="relative block h-48 sm:h-56 overflow-hidden border-b border-slate-900/[0.08] dark:border-white/[0.08]"
                >
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                    <ProjectVisual type={project.visual} />
                  </div>
                </Link>

                {/* Content */}
                <div className="relative z-10 p-6 sm:p-7 flex flex-col justify-between gap-4 flex-1">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-slate-400 dark:text-white/40">
                          {project.indexLabel}
                        </span>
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
                      <Link href={`/work/${project.slug}`} className="group/title inline-block">
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white group-hover/title:text-emerald-600 dark:group-hover/title:text-emerald-300 transition-colors">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-slate-500 dark:text-white/55 mt-1">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-white/65 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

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
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-900/[0.08] dark:border-white/[0.08]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-slate-900/[0.08] dark:border-white/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:text-white/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        onMouseEnter={() => setCursorVisible(false)}
                        onMouseLeave={() => setCursorVisible(true)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-white/55 hover:text-slate-950 dark:hover:text-white transition-colors"
                      >
                        <Layers className="h-3 w-3" />
                        <span>Diagram</span>
                      </button>

                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-950 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </HudTiltCard>
          );
        })}

        {/* Compact Roadmap End Card inside Horizontal Track */}
        <div className="liquid-glass w-full lg:w-[390px] shrink-0 rounded-[2rem] p-7 flex flex-col justify-between gap-6">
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
                  href={`/work/${r.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-900/[0.08] dark:border-white/[0.08] bg-slate-900/[0.02] dark:bg-white/[0.03] px-3.5 py-2.5 text-sm hover:border-slate-900/25 dark:hover:border-white/25 transition-colors"
                >
                  <span className="font-medium text-slate-900 dark:text-white">{r.title}</span>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-white/45">
                    {r.status === 'building' ? 'In Progress' : 'Planned'}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center justify-between rounded-xl border border-slate-900/10 dark:border-white/10 bg-slate-900/[0.03] dark:bg-white/[0.04] px-4 py-3 text-xs font-semibold text-slate-900 dark:text-white hover:bg-slate-900/[0.06] dark:hover:bg-white/[0.08] transition-colors"
          >
            <span>Browse filterable index</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Quick Architecture Modal (shadcn/ui Dialog) */}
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
                  — architecture
                </span>
              </DialogTitle>
              <DialogDescription>{selected.tagline}</DialogDescription>
            </DialogHeader>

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
                href={`/work/${selected.slug}`}
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-300 hover:underline"
              >
                Open full case study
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
