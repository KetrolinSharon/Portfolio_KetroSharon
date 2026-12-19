import { useEffect, useState } from 'react';
import { Music2, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { GlassArtworkFrame } from '../GlassArtworkFrame';

const SAMPLE_QUEUE = [
  { id: 't1', title: 'Midnight Burgundy', artist: 'Illustrative Track 01', duration: '3:24' },
  { id: 't2', title: 'Soft Pink Horizon', artist: 'Illustrative Track 02', duration: '2:58' },
  { id: 't3', title: 'Champagne Reverie', artist: 'Illustrative Track 03', duration: '4:06' },
];

const BAR_HEIGHTS = [0.45, 0.85, 0.55, 1, 0.65, 0.9, 0.4, 0.78, 0.6, 0.92, 0.5, 0.72];

export function AuraMusicMockup() {
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [progress, setProgress] = useState(34);

  const track = SAMPLE_QUEUE[trackIndex];

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 300);
    return () => window.clearInterval(interval);
  }, [playing]);

  const handleSkip = (dir: number) => {
    setTrackIndex((prev) => (prev + dir + SAMPLE_QUEUE.length) % SAMPLE_QUEUE.length);
    setProgress(0);
  };

  return (
    <div className="rounded-[20px] overflow-hidden border border-pink/20 bg-surface-deep shadow-[0_24px_60px_-20px_rgba(8,3,7,0.85)]">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-pink/14 bg-burgundy-elevated/90">
        <div className="flex items-center gap-2 text-xs font-medium text-champagne/85">
          <Music2 className="w-3.5 h-3.5 text-pink" aria-hidden="true" />
          <span>Aura Music Player</span>
        </div>
        <span className="text-[11px] text-pink/75">Illustrative Preview</span>
      </div>

      {/* Player Body */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          {/* Album Art Placeholder using generated palette glass art */}
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-pink/22 shrink-0">
            <GlassArtworkFrame
              src="/src/assets/images/project_plate_interface_1797659045527.jpg"
              alt="Abstract frosted pink and champagne glass artwork representing an illustrative album cover"
              className="w-full h-full"
            />
          </div>

          <div className="flex-1 w-full text-center sm:text-left">
            <p className="text-[11px] font-mono text-pink/85">Now Previewing</p>
            <h4 className="font-display text-2xl sm:text-[26px] text-champagne mt-0.5 leading-tight">
              {track.title}
            </h4>
            <p className="text-xs text-champagne/60 mt-1">{track.artist}</p>

            {/* Audio-inspired waveform visual */}
            <div
              className="mt-4 h-7 flex items-end justify-center sm:justify-start gap-1.5"
              aria-hidden="true"
            >
              {BAR_HEIGHTS.map((ratio, idx) => (
                <span
                  key={idx}
                  className={`w-1 rounded-full bg-gradient-to-t from-rose to-pink ${
                    playing ? 'animate-wave-bar' : 'opacity-45'
                  }`}
                  style={{
                    height: `${Math.round(ratio * 100)}%`,
                    animationDelay: `${idx * 0.08}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Simulated Scrub Bar & Controls */}
        <div className="space-y-3">
          <div className="h-1.5 w-full rounded-full bg-wine/55 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose to-pink transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-champagne/52 tabular-nums">
              Audio API UI
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSkip(-1)}
                aria-label="Previous sample track"
                className="w-9 h-9 rounded-full flex items-center justify-center text-champagne/75 hover:text-champagne hover:bg-wine/45 cursor-pointer"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause wave preview' : 'Play wave preview'}
                className="w-10 h-10 rounded-full glass-button-primary flex items-center justify-center cursor-pointer"
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => handleSkip(1)}
                aria-label="Next sample track"
                className="w-9 h-9 rounded-full flex items-center justify-center text-champagne/75 hover:text-champagne hover:bg-wine/45 cursor-pointer"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            <span className="font-mono text-[11px] text-champagne/52 tabular-nums">
              {track.duration}
            </span>
          </div>
        </div>

        {/* Playlist Queue */}
        <div className="pt-3 border-t border-pink/12 space-y-1.5">
          {SAMPLE_QUEUE.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTrackIndex(idx);
                setProgress(0);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                idx === trackIndex
                  ? 'bg-rose/26 text-champagne'
                  : 'text-champagne/62 hover:bg-wine/30 hover:text-champagne'
              }`}
            >
              <span className="truncate">{item.title}</span>
              <span className="font-mono text-[11px] text-champagne/50 tabular-nums">
                {item.duration}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
