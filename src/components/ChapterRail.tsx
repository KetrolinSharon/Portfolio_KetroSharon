import { CHAPTERS } from '../data/portfolio';

interface ChapterRailProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function ChapterRail({ activeSection, onNavigate }: ChapterRailProps) {
  const activeIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeSection)
  );
  const activeChapter = CHAPTERS[activeIdx] ?? CHAPTERS[0];

  return (
    <aside
      aria-label="Chapter navigation indicator"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      <p className="font-mono text-[11px] text-pink/85 tabular-nums mb-1 pr-1">
        {activeChapter.index} / 07
      </p>

      <div className="relative flex flex-col items-end gap-2.5">
        {/* Continuous vertical Rose Thread line behind dots */}
        <span
          className="absolute right-[9px] top-2 bottom-2 w-px bg-pink/18"
          aria-hidden="true"
        />

        {CHAPTERS.map((chapter) => {
          const isActive = activeSection === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onNavigate(chapter.id)}
              aria-label={`Jump to Chapter ${chapter.index}: ${chapter.title}`}
              className="group relative flex items-center gap-2.5 h-5 cursor-pointer"
            >
              <span
                className={`text-[11px] font-medium whitespace-nowrap transition-opacity duration-200 ${
                  isActive
                    ? 'opacity-100 text-champagne'
                    : 'opacity-0 group-hover:opacity-90 text-champagne/68'
                }`}
              >
                {chapter.shortLabel}
              </span>
              <span
                className={`relative z-10 flex items-center justify-center w-5 h-5`}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-2.5 h-2.5 bg-pink shadow-[0_0_12px_rgba(242,169,190,0.7)]'
                      : 'w-1.5 h-1.5 bg-champagne/35 group-hover:bg-pink/75'
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
