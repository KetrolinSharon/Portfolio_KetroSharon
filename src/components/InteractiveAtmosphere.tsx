import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const MOTES = [
  { id: 'm1', x: '12%', y: '18%', size: 4, duration: 9, delay: 0 },
  { id: 'm2', x: '84%', y: '24%', size: 5, duration: 11, delay: 1.2 },
  { id: 'm3', x: '26%', y: '48%', size: 3.5, duration: 13, delay: 0.6 },
  { id: 'm4', x: '74%', y: '56%', size: 4.5, duration: 10, delay: 2 },
  { id: 'm5', x: '18%', y: '76%', size: 4, duration: 12, delay: 1.5 },
  { id: 'm6', x: '88%', y: '82%', size: 3.5, duration: 9.5, delay: 0.8 },
  { id: 'm7', x: '52%', y: '34%', size: 3, duration: 14, delay: 2.4 },
];

interface InteractiveAtmosphereProps {
  theme: 'dark' | 'light';
}

export function InteractiveAtmosphere({ theme }: InteractiveAtmosphereProps) {
  const isLight = theme === 'light';
  const [enablePointer, setEnablePointer] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnablePointer(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mouseX, mouseY]);

  return (
    <div
      className="fixed inset-0 -z-[5] pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle cursor-following dusty rose & champagne glass light */}
      {enablePointer && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
            background: isLight
              ? 'radial-gradient(circle, rgba(169, 79, 117, 0.14) 0%, rgba(242, 169, 190, 0.08) 38%, transparent 68%)'
              : 'radial-gradient(circle, rgba(242, 169, 190, 0.12) 0%, rgba(169, 79, 117, 0.06) 36%, transparent 68%)',
          }}
          className="fixed top-0 left-0 w-[440px] h-[440px] rounded-full will-change-transform"
        />
      )}

      {/* Calm slowly drifting rose/champagne light motes */}
      {MOTES.map((mote) => (
        <motion.span
          key={mote.id}
          initial={{ opacity: 0.18, y: 0 }}
          animate={{
            opacity: [0.16, 0.44, 0.16],
            y: [-10, 12, -10],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: mote.x,
            top: mote.y,
            width: mote.size,
            height: mote.size,
          }}
          className={`absolute rounded-full will-change-transform ${
            isLight
              ? 'bg-rose/45 shadow-[0_0_12px_rgba(169,79,117,0.28)]'
              : 'bg-pink/65 shadow-[0_0_12px_rgba(242,169,190,0.45)]'
          }`}
        />
      ))}
    </div>
  );
}
