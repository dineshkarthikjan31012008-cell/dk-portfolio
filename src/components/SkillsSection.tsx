import { useEffect, useRef, useState } from 'react';
import { BarChart3, Binary, Cpu, Layers, LayoutGrid, Terminal, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<SkillCategory['id'], typeof Terminal> = {
  programming: Terminal,
  'data-science': BarChart3,
  electronics: Cpu,
  'computer-science': Binary,
  tools: Wrench,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { badge: string; dot: string; chipHover: string; glowLine: string }
> = {
  cyan: {
    badge: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-300',
    dot: 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]',
    chipHover: 'hover:border-cyan-400/50 hover:bg-cyan-500/12 hover:text-cyan-100',
    glowLine: 'from-cyan-400/60 via-cyan-400/15 to-transparent',
  },
  blue: {
    badge: 'border-blue-400/35 bg-blue-500/12 text-blue-300',
    dot: 'bg-blue-400 shadow-[0_0_8px_#60a5fa]',
    chipHover: 'hover:border-blue-400/50 hover:bg-blue-500/12 hover:text-blue-100',
    glowLine: 'from-blue-400/60 via-blue-400/15 to-transparent',
  },
  purple: {
    badge: 'border-purple-400/35 bg-purple-500/12 text-purple-300',
    dot: 'bg-purple-400 shadow-[0_0_8px_#c084fc]',
    chipHover: 'hover:border-purple-400/50 hover:bg-purple-500/12 hover:text-purple-100',
    glowLine: 'from-purple-400/60 via-purple-400/15 to-transparent',
  },
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategory['id']>('all');
  const [layoutMode, setLayoutMode] = useState<'stage' | 'grid'>('stage');
  const [stageProgress, setStageProgress] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const reducedMotion = useReducedMotionPreference();
  const pinSectionRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const isHorizontalStage =
    selectedCategory === 'all' && layoutMode === 'stage' && !reducedMotion;

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (isHorizontalStage) {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 1024px)', () => {
          const pinContainer = pinSectionRef.current;
          const viewport = viewportRef.current;
          const track = trackRef.current;
          if (!pinContainer || !viewport || !track) return;

          const getDistance = () =>
            Math.max(0, track.scrollWidth - viewport.clientWidth);

          if (getDistance() <= 24) return;

          gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: pinContainer,
              start: 'top 74px',
              end: () => `+=${Math.round(getDistance() * 0.92)}`,
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                setStageProgress(self.progress);
                setActiveStageIndex(
                  Math.min(
                    SKILL_CATEGORIES.length - 1,
                    Math.round(self.progress * (SKILL_CATEGORIES.length - 1))
                  )
                );
              },
            },
          });
        });
      } else if (gridRef.current) {
        gsap.from('.skill-grid-item', {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      }
    }, pinSectionRef);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [isHorizontalStage, selectedCategory, layoutMode, reducedMotion]);

  return (
    <section id="skills" className="relative scroll-mt-24 py-16 sm:py-24">
      <div ref={pinSectionRef} className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            label="Technical Skills"
            title="Core Competencies & Toolset"
            subtitle="Structured capabilities across programming, data science, electronic circuits, computer science fundamentals, and development platforms."
          />

          {/* Desktop Horizontal Stage Counter & Mode Toggle */}
          <div className="mb-8 hidden items-center gap-3 lg:mb-12 lg:flex">
            {isHorizontalStage && (
              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 font-mono text-xs">
                <span className="text-cyan-300">
                  {String(activeStageIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-slate-600">/</span>
                <span className="text-slate-400">
                  {String(SKILL_CATEGORIES.length).padStart(2, '0')}
                </span>
                <div className="ml-1 h-1 w-16 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-[width] duration-75"
                    style={{ width: `${Math.max(12, Math.round(stageProgress * 100))}%` }}
                  />
                </div>
              </div>
            )}

            {selectedCategory === 'all' && !reducedMotion && (
              <div
                role="group"
                aria-label="Skills presentation mode"
                className="inline-flex rounded-xl border border-slate-800 bg-slate-950/75 p-1"
              >
                <button
                  type="button"
                  onClick={() => setLayoutMode('stage')}
                  aria-pressed={layoutMode === 'stage'}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    layoutMode === 'stage'
                      ? 'bg-cyan-500/15 text-cyan-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Stage</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('grid')}
                  aria-pressed={layoutMode === 'grid'}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    layoutMode === 'grid'
                      ? 'bg-cyan-500/15 text-cyan-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Grid</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium tracking-wide transition-all ${
              selectedCategory === 'all'
                ? 'border border-cyan-400/55 bg-cyan-500/15 text-cyan-200 shadow-[0_0_16px_-6px_rgba(34,211,238,0.5)]'
                : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                aria-pressed={active}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium tracking-wide transition-all ${
                  active
                    ? 'border border-cyan-400/55 bg-cyan-500/15 text-cyan-200 shadow-[0_0_16px_-6px_rgba(34,211,238,0.5)]'
                    : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Desktop Pinned Horizontal Showcase (when All + Stage + Desktop) */}
        {isHorizontalStage && (
          <div className="hidden lg:block">
            <div ref={viewportRef} className="overflow-hidden py-2">
              <div ref={trackRef} className="flex w-max gap-6 pr-6 will-change-transform">
                {SKILL_CATEGORIES.map((category, idx) => {
                  const Icon = CATEGORY_ICONS[category.id];
                  const accent = ACCENT_STYLES[category.accent];

                  return (
                    <div key={category.id} className="w-[370px] shrink-0 xl:w-[400px]">
                      <GlowCard className="flex h-full min-h-[300px] flex-col justify-between p-7">
                        <div>
                          <div className="mb-5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                              <div
                                className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.badge}`}
                              >
                                <Icon className="h-5 w-5" aria-hidden="true" />
                              </div>
                              <div>
                                <span className="block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                                  {category.code}
                                </span>
                                <h3 className="text-xl font-semibold text-slate-100">
                                  {category.title}
                                </h3>
                              </div>
                            </div>
                            <span className="font-cyber text-lg font-bold text-slate-600/80">
                              0{idx + 1}
                            </span>
                          </div>

                          <div
                            aria-hidden="true"
                            className={`mb-5 h-px w-full bg-gradient-to-r ${accent.glowLine}`}
                          />

                          <p className="mb-6 text-sm leading-relaxed text-slate-400">
                            {category.summary}
                          </p>
                        </div>

                        <ul className="flex flex-wrap gap-2.5">
                          {category.items.map((skill, skillIdx) => (
                            <li key={skill}>
                              <span
                                className={`inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-950/75 px-3 py-1.5 text-sm font-medium text-slate-200 transition-all ${accent.chipHover}`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`node-pulse h-1.5 w-1.5 rounded-full ${accent.dot}`}
                                  style={{ animationDelay: `${skillIdx * 0.35}s` }}
                                />
                                <span>{skill}</span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      </GlowCard>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="mt-4 font-mono text-[11px] tracking-wider text-slate-500 uppercase">
              Scroll to traverse domain modules horizontally • Switch to Grid anytime
            </p>
          </div>
        )}

        {/* Responsive Grid (Always used on Mobile/Tablet, Reduced-Motion, Filtered, or Grid Mode) */}
        <div
          ref={gridRef}
          className={`${isHorizontalStage ? 'lg:hidden' : ''} grid gap-5 ${
            selectedCategory === 'all'
              ? 'md:grid-cols-2 lg:grid-cols-6'
              : 'max-w-xl'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];
            const accent = ACCENT_STYLES[category.accent];
            const gridSpanClass =
              selectedCategory !== 'all'
                ? ''
                : idx < 3
                  ? 'lg:col-span-2'
                  : idx === 4
                    ? 'md:col-span-2 lg:col-span-3'
                    : 'lg:col-span-3';

            return (
              <div key={category.id} className={`skill-grid-item ${gridSpanClass}`}>
                <GlowCard className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent.badge}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                            {category.code}
                          </span>
                          <h3 className="text-lg font-semibold text-slate-100">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mb-5 text-sm leading-relaxed text-slate-400">
                      {category.summary}
                    </p>

                    <ul className="flex flex-wrap gap-2.5">
                      {category.items.map((skill, skillIdx) => (
                        <li key={skill}>
                          <span
                            className={`inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all sm:text-sm ${accent.chipHover}`}
                          >
                            <span
                              aria-hidden="true"
                              className={`node-pulse h-1.5 w-1.5 rounded-full ${accent.dot}`}
                              style={{ animationDelay: `${skillIdx * 0.35}s` }}
                            />
                            <span>{skill}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlowCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
