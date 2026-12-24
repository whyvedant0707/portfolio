'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Home,
  User,
  FolderGit2,
  BookOpen,
  Mail,
  FileDown,
  Copy,
  Sun,
  Moon,
  Palette,
  Github,
  Linkedin,
  ExternalLink,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { profile } from '@/data/profile';
import { featuredProjects } from '@/data/projects';
import { themes } from '@/lib/themes';
import { useTheme } from '@/components/ui/ThemeCustomizer';
import { XLogoIcon } from '@/components/ui/SocialIcons';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { resolvedMode, setMode, setTheme } = useTheme();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const handleOpenEvent = () => setOpen(true);

    window.addEventListener('keydown', handleKey);
    window.addEventListener('open-command-palette', handleOpenEvent);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('open-command-palette', handleOpenEvent);
    };
  }, []);

  const runAndClose = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success('Email copied to clipboard', {
        description: profile.email,
      });
    } catch {
      toast.error('Could not copy automatically', {
        description: profile.email,
      });
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = profile.resumePath;
    link.download = profile.resumeFileName;
    link.click();
    toast.success('Downloading resume', {
      description: profile.resumeFileName,
    });
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Jump to sections, projects, links, or actions..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runAndClose(() => router.push('/#hero'))}>
            <Home className="h-4 w-4 text-primary-500" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => runAndClose(() => router.push('/#about'))}>
            <User className="h-4 w-4 text-primary-500" />
            <span>About &amp; Tech Stack</span>
          </CommandItem>
          <CommandItem onSelect={() => runAndClose(() => router.push('/#projects'))}>
            <FolderGit2 className="h-4 w-4 text-primary-500" />
            <span>Featured Projects</span>
          </CommandItem>
          <CommandItem onSelect={() => runAndClose(() => router.push('/#blog'))}>
            <BookOpen className="h-4 w-4 text-primary-500" />
            <span>Technical Blog</span>
          </CommandItem>
          <CommandItem onSelect={() => runAndClose(() => router.push('/#contact'))}>
            <Mail className="h-4 w-4 text-primary-500" />
            <span>Contact</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runAndClose(() => void handleCopyEmail())}>
            <Copy className="h-4 w-4 text-emerald-500" />
            <span>Copy Email Address</span>
            <CommandShortcut>{profile.email}</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => runAndClose(handleDownloadResume)}>
            <FileDown className="h-4 w-4 text-emerald-500" />
            <span>Download Resume (PDF)</span>
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAndClose(() => setMode(resolvedMode === 'dark' ? 'light' : 'dark'))
            }
          >
            {resolvedMode === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-500" />
            )}
            <span>Switch to {resolvedMode === 'dark' ? 'Light' : 'Dark'} Mode</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Featured GitHub Projects">
          {featuredProjects.map((project) => (
            <CommandItem
              key={project.id}
              value={`${project.title} ${project.tagline} ${project.stack.join(' ')}`}
              onSelect={() => runAndClose(() => router.push(`/projects/${project.id}`))}
            >
              <FolderGit2 className="h-4 w-4 opacity-75" />
              <div className="flex flex-col min-w-0">
                <span className="truncate font-medium">{project.title}</span>
                <span className="truncate text-xs text-slate-500 dark:text-slate-400">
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
                window.open(profile.githubReposUrl, '_blank', 'noopener,noreferrer')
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
                window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer')
              )
            }
          >
            <Linkedin className="h-4 w-4" />
            <span>Open LinkedIn Profile</span>
            <ExternalLink className="ml-auto h-3.5 w-3.5 opacity-60" />
          </CommandItem>
          <CommandItem
            onSelect={() =>
              runAndClose(() => window.open(profile.xUrl, '_blank', 'noopener,noreferrer'))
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

      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/70 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-slate-400">
        <span>↑↓ navigate · ↵ select · esc close</span>
        <span>⌘K</span>
      </div>
    </CommandDialog>
  );
}
