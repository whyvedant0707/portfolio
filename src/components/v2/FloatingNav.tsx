'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Sun, Moon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/ui/ThemeCustomizer';
import { portfolio } from '@/data/portfolio';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/#about', label: 'About', id: 'about' },
  { href: '/#work', label: 'Work', id: 'work' },
  { href: '/resume', label: 'Resume', id: 'resume' },
];

export function FloatingNav() {
  const pathname = usePathname();
  const { resolvedMode, setMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const update = () => setIstTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const openCommand = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-4 sm:top-5 inset-x-0 z-50 flex justify-center px-3 sm:px-4 pointer-events-none">
      <div className="pointer-events-auto relative flex flex-col items-center max-w-full">
        <nav
          aria-label="Primary navigation"
          className="liquid-glass-strong flex items-center gap-1 sm:gap-2 rounded-full px-2.5 sm:px-3 py-1.5 sm:py-2 max-w-full"
        >
          {/* Logo / Name */}
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full px-2 py-1 text-xs font-semibold tracking-tight text-slate-900 dark:text-white hover:opacity-85 transition-opacity shrink-0"
            aria-label={`${portfolio.profile.name} home`}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-900/15 dark:border-white/20 bg-slate-900/5 dark:bg-white/10 font-mono text-[10px] font-bold">
              {portfolio.profile.initials}
            </span>
            <span className="hidden sm:inline">{portfolio.profile.firstName}</span>
          </Link>

          <span
            aria-hidden="true"
            className="hidden md:block h-4 w-px bg-slate-900/10 dark:bg-white/10"
          />

          {/* Desktop Center Links */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const active =
                (link.href === '/resume' && pathname === '/resume') ||
                (link.id === 'work' && pathname.startsWith('/projects'));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                    active
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-[#050505]'
                      : 'text-slate-600 dark:text-white/65 hover:text-slate-950 dark:hover:text-white'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="hidden lg:block h-4 w-px bg-slate-900/10 dark:bg-white/10"
          />

          {/* Real-Time Telemetry & Status Pill (desktop + tablet) */}
          <div
            className="hidden lg:inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-1 text-[10px] font-mono text-emerald-700 dark:text-emerald-300 shrink-0"
            aria-label="Availability status and local time"
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="whitespace-nowrap">Available for SWE Roles</span>
            <span aria-hidden="true" className="text-emerald-500/40">
              |
            </span>
            <span className="tabular-nums text-slate-700 dark:text-white/75 min-w-[68px]">
              {istTime ? `${istTime} IST` : '--:--:-- IST'}
            </span>
          </div>

          {/* Compact Mobile Status Dot + IST */}
          <span
            className="inline-flex lg:hidden items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2 py-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-300 shrink-0"
            aria-label="Available for SWE roles"
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="hidden sm:inline tabular-nums">
              {istTime ? `${istTime.slice(0, 5)} IST` : 'SWE'}
            </span>
            <span className="sm:hidden">SWE</span>
          </span>

          {/* Cmd + K Trigger */}
          <button
            type="button"
            onClick={openCommand}
            aria-label="Open developer console and command palette (Cmd+K or ~)"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 dark:border-white/12 bg-slate-900/5 dark:bg-white/[0.07] px-2.5 py-1.5 text-[11px] font-mono text-slate-700 dark:text-white/85 hover:bg-slate-900/10 dark:hover:bg-white/15 transition-colors shrink-0"
          >
            <Search className="h-3 w-3" />
            <span>⌘K</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setMode(resolvedMode === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${resolvedMode === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/10 bg-transparent text-slate-700 dark:text-white/75 hover:bg-slate-900/10 dark:hover:bg-white/10 hover:text-slate-950 dark:hover:text-white transition-colors shrink-0"
          >
            {resolvedMode === 'dark' ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-white/80 hover:bg-white/10 transition-colors shrink-0"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </nav>

        {/* Mobile Floating Liquid-Glass Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="liquid-glass-strong md:hidden mt-2 w-60 rounded-2xl p-2"
            >
              <div className="mb-1.5 flex items-center justify-between px-3 py-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-300 border-b border-slate-900/10 dark:border-white/10">
                <span>Available · SWE</span>
                <span className="tabular-nums text-slate-500 dark:text-white/60">
                  {istTime ? `${istTime} IST` : 'IST'}
                </span>
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-white/80 hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-white/80 hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors"
              >
                Contact
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
