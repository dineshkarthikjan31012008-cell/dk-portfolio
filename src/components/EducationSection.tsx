import { useEffect, useRef } from 'react';
import { CircuitBoard, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { gsap } from '../lib/gsap';
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Scroll-controlled timeline spine progression
      gsap.fromTo(
        '.edu-timeline-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '.edu-timeline-track',
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.edu-timeline-node', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.16,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.edu-timeline-track',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="education" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          label="Education"
          title="Academic Foundation"
          subtitle="Undergraduate engineering timeline combining circuit theory, analog electronics, and foundational computing."
        />

        {/* Scroll-Controlled Timeline Track */}
        <div className="edu-timeline-track relative pl-7 sm:pl-11">
          {/* Background Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-slate-800/90 sm:left-4"
          />
          {/* Scroll-Scrubbed Active Spine */}
          <div
            aria-hidden="true"
            className="edu-timeline-progress absolute top-2 bottom-2 left-2.5 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_12px_rgba(34,211,238,0.55)] sm:left-4"
          />

          <div className="space-y-6">
            {/* Timeline Node 01 — Institution & Department */}
            <div className="edu-timeline-node relative">
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cyan-300 bg-[#04060c] shadow-[0_0_12px_#22d3ee] sm:-left-[34px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </span>

              <GlowCard className="overflow-hidden p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/15 to-blue-600/20 text-cyan-300 shadow-[0_0_24px_-8px_rgba(34,211,238,0.55)]">
                      <GraduationCap className="h-7 w-7" aria-hidden="true" />
                    </div>

                    <div>
                      <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 font-mono text-xs text-purple-200">
                        {EDUCATION.status}
                      </div>
                      <h3 className="text-xl font-bold text-slate-50 sm:text-2xl">
                        {EDUCATION.institution}
                      </h3>
                      <p className="mt-1.5 text-base font-medium text-cyan-300">
                        Department of {EDUCATION.department}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-400">
                        <MapPin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                        <span>{EDUCATION.location}</span>
                      </p>
                    </div>
                  </div>

                  <span className="self-start rounded-lg border border-slate-800 bg-slate-950/75 px-3 py-1.5 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    NODE // 01
                  </span>
                </div>
              </GlowCard>
            </div>

            {/* Timeline Node 02 — Core Study & Engineering Areas */}
            <div className="edu-timeline-node relative">
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-purple-400 bg-[#04060c] shadow-[0_0_12px_#a855f7] sm:-left-[34px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              </span>

              <GlowCard className="p-6 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-cyan-300 uppercase">
                    <CircuitBoard className="h-4 w-4" aria-hidden="true" />
                    <span>Core Engineering &amp; Computing Focus</span>
                  </div>
                  <span className="rounded-lg border border-slate-800 bg-slate-950/75 px-3 py-1 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    NODE // 02
                  </span>
                </div>

                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {EDUCATION.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/55 px-3.5 py-2.5 text-sm text-slate-300"
                    >
                      <span className="node-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
