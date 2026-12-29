'use client';

import { Component, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroNeuralCoreProps {
  isDark?: boolean;
  lampOn?: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function NeuralMeshFallback({ lampOn = true }: { lampOn?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        lampOn ? 'opacity-90' : 'opacity-30'
      }`}
    >
      <div className="relative h-[320px] w-[320px] sm:h-[460px] sm:w-[460px]">
        <div className="absolute inset-0 rounded-full border border-emerald-400/15 bg-[radial-gradient(circle_at_35%_35%,rgba(16,185,129,0.14),rgba(56,189,248,0.08)_42%,transparent_72%)]" />
        <div className="absolute inset-8 rounded-full border border-dashed border-sky-400/20 animate-[spin_42s_linear_infinite]" />
        <div className="absolute inset-16 rounded-full border border-emerald-400/15 animate-[spin_28s_linear_infinite_reverse]" />
      </div>
    </div>
  );
}

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function NeuralCoreScene({
  pointerRef,
  isDark,
  lampOn,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isDark: boolean;
  lampOn: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const outerMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const innerMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particleGeometry = useMemo(() => {
    const count = 240;
    const rng = seededRandom(250101);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const emerald = new THREE.Color('#10b981');
    const cyan = new THREE.Color('#38bdf8');
    const temp = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const radius = 2.0 + rng() * 2.55;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      temp.copy(rng() > 0.45 ? emerald : cyan);
      colors[i * 3] = temp.r;
      colors[i * 3 + 1] = temp.g;
      colors[i * 3 + 2] = temp.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, []);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame(({ clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();
    const intensity = lampOn ? 1 : 0.32;

    if (groupRef.current) {
      const targetRotY = pointerRef.current.x * 0.48 + t * 0.09;
      const targetRotX = -pointerRef.current.y * 0.34 + Math.sin(t * 0.35) * 0.12;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-delta * 3.5)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-delta * 3.5)
      );
      const scale = 1 + Math.sin(t * 1.15) * 0.025;
      groupRef.current.scale.setScalar(scale);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.16;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = -t * 0.035 + pointerRef.current.x * 0.18;
      pointsRef.current.rotation.x = pointerRef.current.y * 0.12;
    }

    if (outerMatRef.current) {
      outerMatRef.current.opacity =
        (isDark ? 0.24 : 0.16) * intensity + Math.sin(t * 1.4) * 0.04 * intensity;
    }

    if (innerMatRef.current) {
      innerMatRef.current.opacity =
        (isDark ? 0.28 : 0.18) * intensity + Math.cos(t * 1.7) * 0.045 * intensity;
    }
  });

  return (
    <>
      <group ref={groupRef} position={[0.45, 0, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.68, 1]} />
          <meshBasicMaterial
            ref={outerMatRef}
            color="#10b981"
            wireframe
            transparent
            opacity={isDark ? 0.24 : 0.16}
            depthWrite={false}
          />
        </mesh>

        <mesh rotation={[0.45, 0.2, 0.1]}>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshBasicMaterial
            ref={innerMatRef}
            color="#38bdf8"
            wireframe
            transparent
            opacity={isDark ? 0.28 : 0.18}
            depthWrite={false}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[2.25, 0.008, 8, 96]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={(isDark ? 0.26 : 0.15) * (lampOn ? 1 : 0.35)}
            depthWrite={false}
          />
        </mesh>
      </group>

      <points ref={pointsRef} geometry={particleGeometry} position={[0.3, 0, 0]}>
        <pointsMaterial
          size={0.042}
          vertexColors
          transparent
          opacity={(isDark ? 0.72 : 0.42) * (lampOn ? 1 : 0.35)}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export default function HeroNeuralCore({ isDark = true, lampOn = true }: HeroNeuralCoreProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [canWebGL, setCanWebGL] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      if (!mediaQuery.matches || reducedQuery.matches) {
        setCanWebGL(false);
        return;
      }

      try {
        const probe = document.createElement('canvas');
        const ctx =
          probe.getContext('webgl2') ||
          probe.getContext('webgl') ||
          probe.getContext('experimental-webgl');
        setCanWebGL(Boolean(ctx));
      } catch {
        setCanWebGL(false);
      }
    };

    evaluate();
    mediaQuery.addEventListener('change', evaluate);
    reducedQuery.addEventListener('change', evaluate);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onVisibility = () => {
      setPageVisible(document.visibilityState === 'visible');
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mediaQuery.removeEventListener('change', evaluate);
      reducedQuery.removeEventListener('change', evaluate);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const active = inView && pageVisible;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {canWebGL ? (
        <WebGLErrorBoundary fallback={<NeuralMeshFallback lampOn={lampOn} />}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={active ? 'always' : 'never'}
            camera={{ position: [0, 0, 5.6], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className={`h-full w-full transition-opacity duration-700 ${
              lampOn ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <NeuralCoreScene pointerRef={pointerRef} isDark={isDark} lampOn={lampOn} />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <NeuralMeshFallback lampOn={lampOn} />
      )}
    </div>
  );
}
