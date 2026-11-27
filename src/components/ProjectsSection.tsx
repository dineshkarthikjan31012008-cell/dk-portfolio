import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { gsap } from '../lib/gsap';
import { GlowCard } from './GlowCard';
import { MagneticWrapper } from './MagneticButton';
import { ProjectPreviewArtwork } from './ProjectPreviewArtwork';
import { SectionHeading } from './SectionHeading';

export function ProjectsSection() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stagePreviewRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const { pauseScroll, resumeScroll } = useSmoothScroll();

  const activeProject =
    PROJECTS.find((project) => project.id === activeId) ?? PROJECTS[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.projects-featured-stage', {
        clipPath: 'inset(0 0 12% 0 round 16px)',
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: {
          trigger: '.projects-featured-stage',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.project-selector-card', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !stagePreviewRef.current) return;
    gsap.fromTo(
      stagePreviewRef.current,
      { opacity: 0.45, scale: 0.985 },
      { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' }
    );
  }, [activeId, reducedMotion]);

  useEffect(() => {
    if (!modalProject) {
      document.body.style.overflow = '';
      resumeScroll();
      return;
    }

    document.body.style.overflow = 'hidden';
    pauseScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      resumeScroll();
    };
  }, [modalProject, pauseScroll, resumeScroll]);

  return (
    <section ref={sectionRef} id="projects" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          label="Projects"
          title="GitHub Repositories & Codebases"
          subtitle="Verified technical repositories from github.com/dineshkarthikjan31012008-cell, presented with factual repository details and subject previews."
        />

        {/* Large Interactive Featured Preview Stage */}
        <div className="projects-featured-stage mb-8">
          <GlowCard enableTilt={false} className="overflow-hidden p-5 sm:p-7">
            <div className="grid items-center gap-7 lg:grid-cols-12">
              {/* Visual Preview Frame */}
              <div className="lg:col-span-6">
                <div
                  ref={stagePreviewRef}
                  className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-800/90 bg-[#050914] shadow-inner"
                >
                  <ProjectPreviewArtwork
                    theme={activeProject.visualTheme}
                    title={activeProject.title}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#04060c]/95 via-[#04060c]/60 to-transparent px-4 py-3">
                    <span className="font-mono text-xs text-cyan-200">
                      {activeProject.code} • {activeProject.repoName}
                    </span>
                    <span className="rounded-md border border-slate-700 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                      {activeProject.statusLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Active Project Details */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                      {activeProject.subtitle}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-50 sm:text-3xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {activeProject.shortDescription}
                  </p>

                  {/* Observed Repository Highlights */}
                  <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
                    {activeProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticWrapper>
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyber-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white sm:text-sm"
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      <span>Open Repository</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </MagneticWrapper>

                  <button
                    type="button"
                    onClick={() => setModalProject(activeProject)}
                    className="btn-cyber-outline inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-cyan-200 sm:text-sm"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    <span>Inspect Details</span>
                  </button>
                </div>
              </div>
            </div>
          </GlowCard>
        </div>

        {/* Selectable Interactive Repository Cards */}
        <div className="projects-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project) => {
            const isSelected = project.id === activeId;
            return (
              <div key={project.id} className="project-selector-card">
                <GlowCard
                  className={`flex h-full flex-col justify-between p-5 ${
                    isSelected
                      ? 'border-cyan-400/65 shadow-[0_0_26px_-8px_rgba(34,211,238,0.45)]'
                      : ''
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
                        {project.code}
                      </span>
                      <span className="rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                        {project.statusLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveId(project.id)}
                      className="text-left focus:outline-none"
                    >
                      <h4 className="text-base font-semibold text-slate-100 transition-colors hover:text-cyan-300">
                        {project.title}
                      </h4>
                    </button>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveId(project.id)}
                      aria-pressed={isSelected}
                      className={`font-mono text-xs transition-colors ${
                        isSelected
                          ? 'text-cyan-300'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Preview'}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setModalProject(project)}
                        aria-label={`Inspect ${project.title} details`}
                        className="rounded-lg border border-slate-800 bg-slate-950/80 p-1.5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.repoName} on GitHub`}
                        className="rounded-lg border border-slate-800 bg-slate-950/80 p-1.5 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-blue-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </GlowCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Project Exploration Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setModalProject(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
          />

          <div className="cyber-glass relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
              <div>
                <span className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
                  {modalProject.code} • {modalProject.statusLabel}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold text-slate-50"
                >
                  {modalProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close project details"
                className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-slate-800 bg-[#050914]">
              <ProjectPreviewArtwork
                theme={modalProject.visualTheme}
                title={modalProject.title}
              />
            </div>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {modalProject.detailedSummary}
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="mb-2.5 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Observed Repository Files
                </h4>
                <ul className="space-y-1.5 font-mono text-xs text-slate-300">
                  {modalProject.filesObserved.map((file) => (
                    <li
                      key={file}
                      className="rounded-lg border border-slate-800/80 bg-slate-950/75 px-3 py-1.5"
                    >
                      {file}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {modalProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800/80 pt-5">
              <button
                type="button"
                onClick={() => setModalProject(null)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500"
              >
                Close
              </button>
              <a
                href={modalProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyber-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
