import { useEffect, useState, type MouseEvent } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { MagneticWrapper } from './MagneticButton';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const resumePdfUrl = `${import.meta.env.BASE_URL}Resume.pdf`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleAnchorNavigation = (
    e: MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(`#${targetId}`);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-blue-500/20 bg-[#04060c]/88 shadow-lg shadow-black/50 backdrop-blur-xl'
            : 'border-b border-transparent bg-[#04060c]/45 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => handleAnchorNavigation(e, 'home')}
            className="group flex items-center gap-3 rounded-lg py-1 pr-2 transition-colors"
            aria-label="DK Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/40 bg-gradient-to-br from-blue-600/25 via-slate-900 to-purple-600/25 font-cyber text-sm font-bold tracking-wider text-cyan-300 shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)] transition-all group-hover:border-cyan-300 group-hover:shadow-[0_0_20px_-2px_rgba(34,211,238,0.65)]">
              {PROFILE.monogram}
            </span>
            <div className="hidden sm:block">
              <span className="block font-display text-sm font-semibold tracking-wide text-slate-100">
                {PROFILE.fullName}
              </span>
              <span className="block font-mono text-[10px] tracking-widest text-cyan-400/80 uppercase">
                ECE • Python • Data
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleAnchorNavigation(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-cyan-300'
                      : 'text-slate-300 hover:text-slate-50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-cyan-400/30 bg-cyan-400/10 shadow-[0_0_14px_-4px_rgba(34,211,238,0.35)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Actions + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <MagneticWrapper>
              <a
                href={resumePdfUrl}
                download={PROFILE.resumePdfFilename}
                className="btn-cyber-outline inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide text-cyan-200 sm:text-sm"
              >
                <Download className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </MagneticWrapper>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-slate-900/75 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Trace */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
        />
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 lg:hidden"
          >
            <div
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.nav
              aria-label="Mobile Navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute top-16 right-0 bottom-0 flex w-72 max-w-[85vw] flex-col justify-between border-l border-blue-500/25 bg-[#060914]/95 p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="space-y-1.5">
                <p className="mb-3 font-mono text-[11px] tracking-widest text-cyan-400/80 uppercase">
                  Navigation // DK
                </p>
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleAnchorNavigation(e, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        isActive
                          ? 'border border-cyan-400/35 bg-cyan-500/12 text-cyan-200'
                          : 'border border-transparent text-slate-300 hover:border-blue-500/20 hover:bg-slate-800/50 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-slate-500">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="border-t border-slate-800/80 pt-5">
                <a
                  href={resumePdfUrl}
                  download={PROFILE.resumePdfFilename}
                  onClick={() => setMobileOpen(false)}
                  className="btn-cyber-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
