import { useEffect, useRef } from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

const NODE_COLORS = ['#22d3ee', '#3b82f6', '#a855f7'];

export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight || reducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      spotlight.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, rgba(34, 211, 238, 0.065), rgba(59, 130, 246, 0.03) 40%, transparent 72%)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const setupCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 18 : width < 1024 ? 28 : 40;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.4 + 0.9,
        color: NODE_COLORS[idx % NODE_COLORS.length],
        alpha: Math.random() * 0.35 + 0.25,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw sparse cyber links between nearby particles
      const maxDist = width < 640 ? 95 : 135;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fillStyle = a.color;
        ctx.globalAlpha = a.alpha;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = '#38bdf8';
            ctx.globalAlpha = (1 - dist / maxDist) * 0.14;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;

      if (!reducedMotion && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibility = () => {
      if (!document.hidden && !reducedMotion) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    setupCanvas();
    drawFrame();

    window.addEventListener('resize', setupCanvas);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setupCanvas);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle architectural cyber grid */}
      <div className="cyber-grid-overlay absolute inset-0 opacity-70" />

      {/* Ambient deep glow anchors */}
      <div className="absolute -top-36 -left-32 h-[28rem] w-[28rem] rounded-full bg-blue-600/12 blur-[120px]" />
      <div className="absolute top-1/3 -right-32 h-[30rem] w-[30rem] rounded-full bg-purple-600/12 blur-[130px]" />
      <div className="absolute -bottom-40 left-1/3 h-[24rem] w-[24rem] rounded-full bg-cyan-500/8 blur-[120px]" />

      {/* Pointer spotlight */}
      <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />

      {/* Drifting circuit particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Top/bottom subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#06080f]/45 via-transparent to-[#06080f]/85" />
    </div>
  );
}
