'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Search, Sun, Moon } from 'lucide-react';
import { ThemeCustomizer, useTheme } from '@/components/ui/ThemeCustomizer';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'about', href: '/#about', label: 'About' },
  { id: 'projects', href: '/#projects', label: 'Projects' },
  { id: 'blog', href: '/#blog', label: 'Blog' },
  { id: 'contact', href: '/#contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolvedMode, setMode } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') {
      if (pathname.startsWith('/projects')) setActiveSection('projects');
      else if (pathname.startsWith('/blog')) setActiveSection('blog');
      else setActiveSection('');
      return;
    }

    const sectionIds = ['hero', ...navItems.map((i) => i.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id === 'hero' ? '' : visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
    setMobileMenuOpen(false);
  };

  const toggleMode = () => {
    setMode(resolvedMode === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/80 dark:bg-[#07090F]/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/[0.08] shadow-sm shadow-black/5'
          : 'bg-white/30 dark:bg-[#07090F]/30 backdrop-blur-md border-b border-transparent'
      )}
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-primary-500 via-accent-400 to-primary-400"
      />

      <nav
        className="container-custom flex h-16 items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link
          href="/#hero"
          className="group flex items-center gap-2.5 shrink-0"
          aria-label={`${profile.name} home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary-500/30 bg-primary-500/10 font-mono text-xs font-bold tracking-tight text-primary-600 dark:text-primary-400 transition-colors group-hover:bg-primary-500 group-hover:text-slate-950">
            {profile.initials}
          </span>
          <span className="hidden sm:inline text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
            {profile.firstName}
            <span className="text-slate-400 dark:text-slate-500 font-normal">
              .{profile.lastName.toLowerCase()}
            </span>
          </span>
        </Link>

        {/* Centered floating pill nav */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] backdrop-blur-md p-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  'relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors',
                  isActive
                    ? 'text-primary-700 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-primary-500/15 dark:bg-white/[0.1] border border-primary-500/20 dark:border-white/[0.1]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openPalette}
            className="inline-flex items-center gap-2 h-9 px-2.5 sm:px-3 rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-xs text-slate-600 dark:text-slate-300 transition-colors"
            aria-label="Open command palette (Cmd+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/[0.07] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/[0.1]">
              Cmd + K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleMode}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-slate-700 dark:text-slate-200 transition-colors"
            aria-label={`Switch to ${resolvedMode === 'dark' ? 'light' : 'dark'} mode`}
          >
            {resolvedMode === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <ThemeCustomizer />

          <button
            type="button"
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-b border-slate-200 dark:border-white/[0.08] bg-white/95 dark:bg-[#07090F]/95 backdrop-blur-xl"
          >
            <div className="container-custom py-4 space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary-500/12 text-primary-700 dark:text-primary-300'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-primary-500" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
