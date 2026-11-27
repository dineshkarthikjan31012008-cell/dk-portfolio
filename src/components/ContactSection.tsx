import { useState } from 'react';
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
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const resumePdfUrl = `${import.meta.env.BASE_URL}Resume.pdf`;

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
    <section id="contact" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          label="Contact"
          title="Connect Directly"
          subtitle="Reach out via email or connect through GitHub and LinkedIn."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {/* Email Card */}
          <GlowCard className="flex flex-col justify-between p-6">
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
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn-cyber-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white sm:text-sm"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Email</span>
              </a>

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

          {/* GitHub Card */}
          <GlowCard delay={0.07} className="flex flex-col justify-between p-6">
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
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyber-outline inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-cyan-200 sm:text-sm"
              >
                <span>Open GitHub Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </GlowCard>

          {/* LinkedIn Card */}
          <GlowCard delay={0.14} className="flex flex-col justify-between p-6">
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
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-purple-400/35 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-200 transition-all hover:border-purple-400/70 hover:bg-purple-500/20 sm:text-sm"
              >
                <span>Open LinkedIn Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </GlowCard>
        </div>

        {/* ATS Resume Strip */}
        <GlowCard delay={0.18} className="mt-6 p-6 sm:p-7">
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

            <a
              href={resumePdfUrl}
              download={PROFILE.resumePdfFilename}
              className="btn-cyber-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
