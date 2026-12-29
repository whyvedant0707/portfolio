import type { ProjectVisualType } from '@/data/projects';

export function ProjectVisual({ type }: { type: ProjectVisualType }) {
  if (type === 'primordial') {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full p-5 bg-gradient-to-br from-[#06121E] via-[#0B1426] to-[#080C17] flex flex-col justify-between gap-3"
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5 text-sky-300">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            primordial / wcag-audit
          </span>
          <span className="rounded bg-emerald-500/15 border border-emerald-400/25 px-1.5 py-0.5 text-emerald-300">
            DOM Verified
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 flex-1">
          <div className="rounded-lg border border-rose-400/25 bg-rose-500/5 p-2.5 flex flex-col justify-between">
            <span className="text-[9px] font-mono uppercase tracking-wider text-rose-300">
              Before · Violation
            </span>
            <code className="inline-block w-fit max-w-full rounded-md border border-rose-400/35 bg-[#050911]/85 px-2 py-1 text-[10px] font-mono leading-snug shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] break-all">
              <span className="text-slate-500">&lt;</span>
              <span className="text-rose-300">img</span>{' '}
              <span className="text-sky-300">src</span>
              <span className="text-slate-500">=</span>
              <span className="text-amber-200">&quot;hero.png&quot;</span>
              <span className="text-slate-500">&gt;</span>
            </code>
            <span className="text-[9px] font-mono text-rose-300/80">WCAG 1.1.1 · Serious</span>
          </div>

          <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/5 p-2.5 flex flex-col justify-between">
            <span className="text-[9px] font-mono uppercase tracking-wider text-emerald-300">
              After · AI Patch
            </span>
            <code className="inline-block w-fit max-w-full rounded-md border border-emerald-400/35 bg-[#050911]/85 px-2 py-1 text-[10px] font-mono leading-snug shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] break-all">
              <span className="text-slate-500">&lt;</span>
              <span className="text-emerald-300">img</span>{' '}
              <span className="text-sky-300">alt</span>
              <span className="text-slate-500">=</span>
              <span className="text-emerald-200">&quot;Dashboard&quot;</span>
              <span className="text-slate-500">&gt;</span>
            </code>
            <span className="text-[9px] font-mono text-emerald-300/80">
              Axe-core · 0 regressions
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/[0.08] pt-2">
          <span>Playwright + Axe-core</span>
          <span className="text-sky-300">Zod Validated</span>
        </div>
      </div>
    );
  }

  if (type === 'leadgen') {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full p-5 bg-gradient-to-br from-[#0F0A1E] via-[#0D1022] to-[#080B14] flex flex-col justify-between gap-3"
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="text-indigo-300">leadgen / analyze-leads</span>
          <span className="rounded bg-indigo-500/15 border border-indigo-400/25 px-1.5 py-0.5 text-indigo-300">
            Supabase
          </span>
        </div>

        <div className="space-y-2 my-auto">
          {[
            { name: 'Candidate CSV Import', meta: 'Deduplicated · Filtered', ok: true },
            { name: 'Website Signal Validator', meta: 'Source URL + Timestamp', ok: true },
            { name: 'Evidence Persistence', meta: 'PostgreSQL / RLS Scoped', ok: true },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2"
            >
              <span className="text-[11px] font-medium text-slate-100">{row.name}</span>
              <span className="text-[9px] font-mono text-emerald-300">{row.meta}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/[0.08] pt-2">
          <span>Next.js + Vitest</span>
          <span className="text-indigo-300">Live on Vercel</span>
        </div>
      </div>
    );
  }

  if (type === 'netflix-db') {
    const bars = [
      { label: 'Before (30Q)', width: '100%', val: '13,552 ms', tone: 'bg-rose-400/70' },
      { label: 'After (30Q)', width: '6%', val: '748 ms (18.1×)', tone: 'bg-emerald-400' },
      { label: 'R19 Base', width: '94%', val: '12,718 ms', tone: 'bg-amber-400/70' },
      { label: 'R19 Tuned', width: '2%', val: '40.9 ms (311×)', tone: 'bg-sky-400' },
    ];
    return (
      <div
        aria-hidden="true"
        className="w-full h-full p-5 bg-gradient-to-br from-[#161006] via-[#121118] to-[#08090F] flex flex-col justify-between gap-3"
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="text-amber-300">de_project / explain-analyze</span>
          <span className="text-emerald-300">4.01M rows</span>
        </div>

        <div className="space-y-2.5 my-auto">
          {bars.map((bar) => (
            <div key={bar.label} className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-300">{bar.label}</span>
                <span className="text-slate-200">{bar.val}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                <div className={`h-full rounded-full ${bar.tone}`} style={{ width: bar.width }} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/[0.08] pt-2">
          <span>PostgreSQL 15+ · PLpgSQL</span>
          <span className="text-amber-300">29/30 targets met</span>
        </div>
      </div>
    );
  }

  if (type === 'netglass') {
    const cards = [
      { title: 'Interstellar', year: '2014', tag: 'Sci-Fi' },
      { title: 'Inception', year: '2010', tag: 'Thriller' },
      { title: 'Dune: Part Two', year: '2024', tag: 'Movie' },
    ];
    return (
      <div
        aria-hidden="true"
        className="w-full h-full p-5 bg-gradient-to-br from-[#130B24] via-[#0F1226] to-[#080C17] flex flex-col justify-between gap-3"
      >
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
          <div className="flex-1 rounded-md border border-white/[0.1] bg-white/[0.05] px-2.5 py-1 text-slate-300 truncate">
            search: &quot;sci-fi&quot; · debounced
          </div>
          <span className="rounded-md border border-indigo-400/30 bg-indigo-500/15 px-2 py-1 text-indigo-300">
            OMDb API
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 flex-1">
          {cards.map((c, idx) => (
            <div
              key={c.title}
              className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-2 flex flex-col justify-between"
            >
              <div
                className={`h-10 rounded-md mb-1.5 ${
                  idx === 0
                    ? 'bg-gradient-to-br from-sky-500/35 to-indigo-500/20'
                    : idx === 1
                      ? 'bg-gradient-to-br from-indigo-500/35 to-purple-500/20'
                      : 'bg-gradient-to-br from-amber-500/30 to-sky-500/20'
                }`}
              />
              <div>
                <p className="text-[10px] font-semibold text-slate-100 truncate">{c.title}</p>
                <p className="text-[9px] font-mono text-slate-400">
                  {c.year} · {c.tag}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/[0.08] pt-2">
          <span>filter() · sort() · dark mode</span>
          <span className="text-indigo-300">localStorage favs</span>
        </div>
      </div>
    );
  }

  if (type === 'capstone') {
    const hubs = ['Tech', 'Code', 'Art', 'Books', 'Music', 'Gaming', 'Movies', 'Travel'];
    return (
      <div
        aria-hidden="true"
        className="w-full h-full p-5 bg-gradient-to-br from-[#061816] via-[#08151D] to-[#080C14] flex flex-col justify-between gap-3"
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="text-emerald-300">snw-capstone / underexplore</span>
          <span>13 hubs · Vercel</span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 my-auto">
          {hubs.map((hub) => (
            <div
              key={hub}
              className="rounded-lg border border-emerald-400/20 bg-white/[0.04] px-2 py-2.5 text-center text-[10px] font-medium text-slate-200"
            >
              {hub}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/[0.08] pt-2">
          <span>Home · Explore · Profile · Login</span>
          <span className="text-emerald-300">Live on Vercel</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-full h-full p-5 bg-gradient-to-br from-[#0C1220] via-[#0B101B] to-[#070A12] flex flex-col justify-center items-center text-center gap-2"
    >
      <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-slate-300">
        Roadmap Architecture Spec
      </span>
      <p className="text-xs text-slate-400 max-w-xs">
        Planned build exploring scalable full-stack patterns and developer tooling.
      </p>
    </div>
  );
}
