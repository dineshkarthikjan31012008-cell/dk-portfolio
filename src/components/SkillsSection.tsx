import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Binary, Cpu, Terminal, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/profile';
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
  { badge: string; dot: string; chipHover: string }
> = {
  cyan: {
    badge: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-300',
    dot: 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]',
    chipHover: 'hover:border-cyan-400/50 hover:bg-cyan-500/12 hover:text-cyan-100',
  },
  blue: {
    badge: 'border-blue-400/35 bg-blue-500/12 text-blue-300',
    dot: 'bg-blue-400 shadow-[0_0_8px_#60a5fa]',
    chipHover: 'hover:border-blue-400/50 hover:bg-blue-500/12 hover:text-blue-100',
  },
  purple: {
    badge: 'border-purple-400/35 bg-purple-500/12 text-purple-300',
    dot: 'bg-purple-400 shadow-[0_0_8px_#c084fc]',
    chipHover: 'hover:border-purple-400/50 hover:bg-purple-500/12 hover:text-purple-100',
  },
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategory['id']>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          label="Technical Skills"
          title="Core Competencies & Toolset"
          subtitle="Structured capabilities across programming, data science, electronic circuits, computer science fundamentals, and development platforms."
        />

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

        {/* Category Grid */}
        <div
          className={`grid gap-5 ${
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
              <GlowCard
                key={category.id}
                delay={idx * 0.05}
                className={`flex flex-col justify-between p-6 ${gridSpanClass}`}
              >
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

                  {/* Skill Nodes (Non-proficiency interactive tags) */}
                  <ul className="flex flex-wrap gap-2.5">
                    {category.items.map((skill, skillIdx) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, scale: 0.96 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.25, delay: skillIdx * 0.04 }}
                      >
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
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
