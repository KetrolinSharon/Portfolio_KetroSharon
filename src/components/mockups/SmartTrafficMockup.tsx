import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity } from 'lucide-react';

type TrafficLevel = 'Low' | 'Medium' | 'High';

interface TrafficPreset {
  level: TrafficLevel;
  summary: string;
  bars: number[];
  hint: string;
}

const PRESETS: TrafficPreset[] = [
  {
    level: 'Low',
    summary: 'Free-flowing traffic conditions',
    bars: [22, 30, 26, 36, 28, 24, 20],
    hint: 'Illustrative classification state · Low category',
  },
  {
    level: 'Medium',
    summary: 'Moderate steady corridor flow',
    bars: [44, 52, 58, 48, 60, 54, 46],
    hint: 'Illustrative classification state · Medium category',
  },
  {
    level: 'High',
    summary: 'Peak congestion advisory state',
    bars: [76, 86, 94, 88, 92, 82, 74],
    hint: 'Illustrative classification state · High category',
  },
];

export function SmartTrafficMockup() {
  const [selected, setSelected] = useState<TrafficLevel>('Medium');
  const prefersReduced = useReducedMotion();
  const preset = PRESETS.find((p) => p.level === selected) ?? PRESETS[1];

  return (
    <div className="rounded-[20px] overflow-hidden border border-pink/20 bg-surface-deep shadow-[0_24px_60px_-20px_rgba(8,3,7,0.35)]">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-pink/14 bg-burgundy-elevated/90">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-pink" aria-hidden="true" />
          <span className="text-xs font-medium text-champagne/88">
            Traffic Prediction Dashboard
          </span>
        </div>
        <span className="text-[11px] text-pink/80">Illustrative Preview</span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Three Classification Categories */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {PRESETS.map((item) => {
              const isActive = item.level === selected;
              return (
                <button
                  key={item.level}
                  type="button"
                  onClick={() => setSelected(item.level)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-rose/88 text-[#FFF6EE] border border-pink/30'
                      : 'bg-wine/28 text-champagne/72 border border-transparent hover:text-champagne'
                  }`}
                >
                  {item.level}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] font-mono text-pink">
            Condition: {preset.level}
          </span>
        </div>

        {/* Illustrative Volume Profile Chart */}
        <div className="rounded-xl p-4 bg-burgundy/80 border border-pink/14 space-y-3">
          <div className="h-[108px] flex items-end justify-between gap-2.5 px-1">
            {preset.bars.map((heightPct, idx) => (
              <motion.div
                key={`bar-${idx}`}
                initial={false}
                animate={{ height: `${heightPct}%` }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 220, damping: 24, delay: idx * 0.03 }
                }
                className={`flex-1 rounded-t-md ${
                  selected === 'High'
                    ? 'bg-rose/90'
                    : selected === 'Medium'
                    ? 'bg-pink/75'
                    : 'bg-champagne/45'
                }`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-pink/12 text-[11px]">
            <span className="text-champagne/82 font-medium">{preset.summary}</span>
            <span className="text-champagne/54">Regression + Classification</span>
          </div>
        </div>

        {/* Workflow Pipeline Note */}
        <p className="text-[11px] text-champagne/60 leading-relaxed">
          {preset.hint} · Preprocessing → Feature Engineering → Web App Integration
        </p>
      </div>
    </div>
  );
}
