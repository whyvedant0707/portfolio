'use client';

import Link from 'next/link';
import { toast } from 'sonner';
import {
  FileDown,
  Printer,
  ArrowLeft,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Copy,
} from 'lucide-react';
import { portfolio } from '@/data/portfolio';

export function ResumeSheet() {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      toast.success('Email copied to clipboard', { description: portfolio.profile.email });
    } catch {
      toast.error('Could not copy automatically', { description: portfolio.profile.email });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050505] pt-28 pb-20 print:pt-6 print:pb-6 print:bg-white">
      <div className="container-custom max-w-4xl">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-white/60 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-slate-900/15 dark:border-white/15 px-4 py-2 text-xs font-medium text-slate-700 dark:text-white/80 hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Sheet
            </button>
            <a
              href={portfolio.profile.resumePath}
              download={portfolio.profile.resumeFileName}
              onClick={() =>
                toast.success('Downloading resume PDF', {
                  description: portfolio.profile.resumeFileName,
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-white px-5 py-2 text-xs font-semibold text-white dark:text-[#050505] hover:opacity-90 transition-opacity"
            >
              <FileDown className="h-3.5 w-3.5" />
              Download PDF
            </a>
          </div>
        </div>

        {/* Architectural Specification Sheet */}
        <article className="rounded-[2rem] border border-slate-900/10 dark:border-white/12 bg-white dark:bg-[#0A0A0D] p-7 sm:p-12 shadow-2xl print:rounded-none print:border-0 print:shadow-none print:p-0 print:text-[11px] print:leading-snug">
          {/* Header */}
          <header className="pb-8 print:pb-3 border-b border-slate-900/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 print:gap-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-white/40 mb-2">
                Curriculum Vitae
              </p>
              <h1 className="text-4xl sm:text-5xl print:text-3xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white">
                {portfolio.profile.firstName}{' '}
                <span className="font-serif italic font-normal">
                  {portfolio.profile.lastName}
                </span>
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-white/65">
                {portfolio.profile.title.replace(
                  'Software & Web Developer',
                  'Full-Stack Software Engineer'
                )}{' '}
                · {portfolio.profile.university}
              </p>
            </div>

            <div className="space-y-1.5 font-mono text-xs text-slate-600 dark:text-white/65">
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="flex items-center gap-2 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{portfolio.profile.email}</span>
                <Copy className="h-3 w-3 opacity-60 print:hidden" />
              </button>
              <a
                href={portfolio.profile.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                <span>github.com/{portfolio.profile.githubHandle}</span>
              </a>
              <a
                href={portfolio.profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>{portfolio.profile.linkedinDisplay}</span>
              </a>
              <p className="text-slate-500 dark:text-white/45">{portfolio.profile.location}</p>
            </div>
          </header>

          {/* Education */}
          <section className="py-8 print:py-3 border-b border-slate-900/10 dark:border-white/10">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-white/40 mb-4 print:mb-1.5">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                  {portfolio.profile.university}
                </h3>
                <p className="text-sm text-slate-600 dark:text-white/65">
                  {portfolio.profile.degree} — {portfolio.profile.degreeDuration}
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-white/45">
                Sonipat, India
              </span>
            </div>
          </section>

          {/* Technical Capabilities */}
          <section className="py-8 print:py-3 border-b border-slate-900/10 dark:border-white/10">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-white/40 mb-5 print:mb-2">
              Technical Capabilities
            </h2>
            <div className="grid sm:grid-cols-2 gap-5 print:gap-2.5">
              {portfolio.skillGroups.map((group) => (
                <div key={group.id}>
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
                    {group.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-white/65 leading-relaxed">
                    {group.skills.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Engineering Projects */}
          <section className="py-8 print:py-3 border-b border-slate-900/10 dark:border-white/10">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-white/40 mb-6 print:mb-2.5">
              Selected Projects
            </h2>
            <div className="space-y-7 print:space-y-2.5">
              {portfolio.featuredProjects.map((project) => (
                <div key={project.id} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-white/45">
                        {project.ownershipLabel} · {project.primaryLanguage}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[11px] print:hidden">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-300 hover:underline"
                        >
                          Live
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-600 dark:text-white/65 hover:underline"
                      >
                        Code
                        <Github className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed">
                    {project.description}
                  </p>
                  {project.metrics && (
                    <p className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                      {project.metrics.join(' · ')}
                    </p>
                  )}
                  <p className="font-mono text-[11px] text-slate-500 dark:text-white/45">
                    Stack: {project.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Problem Solving & Summary */}
          <section className="pt-8 print:pt-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-white/40 mb-3 print:mb-1.5">
              Coursework &amp; Foundations
            </h2>
            <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed">
              200+ DSA problems solved focusing on Graphs, Dynamic Programming, Trees, Binary Search,
              and complexity optimization. Hands-on experience with DBMS query tuning (PostgreSQL 15+
              EXPLAIN plans), REST API design, accessibility auditing (WCAG 2.0/2.1), and automated CI
              workflows.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
