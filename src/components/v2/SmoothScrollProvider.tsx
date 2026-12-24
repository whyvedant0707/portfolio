'use client';

import { ReactNode, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ReactLenis, type LenisRef, useLenis } from 'lenis/react';

gsap.registerPlugin(ScrollTrigger);

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    const handlePreloader = (e: Event) => {
      const active = Boolean((e as CustomEvent<boolean>).detail);
      if (active) {
        lenisRef.current?.lenis?.stop();
      } else {
        lenisRef.current?.lenis?.start();
        ScrollTrigger.refresh();
      }
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener('va-preloader-active', handlePreloader);

    return () => {
      gsap.ticker.remove(update);
      window.removeEventListener('va-preloader-active', handlePreloader);
    };
  }, []);

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      }}
      ref={lenisRef}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
