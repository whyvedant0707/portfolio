'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Home,
  User,
  FolderGit2,
  BookOpen,
  Mail,
  FileDown,
  FileText,
  Copy,
  Check,
  Sun,
  Moon,
  Lightbulb,
  Palette,
  Github,
  Linkedin,
  ExternalLink,
  Activity,
  Terminal,
  Filter,
  Braces,
} from 'lucide-react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { portfolio } from '@/data/portfolio';
import { themes } from '@/lib/themes';
import { useTheme } from '@/components/ui/ThemeCustomizer';
import { XLogoIcon } from '@/components/ui/SocialIcons';
import { cn } from '@/lib/utils';

type ConsoleTab = 'commands' | 'stack' | 'json';

const STACK_FILTERS = [
  'All',
  'Next.js',
  'TypeScript',
  'Python',
  'PostgreSQL',
  'Playwright',
  'Supabase',
  'JavaScript',
  'HTML5',
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<ConsoleTab>('commands');
  const [selectedStack, setSelectedStack] = useState<string>('All');
  const [copiedJson, setCopiedJson] = useState(false);
  const router = useRouter();
  const { resolvedMode, setMode, setTheme } = useTheme();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }

      // Open Developer Console on `~` or `` ` `` when not typing in an input
      if (e.key === '~' || e.key === '`') {
        const target = e.target as HTMLElement | null;
        const isTyping =
          target?.tagName === 'INPUT' ||
          target?.tagName === 'TEXTAREA' ||
          target?.tagName === 'SELECT' ||
          target?.isContentEditable;
        if (!isTyping) {
          e.preventDefault();
          setOpen((prev) => {
            if (!prev) setTab('commands');
            return !prev;
          });
        }
      }
    };

    const handleOpenEvent = () => {
      setTab('commands');
      setOpen(true);
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('open-command-palette', handleOpenEvent);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('open-command-palette', handleOpenEvent);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedStack === 'All') return portfolio.featuredProjects;
    const needle = selectedStack.toLowerCase();
    return portfolio.featuredProjects.filter((p) =>
      [...p.stack, ...p.languages].some((tech) => tech.toLowerCase().includes(needle))
    );
  }, [selectedStack]);

  const rawProjectsJson = useMemo(
    () =>
      JSON.stringify(
        portfolio.featuredProjects.map((p) => ({
          id: p.id,
          title: p.title,
          ownership: p.ownershipLabel ?? 'Shipped',
          primaryLanguage: p.primaryLanguage,
          stack: p.stack,
          github: p.github,
          liveDemo: p.demo,
          metrics: p.metrics ?? [],
          architecture: p.architectureChallenge.workflow,
        })),
        null,
        2
      ),
    []
  );

  const runAndClose = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      toast.success('Email copied to clipboard', {
        description: portfolio.profile.email,
      });
    } catch {
      toast.error('Could not copy automatically', {
        description: portfolio.profile.email,
      });
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(rawProjectsJson);
      setCopiedJson(true);
      toast.success('Copied projects.json to clipboard');
      setTimeout(() => setCopiedJson(false), 1600);
    } catch {
      toast.error('Unable to copy JSON');
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = portfolio.profile.resumePath;
    link.download = portfolio.profile.resumeFileName;
    link.click();
    toast.success('Downloading resume', {
      description: portfolio.profile.resumeFileName,
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden p-0 max-w-2xl gap-0">
        <DialogTitle className="sr-only">Developer Console &amp; Command Palette</DialogTitle>
        <DialogDescription className="sr-only">
          Navigate sections, filter projects by tech stack, inspect raw projects.json specs, copy email, or download resume.
        </DialogDescription>

        {/* Top Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-900/10 dark:border-white/[0.08] bg-slate-50/70 dark:bg-white/[0.025] pr-12">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'commands', label: 'Commands', icon: Terminal },
                { id: 'stack', label: 'Stack Filter', icon: Filter },
                { id: 'json', label: 'projects.json', icon: Braces },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors',
                    active
                      ? 'bg-slate-950 text-white dark:bg-white dark:text-[#050505] font-semibold'
                      : 'text-slate-600 dark:text-white/60 hover:bg-slate-900/5 dark:hover:bg-white/[0.07]'
                  )}
                >
                  <Icon className="h-3 w-3" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline font-mono text-[10px] text-slate-400 dark:text-white/40">
            DEV CONSOLE
          </span>
        </div>

        {/* Tab 1: Command Palette */}
        {tab === 'commands' && (
          <Command className="bg-transparent dark:bg-transparent [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-slate-400 dark:[&_[cmdk-group-heading]]:text-slate-500 [&_[cmdk-group]]:px-2 [&_[cmdk-group]]:py-1">
            <CommandInput placeholder="Jump to sections, case studies, resume, or actions..." />
            <CommandList className="max-h-[360px]">
              <CommandEmpty>No results found.</CommandEmpty>

              <CommandGroup heading="Navigation">
                <CommandItem onSelect={() => runAndClose(() => router.push('/'))}>
                  <Home className="h-4 w-4 text-sky-400" />
                  <span>Home</span>
                  <CommandShortcut>/</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => runAndClose(() => router.push('/work'))}>
                  <FolderGit2 className="h-4 w-4 text-sky-400" />
                  <span>Work &amp; Engineering Index</span>
                  <CommandShortcut>/work</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => runAndClose(() => router.push('/about'))}>
                  <User className="h-4 w-4 text-sky-400" />
                  <span>About &amp; Trajectory</span>
                  <CommandShortcut>/about</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => runAndClose(() => router.push('/notes'))}>
                  <BookOpen className="h-4 w-4 text-sky-400" />
                  <span>Engineering Notes</span>
                  <CommandShortcut>/notes</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => runAndClose(() => router.push('/resume'))}>
                  <FileText className="h-4 w-4 text-sky-400" />
                  <span>Interactive Resume / CV</span>
                  <CommandShortcut>/resume</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => runAndClose(() => router.push('/#activity'))}>
                  <Activity className="h-4 w-4 text-sky-400" />
                  <span>Engineering Output &amp; Shell</span>
                </CommandItem>
                <CommandItem onSelect={() => runAndClose(() => router.push('/#contact'))}>
                  <Mail className="h-4 w-4 text-sky-400" />
                  <span>Let&apos;s Talk (Contact)</span>
                </CommandItem>
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading="Quick Actions">
                <CommandItem onSelect={() => runAndClose(() => void handleCopyEmail())}>
                  <Copy className="h-4 w-4 text-emerald-400" />
                  <span>Copy Email Address</span>
                  <CommandShortcut>{portfolio.profile.email}</CommandShortcut>
                </CommandItem>
                <CommandItem onSelect={() => runAndClose(handleDownloadResume)}>
                  <FileDown className="h-4 w-4 text-emerald-400" />
                  <span>Download Resume PDF</span>
                </CommandItem>
                <CommandItem onSelect={() => setTab('json')}>
                  <Braces className="h-4 w-4 text-indigo-400" />
                  <span>Inspect raw projects.json specs</span>
                </CommandItem>
                <CommandItem onSelect={() => setTab('stack')}>
                  <Filter className="h-4 w-4 text-indigo-400" />
                  <span>Filter projects by tech stack</span>
                </CommandItem>
                <CommandItem
                  onSelect={() =>
                    runAndClose(() => window.dispatchEvent(new CustomEvent('toggle-studio-light')))
                  }
                >
                  <Lightbulb className="h-4 w-4 text-amber-400" />
                  <span>Toggle Studio Overhead Lamp</span>
                </CommandItem>
                <CommandItem
                  onSelect={() =>
                    runAndClose(() => setMode(resolvedMode === 'dark' ? 'light' : 'dark'))
                  }
                >
                  {resolvedMode === 'dark' ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4 text-indigo-400" />
                  )}
                  <span>Switch to {resolvedMode === 'dark' ? 'Light' : 'Dark'} Mode</span>
                </CommandItem>
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading="Case Studies (Verified GitHub)">
                {portfolio.featuredProjects.map((project) => (
                  <CommandItem
                    key={project.id}
                    value={`${project.title} ${project.tagline} ${project.stack.join(' ')}`}
                    onSelect={() => runAndClose(() => router.push(`/work/${project.slug}`))}
                  >
                    <span className="font-mono text-[10px] text-slate-400 w-5">
                      {project.indexLabel}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="truncate font-medium">{project.title}</span>
                      <span className="truncate text-xs text-slate-500 dark:text-white/45">
                        {project.tagline}
                      </span>
                    </div>
                    <CommandShortcut>{project.primaryLanguage}</CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading="Social & Profiles">
                <CommandItem
                  onSelect={() =>
                    runAndClose(() =>
                      window.open(portfolio.profile.githubReposUrl, '_blank', 'noopener,noreferrer')
                    )
                  }
                >
                  <Github className="h-4 w-4" />
                  <span>Open GitHub Repositories</span>
                  <ExternalLink className="ml-auto h-3.5 w-3.5 opacity-60" />
                </CommandItem>
                <CommandItem
                  onSelect={() =>
                    runAndClose(() =>
                      window.open(portfolio.profile.linkedinUrl, '_blank', 'noopener,noreferrer')
                    )
                  }
                >
                  <Linkedin className="h-4 w-4" />
                  <span>Open LinkedIn Profile</span>
                  <ExternalLink className="ml-auto h-3.5 w-3.5 opacity-60" />
                </CommandItem>
                <CommandItem
                  onSelect={() =>
                    runAndClose(() =>
                      window.open(portfolio.profile.xUrl, '_blank', 'noopener,noreferrer')
                    )
                  }
                >
                  <XLogoIcon className="h-4 w-4" />
                  <span>Open X Profile</span>
                  <ExternalLink className="ml-auto h-3.5 w-3.5 opacity-60" />
                </CommandItem>
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading="Accent Themes">
                {themes.map((t) => (
                  <CommandItem
                    key={t.name}
                    value={`theme accent palette ${t.label}`}
                    onSelect={() =>
                      runAndClose(() => {
                        setTheme(t);
                        toast.success(`Theme updated to ${t.label}`);
                      })
                    }
                  >
                    <Palette className="h-4 w-4" />
                    <span>Accent: {t.label}</span>
                    <span
                      aria-hidden="true"
                      className="ml-auto h-3 w-3 rounded-full border border-white/20"
                      style={{ backgroundColor: t.hex.primary }}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        )}

        {/* Tab 2: Live Tech Stack Project Filter */}
        {tab === 'stack' && (
          <div className="p-4 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {STACK_FILTERS.map((tech) => {
                const active = selectedStack === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedStack(tech)}
                    className={cn(
                      'rounded-full border px-3 py-1 font-mono text-[11px] transition-colors',
                      active
                        ? 'border-sky-400/60 bg-sky-500/20 text-sky-700 dark:text-sky-200'
                        : 'border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-white/60 hover:border-white/25'
                    )}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>

            <div className="max-h-[300px] overflow-y-auto space-y-2 pr-1">
              {filteredProjects.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500 dark:text-white/45">
                  No shipped projects match &ldquo;{selectedStack}&rdquo;.
                </p>
              ) : (
                filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-xl border border-slate-900/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-950 dark:text-white">
                        <span className="font-mono text-[11px] text-slate-400 mr-2">
                          {project.indexLabel}
                        </span>
                        {project.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-white/55 truncate mt-0.5">
                        {project.tagline}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg border border-slate-900/10 dark:border-white/10 px-2.5 py-1 font-mono text-[10px] text-slate-700 dark:text-white/75 hover:bg-white/10"
                        >
                          Live ↗
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => runAndClose(() => router.push(`/work/${project.slug}`))}
                        className="rounded-lg bg-slate-950 dark:bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-white dark:text-[#050505]"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Raw projects.json Spec Inspector */}
        {tab === 'json' && (
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-slate-500 dark:text-white/50">
                src/data/projects.json ({portfolio.featuredProjects.length} shipped specs)
              </span>
              <button
                type="button"
                onClick={() => void handleCopyJson()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-white/80 hover:bg-white/10 transition-colors"
              >
                {copiedJson ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy JSON
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-[320px] overflow-auto rounded-xl border border-slate-900/10 dark:border-white/10 bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-emerald-300/90">
              <code>{rawProjectsJson}</code>
            </pre>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-slate-900/10 bg-slate-50/70 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-slate-400">
          <span>↑↓ navigate · ↵ select · esc close</span>
          <span>~ or ⌘K</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
