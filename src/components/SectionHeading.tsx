import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, label, title, subtitle }: SectionHeadingProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });

      tl.from('.heading-badge', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        ease: 'power3.out',
      })
        .from(
          '.heading-line',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.65,
            ease: 'expo.out',
          },
          '-=0.3'
        )
        .from(
          '.heading-title',
          {
            yPercent: 100,
            opacity: 0,
            duration: 0.7,
            ease: 'expo.out',
          },
          '-=0.5'
        )
        .from(
          '.heading-sub',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            ease: 'power3.out',
          },
          '-=0.45'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="heading-badge inline-flex items-center rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-medium tracking-widest text-cyan-300 uppercase">
          {index} // {label}
        </span>
        <span className="heading-line h-px flex-1 max-w-[140px] bg-gradient-to-r from-cyan-400/60 via-blue-500/35 to-transparent" />
      </div>
      <div className="overflow-hidden">
        <h2 className="heading-title text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.6rem]">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="heading-sub mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
