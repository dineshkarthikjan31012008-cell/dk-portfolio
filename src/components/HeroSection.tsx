import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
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
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { gsap } from '../lib/gsap';
import { MagneticWrapper } from './MagneticButton';

export function HeroSection() {
  const typedRole = useTypewriter({ words: PROFILE.roles });
  const reducedMotion = useReducedMotionPreference();
  const { scrollTo } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement | null>(null);
  const badgeWrapRef = useRef<HTMLDivElement | null>(null);
  const badgeCardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const [bootPercent, setBootPercent] = useState(reducedMotion ? 100 : 0);

  const resumePdfUrl = `${import.meta.env.BASE_URL}Resume.pdf`;
  const nameWords = PROFILE.fullName.split(' ');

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

      // 1. Subtle ambient glow & boot telemetry tick (non-blocking)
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
            duration: 0.68,
            ease: 'power2.out',
            onUpdate: () => setBootPercent(Math.round(counter.value)),
          },
          0
        )
        // 2. Pill & eyebrow reveal
        .from(
          '.hero-eyebrow',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
          },
          0.08
        )
        // 3. Masked word-by-word hero headline reveal
        .from(
          '.hero-name-word',
          {
            yPercent: 112,
            opacity: 0,
            duration: 0.85,
            stagger: 0.08,
          },
          0.16
        )
        // 4. Role typewriter & supporting description
        .from(
          '.hero-role-row',
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
          },
          0.34
        )
        .from(
          '.hero-intro-copy',
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
          },
          0.42
        )
        // 5. Staggered CTA buttons & social strip
        .from(
          '.hero-cta-item',
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          0.5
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
        // 6. 3D Hanging DK Identity Badge entrance
        .from(
          '.hero-badge-stage',
          {
            y: -26,
            rotationZ: -2.2,
            opacity: 0,
            duration: 0.95,
            ease: 'power3.out',
          },
          0.24
        );

      // Gentle lanyard sway animation
      gsap.to('.hero-lanyard-swing', {
        rotationZ: 1.2,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'top center',
      });

      // Scroll-linked subtle parallax depth when scrolling past hero
      gsap.to('.hero-parallax-layer', {
        y: -48,
        opacity: 0.86,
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
      className="relative flex min-h-[calc(100vh-1rem)] items-center pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Hero Volumetric Light Accent */}
      <div
        aria-hidden="true"
        className="hero-glow-aura pointer-events-none absolute top-20 left-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/12 via-blue-600/12 to-purple-600/14 blur-[110px]"
      />

      <div className="hero-parallax-layer mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Cinematic Identity Sequence */}
        <div className="lg:col-span-7">
          <div className="hero-eyebrow mb-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 backdrop-blur-md sm:rounded-full">
              <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              <span className="font-mono text-[11px] leading-snug font-medium tracking-wider text-cyan-200 uppercase sm:text-xs">
                ECE Student • Sathyabama Institute of Science and Technology
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] text-slate-400">
              <span className="text-cyan-400">SYNC</span>
              <span>{String(bootPercent).padStart(3, '0')}%</span>
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl xl:text-[4rem]">
            <span className="hero-eyebrow mb-2 block font-mono text-sm font-medium tracking-[0.22em] text-blue-400 uppercase">
              SYS // PORTFOLIO PROFILE
            </span>
            <span className="flex flex-wrap gap-x-3.5 gap-y-1">
              {nameWords.map((word) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <span className="hero-name-word cyber-text-gradient inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          {/* Animated Role Line */}
          <div className="hero-role-row mt-4 flex min-h-[2.25rem] items-center gap-2.5 font-mono text-base sm:text-xl">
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

          <p className="hero-intro-copy mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          {/* Primary Call-to-Action Buttons (Magnetic) */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <div className="hero-cta-item">
              <MagneticWrapper>
                <a
                  href="#about"
                  onClick={(e) => handleScrollLink(e, 'about')}
                  className="btn-cyber-primary inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                >
                  <span>Explore My Profile</span>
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

          {/* Direct Verified Links */}
          <div className="hero-social-strip mt-8 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-6 text-sm text-slate-400">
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
        </div>

        {/* Right: Interactive 3D Hanging Holographic DK Identity Badge */}
        <div
          ref={badgeWrapRef}
          onPointerMove={handleBadgePointerMove}
          onPointerLeave={handleBadgePointerLeave}
          className="hero-badge-stage relative lg:col-span-5"
        >
          <div className="hero-lanyard-swing relative">
            {/* Subtle Lanyard Tether & Clasp (Desktop visual detail) */}
            <div aria-hidden="true" className="mx-auto hidden w-24 flex-col items-center sm:flex">
              <div className="h-7 w-[2px] bg-gradient-to-b from-transparent via-cyan-400/50 to-cyan-300/80" />
              <div className="flex h-4 w-10 items-center justify-center rounded-t-md border border-b-0 border-cyan-400/40 bg-slate-900/90">
                <span className="h-1 w-4 rounded-full bg-cyan-300/60" />
              </div>
            </div>

            <div
              ref={badgeCardRef}
              className="cyber-glass relative overflow-hidden rounded-2xl p-6 will-change-transform sm:p-7"
            >
              {/* Holographic interactive overlay */}
              <div
                ref={glareRef}
                aria-hidden="true"
                className="holo-sheen pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-300"
              />

              {/* Decorative ambient edges */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-cyan-500/15 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-purple-500/15 blur-2xl"
              />

              {/* Terminal Window Bar */}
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

              {/* Monogram & Role Matrix */}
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

              {/* Key-Value Identity Specs */}
              <dl className="relative space-y-3.5 font-mono text-xs sm:text-sm">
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
    </section>
  );
}
