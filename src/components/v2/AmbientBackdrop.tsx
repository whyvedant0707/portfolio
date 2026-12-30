'use client';

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Deeper luminous ambient light orbs for authentic optical glass refraction */}
      <div className="animate-mesh-a absolute -top-[18%] -left-[8%] h-[60vw] w-[60vw] max-h-[820px] max-w-[820px] rounded-full bg-sky-400/[0.13] dark:bg-sky-400/[0.14] blur-[140px]" />
      <div className="animate-mesh-b absolute top-[22%] -right-[12%] h-[56vw] w-[56vw] max-h-[780px] max-w-[780px] rounded-full bg-indigo-500/[0.11] dark:bg-indigo-500/[0.16] blur-[150px]" />
      <div className="animate-mesh-c absolute top-[55%] left-[12%] h-[52vw] w-[52vw] max-h-[720px] max-w-[720px] rounded-full bg-emerald-400/[0.09] dark:bg-emerald-400/[0.12] blur-[145px]" />
      <div className="animate-mesh-a absolute -bottom-[20%] right-[16%] h-[48vw] w-[48vw] max-h-[680px] max-w-[680px] rounded-full bg-violet-500/[0.07] dark:bg-violet-500/[0.11] blur-[155px]" />

      {/* Ultra-subtle film/noise grain overlay */}
      <div className="ambient-noise absolute inset-0 opacity-[0.022] dark:opacity-[0.028]" />
    </div>
  );
}
