import { motion } from 'framer-motion';
import {
  ArrowDown,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useTypewriter } from '../hooks/useTypewriter';

export function HeroSection() {
  const typedRole = useTypewriter({ words: PROFILE.roles });
  const resumePdfUrl = `${import.meta.env.BASE_URL}Resume.pdf`;

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-1rem)] items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Identity & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-2xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 backdrop-blur-md sm:rounded-full">
            <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="font-mono text-[11px] leading-snug font-medium tracking-wider text-cyan-200 uppercase sm:text-xs">
              ECE Student • Sathyabama Institute of Science and Technology
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            <span className="block text-sm font-mono font-medium tracking-[0.22em] text-blue-400 uppercase mb-2">
              SYS // PORTFOLIO PROFILE
            </span>
            <span className="cyber-text-gradient">{PROFILE.fullName}</span>
          </h1>

          {/* Animated Role Line */}
          <div className="mt-4 flex min-h-[2.25rem] items-center gap-2.5 font-mono text-base sm:text-xl">
            <span className="text-purple-400" aria-hidden="true">
              &gt;_
            </span>
            <span className="sr-only">
              ECE Student at Sathyabama, Aspiring Software Developer, Python Developer
            </span>
            <span aria-hidden="true" className="font-medium text-cyan-300">
              {typedRole}
              <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 animate-pulse bg-cyan-300" />
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          {/* Primary Call-to-Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#about"
              className="btn-cyber-primary inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Explore My Profile</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={resumePdfUrl}
              download={PROFILE.resumePdfFilename}
              className="btn-cyber-outline inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-cyan-200"
            >
              <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-purple-200"
            >
              <Mail className="h-4 w-4 text-purple-300" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Direct Verified Links */}
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-6 text-sm text-slate-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-cyan-300"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-blue-300"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-400/80" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </motion.div>

        {/* Right: Futuristic Identity Spec Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="cyber-glass relative overflow-hidden rounded-2xl p-6 sm:p-7">
            {/* Decorative top corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-cyan-500/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-purple-500/15 blur-2xl"
            />

            {/* Terminal Window Bar */}
            <div className="mb-6 flex items-center justify-between border-b border-slate-800/90 pb-4">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span className="font-mono text-xs tracking-wider text-slate-300 uppercase">
                  dk_identity.spec
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] text-blue-300">
                <span className="node-pulse h-1.5 w-1.5 rounded-full bg-cyan-300" />
                VERIFIED
              </span>
            </div>

            {/* Monogram & Role Matrix */}
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-blue-600/30 via-slate-900 to-purple-600/30 font-cyber text-2xl font-bold text-cyan-200 shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)]">
                {PROFILE.monogram}
              </div>
              <div>
                <p className="font-display text-lg font-bold text-slate-100">
                  {PROFILE.fullName}
                </p>
                <p className="text-sm text-cyan-300">
                  Aspiring Software &amp; Python Developer
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  Department of ECE
                </p>
              </div>
            </div>

            {/* Key-Value Identity Specs */}
            <dl className="space-y-3.5 font-mono text-xs sm:text-sm">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-950/55 px-3.5 py-2.5">
                <dt className="text-slate-400">Institution</dt>
                <dd className="text-right font-sans font-medium text-slate-100">
                  Sathyabama Institute of Science and Technology
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-950/55 px-3.5 py-2.5">
                <dt className="text-slate-400">Internship</dt>
                <dd className="text-right font-sans font-medium text-slate-100">
                  Data Science Intern • Big Bucks Innovation
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-950/55 px-3.5 py-2.5">
                <dt className="text-slate-400">Core Stack</dt>
                <dd className="text-right font-sans font-medium text-cyan-200">
                  Python • C • Pandas • DSA • Circuits
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-950/55 px-3.5 py-2.5">
                <dt className="flex items-center gap-1.5 text-slate-400">
                  <Cpu className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
                  <span>Discipline</span>
                </dt>
                <dd className="text-right font-sans font-medium text-slate-100">
                  Hardware &amp; Software Synthesis
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
