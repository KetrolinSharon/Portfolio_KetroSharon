import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { CHAPTERS, PROFILE, TOP_NAV_LINKS } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
  onResumeClick: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onNavigate,
  onResumeClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const activeChapter =
    CHAPTERS.find((c) => c.id === activeSection) ?? CHAPTERS[0];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled ? 'glass-nav-surface' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#chapter-01"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('chapter-01');
            }}
            className="font-display text-2xl sm:text-[26px] font-medium tracking-[0.01em] text-champagne hover:text-pink transition-colors whitespace-nowrap shrink-0"
          >
            {PROFILE.wordmark}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-8"
          >
            {TOP_NAV_LINKS.map((item) => {
              const isActive =
                activeSection === item.id ||
                (item.id === 'chapter-07' && activeSection === 'chapter-06');
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-champagne'
                      : 'text-champagne/68 hover:text-champagne'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-pink"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme switch + single primary Resume action (desktop) + mobile controls */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="inline-flex items-center justify-center w-10 h-10 md:w-9 md:h-9 rounded-full glass-button-ghost text-champagne transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Sun className="w-4 h-4 text-pink" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center"
                  >
                    <Moon className="w-4 h-4 text-pink" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={onResumeClick}
              className="hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wide glass-button-primary transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full glass-button-ghost text-champagne cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Continuous Rose Thread reading progress hairline */}
        <div className="relative h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="h-full w-full origin-left bg-gradient-to-r from-rose via-pink to-champagne"
          />
        </div>
      </header>

      {/* Mobile slide-over frosted chapter menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 md:hidden theme-scrim"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              aria-label="Mobile chapter navigation"
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-[84%] max-w-[330px] glass-panel px-6 py-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-pink/16">
                  <div>
                    <span className="font-display text-2xl text-champagne whitespace-nowrap block">
                      {PROFILE.wordmark}
                    </span>
                    <span className="font-mono text-[11px] text-pink/85 tabular-nums">
                      Chapter {activeChapter.index} / 07
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full text-champagne/80 hover:text-champagne hover:bg-rose/20 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <ul className="mt-6 flex flex-col gap-1.5">
                  {CHAPTERS.map((chapter) => {
                    const isActive = activeSection === chapter.id;
                    return (
                      <li key={chapter.id}>
                        <a
                          href={`#${chapter.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(chapter.id);
                          }}
                          className={`flex items-baseline justify-between gap-3 py-2.5 px-3 rounded-xl transition-colors ${
                            isActive
                              ? 'text-pink bg-rose/18'
                              : 'text-champagne/84 hover:text-champagne'
                          }`}
                        >
                          <span className="font-display text-xl leading-tight">
                            {chapter.title}
                          </span>
                          <span className="font-mono text-[11px] text-champagne/45 tabular-nums shrink-0">
                            {chapter.index}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-pink/16 space-y-3">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium glass-button-ghost cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4 text-pink" aria-hidden="true" />
                      <span>Switch to Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-pink" aria-hidden="true" />
                      <span>Switch to Dark Mode</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onResumeClick();
                  }}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold glass-button-primary cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
