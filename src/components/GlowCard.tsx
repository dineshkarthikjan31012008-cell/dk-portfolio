import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
  delay?: number;
}

export function GlowCard({
  children,
  className = '',
  enableTilt = true,
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);

    if (enableTilt && !reducedMotion) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      cardRef.current.style.transform = `perspective(900px) rotateX(${(-py * 3.2).toFixed(2)}deg) rotateY(${(px * 3.2).toFixed(2)}deg) translateY(-2px)`;
    }
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`cyber-glass-interactive rounded-2xl will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
