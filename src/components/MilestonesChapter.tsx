import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Shield } from 'lucide-react';
import { MILESTONES } from '../data/portfolio';
import { type StickSceneId, StickStoryScene } from './StickStoryScene';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MILESTONE_ICONS: Record<string, typeof GraduationCap> = {
  'tce-degree': GraduationCap,
  'school-hsc': GraduationCap,
  'nptel-iiot': Award,
  'ncc-corp': Shield,
  'brassy-intern': Briefcase,
};

const MILESTONE_CAPTIONS: Record<string, string> = {
  'tce-degree': 'Advancing in Information Technology',
  'school-hsc': 'Celebrating HSC 96% dedication',
  'nptel-iiot': 'Exploring Industry 4.0 & Industrial IoT',
  'ncc-corp': 'Discipline, teamwork & Corporal rank',
  'brassy-intern': 'Building storefront & jsPDF flows',
};

/** Small champagne stick-human traveler that glides to the active milestone node */
function MiniTraveler({ activeIndex }: { activeIndex: number }) {
  const prefersReduced = useReducedMotion();
  // Align dead-center over each node in the 5-column grid (gap-4 = 16px)
  const leftExpr = `calc(${activeIndex * 20}% + ${activeIndex * 3.2}px - 4px)`;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute -top-6 z-10 w-8 h-9"
      initial={false}
      animate={{ left: leftExpr }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : { type: 'spring', stiffness: 190, damping: 24, mass: 0.9 }
      }
    >
      <svg viewBox="0 0 32 36" className="w-full h-full overflow-visible">
        <motion.g
          animate={prefersReduced ? undefined : { y: [0, -1.8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Ponytail */}
          <path
            d="M 12.5 7.5 Q 8 9 9.5 13"
            fill="none"
            stroke="var(--stick-accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Head */}
          <circle
            cx="16"
            cy="8"
            r="3.8"
            fill="var(--stick-fill)"
            stroke="var(--stick-ink)"
            strokeWidth="1.7"
          />
          {/* Body */}
          <line
            x1="16"
            y1="12"
            x2="16"
            y2="23"
            stroke="var(--stick-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Swinging arms */}
          <motion.path
            d="M 16 14.5 L 11.5 19 M 16 14.5 L 20.5 18.5"
            fill="none"
            stroke="var(--stick-accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
            animate={
              prefersReduced
                ? undefined
                : {
                    d: [
                      'M 16 14.5 L 11.5 19 M 16 14.5 L 20.5 18.5',
                      'M 16 14.5 L 12.5 17.5 M 16 14.5 L 19.5 20',
                      'M 16 14.5 L 11.5 19 M 16 14.5 L 20.5 18.5',
                    ],
                  }
            }
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Striding legs */}
          <motion.path
            d="M 16 23 L 12 31 M 16 23 L 20 31"
            fill="none"
            stroke="var(--stick-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={
              prefersReduced
                ? undefined
                : {
                    d: [
                      'M 16 23 L 12 31 M 16 23 L 20 31',
                      'M 16 23 L 14 31.5 M 16 23 L 18 30',
                      'M 16 23 L 12 31 M 16 23 L 20 31',
                    ],
                  }
            }
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}

export function MilestonesChapter() {
  const [selectedId, setSelectedId] = useState(MILESTONES[0].id);
  const activeIndex = Math.max(
    0,
    MILESTONES.findIndex((m) => m.id === selectedId)
  );
  const activeMilestone = MILESTONES[activeIndex] ?? MILESTONES[0];
  const ActiveIcon = MILESTONE_ICONS[activeMilestone.id] ?? Award;

  return (
    <section id="chapter-05" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="max-w-2xl mb-14 sm:mb-16"
        >
          <p className="text-xs text-pink mb-3">
            <span className="font-mono tabular-nums">Chapter 05</span>
            <span className="mx-2 text-champagne/35" aria-hidden="true">
              ·
            </span>
            <span className="text-champagne/70">The Milestones</span>
          </p>
          <h2
            className="font-display font-medium text-champagne leading-[1.06] tracking-[-0.015em] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.65rem)' }}
          >
            Progress is made one step at a time.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-champagne/70">
            Select any milestone below to watch the journey unfold across academic achievements, NPTEL certification, NCC service, and internship experience.
          </p>
        </motion.div>

        {/* Desktop Interactive Horizontal Timeline Selector + Active Spotlight Panel */}
        <div className="hidden lg:block space-y-10">
          <div className="relative pt-7">
            {/* Animated stick-human traveler gliding along the timeline */}
            <MiniTraveler activeIndex={activeIndex} />

            {/* Horizontal connecting Rose Thread track */}
            <div
              className="absolute top-[39px] left-6 right-6 h-px bg-gradient-to-r from-rose/45 via-pink/65 to-champagne/45"
              aria-hidden="true"
            />

            <div
              role="tablist"
              aria-label="Milestones timeline"
              className="grid grid-cols-5 gap-4 relative"
            >
              {MILESTONES.map((milestone) => {
                const isSelected = milestone.id === selectedId;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(milestone.id)}
                    className="group text-left flex flex-col items-start gap-3 cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink rounded-lg"
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
                        isSelected
                          ? 'bg-pink shadow-[0_0_20px_rgba(242,169,190,0.65)] scale-110'
                          : 'bg-burgundy border border-pink/55 group-hover:border-champagne'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? 'bg-burgundy' : 'bg-pink/70'
                        }`}
                      />
                    </span>

                    <div className="pr-2">
                      <p
                        className={`font-mono text-[11px] tabular-nums transition-colors ${
                          isSelected ? 'text-pink' : 'text-champagne/50'
                        }`}
                      >
                        {milestone.period}
                      </p>
                      <p
                        className={`mt-1 text-sm font-medium leading-snug transition-colors ${
                          isSelected
                            ? 'text-champagne'
                            : 'text-champagne/65 group-hover:text-champagne'
                        }`}
                      >
                        {milestone.category}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-panel rounded-[28px] p-9 xl:p-10 min-h-[270px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                className="grid grid-cols-12 gap-8 items-center"
              >
                {/* Animated Stick-Human Illustration Bay */}
                <div className="col-span-4">
                  <StickStoryScene
                    scene={activeMilestone.id as StickSceneId}
                    active
                    caption={MILESTONE_CAPTIONS[activeMilestone.id]}
                  />
                </div>

                {/* Milestone Summary */}
                <div className="col-span-4 space-y-4">
                  <div className="flex items-center gap-3 text-xs text-pink">
                    <div className="w-9 h-9 rounded-xl bg-rose/26 border border-pink/25 flex items-center justify-center shrink-0">
                      <ActiveIcon className="w-4 h-4 text-pink" aria-hidden="true" />
                    </div>
                    <span className="font-mono tabular-nums">{activeMilestone.period}</span>
                  </div>

                  <h3 className="font-display text-[32px] font-medium text-champagne leading-[1.12]">
                    {activeMilestone.title}
                  </h3>

                  <p className="text-sm font-medium text-pink/88 leading-relaxed">
                    {activeMilestone.organization}
                    {activeMilestone.location && ` · ${activeMilestone.location}`}
                  </p>
                </div>

                {/* Milestone Highlights */}
                <div className="col-span-4 pt-2 border-l border-pink/16 pl-7 space-y-4">
                  <p className="font-display text-2xl text-champagne">
                    {activeMilestone.highlight}
                  </p>
                  <ul className="space-y-2.5">
                    {activeMilestone.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.66] text-champagne/78"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-pink/75 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Tablet & Mobile Vertical Connected Timeline */}
        <div className="lg:hidden relative space-y-6">
          <div
            className="absolute left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-rose via-pink to-champagne/40"
            aria-hidden="true"
          />

          {MILESTONES.map((milestone, idx) => {
            const Icon = MILESTONE_ICONS[milestone.id] ?? Award;
            return (
              <motion.article
                key={milestone.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.04,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative pl-10"
              >
                <span
                  className="absolute left-3.5 top-7 w-2.5 h-2.5 rounded-full -translate-x-1/2 bg-pink"
                  aria-hidden="true"
                />

                <div className="glass-panel-soft rounded-[22px] p-5 sm:p-6">
                  <div className="mb-4">
                    <StickStoryScene
                      scene={milestone.id as StickSceneId}
                      active
                      caption={MILESTONE_CAPTIONS[milestone.id]}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 text-xs mb-2.5">
                    <span className="font-mono text-pink tabular-nums">
                      {milestone.period}
                    </span>
                    <Icon className="w-4 h-4 text-pink/75" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-champagne leading-snug">
                    {milestone.title}
                  </h3>
                  <p className="text-xs font-medium text-pink/88 mt-1">
                    {milestone.organization}
                    {milestone.location && ` · ${milestone.location}`}
                  </p>
                  <p className="text-sm font-medium text-champagne/90 mt-3">
                    {milestone.highlight}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {milestone.details.map((d) => (
                      <li
                        key={d}
                        className="text-[14px] leading-[1.65] text-champagne/74"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
