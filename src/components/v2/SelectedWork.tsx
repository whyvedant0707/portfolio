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
import { ScrambleText } from '@/components/v2/ScrambleText';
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

        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: () => `+=${Math.max(getDistance(), 400)}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    },
    { scope: wrapperRef }
  );

  const handleGalleryMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
      className="relative bg-transparent border-t border-slate-900/10 dark:border-white/10 lg:min-h-screen lg:flex lg:flex-col lg:justify-center py-20 lg:py-16 overflow-x-clip"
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
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden lg:flex -ml-14 -mt-14 h-28 w-28 items-center justify-center rounded-full bg-white text-[#050505] font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-center leading-tight shadow-2xl"
      >
        View
        <br />
        Project
      </motion.div>

      <div className="container-custom mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 dark:text-white/40 mb-3">
            <ScrambleText text={`02 // Selected Work · 01 — 0${projects.length}`} />
          </p>
          <h2
            id="work-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-slate-950 dark:text-white"
          >
            Featured <span className="font-serif italic font-normal">projects.</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 dark:text-white/40 hidden lg:block">
          Scroll to pan gallery →
        </p>
      </div>

      {/* Track: horizontal on desktop (GSAP pinned), vertical stack on mobile */}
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
              hudTag={`SYS // ${project.indexLabel}`}
              hudCoords={project.primaryLanguage.toUpperCase()}
              className="group relative w-full lg:w-[600px] xl:w-[650px] shrink-0 rounded-[2rem] cursor-pointer lg:cursor-none"
            >
            <article
              onClick={() => setSelected(project)}
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              onMouseMove={handleGalleryMove}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
              aria-label={`Open case study for ${project.title}`}
              className="relative h-full w-full overflow-hidden rounded-[2rem]"
            >
              {/* Giant numbered index watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -right-2 -top-6 font-serif italic text-[7rem] sm:text-[9rem] leading-none text-slate-950/[0.045] dark:text-white/[0.045]"
              >
                {project.indexLabel}
              </span>

              {/* Visual Header */}
              <div className="relative h-48 sm:h-56 overflow-hidden border-b border-slate-900/10 dark:border-white/10">
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                  <ProjectVisual type={project.visual} />
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 sm:p-7 flex flex-col gap-4">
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
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
                    {project.title}
                  </h3>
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
                        className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-900/10 dark:border-white/10">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-900/10 dark:border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:text-white/60"
                    >
                      {tech}
                    </span>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-900 dark:text-white">
                    Inspect
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
            </HudTiltCard>
          );
        })}

        {/* Compact Roadmap End Card inside Horizontal Track */}
        <div className="w-full lg:w-[380px] shrink-0 rounded-[2rem] border border-dashed border-slate-900/15 dark:border-white/15 bg-white/50 dark:bg-white/[0.02] p-7 flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 dark:text-white/40 mb-3">
              Next Up // Planned Concepts
            </p>
            <h3 className="text-2xl font-serif italic text-slate-950 dark:text-white mb-5">
              Roadmap specs.
            </h3>
            <div className="space-y-2.5">
              {roadmapProjects.map((r) => (
                <Link
                  key={r.id}
                  href={`/projects/${r.id}`}
                  className="flex items-center justify-between rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] px-3.5 py-2.5 text-sm hover:border-slate-900/25 dark:hover:border-white/25 transition-colors"
                >
                  <span className="font-medium text-slate-900 dark:text-white">{r.title}</span>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-white/45">
                    {r.status === 'building' ? 'In Progress' : 'Planned'}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <p className="mt-6 text-xs text-slate-500 dark:text-white/45 font-mono">
            Preserved upcoming engineering concepts.
          </p>
        </div>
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
                <span className="font-mono text-xs text-slate-400 dark:text-white/40">
                  {selected.indexLabel}
                </span>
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
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-900/10 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] px-4 py-3 font-mono text-xs text-slate-600 dark:text-white/70">
              <span>
                {selected.repoOwner && selected.repoName
                  ? `${selected.repoOwner}/${selected.repoName}`
                  : selected.id}
              </span>
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" />
                  {selectedStat?.stars ?? selected.stars ?? 0}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" />
                  {selectedStat?.forks ?? selected.forks ?? 0}
                </span>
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
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-900/10 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] px-4 py-2.5 text-xs text-slate-600 dark:text-white/70">
                <Users className="h-4 w-4 text-sky-400 shrink-0" />
                <span className="font-semibold">Team:</span>
                <span>{selected.collaborators.join(', ')}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-900/10 dark:border-white/10">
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
