import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Users, X } from 'lucide-react';
import { type ProjectCaseStudy } from '../data/portfolio';
import { ElphidaMockup } from './mockups/ElphidaMockup';
import { AuraMusicMockup } from './mockups/AuraMusicMockup';
import { EcommerceMockup } from './mockups/EcommerceMockup';
import { BecDetectionMockup } from './mockups/BecDetectionMockup';
import { ObjectDetectionMockup } from './mockups/ObjectDetectionMockup';
import { SnakeAiMockup } from './mockups/SnakeAiMockup';
import { SmartTrafficMockup } from './mockups/SmartTrafficMockup';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function renderModalMockup(project: ProjectCaseStudy) {
  switch (project.mockupKey) {
    case 'elphida':
      return <ElphidaMockup />;
    case 'aura':
      return <AuraMusicMockup />;
    case 'ecommerce':
      return <EcommerceMockup />;
    case 'bec':
      return <BecDetectionMockup />;
    case 'object-detection':
      return <ObjectDetectionMockup />;
    case 'snake-ai':
      return <SnakeAiMockup />;
    case 'smart-traffic':
      return <SmartTrafficMockup />;
  }
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.setTimeout(() => closeButtonRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousActive?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 theme-scrim backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[940px] max-h-[90vh] overflow-y-auto rounded-[28px] glass-panel shadow-[0_40px_120px_-20px_rgba(0,0,0,0.88)]"
          >
            {/* Zero-height sticky close button */}
            <div className="sticky top-0 z-20 h-0 flex justify-end pr-4 pt-4 pointer-events-none">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="pointer-events-auto inline-flex items-center justify-center w-11 h-11 rounded-full bg-burgundy/88 border border-pink/30 text-champagne hover:bg-rose/65 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-8">
              {/* Header */}
              <div className="pr-12">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-pink mb-2">
                  <span className="font-mono tabular-nums">Project {project.index}</span>
                  <span className="text-champagne/35" aria-hidden="true">
                    ·
                  </span>
                  <span>{project.category}</span>
                  {project.date && (
                    <>
                      <span className="text-champagne/35" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-champagne/75">{project.date}</span>
                    </>
                  )}
                  <span className="text-champagne/35" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-champagne/75 inline-flex items-center gap-1">
                    {project.teamSize ? (
                      <>
                        <Users className="w-3.5 h-3.5 text-pink/80" aria-hidden="true" />
                        <span>{project.teamSize}</span>
                      </>
                    ) : (
                      project.type
                    )}
                  </span>
                </p>

                <h2
                  id="case-study-title"
                  className="font-display text-3xl sm:text-5xl font-medium text-champagne leading-[1.06]"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-pink/88">
                  {project.subtitle}
                  {project.organization && ` · ${project.organization}`}
                  {project.role && ` (${project.role})`}
                </p>
              </div>

              {/* Interactive Illustrative Mockup */}
              <div>
                {renderModalMockup(project)}
                <p className="mt-2.5 text-xs text-champagne/52">
                  {project.mockupCaption}
                </p>
              </div>

              {/* Overview & Problem */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2 border-t border-pink/14">
                <div>
                  <h3 className="font-display text-xl text-pink mb-2.5">
                    Overview
                  </h3>
                  <p className="text-[15px] leading-[1.72] text-champagne/80">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl text-pink mb-2.5">
                    Problem / Objective
                  </h3>
                  <p className="text-[15px] leading-[1.72] text-champagne/80">
                    {project.problem}
                  </p>
                </div>
              </div>

              {/* Contributions & Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-pink/14">
                <div>
                  <h3 className="font-display text-xl text-pink mb-3">
                    Implementation &amp; Contribution
                  </h3>
                  <ul className="space-y-2.5">
                    {project.contributions.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] text-champagne/78"
                      >
                        <span
                          className="mt-2.5 w-1.5 h-1.5 rounded-full bg-pink/80 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl text-pink mb-3">
                      Key Features
                    </h3>
                    <ul className="space-y-2">
                      {project.keyFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] text-champagne/78"
                        >
                          <span
                            className="mt-2.5 w-1.5 h-1.5 rounded-full bg-rose shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display text-xl text-pink mb-2">
                      Technology Stack
                    </h3>
                    <p className="text-sm leading-[1.8] text-champagne/86">
                      {project.stack.join('  ·  ')}
                    </p>
                    {project.stackNote && (
                      <p className="mt-1 text-xs text-champagne/52">
                        {project.stackNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="pt-6 border-t border-pink/16 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-champagne/58 leading-relaxed max-w-[46ch]">
                  {project.repoUrl || project.liveUrl
                    ? 'Direct links to the published project and source repository.'
                    : 'Individual repository and live demo links can be added in portfolio data when published.'}
                </p>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold glass-button-primary"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium glass-button-ghost"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-medium glass-button-ghost cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
