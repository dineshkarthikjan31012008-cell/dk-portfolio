import { type MouseEvent } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { MagneticWrapper } from './MagneticButton';

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  const handleTopClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollTo('#home');
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#04060c]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-slate-900 font-cyber text-xs font-bold text-cyan-300">
            {PROFILE.monogram}
          </span>
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium text-slate-200">{PROFILE.fullName}</p>
            <p className="text-xs text-slate-400">
              Sathyabama Institute of Science and Technology • Chennai, India
            </p>
          </div>
        </div>

        {/* Sleek Interactive Social Dock */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-slate-800/85 bg-slate-950/75 p-1.5 shadow-[0_8px_30px_-14px_rgba(0,0,0,0.85)]">
          <MagneticWrapper strength={0.18}>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email to H Dinesh Karthik"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent bg-slate-900/70 text-slate-300 transition-all hover:border-cyan-400/45 hover:bg-cyan-500/10 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticWrapper>

          <MagneticWrapper strength={0.18}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent bg-slate-900/70 text-slate-300 transition-all hover:border-blue-400/45 hover:bg-blue-500/10 hover:text-blue-300"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticWrapper>

          <MagneticWrapper strength={0.18}>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-transparent bg-slate-900/70 text-slate-300 transition-all hover:border-purple-400/45 hover:bg-purple-500/10 hover:text-purple-300"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticWrapper>

          <div className="mx-0.5 h-5 w-px bg-slate-800" aria-hidden="true" />

          <MagneticWrapper strength={0.18}>
            <a
              href="#home"
              onClick={handleTopClick}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </MagneticWrapper>
        </div>
      </div>
    </footer>
  );
}
