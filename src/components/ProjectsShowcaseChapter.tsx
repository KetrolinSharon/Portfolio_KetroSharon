import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Users } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCaseStudy,
  type ProjectDomain,
} from '../data/portfolio';
import { ElphidaMockup } from './mockups/ElphidaMockup';
import { AuraMusicMockup } from './mockups/AuraMusicMockup';
import { EcommerceMockup } from './mockups/EcommerceMockup';
import { BecDetectionMockup } from './mockups/BecDetectionMockup';
import { ObjectDetectionMockup } from './mockups/ObjectDetectionMockup';
import { SnakeAiMockup } from './mockups/SnakeAiMockup';
import { SmartTrafficMockup } from './mockups/SmartTrafficMockup';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type ProjectFilter = 'all' | ProjectDomain;

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Projects (7)' },
  { id: 'web', label: 'Full-Stack & Web' },
  { id: 'ai-ml', label: 'AI / ML & Vision' },
  { id: 'algorithms', label: 'Algorithms & Game AI' },
];

interface ProjectsShowcaseChapterProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

function renderProjectMockup(project: ProjectCaseStudy) {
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

export function ProjectsShowcaseChapter({
  onSelectProject,
}: ProjectsShowcaseChapterProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.domain === filter);
  }, [filter]);

  return (
    <section id="chapter-04" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Chapter Heading + Interactive Domain Filter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="max-w-3xl mb-14 sm:mb-20"
        >
          <p className="text-xs text-pink mb-3">
            <span className="font-mono tabular-nums">Chapter 04</span>
            <span className="mx-2 text-champagne/35" aria-hidden="true">
              ·
            </span>
            <span className="text-champagne/70">Things I&apos;ve Built</span>
          </p>
          <h2
            className="font-display font-medium text-champagne leading-[1.06] tracking-[-0.015em] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.65rem)' }}
          >
            Ideas deserve to become reality.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-champagne/72 max-w-[60ch]">
            Seven projects spanning full-stack web development, AI/ML, cybersecurity, computer vision, and algorithmic pathfinding—each paired with a clearly labeled illustrative interactive mockup.
          </p>

          {/* Segmented Project Filter */}
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="mt-7 flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-wine/28 border border-pink/16 w-fit"
          >
            {PROJECT_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#FFF6EE]'
                      : 'text-champagne/68 hover:text-champagne'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-rose/90 border border-pink/30 -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Alternating Immersive Project Showcases */}
        <div className="space-y-24 sm:space-y-28">
          {visibleProjects.map((project, idx) => {
            const reverseDesktop = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Interactive Illustrative UI Mockup Column */}
                <div
                  className={`lg:col-span-6 ${
                    reverseDesktop ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {renderProjectMockup(project)}
                  <p className="mt-3 text-xs text-champagne/54 text-center lg:text-left">
                    {project.mockupCaption}
                  </p>
                </div>

                {/* Narrative & Case Study Column */}
                <div
                  className={`lg:col-span-6 ${
                    reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-champagne/70 mb-3">
                    <span className="font-mono text-pink tabular-nums">
                      Project {project.index}
                    </span>
                    <span aria-hidden="true" className="text-pink/40">
                      ·
                    </span>
                    <span className="font-medium text-pink/90">{project.category}</span>
                    {project.date && (
                      <>
                        <span aria-hidden="true" className="text-pink/40">
                          ·
                        </span>
                        <span>{project.date}</span>
                      </>
                    )}
                    {project.teamSize ? (
                      <>
                        <span aria-hidden="true" className="text-pink/40">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-pink/80" aria-hidden="true" />
                          <span>{project.teamSize}</span>
                        </span>
                      </>
                    ) : (
                      <>
                        <span aria-hidden="true" className="text-pink/40">
                          ·
                        </span>
                        <span>{project.type}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-3xl sm:text-[40px] font-medium text-champagne leading-[1.08] tracking-[-0.015em]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-pink/90">
                    {project.subtitle}
                    {project.organization && (
                      <>
                        <span className="mx-2 text-champagne/35" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-champagne/78 font-normal">
                          {project.organization}
                        </span>
                      </>
                    )}
                  </p>

                  <p className="mt-4 text-[15.5px] leading-[1.7] text-champagne/80 max-w-[56ch]">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <ul className="mt-5 pt-4 border-t border-pink/14 space-y-2">
                    {project.keyFeatures.slice(0, 4).map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-champagne/78"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-pink/80 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <p className="text-xs font-medium text-pink/88 mb-1.5">
                      Technology Stack
                    </p>
                    <p className="text-sm leading-[1.75] text-champagne/86">
                      {project.stack.join('  ·  ')}
                    </p>
                    {project.stackNote && (
                      <p className="mt-1 text-xs text-champagne/54">
                        {project.stackNote}
                      </p>
                    )}
                  </div>

                  {/* Actions — GitHub & Live Demo only appear when actual links exist */}
                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 min-h-[44px] rounded-full px-6 py-2.5 text-sm font-semibold glass-button-primary transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 min-h-[44px] rounded-full px-5 py-2.5 text-xs font-medium glass-button-ghost"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full px-5 py-2.5 text-xs font-medium glass-button-ghost"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
