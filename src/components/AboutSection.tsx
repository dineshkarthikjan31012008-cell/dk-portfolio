import { Code2, Cpu, Database } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/profile';
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

const PILLAR_ICONS = [Cpu, Database, Code2];

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          label="About Me"
          title="Engineering Logic Meets Python & Data"
          subtitle="An undergraduate learning journey bridging electronics engineering principles with disciplined software development and analytical problem-solving."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Card */}
          <GlowCard className="p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
              {[
                'Electronics & Communication',
                'Python Development',
                'Data Analysis',
                'Embedded Concepts',
                'Continuous Learning',
                'Problem Solving',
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

          {/* Focus Pillars */}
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
                <GlowCard key={pillar.title} delay={idx * 0.08} className="p-5">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accentRing}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </GlowCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
