'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { portfolio } from '@/data/portfolio';
import { ScrambleText } from '@/components/v2/ScrambleText';

gsap.registerPlugin(ScrollTrigger);

export function EditorialTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !progressRef.current) return;

      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative py-24 sm:py-32 bg-transparent border-t border-slate-900/10 dark:border-white/10 overflow-hidden"
      aria-labelledby="journey-heading"
    >
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 dark:text-white/40 mb-3">
            <ScrambleText text="01.5 // Experience · Trajectory" />
          </p>
          <h2
            id="journey-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-slate-950 dark:text-white"
          >
            Built through <span className="font-serif italic font-normal">shipping.</span>
          </h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical center spine (desktop) / left spine (mobile) */}
          <div
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-slate-900/10 dark:bg-white/10"
          />
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 origin-top bg-gradient-to-b from-slate-950 via-sky-500 to-indigo-400 dark:from-white dark:via-sky-300 dark:to-indigo-400 will-change-transform"
          />

          <div className="space-y-20 sm:space-y-28">
            {portfolio.timeline.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={entry.role}
                  className="relative grid md:grid-cols-2 gap-8 md:gap-16 items-center"
                >
                  {/* Giant 3% opacity watermark typography */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-serif italic text-[5.5rem] sm:text-[9rem] lg:text-[12rem] tracking-tight text-slate-950/[0.035] dark:text-white/[0.03]"
                  >
                    {entry.watermark}
                  </span>

                  {/* Center dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-4 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 h-3 w-3 rounded-full border-2 border-white dark:border-[#050505] bg-slate-950 dark:bg-white shadow-[0_0_0_4px_rgba(56,189,248,0.2)]"
                  />

                  {/* Date / Meta side */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft ? 'md:text-right md:pr-6' : 'md:order-2 md:text-left md:pl-6'
                    }`}
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-white/45 mb-2">
                      {entry.year}
                    </p>
                    <span className="inline-flex items-center rounded-full border border-slate-900/10 dark:border-white/15 bg-slate-900/5 dark:bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-700 dark:text-white/75">
                      {entry.badge}
                    </span>
                  </div>

                  {/* Card side */}
                  <div
                    className={`relative z-10 pl-12 md:pl-0 ${
                      isLeft ? 'md:pl-6' : 'md:order-1 md:pr-6'
                    }`}
                  >
                    <div className="liquid-glass rounded-2xl p-6 sm:p-7">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                        {entry.role}
                      </h3>
                      <p className="text-xs font-mono text-slate-500 dark:text-white/45 mt-1 mb-4">
                        {entry.organization}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-white/65 leading-relaxed mb-4">
                        {entry.summary}
                      </p>

                      <ul className="space-y-2 mb-5">
                        {entry.impacts.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-white/75 leading-relaxed"
                          >
                            <span className="mt-2 h-1 w-1 rounded-full bg-sky-400 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {entry.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-slate-900/10 dark:border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-600 dark:text-white/60"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
