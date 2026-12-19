import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AmbientBackdropProps {
  theme: 'dark' | 'light';
}

export function AmbientBackdrop({ theme }: AmbientBackdropProps) {
  const isLight = theme === 'light';
  const orbOneRef = useRef<HTMLDivElement>(null);
  const orbTwoRef = useRef<HTMLDivElement>(null);
  const orbThreeRef = useRef<HTMLDivElement>(null);
  const shapeOneRef = useRef<HTMLDivElement>(null);
  const shapeTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (orbOneRef.current) {
        gsap.to(orbOneRef.current, {
          yPercent: 28,
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
          },
        });
      }

      if (orbTwoRef.current) {
        gsap.to(orbTwoRef.current, {
          yPercent: -24,
          xPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.6,
          },
        });
      }

      if (orbThreeRef.current) {
        gsap.to(orbThreeRef.current, {
          yPercent: -18,
          xPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.4,
          },
        });
      }

      if (shapeOneRef.current) {
        gsap.to(shapeOneRef.current, {
          rotate: 42,
          y: 120,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.8,
          },
        });
      }

      if (shapeTwoRef.current) {
        gsap.to(shapeTwoRef.current, {
          rotate: -36,
          y: -140,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 2,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Base canvas adapts between deep burgundy and warm champagne alabaster */}
      <div className="absolute inset-0 bg-burgundy transition-colors duration-300" />

      {/* Top-right dusty rose ambient light wash */}
      <div
        ref={orbOneRef}
        className="absolute -top-44 right-[-10%] h-[580px] w-[580px] rounded-full opacity-55 will-change-transform transition-opacity duration-300"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(242, 169, 190, 0.42) 0%, rgba(235, 194, 210, 0.24) 48%, transparent 72%)'
            : 'radial-gradient(circle, rgba(169, 79, 117, 0.36) 0%, rgba(84, 38, 63, 0.22) 45%, transparent 72%)',
        }}
      />

      {/* Mid-left supporting glow */}
      <div
        ref={orbTwoRef}
        className="absolute top-[36%] -left-48 h-[640px] w-[640px] rounded-full opacity-50 will-change-transform"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(248, 224, 212, 0.72) 0%, rgba(242, 169, 190, 0.24) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(84, 38, 63, 0.48) 0%, rgba(169, 79, 117, 0.16) 48%, transparent 74%)',
        }}
      />

      {/* Bottom champagne-tinted soft rose bloom */}
      <div
        ref={orbThreeRef}
        className="absolute bottom-[-180px] right-[14%] h-[560px] w-[560px] rounded-full opacity-45 will-change-transform"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(169, 79, 117, 0.20) 0%, rgba(242, 169, 190, 0.24) 46%, transparent 74%)'
            : 'radial-gradient(circle, rgba(242, 169, 190, 0.22) 0%, rgba(84, 38, 63, 0.26) 42%, transparent 74%)',
        }}
      />

      {/* Subtle architectural translucent glass geometric line frames */}
      <div
        ref={shapeOneRef}
        className="hidden md:block absolute top-[22%] right-[6%] w-64 h-64 rounded-[36px] border border-pink/[0.12] rotate-12 will-change-transform"
      />
      <div
        ref={shapeTwoRef}
        className="hidden md:block absolute top-[62%] left-[5%] w-72 h-72 rounded-full border border-champagne/[0.08] -rotate-12 will-change-transform"
      />

      {/* Delicate edge depth vignette tuned per theme */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: isLight
            ? 'radial-gradient(ellipse at 50% 45%, transparent 54%, rgba(218, 188, 194, 0.26) 100%)'
            : 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(18, 8, 16, 0.56) 100%)',
        }}
      />
    </div>
  );
}
