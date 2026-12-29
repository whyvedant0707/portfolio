'use client';

import { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { MapPin } from 'lucide-react';
import { WebGLErrorBoundary, isWebGLAvailable } from '@/components/v2/WebGLErrorBoundary';

const INDIA_LAT = 28.99;
const INDIA_LON = 77.01;
// Initial phi centering India (77.01°E) toward the viewer in cobe
const INITIAL_PHI = Math.PI * 1.07;
const INITIAL_THETA = 0.28;

interface LocationGlobeProps {
  isDark?: boolean;
}

function GlobeFallback({ istTime }: { istTime: string }) {
  return (
    <div className="relative mx-auto flex h-[220px] w-[220px] items-center justify-center rounded-full border border-emerald-500/25 bg-[radial-gradient(circle_at_35%_30%,rgba(16,185,129,0.22),rgba(56,189,248,0.08)_45%,rgba(5,5,5,0.92)_78%)] shadow-[0_0_60px_-20px_rgba(16,185,129,0.45)]">
      <div className="absolute inset-4 rounded-full border border-dashed border-white/15" />
      <div className="absolute inset-10 rounded-full border border-emerald-400/20" />
      <div className="relative flex flex-col items-center gap-1.5 text-center font-mono">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
        </span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-emerald-300">
          Sonipat, IN
        </span>
        <span className="text-[9px] text-white/60 tabular-nums">
          {istTime || '--:--:--'} IST
        </span>
      </div>
    </div>
  );
}

export default function LocationGlobe({ isDark = true }: LocationGlobeProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const phiRef = useRef(INITIAL_PHI);
  const thetaRef = useRef(INITIAL_THETA);
  const dragStartRef = useRef<{ x: number; y: number; phi: number; theta: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [canWebGL, setCanWebGL] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const updateClock = () => setIstTime(formatter.format(new Date()));
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const evaluate = () => {
      if (!media.matches || reduced.matches) {
        setCanWebGL(false);
        return;
      }
      setCanWebGL(isWebGLAvailable());
    };
    evaluate();
    media.addEventListener('change', evaluate);
    reduced.addEventListener('change', evaluate);
    return () => {
      media.removeEventListener('change', evaluate);
      reduced.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!canWebGL || contextLost || !hostRef.current || !wrapperRef.current) return;

    const host = hostRef.current;
    // Create canvas imperatively because cobe@2.x reparents the canvas into its own
    // wrapper div, which otherwise causes React removeChild NotFoundError on unmount.
    host.replaceChildren();
    const canvas = document.createElement('canvas');
    canvas.width = 240;
    canvas.height = 240;
    canvas.setAttribute(
      'aria-label',
      'Interactive 3D globe pinned to Sonipat, India (28.99 N, 77.01 E)'
    );
    canvas.className = 'h-[220px] w-[220px] touch-none select-none cursor-grab';
    host.appendChild(canvas);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const size = 240;
    let frameId = 0;
    let disposed = false;
    let inView = true;
    let pageVisible = document.visibilityState === 'visible';
    let globe: ReturnType<typeof createGlobe> | null = null;

    const onContextLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
      setContextLost(true);
    };

    const onPointerDown = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        phi: phiRef.current,
        theta: thetaRef.current,
      };
      canvas.className = 'h-[220px] w-[220px] touch-none select-none cursor-grabbing';
      setDragging(true);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      phiRef.current = dragStartRef.current.phi + dx * 0.0085;
      thetaRef.current = Math.max(
        -0.45,
        Math.min(0.85, dragStartRef.current.theta + dy * 0.0065)
      );
    };

    const onPointerEnd = () => {
      dragStartRef.current = null;
      canvas.className = 'h-[220px] w-[220px] touch-none select-none cursor-grab';
      setDragging(false);
    };

    canvas.addEventListener('webglcontextlost', onContextLost, { once: true });
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerEnd);
    canvas.addEventListener('pointercancel', onPointerEnd);

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: size,
        height: size,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: isDark ? 1 : 0.25,
        diffuse: 1.25,
        mapSamples: 14000,
        mapBrightness: isDark ? 6 : 4.2,
        baseColor: isDark ? [0.11, 0.14, 0.18] : [0.82, 0.88, 0.94],
        markerColor: [0.06, 0.78, 0.51],
        glowColor: isDark ? [0.07, 0.22, 0.24] : [0.65, 0.86, 0.95],
        markers: [{ location: [INDIA_LAT, INDIA_LON], size: 0.085 }],
        scale: 1.04,
      });
    } catch {
      host.replaceChildren();
      setContextLost(true);
      return;
    }

    const tick = () => {
      if (disposed || !inView || !pageVisible) {
        frameId = 0;
        return;
      }
      if (!dragStartRef.current) {
        phiRef.current += 0.0032;
      }
      try {
        globe?.update({
          phi: phiRef.current,
          theta: thetaRef.current,
        });
      } catch {
        disposed = true;
        frameId = 0;
        setContextLost(true);
        return;
      }
      frameId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!disposed && !frameId && inView && pageVisible) {
        frameId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
      },
      { threshold: 0.05 }
    );
    observer.observe(wrapperRef.current);

    const onVisibility = () => {
      pageVisible = document.visibilityState === 'visible';
      if (pageVisible) start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    start();

    return () => {
      disposed = true;
      if (frameId) cancelAnimationFrame(frameId);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerEnd);
      canvas.removeEventListener('pointercancel', onPointerEnd);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      try {
        globe?.destroy();
      } catch {
        // Ignore DOMException if WebGL context was already lost before unmount
      }
      host.replaceChildren();
    };
  }, [canWebGL, contextLost, isDark]);

  return (
    <div
      ref={wrapperRef}
      data-globe-dragging={dragging ? 'true' : 'false'}
      className="liquid-glass laser-beam-card relative rounded-[1.75rem] p-5 flex flex-col items-center gap-3 w-full max-w-[292px] shrink-0"
    >
      <span aria-hidden="true" className="hud-corner hud-corner-tl" />
      <span aria-hidden="true" className="hud-corner hud-corner-tr" />
      <span aria-hidden="true" className="hud-corner hud-corner-bl" />
      <span aria-hidden="true" className="hud-corner hud-corner-br" />

      <div className="w-full flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500 dark:text-white/50">
        <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-semibold">
          <MapPin className="h-3 w-3" />
          INDIA
        </span>
        <span>OPEN TO REMOTE</span>
      </div>

      {canWebGL && !contextLost ? (
        <WebGLErrorBoundary fallback={<GlobeFallback istTime={istTime} />}>
          <div ref={hostRef} className="relative h-[220px] w-[220px] overflow-hidden" />
        </WebGLErrorBoundary>
      ) : (
        <GlobeFallback istTime={istTime} />
      )}

      <div className="w-full pt-2.5 border-t border-slate-900/10 dark:border-white/10 flex items-center justify-between font-mono text-[10px] text-slate-600 dark:text-white/65">
        <span>28.99° N, 77.01° E</span>
        <span className="tabular-nums text-emerald-700 dark:text-emerald-300 font-medium">
          {istTime || '--:--:--'} IST
        </span>
      </div>
    </div>
  );
}
