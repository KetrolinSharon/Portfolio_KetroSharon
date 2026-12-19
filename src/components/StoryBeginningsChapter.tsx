import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL_PHILOSOPHY, STORY_MILESTONES } from '../data/portfolio';
import { type StickSceneId, StickStoryScene } from './StickStoryScene';

gsap.registerPlugin(ScrollTrigger);

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const STORY_CAPTIONS: Record<StickSceneId, string> = {
  foundation: 'Building strong school fundamentals',
  technology: 'Stepping into B.Tech Information Technology',
  exploring: 'Exploring interfaces & Java problem solving',
  building: 'Turning learning into real-world web apps',
  'tce-degree': '',
  'school-hsc': '',
  'nptel-iiot': '',
  'ncc-corp': '',
  'brassy-intern': '',
};

export function StoryBeginningsChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(STORY_MILESTONES[0].id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    const spine = spineRef.current;
    if (!section || !spine || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 64%',
            end: 'bottom 76%',
            scrub: 0.7,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSpecular = (e: ReactPointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="chapter-02" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="max-w-2xl mb-16 sm:mb-20"
        >
          <p className="text-xs text-pink mb-3">
            <span className="font-mono tabular-nums">Chapter 02</span>
            <span className="mx-2 text-champagne/35" aria-hidden="true">
              ·
            </span>
            <span className="text-champagne/70">The Story Begins</span>
          </p>
          <h2
            className="font-display font-medium text-champagne leading-[1.06] tracking-[-0.015em] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.65rem)' }}
          >
            Every great journey starts with curiosity.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-champagne/70 max-w-[58ch]">
            Select any milestone along the timeline to highlight that stage of the journey—from school fundamentals to building full-stack applications.
          </p>
        </motion.div>

        {/* Connected Educational & Learning Timeline */}
        <div className="relative">
          {/* Base hairline spine */}
          <div
            className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px md:-translate-x-1/2 bg-pink/16"
            aria-hidden="true"
          />
          {/* Scroll-drawn Rose Thread spine */}
          <div
            ref={spineRef}
            className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] md:-translate-x-1/2 origin-top will-change-transform"
            style={{
              background:
                'linear-gradient(180deg, #A94F75 0%, #F2A9BE 60%, #F8E6D3 100%)',
            }}
            aria-hidden="true"
          />

          <div className="space-y-12 sm:space-y-16">
            {STORY_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              const isSelected = activeId === milestone.id;
              const sceneId = milestone.id as StickSceneId;
              const caption = STORY_CAPTIONS[sceneId];
              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.72,
                    delay: 0.04,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center"
                >
                  {/* Node marker reacts to selection */}
                  <button
                    type="button"
                    aria-label={`Focus milestone ${milestone.index}: ${milestone.title}`}
                    onClick={() => setActiveId(milestone.id)}
                    className={`absolute left-4 md:left-1/2 top-8 md:top-1/2 rounded-full -translate-x-1/2 md:-translate-y-1/2 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink ${
                      isSelected
                        ? 'w-4 h-4 bg-pink border-2 border-champagne shadow-[0_0_22px_rgba(242,169,190,0.85)]'
                        : 'w-3 h-3 bg-burgundy border-2 border-pink/70 hover:scale-125'
                    }`}
                  />

                  {/* Timeline Content Card */}
                  <div
                    className={`pl-11 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:row-start-1 md:pr-8'
                        : 'md:col-start-2 md:row-start-1 md:pl-8'
                    }`}
                  >
                    <article
                      onClick={() => setActiveId(milestone.id)}
                      onPointerMove={handleSpecular}
                      onFocus={() => setActiveId(milestone.id)}
                      tabIndex={0}
                      className={`glass-specular rounded-[24px] p-6 sm:p-8 transition-all duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-pink ${
                        isSelected
                          ? 'glass-panel border-pink/40 -translate-y-1'
                          : 'glass-panel-soft hover:-translate-y-1 hover:border-pink/28'
                      }`}
                    >
                      {/* Mobile / Tablet inline stick-human scene */}
                      <div className="md:hidden mb-5">
                        <StickStoryScene
                          scene={sceneId}
                          active={isSelected}
                          caption={caption}
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 text-xs mb-3">
                        <span className="font-mono text-pink tabular-nums">
                          {milestone.period}
                        </span>
                        <span className="font-mono text-champagne/45 tabular-nums">
                          Milestone {milestone.index}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-[28px] font-medium text-champagne leading-snug">
                        {milestone.title}
                      </h3>

                      {milestone.institution && (
                        <p className="mt-1.5 text-sm font-medium text-pink/88">
                          {milestone.institution}
                        </p>
                      )}

                      <ul className="mt-4 space-y-2">
                        {milestone.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[14.5px] leading-[1.68] text-champagne/76"
                          >
                            <span
                              className={`mt-2.5 w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                isSelected ? 'bg-pink' : 'bg-pink/55'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>

                  {/* Desktop opposite-column animated stick-human vignette */}
                  <div
                    className={`hidden md:flex ${
                      isLeft
                        ? 'md:col-start-2 md:row-start-1 md:pl-8 justify-start'
                        : 'md:col-start-1 md:row-start-1 md:pr-8 justify-end'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(milestone.id)}
                      aria-label={`View story animation for ${milestone.title}`}
                      className={`w-full max-w-[340px] text-left rounded-[24px] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink ${
                        isSelected
                          ? 'scale-[1.03] opacity-100'
                          : 'opacity-80 hover:opacity-100 hover:scale-[1.015]'
                      }`}
                    >
                      <StickStoryScene
                        scene={sceneId}
                        active={isSelected}
                        caption={caption}
                      />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Personal Philosophy Glass Quote Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.78, ease: EASE_OUT_EXPO }}
          className="mt-16 sm:mt-24 max-w-3xl mx-auto glass-panel rounded-[28px] p-8 sm:p-11 text-center"
        >
          <p className="font-mono text-[11px] tracking-[0.08em] text-pink mb-4">
            Personal Philosophy
          </p>
          <blockquote className="font-display italic text-2xl sm:text-[32px] font-normal text-champagne leading-[1.32] text-balance">
            &ldquo;{PERSONAL_PHILOSOPHY}&rdquo;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
