import { GraduationCap, MapPin, CircuitBoard } from 'lucide-react';
import { EDUCATION } from '../data/profile';
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          label="Education"
          title="Academic Foundation"
          subtitle="Undergraduate engineering studies combining circuit theory, analog electronics, and foundational computing."
        />

        <GlowCard className="overflow-hidden p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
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

            {/* Study Focus Tags */}
            <div className="lg:max-w-md lg:border-l lg:border-slate-800/80 lg:pl-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400 uppercase">
                <CircuitBoard className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Core Learning Areas</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                {EDUCATION.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
