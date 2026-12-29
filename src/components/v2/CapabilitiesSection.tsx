'use client';

import { useState, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { GlassSurface } from '@/components/v2/GlassSurface';
import { ScrambleText } from '@/components/v2/ScrambleText';
import { cn } from '@/lib/utils';

const orbitNodes = [
  { id: 'react', label: 'React', short: 'RC', x: 18, y: 20, size: 68, depth: 1.3 },
  { id: 'nextjs', label: 'Next.js', short: 'NX', x: 52, y: 14, size: 76, depth: 0.9 },
  { id: 'ts', label: 'TypeScript', short: 'TS', x: 80, y: 28, size: 72, depth: 1.5 },
  { id: 'node', label: 'Node.js', short: 'ND', x: 26, y: 50, size: 64, depth: 1.1 },
  { id: 'pg', label: 'PostgreSQL', short: 'PG', x: 54, y: 48, size: 80, depth: 1.6 },
  { id: 'py', label: 'Python', short: 'PY', x: 82, y: 60, size: 68, depth: 1.0 },
  { id: 'docker', label: 'Docker', short: 'DK', x: 22, y: 78, size: 64, depth: 1.4 },
  { id: 'git', label: 'Git', short: 'GT', x: 56, y: 80, size: 62, depth: 0.85 },
];

export function CapabilitiesSection() {
  const [activeRow, setActiveRow] = useState<string>('01');
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20 });
  const sy = useSpring(py, { stiffness: 120, damping: 20 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-transparent border-t border-slate-900/10 dark:border-white/10"
      aria-labelledby="capabilities-heading"
    >
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 dark:text-white/40 mb-3">
              <ScrambleText text="01 // About · Capabilities" />
            </p>
            <h2
              id="capabilities-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-slate-950 dark:text-white"
            >
              Engineering <span className="font-serif italic font-normal">stack.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600 dark:text-white/55 leading-relaxed">
            B.Tech CS &amp; AI student at {portfolio.profile.university} ({portfolio.profile.degreeDuration}).
            Hover any capability row to explore core domains.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Interactive Floating Physics Tech Cluster */}
          <GlassSurface className="lg:col-span-5 relative h-[360px] sm:h-[420px] rounded-[2rem]">
            <div
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              className="relative h-full w-full overflow-hidden rounded-[2rem]"
            >
            {/* Subtle concentric orbit rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-[210px] w-[210px] rounded-full border border-slate-900/10 dark:border-white/[0.06]" />
              <div className="absolute h-[330px] w-[330px] rounded-full border border-dashed border-slate-900/10 dark:border-white/[0.06]" />
            </div>

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.12),transparent_65%)]"
            />

            {orbitNodes.map((node, i) => (
              <OrbitBadge key={node.id} node={node} sx={sx} sy={sy} idx={i} />
            ))}

            <div className="absolute bottom-4 inset-x-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 dark:text-white/35">
              <span>Interactive Ecosystem</span>
              <span>Move Cursor</span>
            </div>
            </div>
          </GlassSurface>

          {/* Right: Editorial Numbered Rows */}
          <GlassSurface className="lg:col-span-7 rounded-[2rem]">
            <div className="divide-y divide-slate-900/10 dark:divide-white/10">
            {portfolio.capabilities.map((cap) => {
              const active = activeRow === cap.index;
              return (
                <button
                  key={cap.index}
                  type="button"
                  onMouseEnter={() => setActiveRow(cap.index)}
                  onFocus={() => setActiveRow(cap.index)}
                  onClick={() => setActiveRow(cap.index)}
                  className={cn(
                    'w-full text-left py-6 sm:py-7 px-3 sm:px-5 transition-colors duration-300 group',
                    active
                      ? 'bg-slate-900/[0.03] dark:bg-white/[0.035]'
                      : 'hover:bg-slate-900/[0.02] dark:hover:bg-white/[0.02]'
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 dark:text-white/40">
                        <span className={cn(active && 'text-primary-600 dark:text-sky-300')}>
                          {cap.index}
                        </span>{' '}
                        {' // '}{cap.label}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-950 dark:text-white flex items-baseline gap-2">
                        <span>{cap.title}</span>
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-white/55 max-w-xl leading-relaxed">
                        {cap.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {cap.items.map((tech) => (
                          <span
                            key={tech}
                            className={cn(
                              'rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors',
                              active
                                ? 'border-slate-900/20 dark:border-white/20 text-slate-900 dark:text-white bg-white dark:bg-white/[0.06]'
                                : 'border-slate-900/10 dark:border-white/10 text-slate-500 dark:text-white/50'
                            )}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ArrowUpRight
                      className={cn(
                        'h-5 w-5 shrink-0 mt-1 transition-transform duration-300',
                        active
                          ? 'text-slate-950 dark:text-white translate-x-0.5 -translate-y-0.5'
                          : 'text-slate-400 dark:text-white/30'
                      )}
                    />
                  </div>
                </button>
              );
            })}
            </div>
          </GlassSurface>
        </div>
      </div>
    </section>
  );
}

function OrbitBadge({
  node,
  sx,
  sy,
  idx,
}: {
  node: (typeof orbitNodes)[number];
  sx: ReturnType<typeof useSpring>;
  sy: ReturnType<typeof useSpring>;
  idx: number;
}) {
  const x = useTransform(sx, (v) => v * 38 * node.depth);
  const y = useTransform(sy, (v) => v * 32 * node.depth);

  return (
    <motion.div
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        x,
        y,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        style={{ width: node.size, height: node.size }}
        animate={{ y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
        transition={{
          duration: 4.5 + (idx % 3) * 0.9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="flex flex-col items-center justify-center rounded-2xl border border-slate-900/10 dark:border-white/15 bg-white/90 dark:bg-[#111115]/90 backdrop-blur-md shadow-xl hover:border-sky-400/60 transition-colors cursor-default select-none"
        title={node.label}
      >
        <span className="font-mono text-sm font-bold tracking-tight text-slate-900 dark:text-white">
          {node.short}
        </span>
        <span className="text-[9px] font-mono text-slate-500 dark:text-white/45 mt-0.5">
          {node.label}
        </span>
      </motion.div>
    </motion.div>
  );
}
