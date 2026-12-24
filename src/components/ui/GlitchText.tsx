'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { cn } from '@/lib/utils';

interface GlitchTextProps {
  text: string;
  className?: string;
  intervalMs?: number;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

export function GlitchText({ text, className, intervalMs = 6500 }: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const runningRef = useRef(false);

  const runScramble = useCallback(() => {
    if (runningRef.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    runningRef.current = true;
    let iteration = 0;

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      const next = text
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration) return text[index];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');

      setDisplayText(next);
      iteration += 0.45;

      if (iteration >= text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setDisplayText(text);
        runningRef.current = false;
      }
    }, 32);
  }, [text]);

  useEffect(() => {
    setDisplayText(text);
    const id = setInterval(runScramble, intervalMs);
    return () => {
      clearInterval(id);
      if (timerRef.current) clearInterval(timerRef.current);
      runningRef.current = false;
    };
  }, [text, intervalMs, runScramble]);

  return (
    <span
      onMouseEnter={runScramble}
      className={cn('inline-block tabular-nums', className)}
      aria-label={text}
    >
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
}
