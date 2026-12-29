'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface TelemetryPillProps {
  responsive?: boolean;
  className?: string;
}

export function TelemetryPill({ responsive = false, className }: TelemetryPillProps) {
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const update = () => setIstTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const displayTime = istTime || '--:--:--';

  if (responsive) {
    return (
      <div
        aria-label="Open to software engineering roles and live IST clock"
        className={cn(
          'inline-flex items-center gap-x-2 rounded-full border border-slate-900/10 bg-slate-900/[0.04] dark:border-white/10 dark:bg-white/[0.04] px-2.5 py-1 backdrop-blur-xl font-mono text-[10px] uppercase tracking-[0.08em] shrink-0',
          className
        )}
      >
        <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-semibold whitespace-nowrap">
          <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          <span className="hidden lg:inline">OPEN TO </span>
          <span>SWE</span>
          <span className="hidden lg:inline"> ROLES</span>
        </span>

        <span aria-hidden="true" className="hidden sm:inline text-slate-400 dark:text-white/25">
          |
        </span>

        <span className="hidden sm:inline text-slate-700 dark:text-white/80 tabular-nums whitespace-nowrap lg:min-w-[118px]">
          <span className="hidden lg:inline">INDIA // </span>
          {`${displayTime} IST`}
        </span>
      </div>
    );
  }

  return (
    <div
      aria-label="Open to software engineering roles and live IST clock"
      className={cn(
        'inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-slate-900/10 bg-slate-900/[0.04] dark:border-white/10 dark:bg-white/[0.04] px-3 py-1.5 backdrop-blur-xl font-mono text-[10px] uppercase tracking-[0.1em] shrink-0',
        className
      )}
    >
      <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-semibold whitespace-nowrap">
        <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
        <span>OPEN TO SWE ROLES</span>
      </span>

      <span aria-hidden="true" className="text-slate-400 dark:text-white/25">
        |
      </span>

      <span className="text-slate-700 dark:text-white/80 tabular-nums whitespace-nowrap min-w-[118px]">
        {`INDIA // ${displayTime} IST`}
      </span>
    </div>
  );
}
