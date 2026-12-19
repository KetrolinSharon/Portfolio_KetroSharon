import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CHAPTERS, PROFILE, type ProjectCaseStudy } from './data/portfolio';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { InteractiveAtmosphere } from './components/InteractiveAtmosphere';
import { Navbar } from './components/Navbar';
import { ChapterRail } from './components/ChapterRail';
import { RoseConnector } from './components/RoseConnector';
import { HeroChapter } from './components/HeroChapter';
import { StoryBeginningsChapter } from './components/StoryBeginningsChapter';
import { TechnicalUniverseChapter } from './components/TechnicalUniverseChapter';
import { ProjectsShowcaseChapter } from './components/ProjectsShowcaseChapter';
import { MilestonesChapter } from './components/MilestonesChapter';
import { BeyondCodeChapter } from './components/BeyondCodeChapter';
import { NextChapterContact } from './components/NextChapterContact';
import { ProjectModal } from './components/ProjectModal';
import { ResumeToast } from './components/ResumeToast';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light') {
      return 'light';
    }
    return 'dark';
  });
  const [activeSection, setActiveSection] = useState<string>('chapter-01');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [resumeToastOpen, setResumeToastOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('ks-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -42% 0px',
        threshold: [0.08, 0.22, 0.45],
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleResumeClick = useCallback(() => {
    if (PROFILE.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePdfUrl;
      link.download = PROFILE.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    setResumeToastOpen(true);
    window.setTimeout(() => setResumeToastOpen(false), 5200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-champagne">
        <a
          href="#chapter-02"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-wine focus:px-4 focus:py-2 focus:text-sm focus:text-champagne focus:border focus:border-pink"
        >
          Skip to story
        </a>

        {/* Scroll-evolving velvety ambient lighting */}
        <AmbientBackdrop theme={theme} />

        {/* Subtle interactive cursor rose spotlight & drifting motes */}
        <InteractiveAtmosphere theme={theme} />

        {/* Fixed 3-zone top bar + reading progress hairline */}
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={handleNavigate}
          onResumeClick={handleResumeClick}
        />

        {/* Floating desktop 7-chapter Rose Thread rail */}
        <ChapterRail activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Continuous Seven-Chapter Digital Storybook */}
        <main>
          <HeroChapter
            onNavigate={handleNavigate}
            onResumeClick={handleResumeClick}
          />

          <RoseConnector label="From curiosity to foundation" />

          <StoryBeginningsChapter />

          <RoseConnector label="Collecting the tools" />

          <TechnicalUniverseChapter />

          <RoseConnector label="Turning tools into projects" />

          <ProjectsShowcaseChapter onSelectProject={setSelectedProject} />

          <RoseConnector label="Shaping growth along the way" />

          <MilestonesChapter />

          <RoseConnector label="The person behind the code" />

          <BeyondCodeChapter />

          <RoseConnector label="Toward what comes next" />

          <NextChapterContact
            onNavigate={handleNavigate}
            onResumeClick={handleResumeClick}
          />
        </main>

        {/* Expandable Case Study Lightbox */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Honest pending-upload Resume notice */}
        <ResumeToast
          open={resumeToastOpen}
          onClose={() => setResumeToastOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
