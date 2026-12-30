'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WebGLErrorBoundary, isWebGLAvailable } from '@/components/v2/WebGLErrorBoundary';

interface HeroNeuralCoreProps {
  isDark?: boolean;
  lampOn?: boolean;
}

export function NeuralMeshFallback({ lampOn = true }: { lampOn?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        lampOn ? 'opacity-90' : 'opacity-30'
      }`}
    >
      <div className="relative h-[340px] w-[340px] sm:h-[520px] sm:w-[520px]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(16,185,129,0.22),rgba(56,189,248,0.14)_40%,rgba(129,140,248,0.1)_65%,transparent_78%)] blur-2xl" />
        <div className="absolute inset-10 rounded-full border border-white/[0.08] backdrop-blur-sm" />
      </div>
    </div>
  );
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  float organicWave(vec3 p, float t) {
    float w1 = sin(p.x * 2.15 + t * 0.9) * cos(p.y * 1.9 - t * 0.7);
    float w2 = sin(p.z * 2.5 - t * 1.1) * cos(p.x * 1.55 + t * 0.55);
    float w3 = sin((p.x + p.y + p.z) * 1.7 + t * 0.75);
    return (w1 * 0.45 + w2 * 0.35 + w3 * 0.2);
  }

  void main() {
    float t = uTime * 0.85 + uScroll * 2.8;
    float disp = organicWave(position, t) * (0.14 + length(uPointer) * 0.05);
    vDisplacement = disp;

    vec3 displaced = position + normal * disp;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform vec3 uCoreColor;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);

    float ndotv = clamp(dot(normal, viewDir), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.35);

    float phase = vDisplacement * 4.5 + uTime * 0.28 + normal.y * 0.9 + normal.x * 0.55;
    vec3 irid = mix(uColorA, uColorB, 0.5 + 0.5 * sin(phase));
    irid = mix(irid, uColorC, 0.5 + 0.5 * cos(phase * 0.8 + 1.4));

    // Dual soft specular studio highlights for optical liquid-glass sheen
    vec3 keyLight = normalize(vec3(0.7, 0.9, 1.0));
    vec3 fillLight = normalize(vec3(-0.85, -0.35, 0.75));
    float specKey = pow(max(dot(reflect(-keyLight, normal), viewDir), 0.0), 42.0);
    float specFill = pow(max(dot(reflect(-fillLight, normal), viewDir), 0.0), 28.0);

    vec3 col = mix(uCoreColor, irid, clamp(fresnel * 1.15 + 0.14, 0.0, 1.0));
    col += irid * specFill * 0.45 + vec3(0.92, 0.97, 1.0) * specKey * 0.85;

    float alpha = clamp((0.28 + fresnel * 0.62 + specKey * 0.28) * uOpacity, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function LiquidGlassScene({
  pointerRef,
  scrollRef,
  isDark,
  lampOn,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
  isDark: boolean;
  lampOn: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uOpacity: { value: 0.9 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color('#10b981') },
      uColorB: { value: new THREE.Color('#38bdf8') },
      uColorC: { value: new THREE.Color('#818cf8') },
      uCoreColor: { value: new THREE.Color('#070b14') },
    }),
    []
  );

  const bokehGeometry = useMemo(() => {
    const count = 130;
    const rng = seededRandom(88421);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#10b981'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#818cf8'),
    ];
    for (let i = 0; i < count; i++) {
      const r = 2.6 + rng() * 3.6;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.4;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return g;
  }, []);

  useEffect(() => {
    return () => {
      bokehGeometry.dispose();
    };
  }, [bokehGeometry]);

  useFrame(({ clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();
    const intensity = lampOn ? 1 : 0.35;
    const scrollProgress = scrollRef.current;

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
      materialRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uScroll.value,
        scrollProgress,
        1 - Math.exp(-delta * 4)
      );
      materialRef.current.uniforms.uOpacity.value = (isDark ? 0.88 : 0.42) * intensity;
      materialRef.current.uniforms.uCoreColor.value.set(isDark ? '#070b14' : '#e2ecf8');
      materialRef.current.uniforms.uPointer.value.lerp(
        new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
        1 - Math.exp(-delta * 4)
      );
    }

    if (meshRef.current) {
      const targetRotY = t * 0.14 + pointerRef.current.x * 0.55 + scrollProgress * 1.1;
      const targetRotX = 0.25 + Math.sin(t * 0.28) * 0.15 - pointerRef.current.y * 0.38;
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-delta * 3.2)
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-delta * 3.2)
      );
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        -scrollProgress * 0.85,
        1 - Math.exp(-delta * 4)
      );
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = -t * 0.025 + pointerRef.current.x * 0.12;
      pointsRef.current.rotation.x = pointerRef.current.y * 0.08 + scrollProgress * 0.2;
    }
  });

  return (
    <>
      <mesh ref={meshRef} position={[1.15, 0.05, -0.6]} scale={0.92}>
        <torusKnotGeometry args={[1.38, 0.46, 180, 36, 2, 3]} />
        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          transparent
          depthWrite={false}
        />
      </mesh>

      <points ref={pointsRef} geometry={bokehGeometry} position={[0.45, 0, -1]}>
        <pointsMaterial
          size={0.048}
          vertexColors
          transparent
          opacity={(isDark ? 0.48 : 0.25) * (lampOn ? 1 : 0.35)}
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
  const scrollRef = useRef(0);
  const [canWebGL, setCanWebGL] = useState(false);
  const [contextLost, setContextLost] = useState(false);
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
      setCanWebGL(isWebGLAvailable());
    };

    evaluate();
    mediaQuery.addEventListener('change', evaluate);
    reducedQuery.addEventListener('change', evaluate);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      scrollRef.current = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
    };

    const onVisibility = () => {
      setPageVisible(document.visibilityState === 'visible');
    };

    onScroll();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mediaQuery.removeEventListener('change', evaluate);
      reducedQuery.removeEventListener('change', evaluate);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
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
      {canWebGL && !contextLost ? (
        <WebGLErrorBoundary fallback={<NeuralMeshFallback lampOn={lampOn} />}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={active ? 'always' : 'never'}
            camera={{ position: [0, 0, 5.8], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              canvas.addEventListener(
                'webglcontextlost',
                (event) => {
                  event.preventDefault();
                  setContextLost(true);
                },
                { once: true }
              );
            }}
            className={`h-full w-full transition-opacity duration-700 ${
              lampOn ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <LiquidGlassScene
              pointerRef={pointerRef}
              scrollRef={scrollRef}
              isDark={isDark}
              lampOn={lampOn}
            />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <NeuralMeshFallback lampOn={lampOn} />
      )}
    </div>
  );
}
