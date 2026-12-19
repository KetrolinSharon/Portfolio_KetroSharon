import { type PointerEvent as ReactPointerEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory, type SkillItem } from '../data/portfolio';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type SkillFilter = 'all' | SkillItem['kind'];

const SKILL_FILTERS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'listed', label: 'Listed Skills' },
  { id: 'project', label: 'Project Tech' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'interest', label: 'Interests' },
];

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  'ai-ml': BrainCircuit,
  algorithms: GitBranch,
  databases: Database,
  'cloud-auth': Cloud,
  tools: Wrench,
  'core-cs': Cpu,
};

// Coordinates for 9 balanced nodes around central hub on a 560x320 SVG map
const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  languages: { x: 146, y: 46 },
  frontend: { x: 280, y: 36 },
  backend: { x: 414, y: 46 },
  'ai-ml': { x: 74, y: 128 },
  algorithms: { x: 486, y: 128 },
  databases: { x: 96, y: 222 },
  'cloud-auth': { x: 464, y: 222 },
  tools: { x: 204, y: 274 },
  'core-cs': { x: 356, y: 274 },
};

const KIND_LABELS: Record<string, string> = {
  listed: 'Listed skill',
  project: 'Project tech',
  workflow: 'Workflow / Deploy',
  interest: 'Core interest',
};

interface TiltCardProps {
  category: SkillCategory;
  isHighlighted: boolean;
  isDimmed: boolean;
  activeFilter: SkillFilter;
  onActivate: () => void;
  onDeactivate: () => void;
  onTogglePin: () => void;
  isPinned: boolean;
  spanClass?: string;
}

function SkillTiltPanel({
  category,
  isHighlighted,
  isDimmed,
  activeFilter,
  onActivate,
  onDeactivate,
  onTogglePin,
  isPinned,
  spanClass = '',
}: TiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = CATEGORY_ICONS[category.id] ?? Code2;

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    if (e.pointerType !== 'mouse') return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    onDeactivate();
  };

  const hasMatchingItems =
    activeFilter === 'all' || category.items.some((item) => item.kind === activeFilter);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
      onPointerEnter={onActivate}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onFocus={onActivate}
      onBlur={onDeactivate}
      onClick={onTogglePin}
      tabIndex={0}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease, border-color 220ms ease',
      }}
      className={`glass-specular rounded-[24px] p-6 sm:p-7 will-change-transform outline-none cursor-pointer ${
        isPinned || isHighlighted
          ? 'glass-panel border-pink/45'
          : 'glass-panel-soft'
      } ${isDimmed || !hasMatchingItems ? 'opacity-42' : 'opacity-100'} ${spanClass}`}
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-rose/22 border border-pink/20 flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-pink" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[11px] text-pink/80 tabular-nums">
              {category.index}
            </p>
            <h3 className="font-display text-xl sm:text-[23px] font-medium text-champagne leading-tight">
              {category.title}
            </h3>
          </div>
        </div>
      </div>

      {category.note && (
        <p className="text-xs text-champagne/60 mb-4 leading-relaxed">
          {category.note}
        </p>
      )}

      <ul className="space-y-3">
        {category.items.map((item) => {
          const itemMatches = activeFilter === 'all' || item.kind === activeFilter;
          return (
            <li
              key={item.name}
              className={`flex items-baseline justify-between gap-4 pb-2.5 border-b border-pink/10 last:border-b-0 last:pb-0 transition-opacity duration-200 ${
                itemMatches ? 'opacity-100' : 'opacity-30'
              }`}
            >
              <div className="min-w-0">
                <p className="text-[15px] font-medium text-champagne leading-snug">
                  {item.name}
                </p>
                <p className="text-xs text-champagne/60 mt-0.5 leading-snug">
                  {item.context}
                </p>
              </div>
              <span className="text-[11px] text-pink/78 whitespace-nowrap shrink-0">
                {KIND_LABELS[item.kind]}
              </span>
            </li>
          );
        })}
      </ul>
    </motion.article>
  );
}

export function TechnicalUniverseChapter() {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const activeId = pinnedId ?? hoverId;
  const activeCategory = SKILL_CATEGORIES.find((c) => c.id === activeId) ?? null;

  const isRelated = (id: string) => {
    if (!activeCategory) return false;
    return activeCategory.id === id || activeCategory.relatedIds.includes(id);
  };

  return (
    <section id="chapter-03" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Heading + Central Constellation Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6"
          >
            <p className="text-xs text-pink mb-3">
              <span className="font-mono tabular-nums">Chapter 03</span>
              <span className="mx-2 text-champagne/35" aria-hidden="true">
                ·
              </span>
              <span className="text-champagne/70">My Technical Universe</span>
            </p>
            <h2
              className="font-display font-medium text-champagne leading-[1.06] tracking-[-0.015em] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.65rem)' }}
            >
              Tools that turn ideas into reality.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-champagne/72 max-w-[54ch]">
              Hover, click, or filter any category to spotlight how languages, frameworks, databases, and deployment workflows connect across my builds. Click a node or card to pin its connections.
            </p>

            {/* Interactive Segmented Skill Filter */}
            <div
              role="group"
              aria-label="Filter skills by context"
              className="mt-6 flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-wine/28 border border-pink/16 w-fit"
            >
              {SKILL_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-[#FFF6EE]'
                        : 'text-champagne/65 hover:text-champagne'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-rose/90 border border-pink/30 -z-10"
                      />
                    )}
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive SVG Hub-and-Spoke Constellation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 glass-panel-soft rounded-[28px] p-4 sm:p-6"
          >
            <svg
              viewBox="0 0 560 320"
              className="w-full h-auto"
              role="img"
              aria-label="Interactive diagram connecting seven technical skill categories"
            >
              {/* Subtle orbit rings */}
              <ellipse
                cx="280"
                cy="160"
                rx="185"
                ry="112"
                fill="none"
                stroke="rgba(242,169,190,0.12)"
                strokeDasharray="4 7"
              />

              {/* Lines from central hub to categories */}
              {SKILL_CATEGORIES.map((cat) => {
                const pos = NODE_POSITIONS[cat.id];
                const lit = activeCategory ? isRelated(cat.id) : true;
                return (
                  <line
                    key={`hub-${cat.id}`}
                    x1="280"
                    y1="160"
                    x2={pos.x}
                    y2={pos.y}
                    stroke={
                      activeCategory && isRelated(cat.id)
                        ? '#F2A9BE'
                        : 'rgba(242,169,190,0.22)'
                    }
                    strokeWidth={activeCategory && isRelated(cat.id) ? 1.6 : 0.9}
                    opacity={lit ? 1 : 0.22}
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Cross-category links when highlighted */}
              {activeCategory &&
                activeCategory.relatedIds.map((relId) => {
                  const from = NODE_POSITIONS[activeCategory.id];
                  const to = NODE_POSITIONS[relId];
                  if (!from || !to) return null;
                  return (
                    <line
                      key={`rel-${activeCategory.id}-${relId}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke="var(--theme-champagne)"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                      strokeDasharray="3 5"
                    />
                  );
                })}

              {/* Central Core Hub */}
              <g>
                <circle
                  cx="280"
                  cy="160"
                  r="42"
                  fill="var(--stick-mid)"
                  fillOpacity="0.86"
                  stroke="var(--theme-pink)"
                  strokeOpacity="0.48"
                  strokeWidth="1.2"
                />
                <text
                  x="280"
                  y="157"
                  textAnchor="middle"
                  fill="var(--theme-champagne)"
                  fontSize="11"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                >
                  Technical
                </text>
                <text
                  x="280"
                  y="172"
                  textAnchor="middle"
                  fill="var(--theme-pink)"
                  fontSize="11"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                >
                  Universe
                </text>
              </g>

              {/* Category Nodes */}
              {SKILL_CATEGORIES.map((cat) => {
                const pos = NODE_POSITIONS[cat.id];
                const isSelected = activeId === cat.id;
                const lit = activeCategory ? isRelated(cat.id) : true;
                return (
                  <g
                    key={cat.id}
                    onMouseEnter={() => setHoverId(cat.id)}
                    onMouseLeave={() => setHoverId(null)}
                    onClick={() =>
                      setPinnedId((prev) => (prev === cat.id ? null : cat.id))
                    }
                    className="cursor-pointer"
                    opacity={lit ? 1 : 0.32}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 22 : 17}
                      fill={
                        isSelected
                          ? 'var(--theme-rose)'
                          : 'var(--stick-card)'
                      }
                      fillOpacity={isSelected ? 0.92 : 0.92}
                      stroke={isSelected ? 'var(--theme-champagne)' : 'var(--theme-pink)'}
                      strokeOpacity={isSelected ? 0.9 : 0.55}
                      strokeWidth="1.2"
                      className="transition-all duration-200"
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fill={isSelected ? '#FFF6EE' : 'var(--theme-champagne)'}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {cat.index}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y + 34}
                      textAnchor="middle"
                      fill="var(--theme-champagne)"
                      fillOpacity="0.86"
                      fontSize="10.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {cat.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="mt-2 text-center text-[11px] text-champagne/55">
              {pinnedId
                ? `Pinned: ${activeCategory?.title} — click again to clear`
                : 'Click any node to lock its connections'}
            </p>
          </motion.div>
        </div>

        {/* 9 Balanced Glass Category Panels (3x3 desktop grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const spanClass = 'lg:col-span-4';
            const isHighlighted = activeCategory ? isRelated(category.id) : false;
            const isDimmed = activeCategory ? !isRelated(category.id) : false;

            return (
              <SkillTiltPanel
                key={category.id}
                category={category}
                isHighlighted={isHighlighted}
                isDimmed={isDimmed}
                activeFilter={activeFilter}
                isPinned={pinnedId === category.id}
                onActivate={() => setHoverId(category.id)}
                onDeactivate={() => setHoverId(null)}
                onTogglePin={() =>
                  setPinnedId((prev) => (prev === category.id ? null : category.id))
                }
                spanClass={spanClass}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
