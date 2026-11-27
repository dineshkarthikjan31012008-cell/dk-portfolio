import { useEffect, useRef } from 'react';
import { Code2, Cpu, Database, MapPin } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { gsap } from '../lib/gsap';
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

const PILLAR_ICONS = [Cpu, Database, Code2];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-bento-card', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-bento-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.about-paragraph', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-bento-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="about" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          label="About Me"
          title="Electronics Mindset. Software Craft."
          subtitle="Bridging Electronics and Communication Engineering with Python development, data analysis, and structured problem-solving."
        />

        {/* Asymmetric Editorial Bento Grid */}
        <div className="about-bento-grid grid gap-5 lg:grid-cols-12">
          {/* Primary Narrative Bento Block */}
          <div className="about-bento-card lg:col-span-7">
            <GlowCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
                    BIO // PROFILE OVERVIEW
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </span>
                </div>

                <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="about-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
                {[
                  'Electronics & Communication',
                  'Python Development',
                  'Data Analysis',
                  'C & DSA Practice',
                  'Circuit Simulation',
                  'Continuous Learning',
                ].map((focus) => (
                  <span
                    key={focus}
                    className="rounded-lg border border-blue-500/25 bg-blue-500/8 px-3 py-1 font-mono text-xs text-cyan-200"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </GlowCard>
          </div>

          {/* Right Bento Stack — 3 Core Pillars */}
          <div className="grid gap-4 lg:col-span-5">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const accentRing =
                pillar.accent === 'cyan'
                  ? 'border-cyan-400/35 bg-cyan-500/12 text-cyan-300'
                  : pillar.accent === 'blue'
                    ? 'border-blue-400/35 bg-blue-500/12 text-blue-300'
                    : 'border-purple-400/35 bg-purple-500/12 text-purple-300';

              return (
                <div key={pillar.title} className="about-bento-card">
                  <GlowCard className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accentRing}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                          {pillar.tag}
                        </span>
                        <h3 className="mt-0.5 text-base font-semibold text-slate-100">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </GlowCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
