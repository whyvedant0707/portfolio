import type { ProjectVisualType } from '@/data/projects';

export function ProjectVisual({ type }: { type: ProjectVisualType }) {
  if (type === 'primordial') {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full p-5 bg-gradient-to-br from-[#06121E] via-[#0B1426] to-[#080C17] flex flex-col justify-between gap-3"
      >
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5 text-primary-300">
            <span className="h-2 w-2 rounded-full bg-primary-400" />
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
            <code className="text-[10px] font-mono text-slate-200 leading-snug">
              {'<img src="hero.png">'}
            </code>
            <span className="text-[9px] font-mono text-rose-300/80">
              WCAG 1.1.1 · Serious
            </span>
          </div>

          <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/5 p-2.5 flex flex-col justify-between">
            <span className="text-[9px] font-mono uppercase tracking-wider text-emerald-300">
              After · AI Patch
            </span>
            <code className="text-[10px] font-mono text-slate-200 leading-snug">
              {'<img alt="Dashboard">'}
            </code>
            <span className="text-[9px] font-mono text-emerald-300/80">
              Axe-core · 0 regressions
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/[0.08] pt-2">
          <span>Playwright + Axe-core</span>
          <span className="text-primary-300">Zod Validated</span>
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
          <span className="rounded-md border border-accent-400/30 bg-accent-500/15 px-2 py-1 text-accent-300">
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
                    ? 'bg-gradient-to-br from-primary-500/35 to-accent-500/20'
                    : idx === 1
                      ? 'bg-gradient-to-br from-accent-500/35 to-indigo-500/20'
                      : 'bg-gradient-to-br from-amber-500/30 to-primary-500/20'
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
          <span className="text-accent-300">localStorage favs</span>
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
