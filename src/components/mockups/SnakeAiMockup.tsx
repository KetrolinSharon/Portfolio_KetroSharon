import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Compass } from 'lucide-react';

type StrategyKey = 'greedy' | 'hamiltonian' | 'survival';

interface StrategySpec {
  id: StrategyKey;
  label: string;
  tagline: string;
  path: string;
  detail: string;
}

const STRATEGIES: StrategySpec[] = [
  {
    id: 'greedy',
    label: 'Greedy AI',
    tagline: 'Manhattan distance chase',
    path: 'M 42 54 L 84 54 L 126 54 L 168 54 L 210 54 L 252 54 L 252 96',
    detail: 'Steps directly toward food using shortest Manhattan distance — fast, but ignores long-term trap risk.',
  },
  {
    id: 'hamiltonian',
    label: 'Hamiltonian AI',
    tagline: 'Precomputed safe cycle',
    path: 'M 42 28 L 294 28 L 294 58 L 84 58 L 84 88 L 294 88 L 294 118 L 42 118 Z',
    detail: 'Follows a continuous precomputed loop visiting every tile systematically without self-collision.',
  },
  {
    id: 'survival',
    label: 'Survival AI',
    tagline: 'A* path + BFS safety check',
    path: 'M 42 54 L 84 54 L 84 28 L 168 28 L 210 28 L 210 58 L 252 58 L 252 96',
    detail: 'Balances A* shortest pathfinding to food with BFS reachability checks to keep an escape path open.',
  },
];

const COLS = 8;
const ROWS = 5;

export function SnakeAiMockup() {
  const [strategyId, setStrategyId] = useState<StrategyKey>('survival');
  const prefersReduced = useReducedMotion();
  const active = STRATEGIES.find((s) => s.id === strategyId) ?? STRATEGIES[0];

  return (
    <div className="rounded-[20px] overflow-hidden border border-pink/20 bg-surface-deep shadow-[0_24px_60px_-20px_rgba(8,3,7,0.35)]">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-pink/14 bg-burgundy-elevated/90">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-pink" aria-hidden="true" />
          <span className="text-xs font-medium text-champagne/88">
            Snake AI Strategy Grid
          </span>
        </div>
        <span className="text-[11px] text-pink/80">Illustrative Preview</span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Three Mode Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {STRATEGIES.map((mode) => {
            const isActive = mode.id === strategyId;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setStrategyId(mode.id)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-rose/88 text-[#FFF6EE] border border-pink/30'
                    : 'bg-wine/28 text-champagne/72 border border-transparent hover:text-champagne'
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Board Grid */}
        <div className="rounded-xl overflow-hidden border border-pink/14 bg-burgundy/85 p-2">
          <svg
            viewBox="0 0 336 146"
            className="w-full h-auto block"
            role="img"
            aria-label={`Illustrative grid visualization for ${active.label}`}
          >
            {/* Grid cells */}
            {Array.from({ length: ROWS }).map((_, r) =>
              Array.from({ length: COLS }).map((__, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={22 + c * 37}
                  y={10 + r * 25.5}
                  width="32"
                  height="21"
                  rx="4"
                  fill="var(--stick-mid)"
                  fillOpacity="0.22"
                  stroke="var(--stick-accent)"
                  strokeOpacity="0.14"
                  strokeWidth="0.9"
                />
              ))
            )}

            {/* Animated strategy path */}
            <motion.path
              key={active.id}
              d={active.path}
              fill="none"
              stroke="var(--stick-accent)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Snake head marker */}
            <circle
              cx="42"
              cy={active.id === 'hamiltonian' ? 28 : 54}
              r="5.5"
              fill="var(--stick-ink)"
            />

            {/* Target food marker */}
            <circle
              cx={active.id === 'hamiltonian' ? 168 : 252}
              cy={active.id === 'hamiltonian' ? 58 : 96}
              r="5.5"
              fill="var(--theme-rose)"
              stroke="#FFF6EE"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Mode Explanation */}
        <div className="pt-2 border-t border-pink/12 space-y-1">
          <p className="text-xs font-medium text-pink">{active.tagline}</p>
          <p className="text-[12px] text-champagne/74 leading-relaxed">
            {active.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
