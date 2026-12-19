import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BEYOND_QUOTES,
  MOTIVATIONS,
  PERSONAL_INTERESTS,
  STRENGTH_THEMES,
} from '../data/portfolio';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type PillarId = 'technology' | 'discipline' | 'teamwork' | 'learning';

const PILLAR_MAP: Record<PillarId, { label: string; strengthIds: string[]; hint: string }> = {
  technology: {
    label: 'Technology',
    strengthIds: ['problem-solving', 'curiosity'],
    hint: 'Grounded in Java problem-solving and building real web applications.',
  },
  discipline: {
    label: 'Discipline',
    strengthIds: ['discipline', 'leadership'],
    hint: 'Built through NCC service and stepping into the rank of Corporal.',
  },
  teamwork: {
    label: 'Teamwork',
    strengthIds: ['teamwork', 'leadership'],
    hint: 'Practiced across team builds like Elphida, Aura Music, and NCC activities.',
  },
  learning: {
    label: 'Continuous Learning',
    strengthIds: ['curiosity', 'problem-solving'],
    hint: 'Growing step by step through experimentation, testing, and iteration.',
  },
};

export function BeyondCodeChapter() {
  const [activePillar, setActivePillar] = useState<PillarId | null>(null);

  const isStrengthActive = (id: string) => {
    if (!activePillar) return true;
    return PILLAR_MAP[activePillar].strengthIds.includes(id);
  };

  return (
    <section id="chapter-06" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Heading + Interactive Harmonic Balance Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <p className="text-xs text-pink mb-3">
              <span className="font-mono tabular-nums">Chapter 06</span>
              <span className="mx-2 text-champagne/35" aria-hidden="true">
                ·
              </span>
              <span className="text-champagne/70">Beyond the Code</span>
            </p>
            <h2
              className="font-display font-medium text-champagne leading-[1.06] tracking-[-0.015em] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.65rem)' }}
            >
              There&apos;s more to me than technology.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.72] text-champagne/74 max-w-[58ch]">
              The habits behind the keyboard matter just as much as the code itself—shaped by discipline from NCC, collaboration in team builds, and steady curiosity. Select any circle to explore how each pillar connects.
            </p>
          </motion.div>

          {/* Interactive SVG Venn/Harmonic Motif representing balance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <svg
              viewBox="0 0 320 260"
              className="w-full max-w-[320px] h-auto"
              role="img"
              aria-label="Interactive visual representing balance between technology, learning, discipline, and teamwork"
            >
              <g strokeWidth="1.2">
                <circle
                  cx="160"
                  cy="96"
                  r="64"
                  onClick={() =>
                    setActivePillar((p) => (p === 'technology' ? null : 'technology'))
                  }
                  fill={
                    activePillar === 'technology'
                      ? 'rgba(169,79,117,0.34)'
                      : 'rgba(169,79,117,0.12)'
                  }
                  stroke={
                    activePillar === 'technology'
                      ? '#F8E6D3'
                      : 'rgba(242,169,190,0.42)'
                  }
                  className="cursor-pointer transition-all duration-300"
                />
                <circle
                  cx="112"
                  cy="160"
                  r="64"
                  onClick={() =>
                    setActivePillar((p) => (p === 'discipline' ? null : 'discipline'))
                  }
                  fill={
                    activePillar === 'discipline'
                      ? 'rgba(84,38,63,0.48)'
                      : 'rgba(84,38,63,0.18)'
                  }
                  stroke={
                    activePillar === 'discipline'
                      ? '#F8E6D3'
                      : 'rgba(248,230,211,0.28)'
                  }
                  className="cursor-pointer transition-all duration-300"
                />
                <circle
                  cx="208"
                  cy="160"
                  r="64"
                  onClick={() =>
                    setActivePillar((p) => (p === 'teamwork' ? null : 'teamwork'))
                  }
                  fill={
                    activePillar === 'teamwork'
                      ? 'rgba(242,169,190,0.26)'
                      : 'rgba(242,169,190,0.08)'
                  }
                  stroke={
                    activePillar === 'teamwork'
                      ? '#F8E6D3'
                      : 'rgba(242,169,190,0.36)'
                  }
                  className="cursor-pointer transition-all duration-300"
                />
                <circle
                  cx="160"
                  cy="138"
                  r="16"
                  onClick={() =>
                    setActivePillar((p) => (p === 'learning' ? null : 'learning'))
                  }
                  fill={
                    activePillar === 'learning'
                      ? 'rgba(242,169,190,0.58)'
                      : 'rgba(242,169,190,0.25)'
                  }
                  stroke="rgba(248,230,211,0.75)"
                  className="cursor-pointer transition-all duration-300"
                />
              </g>
              <g
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="11"
                fill="rgba(248,230,211,0.9)"
                textAnchor="middle"
                className="pointer-events-none"
              >
                <text x="160" y="64">Technology</text>
                <text x="86" y="182">Discipline</text>
                <text x="234" y="182">Teamwork</text>
                <text
                  x="160"
                  y="246"
                  fontSize="10"
                  fill="rgba(242,169,190,0.86)"
                >
                  {activePillar ? PILLAR_MAP[activePillar].label : 'Continuous Learning'}
                </text>
              </g>
            </svg>
            <p className="mt-2 text-[11px] text-champagne/60 text-center lg:text-right max-w-[300px] min-h-[32px]">
              {activePillar
                ? PILLAR_MAP[activePillar].hint
                : 'Click a circle to highlight related strengths below.'}
            </p>
          </motion.div>
        </div>

        {/* Relaxed Asymmetric Quote Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
            className="glass-panel rounded-[26px] p-8 sm:p-9"
          >
            <p className="font-mono text-[11px] text-pink mb-4">
              {BEYOND_QUOTES.teamwork.label}
            </p>
            <blockquote className="font-display italic text-2xl sm:text-[26px] font-normal text-champagne leading-[1.38]">
              &ldquo;{BEYOND_QUOTES.teamwork.quote}&rdquo;
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="glass-panel-soft rounded-[26px] p-8 sm:p-9 lg:mt-10"
          >
            <p className="font-mono text-[11px] text-pink mb-4">
              {BEYOND_QUOTES.problemSolving.label}
            </p>
            <blockquote className="font-display italic text-2xl sm:text-[26px] font-normal text-champagne leading-[1.38]">
              &ldquo;{BEYOND_QUOTES.problemSolving.quote}&rdquo;
            </blockquote>
          </motion.div>
        </div>

        {/* Strengths grounded in real experiences */}
        <div className="mb-16">
          <p className="font-mono text-xs text-pink mb-6">My Strengths</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {STRENGTH_THEMES.map((item, idx) => {
              const highlighted = isStrengthActive(item.id);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`pt-5 border-t transition-opacity duration-300 ${
                    highlighted
                      ? 'border-pink/48 opacity-100'
                      : 'border-pink/12 opacity-35'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs mb-2">
                    <span className="font-mono text-pink tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-champagne/58">{item.source}</span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-champagne leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-champagne/72">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Motivations & Interests paired softly */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-pink/14">
          <div>
            <h3 className="font-display text-2xl text-pink mb-4">
              What Motivates Me
            </h3>
            <ul className="space-y-2.5">
              {MOTIVATIONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-[1.68] text-champagne/78"
                >
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-pink/75 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl text-pink mb-4">
              Interests
            </h3>
            <ul className="space-y-2.5">
              {PERSONAL_INTERESTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-[1.68] text-champagne/78"
                >
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-rose shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
