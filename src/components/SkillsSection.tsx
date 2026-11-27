import { useEffect, useRef, useState } from 'react';
import { BarChart3, Binary, Code2, Cpu, Terminal, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/profile';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useSceneControl } from '../context/SceneControlContext';
import { gsap } from '../lib/gsap';
import { GlowCard } from './GlowCard';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<SkillCategory['id'], typeof Terminal> = {
  programming: Terminal,
  development: Code2,
  'data-science': BarChart3,
  electronics: Cpu,
  tools: Wrench,
};

const CONSTELLATION_POSITIONS: Record<
  SkillCategory['id'],
  { x: number; y: number }
> = {
  programming: { x: 22, y: 24 },
  development: { x: 78, y: 24 },
  'data-science': { x: 84, y: 66 },
  electronics: { x: 50, y: 84 },
  tools: { x: 16, y: 66 },
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { badge: string; dot: string; chipHover: string; activeRing: string }
> = {
  cyan: {
    badge: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-300',
    dot: 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]',
    chipHover: 'hover:border-cyan-400/50 hover:bg-cyan-500/12 hover:text-cyan-100',
    activeRing: 'border-cyan-400/65 shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]',
  },
  blue: {
    badge: 'border-blue-400/35 bg-blue-500/12 text-blue-300',
    dot: 'bg-blue-400 shadow-[0_0_8px_#60a5fa]',
    chipHover: 'hover:border-blue-400/50 hover:bg-blue-500/12 hover:text-blue-100',
    activeRing: 'border-blue-400/65 shadow-[0_0_24px_-6px_rgba(59,130,246,0.45)]',
  },
  purple: {
    badge: 'border-purple-400/35 bg-purple-500/12 text-purple-300',
    dot: 'bg-purple-400 shadow-[0_0_8px_#c084fc]',
    chipHover: 'hover:border-purple-400/50 hover:bg-purple-500/12 hover:text-purple-100',
    activeRing: 'border-purple-400/65 shadow-[0_0_24px_-6px_rgba(168,85,247,0.45)]',
  },
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategory['id']>('all');
  const [activeNodeId, setActiveNodeId] = useState<SkillCategory['id']>('programming');
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const { setAccentHint } = useSceneControl();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const activeConstellationCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeNodeId) ?? SKILL_CATEGORIES[0];

  const handleSelectNode = (cat: SkillCategory) => {
    setActiveNodeId(cat.id);
    setAccentHint(cat.accent);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-constellation-panel', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.skills-constellation-panel',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.skill-card-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.skills-matrix-grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="skills" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          label="Technical Skills"
          title="Interactive Skill Constellation"
          subtitle="Explore verified engineering and software capabilities across programming, development, data science, electronics, and tooling."
        />

        {/* Interactive Skill Constellation Stage (Desktop + Tablet Visual Explorer) */}
        <div className="skills-constellation-panel mb-10">
          <GlowCard enableTilt={false} className="overflow-hidden p-5 sm:p-7">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              {/* Interactive Spatial Constellation Map */}
              <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#040710]/90 sm:h-72 lg:col-span-7">
                <div className="cyber-grid-overlay absolute inset-0 opacity-60" />

                {/* SVG Connection Vectors */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {SKILL_CATEGORIES.map((cat) => {
                    const pos = CONSTELLATION_POSITIONS[cat.id];
                    const isActive = cat.id === activeNodeId;
                    return (
                      <line
                        key={cat.id}
                        x1="50"
                        y1="50"
                        x2={pos.x}
                        y2={pos.y}
                        stroke={
                          isActive
                            ? cat.accent === 'purple'
                              ? '#a855f7'
                              : cat.accent === 'blue'
                                ? '#3b82f6'
                                : '#22d3ee'
                            : '#1e293b'
                        }
                        strokeWidth={isActive ? '0.65' : '0.35'}
                        strokeDasharray={isActive ? 'none' : '1.4 1.4'}
                      />
                    );
                  })}
                </svg>

                {/* Central DK Core Node */}
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-cyan-400/45 bg-slate-950 font-cyber text-sm font-bold text-cyan-200 shadow-[0_0_28px_-4px_rgba(34,211,238,0.55)]"
                >
                  DK
                </div>

                {/* Clickable Category Nodes */}
                {SKILL_CATEGORIES.map((cat) => {
                  const pos = CONSTELLATION_POSITIONS[cat.id];
                  const Icon = CATEGORY_ICONS[cat.id];
                  const isActive = cat.id === activeNodeId;
                  const shortLabel =
                    cat.id === 'electronics'
                      ? 'Electronics'
                      : cat.id === 'tools'
                        ? 'Tools'
                        : cat.title;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectNode(cat)}
                      onMouseEnter={() => handleSelectNode(cat)}
                      aria-pressed={isActive}
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-[11px] transition-all sm:px-3 sm:text-xs ${
                        isActive
                          ? 'border-cyan-300/75 bg-cyan-500/20 text-white shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)] scale-105'
                          : 'border-slate-700/80 bg-slate-900/90 text-slate-300 hover:border-cyan-400/45 hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      <span className="whitespace-nowrap">{shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Constellation Inspector Panel */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                      {activeConstellationCategory.code} // ACTIVE NODE
                    </span>
                    <Binary className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-50 sm:text-2xl">
                    {activeConstellationCategory.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {activeConstellationCategory.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  <span className="mb-2.5 block font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                    Verified Capabilities
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeConstellationCategory.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-100"
                      >
                        <span className="node-pulse h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlowCard>
        </div>

        {/* Category Filter Bar */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="mb-7 flex flex-wrap gap-2"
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
                onClick={() => {
                  setSelectedCategory(category.id);
                  handleSelectNode(category);
                }}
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

        {/* Symmetrical Technical Grid */}
        <div
          className={`skills-matrix-grid grid gap-5 ${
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
              <div
                key={category.id}
                onMouseEnter={() => handleSelectNode(category)}
                className={`skill-card-reveal ${gridSpanClass}`}
              >
                <GlowCard
                  className={`flex h-full flex-col justify-between p-6 ${
                    activeNodeId === category.id && selectedCategory === 'all'
                      ? accent.activeRing
                      : ''
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.badge}`}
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

                    <ul className="flex flex-wrap gap-2">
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
