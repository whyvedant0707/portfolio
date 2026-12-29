'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { portfolio } from '@/data/portfolio';
import { ScrambleText } from '@/components/v2/ScrambleText';

gsap.registerPlugin(ScrollTrigger);

export function MissionStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const words = portfolio.mission.split(' ');

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        gsap.set('.mission-word', { opacity: 1 });
        return;
      }

      gsap.fromTo(
        '.mission-word',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering mission"
      className="relative py-24 sm:py-32 lg:py-40 bg-transparent border-t border-slate-900/10 dark:border-white/10"
    >
      <div className="container-custom max-w-5xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 dark:text-white/40 mb-8">
          <ScrambleText text="00 // Mission · Philosophy" />
        </p>
        <p className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.35rem] font-medium tracking-[-0.03em] leading-[1.18] text-slate-950 dark:text-white">
          {words.map((word, idx) => {
            const isItalic =
              word.startsWith('intentional') ||
              word.startsWith('effortless') ||
              word.startsWith('AI-assisted');
            return (
              <span
                key={`${word}-${idx}`}
                className={`mission-word inline-block mr-[0.26em] will-change-[opacity] ${
                  isItalic ? 'font-serif italic font-normal text-[1.08em]' : ''
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
