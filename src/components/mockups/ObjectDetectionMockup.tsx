import { useState } from 'react';
import { Download, Eye, EyeOff, ScanLine } from 'lucide-react';

const DEMO_OBJECTS = [
  { id: 'laptop', label: 'laptop', x: 34, y: 48, w: 122, h: 72 },
  { id: 'cup', label: 'cup', x: 184, y: 74, w: 46, h: 48 },
  { id: 'book', label: 'book', x: 244, y: 66, w: 72, h: 56 },
];

export function ObjectDetectionMockup() {
  const [showBoxes, setShowBoxes] = useState(true);
  const [activeId, setActiveId] = useState<string>('laptop');

  return (
    <div className="rounded-[20px] overflow-hidden border border-pink/20 bg-surface-deep shadow-[0_24px_60px_-20px_rgba(8,3,7,0.35)]">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-pink/14 bg-burgundy-elevated/90">
        <div className="flex items-center gap-2">
          <ScanLine className="w-4 h-4 text-pink" aria-hidden="true" />
          <span className="text-xs font-medium text-champagne/88">
            YOLOv8 Detection Canvas
          </span>
        </div>
        <span className="text-[11px] text-pink/80">Illustrative Preview</span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Stylized Illustrative Scene with Toggleable Bounding Boxes */}
        <div className="relative rounded-xl overflow-hidden border border-pink/16 bg-burgundy/85">
          <svg
            viewBox="0 0 360 156"
            className="w-full h-auto block"
            role="img"
            aria-label="Illustrative object detection bounding boxes preview"
          >
            {/* Desk horizon */}
            <line
              x1="14"
              y1="126"
              x2="346"
              y2="126"
              stroke="var(--stick-accent)"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />

            {/* Stylized Laptop */}
            <rect
              x="44"
              y="58"
              width="100"
              height="56"
              rx="5"
              fill="var(--stick-mid)"
              fillOpacity="0.72"
              stroke="var(--stick-ink)"
              strokeOpacity="0.7"
              strokeWidth="1.6"
            />
            <line
              x1="34"
              y1="117"
              x2="154"
              y2="117"
              stroke="var(--stick-ink)"
              strokeOpacity="0.75"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Stylized Cup */}
            <rect
              x="192"
              y="84"
              width="28"
              height="34"
              rx="4"
              fill="var(--stick-mid)"
              fillOpacity="0.72"
              stroke="var(--stick-ink)"
              strokeOpacity="0.7"
              strokeWidth="1.6"
            />
            <path
              d="M 220 92 Q 230 92 230 100 Q 230 108 220 108"
              fill="none"
              stroke="var(--stick-ink)"
              strokeOpacity="0.7"
              strokeWidth="1.6"
            />

            {/* Stylized Books */}
            <rect
              x="252"
              y="84"
              width="56"
              height="16"
              rx="3"
              fill="var(--stick-rose)"
              fillOpacity="0.45"
              stroke="var(--stick-ink)"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <rect
              x="250"
              y="102"
              width="60"
              height="16"
              rx="3"
              fill="var(--stick-mid)"
              fillOpacity="0.8"
              stroke="var(--stick-ink)"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />

            {/* Toggleable Bounding Box Overlays */}
            {showBoxes &&
              DEMO_OBJECTS.map((obj) => {
                const isActive = activeId === obj.id;
                return (
                  <g
                    key={obj.id}
                    onClick={() => setActiveId(obj.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={obj.x}
                      y={obj.y}
                      width={obj.w}
                      height={obj.h}
                      rx="4"
                      fill={isActive ? 'var(--theme-rose)' : 'transparent'}
                      fillOpacity={isActive ? 0.14 : 0}
                      stroke={isActive ? 'var(--stick-accent)' : 'var(--stick-ink)'}
                      strokeOpacity={isActive ? 0.95 : 0.55}
                      strokeWidth={isActive ? 2 : 1.4}
                      strokeDasharray={isActive ? undefined : '4 3'}
                    />
                    <rect
                      x={obj.x}
                      y={obj.y - 16}
                      width={obj.label.length * 7 + 16}
                      height="15"
                      rx="3"
                      fill={isActive ? 'var(--theme-rose)' : 'var(--stick-card)'}
                      stroke="var(--stick-accent)"
                      strokeWidth="0.8"
                    />
                    <text
                      x={obj.x + 8}
                      y={obj.y - 5.5}
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                      fill={isActive ? '#FFF6EE' : 'var(--stick-ink)'}
                    >
                      {obj.label}
                    </text>
                  </g>
                );
              })}
          </svg>
        </div>

        {/* Interactive Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {DEMO_OBJECTS.map((obj) => (
              <button
                key={obj.id}
                type="button"
                onClick={() => {
                  setShowBoxes(true);
                  setActiveId(obj.id);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                  showBoxes && activeId === obj.id
                    ? 'bg-rose/88 text-[#FFF6EE]'
                    : 'bg-wine/28 text-champagne/72 hover:text-champagne'
                }`}
              >
                {obj.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowBoxes((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium bg-wine/30 border border-pink/20 text-champagne hover:border-pink/45 transition-colors cursor-pointer"
          >
            {showBoxes ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-pink" aria-hidden="true" />
                <span>Hide Boxes</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-pink" aria-hidden="true" />
                <span>Show Boxes</span>
              </>
            )}
          </button>
        </div>

        {/* Real Feature Summary Slots (No Invented Inference Numbers) */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-pink/12 text-[11px]">
          <div>
            <p className="text-champagne/52">Classes</p>
            <p className="text-champagne font-medium mt-0.5">80+ supported</p>
          </div>
          <div>
            <p className="text-champagne/52">App Readouts</p>
            <p className="text-champagne font-medium mt-0.5">Time, conf, count</p>
          </div>
          <div className="text-right">
            <p className="text-champagne/52">Export</p>
            <p className="text-pink font-medium inline-flex items-center gap-1 mt-0.5">
              <Download className="w-3 h-3" aria-hidden="true" />
              <span>Annotated PNG</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
