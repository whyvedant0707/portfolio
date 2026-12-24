'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Github, Linkedin, Mail, ArrowUp, FileText, Copy, Check } from 'lucide-react';
import { XLogoIcon } from '@/components/ui/SocialIcons';
import { profile } from '@/data/profile';
import { featuredProjects } from '@/data/projects';

const socialLinks = [
  { href: profile.githubReposUrl, icon: Github, label: 'GitHub', external: true },
  { href: profile.linkedinUrl, icon: Linkedin, label: 'LinkedIn', external: true },
  { href: profile.xUrl, icon: XLogoIcon, label: 'X', external: true },
  { href: `mailto:${profile.email}`, icon: Mail, label: 'Email', external: false },
];

const navigateLinks = [
  { href: '/#about', label: 'About & Stack' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#blog', label: 'Blog' },
  { href: '/#contact', label: 'Contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success('Email copied to clipboard', { description: profile.email });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Could not copy automatically', { description: profile.email });
    }
  };

  return (
    <footer
      className="relative border-t border-slate-200/80 dark:border-white/[0.08] bg-white/60 dark:bg-[#05070B]"
      role="contentinfo"
    >
      <div className="container-custom py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Availability */}
          <div className="space-y-4">
            <Link
              href="/#hero"
              className="inline-flex items-center gap-2.5 text-lg font-bold text-slate-900 dark:text-white"
              aria-label={`${profile.name} home`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary-500/30 bg-primary-500/10 font-mono text-xs font-bold text-primary-600 dark:text-primary-400">
                {profile.initials}
              </span>
              <span className="tracking-tight">{profile.name}</span>
            </Link>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              {profile.degree} student at {profile.university} ({profile.degreeDuration}).
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{profile.availability}</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.03] text-slate-600 dark:text-slate-400 hover:border-primary-500/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Navigate
            </h3>
            <ul className="space-y-2.5">
              {navigateLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Shipped Projects */}
          <nav aria-label="Shipped projects">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Shipped Projects
            </h3>
            <ul className="space-y-2.5">
              {featuredProjects.map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Direct Contact */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Connect
            </h3>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-white/[0.03] px-3 py-2.5 text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-primary-500/40 transition-colors text-left"
              >
                <span className="truncate">{profile.email}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                )}
              </button>

              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                <FileText className="h-3.5 w-3.5" />
                Download Resume (PDF)
              </a>

              <p className="text-xs text-slate-500 dark:text-slate-400">{profile.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {currentYear} {profile.name} · {profile.university}. Built with Next.js, Tailwind CSS &amp; shadcn/ui.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-primary-500/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
