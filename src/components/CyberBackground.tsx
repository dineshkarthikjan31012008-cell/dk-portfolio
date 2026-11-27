import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

const ThreeStage = lazy(() => import('./ThreeStage'));

export function CyberBackground() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [mountWebGL, setMountWebGL] = useState(false);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    // Defer WebGL mount until after initial paint to protect first-contentful-paint
    const timer = window.setTimeout(() => {
      setMountWebGL(true);
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight || reducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      spotlight.style.background = `radial-gradient(560px circle at ${e.clientX}px ${e.clientY}px, rgba(34, 211, 238, 0.065), rgba(59, 130, 246, 0.03) 42%, transparent 74%)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Architectural cyber grid */}
      <div className="cyber-grid-overlay absolute inset-0 opacity-65" />

      {/* Volumetric atmospheric lighting */}
      <div className="absolute -top-44 -left-36 h-[32rem] w-[32rem] rounded-full bg-blue-600/14 blur-[140px]" />
      <div className="absolute top-[28%] -right-36 h-[34rem] w-[34rem] rounded-full bg-purple-600/14 blur-[145px]" />
      <div className="absolute -bottom-44 left-[30%] h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[135px]" />

      {/* Interactive Three.js 3D Stage (lazy-loaded with graceful fallback) */}
      {mountWebGL && (
        <Suspense fallback={null}>
          <ThreeStage />
        </Suspense>
      )}

      {/* Pointer ambient light */}
      <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />

      {/* Cinematic vignette framing */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04060c]/55 via-transparent to-[#04060c]/90" />
    </div>
  );
}
