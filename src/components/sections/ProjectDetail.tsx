'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  Clock,
  CheckCircle2,
  Loader2,
  Layers,
  Sparkles,
  Lightbulb,
  Wrench,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import type { ProjectItem, ProjectStatus } from '@/data/projects';
import { cn } from '@/lib/utils';

const statusMeta: Record<
  ProjectStatus,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    variant: 'primary' | 'gray' | 'success';
    spin: boolean;
  }
> = {
  shipped: { label: 'Shipped', icon: CheckCircle2, variant: 'success', spin: false },
  building: { label: 'In Progress', icon: Loader2, variant: 'primary', spin: true },
  planned: { label: 'Planned Roadmap', icon: Clock, variant: 'gray', spin: false },
};

interface ProjectDetailProps {
  project: ProjectItem;
  prevProject: ProjectItem | null;
  nextProject: ProjectItem | null;
}

export function ProjectDetail({ project, prevProject, nextProject }: ProjectDetailProps) {
  const status = statusMeta[project.status];
  const StatusIcon = status.icon;

  return (
    <article className="relative pt-28 pb-20 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-primary-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-grid-pattern opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="container-custom relative z-10 max-w-5xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <Badge variant={project.color}>{project.category}</Badge>
            <Badge variant={status.variant} className="gap-1.5">
              <StatusIcon className={cn('h-3.5 w-3.5', status.spin && 'animate-spin')} />
              {status.label}
            </Badge>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {project.timeline}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
            {project.title}
          </h1>
          <p className="mt-3 text-xl sm:text-2xl text-gradient font-semibold">
            {project.tagline}
          </p>
          {project.context && (
            <p className="mt-3 text-xs font-mono text-slate-500 dark:text-slate-400">
              {project.context}
            </p>
          )}
          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            {project.longDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Github className="h-4 w-4" />
              {project.status === 'shipped' ? 'GitHub Repo' : 'Target Repo'}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="mt-10 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/[0.1] h-64 sm:h-80 shadow-2xl shadow-black/25"
        >
          <ProjectVisual type={project.visual} />
        </motion.div>

        {/* Architecture & Key Challenge Breakdown */}
        <section className="mt-14 space-y-6" aria-labelledby="challenge-heading">
          <h2
            id="challenge-heading"
            className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5"
          >
            <Layers className="h-5 w-5 text-primary-500" />
            Architecture &amp; Key Challenge
          </h2>

          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-[#0C101A]/75 p-4">
            {project.architectureChallenge.workflow.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-lg border border-primary-500/25 bg-primary-500/10 px-3 py-1 font-mono text-xs font-medium text-primary-700 dark:text-primary-300">
                  {step}
                </span>
                {i < project.architectureChallenge.workflow.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <SpotlightCard className="p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white mb-2.5">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                Problem Statement
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.architectureChallenge.problem}
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white mb-2.5">
                <Wrench className="h-4 w-4 text-primary-500" />
                Technical Solution
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.architectureChallenge.solution}
              </p>
            </SpotlightCard>
          </div>
        </section>

        {/* Architecture Decisions */}
        <section className="mt-12" aria-labelledby="decisions-heading">
          <h2 id="decisions-heading" className="text-xl font-bold text-slate-900 dark:text-white mb-5">
            Layer Breakdown
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {project.architectureNotes.map((note) => (
              <SpotlightCard key={note.layer} className="p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-1.5">
                  {note.layer}
                </p>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                  {note.choice}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {note.rationale}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Features & Takeaways */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <SpotlightCard className="p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Key Features
            </h2>
            <ul className="space-y-2.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-primary-500" />
              Key Takeaways
            </h2>
            <ul className="space-y-2.5">
              {project.architectureChallenge.takeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-400 shrink-0" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>

        {project.collaborators && (
          <div className="mt-8 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/75 dark:bg-[#0C101A]/75 px-5 py-4 flex flex-wrap items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
            <Users className="h-4 w-4 text-primary-500 shrink-0" />
            <span className="font-semibold text-slate-900 dark:text-white">Collaborators:</span>
            <span>{project.collaborators.join(', ')}</span>
          </div>
        )}

        {/* Stack */}
        <section className="mt-12" aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="text-xl font-bold text-slate-900 dark:text-white mb-4">
            Verified Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white/75 dark:bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-slate-700 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Prev / Next */}
        <nav
          aria-label="Project navigation"
          className="mt-14 pt-8 border-t border-slate-200/80 dark:border-white/[0.08] grid sm:grid-cols-2 gap-4"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="group rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/75 dark:bg-[#0C101A]/75 p-5 hover:border-primary-500/40 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 mb-1.5">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                Previous
              </span>
              <p className="text-base font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {prevProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.id}`}
              className="group rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/75 dark:bg-[#0C101A]/75 p-5 text-left sm:text-right hover:border-primary-500/40 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 mb-1.5">
                Next
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <p className="text-base font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {nextProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </article>
  );
}
