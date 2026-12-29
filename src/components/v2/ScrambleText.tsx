'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ/#_';

interface ScrambleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

export function ScrambleText({
  text,
  className,
  durationMs = 420,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOutput(text);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const lockedCount = Math.floor(progress * text.length);

      let next = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < lockedCount || ch === ' ' || ch === '·' || ch === '—') {
          next += ch;
        } else {
          next += GLYPHS[(Math.floor(now / 36) + i * 7) % GLYPHS.length];
        }
      }

      setOutput(next);
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        setOutput(text);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, text, durationMs]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {output}
    </span>
  );
}
