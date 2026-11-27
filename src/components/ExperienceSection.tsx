import { useEffect, useRef } from 'react';
import { Briefcase, CheckCircle2, UserCheck } from 'lucide-react';
import { INTERNSHIP } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { gsap } from '../lib/gsap';
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-curtain-card', {
        clipPath: 'inset(0 0 14% 0 round 16px)',
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: {
          trigger: '.exp-curtain-card',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.fromTo(
        '.exp-beam-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-curtain-card',
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.65,
          },
        }
      );

      gsap.from('.exp-highlight-item', {
        x: -16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.exp-highlights-list',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="experience" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          label="Internship Experience"
          title="Applied Industry Learning"
          subtitle="Practical internship exposure applying Python data processing and visualization workflows to real datasets."
        />

        <div className="exp-curtain-card">
          <GlowCard className="relative overflow-hidden p-6 sm:p-8">
            {/* Scroll-scrubbed left circuit trace beam */}
            <div
              aria-hidden="true"
              className="exp-beam-line absolute top-6 bottom-6 left-0 w-1 rounded-r-full bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_16px_rgba(34,211,238,0.45)]"
            />

            <div className="pl-2 sm:pl-4">
              <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/12 text-blue-300">
                    <Briefcase className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
                      Internship
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-slate-50 sm:text-2xl">
                      {INTERNSHIP.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-blue-300">
                      {INTERNSHIP.organization}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 self-start rounded-xl border border-purple-400/30 bg-purple-500/10 px-3.5 py-2 text-xs text-purple-200 sm:text-sm">
                  <UserCheck className="h-4 w-4 text-purple-300" aria-hidden="true" />
                  <span>
                    Mentor: <strong className="font-semibold text-white">{INTERNSHIP.mentor}</strong>
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <h4 className="mb-3 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    Learning &amp; Practice Focus
                  </h4>
                  <ul className="exp-highlights-list space-y-3">
                    {INTERNSHIP.highlights.map((item) => (
                      <li
                        key={item}
                        className="exp-highlight-item flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-base"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-slate-800/80 lg:pl-6">
                  <h4 className="mb-3 font-mono text-xs tracking-wider text-slate-400 uppercase">
                    Core Tools &amp; Practice
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {INTERNSHIP.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
