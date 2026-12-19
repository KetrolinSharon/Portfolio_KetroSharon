import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface GlassArtworkFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function GlassArtworkFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}: GlassArtworkFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(242,169,190,0.22),rgba(84,38,63,0.52)_52%,rgba(33,18,31,0.95)_100%)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-3 text-center px-6">
          <Sparkles className="w-7 h-7 text-[#F2A9BE]/70" strokeWidth={1.3} aria-hidden="true" />
          <span className="font-display text-lg text-[#F8E6D3]/80 tracking-wide">
            Glass Study
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1A0D18] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
