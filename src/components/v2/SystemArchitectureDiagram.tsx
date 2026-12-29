'use client';

import { useId, useState } from 'react';
import { Monitor, Server, Database, Globe, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ArchNodeKind = 'frontend' | 'backend' | 'database' | 'external';

export interface SystemNode {
  id: string;
  kind: ArchNodeKind;
  label: string;
  tech: string;
  role: string;
  protocol?: string;
}

interface SystemArchitectureDiagramProps {
  nodes?: SystemNode[];
  projectTitle: string;
}

const kindMeta: Record<
  ArchNodeKind,
  {
    badge: string;
    icon: React.ComponentType<{ className?: string }>;
    accent: string;
    dotColor: string;
  }
> = {
  frontend: {
    badge: 'Client / UI',
    icon: Monitor,
    accent: 'text-sky-600 dark:text-sky-300 border-sky-500/25 bg-sky-500/10',
    dotColor: '#38bdf8',
  },
  backend: {
    badge: 'API / Engine',
    icon: Server,
    accent: 'text-indigo-600 dark:text-indigo-300 border-indigo-500/25 bg-indigo-500/10',
    dotColor: '#818cf8',
  },
  database: {
    badge: 'Data / Store',
    icon: Database,
    accent: 'text-emerald-600 dark:text-emerald-300 border-emerald-500/25 bg-emerald-500/10',
    dotColor: '#34d399',
  },
  external: {
    badge: 'External Svc',
    icon: Globe,
    accent: 'text-amber-600 dark:text-amber-300 border-amber-500/25 bg-amber-500/10',
    dotColor: '#fbbf24',
  },
};

const defaultNodes: SystemNode[] = [
  {
    id: 'client',
    kind: 'frontend',
    label: 'Web Client',
    tech: 'Next.js / React',
    role: 'Interactive UI, client state & accessible presentation layer.',
    protocol: 'HTTPS',
  },
  {
    id: 'api',
    kind: 'backend',
    label: 'Application Layer',
    tech: 'TypeScript / Node',
    role: 'Request validation, orchestration & business rules.',
    protocol: 'REST / JSON',
  },
  {
    id: 'db',
    kind: 'database',
    label: 'Persistence',
    tech: 'PostgreSQL',
    role: 'Relational schemas, indexing & durable record storage.',
    protocol: 'SQL / TLS',
  },
  {
    id: 'ext',
    kind: 'external',
    label: 'Cloud / Hosting',
    tech: 'Vercel / APIs',
    role: 'Edge delivery, automated deployments & external integrations.',
    protocol: 'HTTPS',
  },
];

export function SystemArchitectureDiagram({
  nodes,
  projectTitle,
}: SystemArchitectureDiagramProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `packet-grad-${uid}`;
  const glowId = `packet-glow-${uid}`;
  const curvePath = 'M 80 26 C 185 2, 265 48, 370 26 C 475 2, 595 48, 720 26';
  const returnPath = 'M 720 26 C 595 50, 475 6, 370 26 C 265 46, 185 4, 80 26';
  const list = nodes && nodes.length > 0 ? nodes : defaultNodes;
  const [activeId, setActiveId] = useState<string>(list[0]?.id ?? 'client');
  const activeNode = list.find((n) => n.id === activeId) ?? list[0];
  void projectTitle;

  return (
    <div className="rounded-2xl border border-slate-900/10 dark:border-white/[0.1] bg-slate-50/75 dark:bg-white/[0.025] p-4 sm:p-5 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-white/45">
          System Architecture &amp; Data Flow
        </p>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live Interactive Map
        </span>
      </div>

      {/* Node Row with Animated SVG Data-Packet Connectors */}
      <div className="relative">
        {/* Desktop curved glowing SVG data-packet connectors behind nodes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 52"
          preserveAspectRatio="none"
          className="hidden sm:block pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 w-full h-14 z-0 overflow-visible"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <filter id={glowId} x="-20%" y="-80%" width="140%" height="260%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d={curvePath}
            fill="none"
            stroke="rgba(148,163,184,0.22)"
            strokeWidth="1.5"
          />
          <path
            d={curvePath}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
            strokeLinecap="round"
            filter={`url(#${glowId})`}
            className="arch-packet-line"
          />
          <circle r="3.8" fill="#38bdf8" filter={`url(#${glowId})`}>
            <animateMotion dur="2.6s" repeatCount="indefinite" path={curvePath} />
          </circle>
          <circle r="3.4" fill="#10b981" filter={`url(#${glowId})`}>
            <animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite" path={curvePath} />
          </circle>
          <circle r="2.2" fill="#818cf8" opacity="0.8">
            <animateMotion dur="3.4s" begin="0.7s" repeatCount="indefinite" path={returnPath} />
          </circle>
        </svg>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {list.map((node, idx) => {
            const meta = kindMeta[node.kind];
            const Icon = meta.icon;
            const isActive = node.id === activeNode.id;

            return (
              <div key={node.id} className="relative flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  aria-pressed={isActive}
                  className={cn(
                    'w-full text-left rounded-xl p-3 border backdrop-blur-2xl backdrop-saturate-150 transition-all duration-200',
                    isActive
                      ? 'bg-white dark:bg-[#111521]/95 border-sky-400/50 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_10px_30px_-12px_rgba(56,189,248,0.35)] -translate-y-0.5'
                      : 'bg-white/80 dark:bg-[#0B0E16]/85 border-slate-900/10 dark:border-white/[0.1] hover:border-slate-900/25 dark:hover:border-white/[0.22]'
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={cn(
                        'inline-flex h-7 w-7 items-center justify-center rounded-lg border',
                        meta.accent
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 dark:text-white/40">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-950 dark:text-white truncate">
                    {node.label}
                  </p>
                  <p className="font-mono text-[10px] text-slate-500 dark:text-white/50 truncate mt-0.5">
                    {node.tech}
                  </p>
                </button>

                {/* Mobile vertical connector arrow */}
                {idx < list.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="sm:hidden flex justify-center py-1 text-slate-400 dark:text-white/30"
                  >
                    <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Inspector Strip */}
      <div className="mt-4 rounded-xl border border-slate-900/10 dark:border-white/[0.08] bg-white/75 dark:bg-white/[0.03] px-3.5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: kindMeta[activeNode.kind].dotColor }}
            />
            <span className="font-semibold text-slate-950 dark:text-white">
              {activeNode.label}
            </span>
            <span className="font-mono text-[10px] text-slate-500 dark:text-white/45">
              [{kindMeta[activeNode.kind].badge}]
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-white/70 leading-relaxed">
            {activeNode.role}
          </p>
        </div>

        {activeNode.protocol && (
          <span className="self-start sm:self-center shrink-0 rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-700 dark:text-sky-300">
            {activeNode.protocol}
          </span>
        )}
      </div>
    </div>
  );
}
