'use client';

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slow GPU-composited diffused mesh orbs for authentic glass refraction */}
      <div className="animate-mesh-a absolute -top-[18%] -left-[10%] h-[58vw] w-[58vw] max-h-[760px] max-w-[760px] rounded-full bg-sky-500/[0.085] dark:bg-sky-400/[0.09] blur-[130px]" />
      <div className="animate-mesh-b absolute top-[28%] -right-[14%] h-[54vw] w-[54vw] max-h-[720px] max-w-[720px] rounded-full bg-indigo-500/[0.08] dark:bg-indigo-500/[0.1] blur-[140px]" />
      <div className="animate-mesh-c absolute -bottom-[22%] left-[18%] h-[52vw] w-[52vw] max-h-[680px] max-w-[680px] rounded-full bg-emerald-500/[0.055] dark:bg-emerald-400/[0.065] blur-[140px]" />

      {/* Ultra-subtle film/noise grain overlay */}
      <div className="ambient-noise absolute inset-0 opacity-[0.025] dark:opacity-[0.025]" />
    </div>
  );
}
