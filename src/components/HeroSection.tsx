import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import {
  ArrowDown,
  Box,
  Cpu,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useTypewriter } from '../hooks/useTypewriter';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useSceneControl, type CoreVisualMode } from '../context/SceneControlContext';
import { gsap } from '../lib/gsap';
import { MagneticWrapper } from './MagneticButton';

const CORE_MODES: { id: CoreVisualMode; label: string; icon: typeof Box }[] = [
  { id: 'assembled', label: 'Assembled', icon: Box },
  { id: 'exploded', label: 'Exploded', icon: Layers },
  { id: 'wireframe', label: 'Wireframe', icon: Cpu },
];

export function HeroSection() {
  const typedRole = useTypewriter({ words: PROFILE.roles });
  const reducedMotion = useReducedMotionPreference();
  const { scrollTo } = useSmoothScroll();
  const { coreMode, setCoreMode } = useSceneControl();

  const sectionRef = useRef<HTMLElement | null>(null);
  const badgeCardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const [bootPercent, setBootPercent] = useState(reducedMotion ? 100 : 0);

  const resumePdfUrl = `${import.meta.env.BASE_URL}Resume.pdf`;
  const nameWords = PROFILE.displayName.split(' ');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      setBootPercent(100);
      return;
    }

    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      introTl
        .from('.hero-glow-aura', {
          opacity: 0,
          scale: 0.88,
          duration: 0.9,
        })
        .to(
          counter,
          {
            value: 100,
            duration: 0.65,
            ease: 'power2.out',
            onUpdate: () => setBootPercent(Math.round(counter.value)),
          },
          0
        )
        .from(
          '.hero-eyebrow',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
          },
          0.08
        )
        .from(
          '.hero-name-word',
          {
            yPercent: 112,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
          },
          0.16
        )
        .from(
          '.hero-identity-line',
          {
            y: 14,
            opacity: 0,
            duration: 0.55,
          },
          0.28
        )
        .from(
          '.hero-role-row',
          {
            y: 16,
            opacity: 0,
            duration: 0.58,
          },
          0.36
        )
        .from(
          '.hero-intro-copy',
          {
            y: 18,
            opacity: 0,
            duration: 0.62,
          },
          0.44
        )
        .from(
          '.hero-cta-item',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          0.52
        )
        .from(
          '.hero-social-strip',
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
          },
          0.62
        )
        .from(
          '.hero-badge-stage',
          {
            y: -26,
            rotationZ: -2,
            opacity: 0,
            duration: 0.95,
            ease: 'power3.out',
          },
          0.22
        )
        .from(
          '.hero-bg-wordmark',
          {
            opacity: 0,
            y: 28,
            duration: 1.0,
          },
          0.35
        );

      gsap.to('.hero-lanyard-swing', {
        rotationZ: 1.1,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'top center',
      });

      gsap.to('.hero-parallax-layer', {
        y: -44,
        opacity: 0.88,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleBadgePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const card = badgeCardRef.current;
    const glare = glareRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const rotateY = (relX - 0.5) * 14;
    const rotateX = -(relY - 0.5) * 12;

    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    if (glare) {
      glare.style.opacity = '1';
      glare.style.background = `radial-gradient(280px circle at ${(relX * 100).toFixed(1)}% ${(relY * 100).toFixed(1)}%, rgba(34, 211, 238, 0.2), rgba(168, 85, 247, 0.1) 45%, transparent 72%)`;
    }
  };

  const handleBadgePointerLeave = () => {
    const card = badgeCardRef.current;
    const glare = glareRef.current;
    if (card) {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
    if (glare) {
      glare.style.opacity = '0.35';
    }
  };

  const handleScrollLink = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    scrollTo(`#${targetId}`);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Hero Volumetric Light Accent */}
      <div
        aria-hidden="true"
        className="hero-glow-aura pointer-events-none absolute top-16 left-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/12 via-blue-600/12 to-purple-600/14 blur-[120px]"
      />

      {/* Monumental Architectural Backdrop Wordmark (Reference 2 inspiration) */}
      <div
        aria-hidden="true"
        className="hero-bg-wordmark pointer-events-none absolute inset-x-0 bottom-4 -z-10 select-none overflow-hidden text-center"
      >
        <span className="block font-display text-[13vw] leading-[0.82] font-bold tracking-[0.06em] text-white/[0.025] uppercase">
          DINESH KARTHIK
        </span>
      </div>

      <div className="hero-parallax-layer mx-auto my-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Cinematic Identity Sequence */}
        <div className="lg:col-span-7">
          <div className="hero-eyebrow mb-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 backdrop-blur-md sm:rounded-full">
              <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              <span className="font-mono text-[11px] leading-snug font-medium tracking-wider text-cyan-200 uppercase sm:text-xs">
                Sathyabama Institute of Science and Technology
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] text-slate-400">
              <span className="text-cyan-400">SYNC</span>
              <span>{String(bootPercent).padStart(3, '0')}%</span>
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            <span className="hero-eyebrow mb-2 block font-mono text-xs font-medium tracking-[0.26em] text-blue-400 uppercase sm:text-sm">
              H DINESH KARTHIK // DK PORTFOLIO
            </span>
            <span className="flex flex-wrap gap-x-4 gap-y-1">
              {nameWords.map((word) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <span className="hero-name-word cyber-text-gradient inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          {/* Exact Requested Identity Bar */}
          <p className="hero-identity-line mt-3 font-mono text-xs font-semibold tracking-[0.18em] text-slate-200 uppercase sm:text-sm">
            {PROFILE.identityLine}
          </p>

          {/* Animated Role Line */}
          <div className="hero-role-row mt-3 flex min-h-[2rem] items-center gap-2.5 font-mono text-sm sm:text-lg">
            <span className="text-purple-400" aria-hidden="true">
              &gt;_
            </span>
            <span className="sr-only">
              ECE Student at Sathyabama, Aspiring Software Developer, Python Developer
            </span>
            <span aria-hidden="true" className="font-medium text-cyan-300">
              {typedRole}
              <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-cyan-300 sm:h-5" />
            </span>
          </div>

          <p className="hero-intro-copy mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          {/* Primary Call-to-Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <div className="hero-cta-item">
              <MagneticWrapper>
                <a
                  href="#projects"
                  onClick={(e) => handleScrollLink(e, 'projects')}
                  className="btn-cyber-primary inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                >
                  <span>Explore Projects</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>
            </div>

            <div className="hero-cta-item">
              <MagneticWrapper>
                <a
                  href={resumePdfUrl}
                  download={PROFILE.resumePdfFilename}
                  className="btn-cyber-outline inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-cyan-200"
                >
                  <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrapper>
            </div>

            <div className="hero-cta-item">
              <MagneticWrapper>
                <a
                  href="#contact"
                  onClick={(e) => handleScrollLink(e, 'contact')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/65 px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-purple-400/55 hover:bg-purple-500/12 hover:text-purple-200"
                >
                  <Mail className="h-4 w-4 text-purple-300" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </MagneticWrapper>
            </div>
          </div>

          {/* Direct Verified Links + Interactive 3D Core Mode Pill */}
          <div className="hero-social-strip mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5 text-sm text-slate-400">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2 rounded-lg px-2 py-1 text-slate-300 transition-colors hover:text-cyan-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2 rounded-lg px-2 py-1 text-slate-300 transition-colors hover:text-blue-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <MapPin className="h-4 w-4 text-cyan-400/80" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>

            {/* Interactive 3D Scene Mode Bar (Reference 1 & 2 synthesis) */}
            <div
              role="group"
              aria-label="3D Core Display Mode"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950/80 p-1"
            >
              {CORE_MODES.map((mode) => {
                const Icon = mode.icon;
                const active = coreMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setCoreMode(mode.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      active
                        ? 'bg-cyan-500/18 text-cyan-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Interactive 3D Hanging Holographic DK Identity Badge */}
        <div
          onPointerMove={handleBadgePointerMove}
          onPointerLeave={handleBadgePointerLeave}
          className="hero-badge-stage relative lg:col-span-5"
        >
          <div className="hero-lanyard-swing relative">
            <div aria-hidden="true" className="mx-auto hidden w-24 flex-col items-center sm:flex">
              <div className="h-6 w-[2px] bg-gradient-to-b from-transparent via-cyan-400/50 to-cyan-300/80" />
              <div className="flex h-4 w-10 items-center justify-center rounded-t-md border border-b-0 border-cyan-400/40 bg-slate-900/90">
                <span className="h-1 w-4 rounded-full bg-cyan-300/60" />
              </div>
            </div>

            <div
              ref={badgeCardRef}
              className="cyber-glass relative overflow-hidden rounded-2xl p-6 will-change-transform sm:p-7"
            >
              <div
                ref={glareRef}
                aria-hidden="true"
                className="holo-sheen pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-300"
              />

              <div className="relative mb-6 flex items-center justify-between border-b border-slate-800/90 pb-4">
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

              <div className="relative mb-6 flex items-center gap-4">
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

              <dl className="relative space-y-3 font-mono text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5">
                  <dt className="text-slate-400">Institution</dt>
                  <dd className="text-right font-sans font-medium text-slate-100">
                    Sathyabama Institute of Science and Technology
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5">
                  <dt className="text-slate-400">Internship</dt>
                  <dd className="text-right font-sans font-medium text-slate-100">
                    Data Science Intern • Big Bucks Innovation
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5">
                  <dt className="text-slate-400">Core Stack</dt>
                  <dd className="text-right font-sans font-medium text-cyan-200">
                    Python • C • Pandas • DSA • Circuits
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5">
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
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mx-auto mt-6 flex w-full max-w-6xl items-center justify-center px-4">
        <a
          href="#about"
          onClick={(e) => handleScrollLink(e, 'about')}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-slate-400 uppercase transition-colors hover:text-cyan-300"
        >
          <span>Scroll to Explore</span>
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-slate-700 p-1 group-hover:border-cyan-400/60">
            <span className="h-1.5 w-1 animate-bounce rounded-full bg-cyan-400" />
          </span>
        </a>
      </div>
    </section>
  );
}
