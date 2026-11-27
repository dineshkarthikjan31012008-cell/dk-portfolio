import { useEffect, useRef } from 'react';
import { Award, ExternalLink, FileBadge2, ShieldCheck } from 'lucide-react';
import { VERIFIED_CREDENTIALS } from '../data/achievements';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { gsap } from '../lib/gsap';
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

const PLACEHOLDER_SLOTS = [
  {
    slotCode: 'SLOT // 01',
    label: 'Verified Certification Placeholder',
    description:
      'Reserved for official course completion or technical certification documentation.',
  },
  {
    slotCode: 'SLOT // 02',
    label: 'Verified Achievement Placeholder',
    description:
      'Reserved for verified academic, technical, or hackathon recognition records.',
  },
];

export function AchievementsSection() {
  const hasCredentials = VERIFIED_CREDENTIALS.length > 0;
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.cred-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.cred-container',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="credentials" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          label="Achievements & Certifications"
          title="Verified Credentials Registry"
          subtitle="Dedicated section structured exclusively for authentic, document-backed certifications and academic honors."
        />

        <div className="cred-container">
          {hasCredentials ? (
            <div className="grid gap-5 md:grid-cols-2">
              {VERIFIED_CREDENTIALS.map((item) => (
                <div key={item.id} className="cred-reveal">
                  <GlowCard className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/12 text-cyan-300">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
                            {item.category}
                          </span>
                          <h3 className="mt-0.5 text-lg font-semibold text-slate-100">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-400">{item.issuer}</p>
                          {item.verificationNote && (
                            <p className="mt-2 text-xs text-slate-400">
                              {item.verificationNote}
                            </p>
                          )}
                        </div>
                      </div>
                      {item.credentialUrl && (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${item.title}`}
                          className="rounded-lg border border-slate-700 p-2 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </GlowCard>
                </div>
              ))}
            </div>
          ) : (
            <div className="cred-reveal">
              <GlowCard className="p-6 sm:p-8">
                <div className="flex flex-col gap-6 border-b border-slate-800/80 pb-6 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
                      <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                        Integrity Policy Active
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-slate-100 sm:text-xl">
                        Verified Records Ready for Addition
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
                        No local certificate files were attached to this build, and no unverified or
                        synthetic credentials are shown. Official certificates and awards can be
                        added cleanly to{' '}
                        <code className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                          src/data/achievements.ts
                        </code>
                        .
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-slate-700 bg-slate-900/80 px-3.5 py-1.5 font-mono text-xs text-slate-300">
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    Awaiting Verified Files
                  </span>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {PLACEHOLDER_SLOTS.map((slot) => (
                    <div
                      key={slot.slotCode}
                      className="cred-reveal rounded-xl border border-dashed border-slate-700/90 bg-slate-950/45 p-5"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-widest text-slate-400 uppercase">
                          {slot.slotCode}
                        </span>
                        <FileBadge2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      </div>
                      <p className="font-display text-sm font-semibold text-slate-200">
                        {slot.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {slot.description}
                      </p>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
