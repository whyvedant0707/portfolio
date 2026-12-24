'use client';

import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
  ReactNode,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Sun, Moon, Monitor, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import {
  themes,
  ThemeColors,
  defaultTheme,
  applyThemeVariables,
  getThemeByName,
} from '@/lib/themes';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: ThemeColors;
  mode: ThemeMode;
  setTheme: (theme: ThemeColors) => void;
  setMode: (mode: ThemeMode) => void;
  resolvedMode: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemMode(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyModeClass(nextMode: 'light' | 'dark') {
  const root = document.documentElement;
  if (nextMode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeColors>(defaultTheme);
  const [mode, setModeState] = useState<ThemeMode>('dark');
  const [resolvedMode, setResolvedMode] = useState<'light' | 'dark'>('dark');

  // Hydrate saved preferences once on mount
  useEffect(() => {
    try {
      const savedThemeName = localStorage.getItem('theme-name');
      const savedMode = localStorage.getItem('theme-mode') as ThemeMode | null;

      const resolvedTheme = savedThemeName ? getThemeByName(savedThemeName) : defaultTheme;
      setThemeState(resolvedTheme);
      applyThemeVariables(resolvedTheme, document.documentElement);

      const initialMode: ThemeMode =
        savedMode === 'light' || savedMode === 'dark' || savedMode === 'system'
          ? savedMode
          : 'dark';
      setModeState(initialMode);

      const activeMode = initialMode === 'system' ? getSystemMode() : initialMode;
      setResolvedMode(activeMode);
      applyModeClass(activeMode);
    } catch {
      applyThemeVariables(defaultTheme, document.documentElement);
      applyModeClass('dark');
    }
  }, []);

  // Keep system preference synced when mode === 'system'
  useEffect(() => {
    if (mode !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      const activeMode = mediaQuery.matches ? 'dark' : 'light';
      setResolvedMode(activeMode);
      applyModeClass(activeMode);
    };

    sync();
    mediaQuery.addEventListener('change', sync);
    return () => mediaQuery.removeEventListener('change', sync);
  }, [mode]);

  const setTheme = useCallback((newTheme: ThemeColors) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem('theme-name', newTheme.name);
    } catch {
      // Ignore storage errors (private mode)
    }
    applyThemeVariables(newTheme, document.documentElement);
    window.dispatchEvent(new CustomEvent('portfolio-theme-change', { detail: newTheme.name }));
  }, []);

  const setMode = useCallback((newMode: ThemeMode) => {
    setModeState(newMode);
    try {
      localStorage.setItem('theme-mode', newMode);
    } catch {
      // Ignore storage errors
    }
    const activeMode = newMode === 'system' ? getSystemMode() : newMode;
    setResolvedMode(activeMode);
    applyModeClass(activeMode);
  }, []);

  // Always render ThemeContext.Provider so SSR and first client render never crash
  return (
    <ThemeContext.Provider value={{ theme, mode, setTheme, setMode, resolvedMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export function ThemeCustomizer() {
  const { theme, mode, setTheme, setMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const modeOptions: {
    value: ThemeMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'system', label: 'System', icon: Monitor },
  ];

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-9 w-9 p-0 rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08]"
        aria-label="Customize theme"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
      >
        <Palette className="h-4 w-4 text-slate-700 dark:text-slate-200" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-label="Theme settings"
              initial={{ opacity: 0, scale: 0.96, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="fixed top-[4.5rem] right-4 sm:right-6 z-50 w-72 rounded-2xl border border-slate-200 dark:border-white/[0.1] bg-white/95 dark:bg-[#0C101A]/95 backdrop-blur-xl shadow-2xl shadow-black/20 p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Appearance
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Live accent & surface mode
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
                  aria-label="Close theme settings"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-5">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2.5">
                  Accent Palette
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {themes.map((t) => {
                    const active = theme.name === t.name;
                    return (
                      <button
                        type="button"
                        key={t.name}
                        onClick={() => setTheme(t)}
                        className={cn(
                          'relative group rounded-xl border p-2 transition-all text-left',
                          active
                            ? 'border-primary-500 bg-primary-500/10'
                            : 'border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2]'
                        )}
                        aria-label={`Select ${t.label} theme`}
                        aria-pressed={active}
                      >
                        <div className="flex gap-0.5 h-5 rounded-md overflow-hidden mb-1.5">
                          <span
                            className="flex-1"
                            style={{ backgroundColor: t.hex.primary }}
                          />
                          <span
                            className="flex-1"
                            style={{ backgroundColor: t.hex.accent }}
                          />
                        </div>
                        <span className="block text-[10px] font-medium text-slate-700 dark:text-slate-300 truncate">
                          {t.label}
                        </span>
                        {active && (
                          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-primary-500 text-slate-950 flex items-center justify-center shadow">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2.5">
                  Mode
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {modeOptions.map((opt) => {
                    const active = mode === opt.value;
                    return (
                      <button
                        type="button"
                        key={opt.value}
                        onClick={() => setMode(opt.value)}
                        className={cn(
                          'flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-xl border transition-all',
                          active
                            ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
                            : 'border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/[0.2]'
                        )}
                        aria-pressed={active}
                      >
                        <opt.icon className="h-4 w-4" />
                        <span className="text-[11px] font-medium">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
