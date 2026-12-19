import { type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, Download } from 'lucide-react';
import { CHAPTERS, HERO_ARTWORK, PROFILE, PROFILE_PHOTO } from '../data/portfolio';
import { GlassArtworkFrame } from './GlassArtworkFrame';

interface HeroChapterProps {
  onNavigate: (sectionId: string) => void;
  onResumeClick: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroChapter({ onNavigate, onResumeClick }: HeroChapterProps) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothX = useSpring(px, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(py, { stiffness: 110, damping: 22 });

  const backX = useTransform(smoothX, [-1, 1], [14, -14]);
  const backY = useTransform(smoothY, [-1, 1], [12, -12]);
  const frontX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const frontY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const cornerX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const cornerY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handleHeroPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    px.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    py.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handleHeroPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  const quickChapters = CHAPTERS.slice(1, 6);

  return (
    <section
      id="chapter-01"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative min-h-[100svh] pt-24 pb-12 sm:pt-28 lg:pt-24 lg:pb-12 flex flex-col justify-center"
    >
      <div className="mx-auto max-w-[1280px] w-full px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Expressive Narrative Anchor */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="text-xs sm:text-[13px] text-pink tracking-[0.04em] mb-4"
            >
              <span className="font-mono tabular-nums">Chapter 01</span>
              <span className="mx-2.5 text-champagne/35" aria-hidden="true">
                ·
              </span>
              <span className="text-champagne/76">{PROFILE.location}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="font-display font-medium text-champagne leading-[0.98] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.9rem, 5.9vw, 5.15rem)' }}
            >
              Hello, I&apos;m{' '}
              <span className="block mt-1">
                Ketrolin <span className="italic font-normal text-pink">Sharon.</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-5 font-display italic text-2xl sm:text-[28px] text-champagne/92 leading-snug"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-3 text-sm font-medium text-pink/88"
            >
              {PROFILE.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.26, ease: EASE_OUT_EXPO }}
              className="mt-6 max-w-[58ch] text-[15px] sm:text-[15.5px] leading-[1.72] text-champagne/78"
            >
              {PROFILE.introduction}
            </motion.p>

            {/* Primary CTA Cluster */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('chapter-02')}
                className="inline-flex items-center gap-2 min-h-[46px] rounded-full px-6 py-3 text-sm font-semibold glass-button-primary transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore My Journey</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('chapter-04')}
                className="inline-flex items-center gap-2 min-h-[46px] rounded-full px-6 py-3 text-sm font-medium glass-button-ghost transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-champagne/80 hover:text-pink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </motion.div>

            {/* Interactive Chapter Quick-Jump Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="mt-10 pt-5 border-t border-pink/14"
            >
              <p className="text-[11px] font-mono tracking-[0.06em] text-champagne/52 mb-3">
                Jump directly to a chapter
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {quickChapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => onNavigate(chapter.id)}
                    className="group inline-flex items-baseline gap-1.5 py-1 text-xs text-champagne/72 hover:text-pink transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[10.5px] text-pink/70 tabular-nums group-hover:text-pink">
                      {chapter.index}
                    </span>
                    <span className="relative after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:bg-pink after:scale-x-0 after:origin-left after:transition-transform after:duration-200 group-hover:after:scale-x-100">
                      {chapter.shortLabel}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Asymmetric Layered Editorial Portrait Composition with Multi-Plane Parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[450px] pt-7 pb-4 pl-0 pr-5 sm:pr-7">
              {/* Back offset moody burgundy glass artwork plate */}
              <motion.div
                style={{ x: backX, y: backY }}
                className="absolute top-0 right-0 bottom-12 left-10 sm:left-14 rounded-[28px] overflow-hidden border border-pink/22 shadow-[0_28px_72px_-20px_rgba(8,3,7,0.82)] bg-[#1A0D18] will-change-transform"
                aria-hidden="true"
              >
                <GlassArtworkFrame
                  src={HERO_ARTWORK.src}
                  alt=""
                  priority
                  className="w-full h-full"
                  imgClassName="opacity-72 scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(33,18,31,0.12) 0%, rgba(84,38,63,0.28) 60%, rgba(24,11,22,0.75) 100%)',
                  }}
                />
              </motion.div>

              {/* Subtle floating wireframe corner accent */}
              <motion.div
                style={{ x: cornerX, y: cornerY }}
                className="hidden sm:block absolute -bottom-2 right-1 w-28 h-28 rounded-[24px] border border-pink/22 pointer-events-none will-change-transform animate-float-gentle"
                aria-hidden="true"
              />

              {/* Foreground Spacious Editorial Portrait Card */}
              <motion.figure
                style={{ x: frontX, y: frontY }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.22, ease: EASE_OUT_EXPO }}
                className="relative z-10 mt-6 sm:mt-8 rounded-[28px] p-2 glass-panel border border-pink/32 shadow-[0_32px_84px_-22px_rgba(6,2,6,0.9)] will-change-transform"
              >
                <div className="relative w-full aspect-[4/4.35] rounded-[20px] overflow-hidden bg-[#F2EAE4]">
                  <img
                    src={PROFILE_PHOTO.src}
                    alt={PROFILE_PHOTO.alt}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_14%] brightness-[0.97] contrast-[1.03] saturate-[0.96]"
                  />

                  {/* Soft warm champagne edge glaze */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 42%, transparent 58%, rgba(84,38,63,0.14) 100%)',
                    }}
                  />

                  {/* Sleek dark-burgundy frosted lower caption overlay */}
                  <div
                    className="absolute inset-x-0 bottom-0 px-5 pt-12 pb-4 flex items-end justify-between gap-3"
                    style={{
                      background:
                        'linear-gradient(180deg, transparent 0%, rgba(33,18,31,0.72) 55%, rgba(24,11,22,0.92) 100%)',
                    }}
                  >
                    <div>
                      <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#F2A9BE]/92">
                        The First Impression
                      </p>
                      <figcaption className="font-display text-xl sm:text-[22px] text-[#F8E6D3] leading-tight mt-0.5">
                        {PROFILE.fullName}
                      </figcaption>
                    </div>
                    <span className="font-mono text-[11px] text-[#F8E6D3]/70 tabular-nums shrink-0 pb-0.5">
                      01 / 07
                    </span>
                  </div>
                </div>
              </motion.figure>
            </div>
          </motion.div>
        </div>

        {/* Animated Scroll-Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 lg:mt-12 flex justify-center"
        >
          <button
            type="button"
            onClick={() => onNavigate('chapter-02')}
            className="group inline-flex flex-col items-center gap-2 text-xs text-champagne/60 hover:text-pink transition-colors cursor-pointer"
          >
            <span className="tracking-[0.08em]">Scroll to begin</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4 text-pink/80" aria-hidden="true" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
