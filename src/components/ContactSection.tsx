import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { gsap } from '../lib/gsap';
import { GlowCard } from './GlowCard';
import { MagneticWrapper } from './MagneticButton';
import { SectionHeading } from './SectionHeading';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const resumePdfUrl = `${import.meta.env.BASE_URL}Resume.pdf`;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-card-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.contact-resume-banner', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-resume-banner',
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            index="06"
            label="Contact"
            title="Connect Directly"
            subtitle="Reach out via email or connect through GitHub and LinkedIn."
          />

          <div className="mb-10 inline-flex items-center gap-2 self-start rounded-full border border-cyan-400/25 bg-slate-950/80 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-slate-300 uppercase sm:mb-12">
            <span className="node-pulse h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <span>Chennai, India • ECE</span>
          </div>
        </div>

        <div className="contact-grid grid gap-5 md:grid-cols-3">
          {/* Email Card */}
          <div className="contact-card-reveal">
            <GlowCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/12 text-cyan-300">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Direct Email
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-100">Email</h3>
                <p className="mt-2 break-all font-mono text-xs text-cyan-200 sm:text-sm">
                  {PROFILE.email}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <MagneticWrapper>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="btn-cyber-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white sm:text-sm"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Email</span>
                  </a>
                </MagneticWrapper>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/75 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </GlowCard>
          </div>

          {/* GitHub Card */}
          <div className="contact-card-reveal">
            <GlowCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/12 text-blue-300">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Code &amp; Repositories
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-100">GitHub</h3>
                <p className="mt-2 break-all font-mono text-xs text-slate-300 sm:text-sm">
                  @{PROFILE.githubHandle}
                </p>
              </div>

              <div className="mt-6">
                <MagneticWrapper>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyber-outline inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-cyan-200 sm:text-sm"
                  >
                    <span>Open GitHub Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </MagneticWrapper>
              </div>
            </GlowCard>
          </div>

          {/* LinkedIn Card */}
          <div className="contact-card-reveal">
            <GlowCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/35 bg-purple-500/12 text-purple-300">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Professional Network
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-100">LinkedIn</h3>
                <p className="mt-2 font-mono text-xs text-slate-300 sm:text-sm">
                  {PROFILE.linkedinHandle}
                </p>
              </div>

              <div className="mt-6">
                <MagneticWrapper>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-purple-400/35 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-200 transition-all hover:border-purple-400/70 hover:bg-purple-500/20 sm:text-sm"
                  >
                    <span>Open LinkedIn Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </MagneticWrapper>
              </div>
            </GlowCard>
          </div>
        </div>

        {/* ATS Resume Strip */}
        <div className="contact-resume-banner mt-6">
          <GlowCard className="p-6 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                  ATS-Friendly Resume
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-100">
                  Need a clean, recruiter-ready copy of my profile?
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Formatted for ATS readability with verified education, skills, and internship
                  experience.
                </p>
              </div>

              <MagneticWrapper>
                <a
                  href={resumePdfUrl}
                  download={PROFILE.resumePdfFilename}
                  className="btn-cyber-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </MagneticWrapper>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
