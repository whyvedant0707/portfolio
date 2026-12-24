'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { featuredProjects } from '@/data/projects';

interface HistoryEntry {
  command: string;
  response: string;
}

const COMMANDS = [
  'help',
  'whoami',
  'education',
  'skills',
  'projects',
  'contact',
  'socials',
  'resume',
  'ls',
  'clear',
];

const QUICK_CHIPS = ['whoami', 'education', 'projects', 'skills', 'contact'];

export function TerminalEmulator() {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [entries, setEntries] = useState<HistoryEntry[]>([
    {
      command: 'whoami',
      response: `${profile.name} — ${profile.title}\n${profile.university} · ${profile.location}`,
    },
    {
      command: '',
      response: "Tip: type 'help' or click a chip below. (↑/↓ history · Tab autocomplete)",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [entries]);

  const resolveCommand = (raw: string): string => {
    const cmd = raw.trim().toLowerCase();

    switch (cmd) {
      case 'help':
        return [
          'Commands:',
          '  whoami      Profile summary',
          '  education   University & degree details',
          '  projects    Verified GitHub repos & live demos',
          '  skills      Core stack grouped by domain',
          '  contact     Email & location',
          '  socials     GitHub, LinkedIn, X',
          '  resume      Download resume PDF',
          '  ls          List virtual files',
          '  clear       Clear output',
        ].join('\n');
      case 'whoami':
        return `${profile.name} — ${profile.title}\nBio: "${profile.githubBio}"`;
      case 'education':
        return `${profile.university}\n${profile.degree} (${profile.degreeDuration})\nLocation: Sonipat, India`;
      case 'skills':
        return [
          'Languages : TypeScript · JavaScript · Python · HTML5 · CSS3 · C++ · Java · SQL',
          'Frontend  : React · Next.js · Tailwind CSS · shadcn/ui · Framer Motion',
          'Backend   : Node.js · Express · FastAPI · Zod · Playwright · Axe-core · Postgres · MongoDB',
          'Cloud     : Git · GitHub · Vercel · Replit · GitHub Pages · Docker · CI/CD',
        ].join('\n');
      case 'projects':
        return featuredProjects
          .map((p) => `• ${p.title.padEnd(13)} [${p.primaryLanguage}] — ${p.demo ?? p.github}`)
          .join('\n');
      case 'contact':
        return `Email    : ${profile.email}\nLocation : ${profile.location}`;
      case 'socials':
        return [
          `GitHub   : ${profile.githubReposUrl}`,
          `LinkedIn : ${profile.linkedinUrl}`,
          `X        : ${profile.xUrl}`,
        ].join('\n');
      case 'resume': {
        const a = document.createElement('a');
        a.href = profile.resumePath;
        a.download = profile.resumeFileName;
        a.click();
        return `Downloading ${profile.resumeFileName}...`;
      }
      case 'ls':
        return 'primordial/   netglass/   snw-capstone/   blog/   resume.pdf';
      case 'clear':
        return '__CLEAR__';
      case '':
        return '';
      default:
        return `zsh: command not found: ${raw.trim()} — try 'help'`;
    }
  };

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    const response = resolveCommand(raw);

    if (response === '__CLEAR__') {
      setEntries([]);
    } else if (trimmed !== '') {
      setEntries((prev) => [...prev, { command: trimmed, response }]);
      setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    } else {
      setEntries((prev) => [...prev, { command: '', response: '' }]);
    }

    setHistoryIndex(-1);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      execute(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
        return;
      }
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = COMMANDS.find((cmd) => cmd.startsWith(q));
      if (match) setInput(match);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.32 }}
      className="min-w-0 w-full max-w-full h-full flex flex-col rounded-2xl overflow-hidden border border-slate-800 bg-[#05080F] shadow-2xl shadow-black/30"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#0B101B]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="text-[11px] font-mono text-slate-400">
          {profile.githubHandle}@nst: ~
        </span>
        <span className="text-[10px] font-mono text-emerald-400/90">zsh</span>
      </div>

      <div
        ref={scrollRef}
        onClick={() => {
          const selection = window.getSelection()?.toString();
          if (!selection) inputRef.current?.focus({ preventScroll: true });
        }}
        className="flex-1 min-h-[260px] max-h-[340px] overflow-y-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300 cursor-text"
      >
        {entries.map((item, i) => (
          <div key={i} className="mb-2.5 last:mb-1">
            {item.command !== '' && (
              <div className="flex items-center gap-1.5 text-slate-200">
                <span className="text-emerald-400">➜</span>
                <span className="text-primary-400">~</span>
                <span>{item.command}</span>
              </div>
            )}
            {item.response && (
              <pre className="mt-1 whitespace-pre-wrap break-words font-mono text-slate-400">
                {item.response}
              </pre>
            )}
          </div>
        ))}

        <div className="flex items-center gap-1.5 text-slate-100 mt-1">
          <span className="text-emerald-400 shrink-0">➜</span>
          <span className="text-primary-400 shrink-0">~</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
            aria-label="Interactive terminal input"
            placeholder="type 'help'..."
            className="flex-1 min-w-0 bg-transparent outline-none text-slate-100 placeholder-slate-600 caret-primary-400"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 border-t border-white/[0.08] bg-[#080C15]">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => execute(chip)}
            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-primary-400/50 hover:text-primary-300 transition-colors"
          >
            $ {chip}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
