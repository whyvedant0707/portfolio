'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Layers,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  GitBranch,
  Lightbulb,
  Wrench,
  Sparkles,
  Users,
} from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { Badge } from '@/components/ui/Badge';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  featuredProjects,
  roadmapProjects,
  type ProjectItem,
} from '@/data/projects';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="section border-t border-slate-200/70 dark:border-white/[0.06] bg-slate-100/45 dark:bg-[#090D16]/65"
      aria-labelledby="projects-heading"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <p className="section-eyebrow">02 / Featured Projects</p>
          <h2 id="projects-heading" className="section-title">
            Shipped builds from my GitHub
          </h2>
          <p className="section-subtitle mx-auto">
            Verified repositories with live deployments, real codebases, and interactive{' '}
            <span className="text-slate-900 dark:text-white font-medium">
              Architecture &amp; Key Challenge
            </span>{' '}
            breakdowns.
          </p>
        </motion.div>

        {/* Primary Verified Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.28, delay: index * 0.04 }}
              className="flex"
            >
              <SpotlightCard className="w-full flex flex-col group">
                {/* Dedicated Badge Header Strip (prevents overlap with preview UI) */}
                <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200/80 dark:border-white/[0.08] bg-slate-50/80 dark:bg-white/[0.02]">
                  <Badge variant={project.color} size="sm">
                    {project.category}
                  </Badge>
                  <Badge variant="success" size="sm" className="gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    {project.primaryLanguage}
                  </Badge>
                </div>

                {/* Preview Banner */}
                <div className="relative h-48 overflow-hidden border-b border-slate-200/80 dark:border-white/[0.08]">
                  <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                    <ProjectVisual type={project.visual} />
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[10px] text-slate-500 shrink-0 mt-1.5">
                      {project.timeline}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-primary-600 dark:text-primary-400 mb-3">
                    {project.tagline}
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  {project.context && (
                    <p className="mb-4 text-[11px] font-mono text-slate-500 dark:text-slate-400 border-l-2 border-primary-500/40 pl-2.5">
                      {project.context}
                    </p>
                  )}

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200/80 dark:border-white/[0.08] bg-slate-100/80 dark:bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-lg border border-slate-200/80 dark:border-white/[0.08] bg-slate-100/80 dark:bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Interactive Architecture & Challenge Dialog Trigger */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full mb-3 inline-flex items-center justify-center gap-2 rounded-xl border border-primary-500/30 bg-primary-500/10 px-4 py-2.5 text-xs font-semibold text-primary-700 dark:text-primary-300 hover:bg-primary-500/20 hover:border-primary-400/50 transition-colors"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Architecture &amp; Key Challenge
                  </button>

                  {/* Primary Action Row: Live Demo + GitHub Repo */}
                  <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-200/80 dark:border-white/[0.08]">
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-600 px-3 py-2 text-xs font-semibold text-white hover:bg-primary-500 dark:bg-primary-500 dark:text-slate-950 dark:hover:bg-primary-400 transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-600 px-3 py-2 text-xs font-semibold text-white hover:bg-primary-500 dark:bg-primary-500 dark:text-slate-950 transition-colors"
                      >
                        Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/[0.12] bg-white/70 dark:bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-primary-500/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>

        {/* Preserved Planned Roadmap Subsection */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.3 }}
          className="mt-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-1.5">
                Next Up · Planned Concepts
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                In-Progress &amp; Planned Roadmap
              </h3>
            </div>
            <a
              href={profile.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
            >
              <GitBranch className="h-3.5 w-3.5" />
              Browse all GitHub repositories
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roadmapProjects.map((item) => {
              const isBuilding = item.status === 'building';
              return (
                <SpotlightCard key={item.id} className="p-5 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant={isBuilding ? 'primary' : 'gray'} size="sm" className="gap-1">
                      {isBuilding ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {isBuilding ? 'In Progress' : 'Planned'}
                    </Badge>
                    <span className="font-mono text-[10px] text-slate-500">
                      {item.primaryLanguage}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4 flex-1 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(item)}
                      className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      Architecture Spec
                    </button>
                    <Link
                      href={`/projects/${item.id}`}
                      className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      Details →
                    </Link>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Interactive shadcn/ui Dialog: Architecture & Key Challenge */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Badge variant={selectedProject.color} size="sm">
                  {selectedProject.category}
                </Badge>
                <Badge
                  variant={
                    selectedProject.status === 'shipped'
                      ? 'success'
                      : selectedProject.status === 'building'
                        ? 'primary'
                        : 'gray'
                  }
                  size="sm"
                >
                  {selectedProject.status === 'shipped'
                    ? 'Shipped'
                    : selectedProject.status === 'building'
                      ? 'In Progress'
                      : 'Planned'}
                </Badge>
              </div>
              <DialogTitle>
                {selectedProject.title} — Architecture &amp; Key Challenge
              </DialogTitle>
              <DialogDescription>{selectedProject.tagline}</DialogDescription>
            </DialogHeader>

            {/* Architecture Flow Steps */}
            <div className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50/80 dark:bg-white/[0.03] p-4">
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                System Flow
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.architectureChallenge.workflow.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-lg border border-primary-500/25 bg-primary-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-primary-700 dark:text-primary-300">
                      {step}
                    </span>
                    {i < selectedProject.architectureChallenge.workflow.length - 1 && (
                      <ArrowRight
                        className="h-3.5 w-3.5 text-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Problem */}
            <div className="space-y-2">
              <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                The Problem
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProject.architectureChallenge.problem}
              </p>
            </div>

            {/* Technical Solution */}
            <div className="space-y-2">
              <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Wrench className="h-4 w-4 text-primary-500" />
                Technical Solution
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProject.architectureChallenge.solution}
              </p>
            </div>

            {/* Key Takeaways */}
            <div className="space-y-2">
              <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                Key Takeaways
              </h4>
              <ul className="space-y-2">
                {selectedProject.architectureChallenge.takeaways.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedProject.collaborators && (
              <div className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50/70 dark:bg-white/[0.02] px-4 py-3 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Users className="h-4 w-4 text-primary-500 shrink-0" />
                <span className="font-semibold">Team:</span>
                <span>{selectedProject.collaborators.join(', ')}</span>
              </div>
            )}

            {/* Modal Footer CTAs */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-white/[0.08]">
              <Link
                href={`/projects/${selectedProject.id}`}
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
              >
                Open full case study page
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <div className="flex items-center gap-2">
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-500 dark:bg-primary-500 dark:text-slate-950 transition-colors'
                    )}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
                {selectedProject.status === 'shipped' && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/[0.12] px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-primary-500/40 transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
