import gsap from 'gsap';
import { useLayoutEffect, useRef, useState } from 'react';
import { COMPANY_INFO, HERO_SLIDES } from '../data/gemtrackData';

const LETTERS = ['G', 'E', 'M', 'T', 'R', 'A', 'C', 'K'] as const;

export function LoadingScreen() {
  const [unmounted, setUnmounted] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const stemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const bladeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let cancelled = false;
    let exited = false;
    const progressState = { value: 0 };

    const updateCount = (val: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(val)));
      if (counterRef.current) {
        counterRef.current.textContent = String(clamped).padStart(3, '0');
      }
    };

    const preloadFirstHero = new Promise<void>((resolve) => {
      const src = HERO_SLIDES[0]?.image;
      if (!src) {
        resolve();
        return;
      }
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = src;
    });

    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    let minTimer = 0;
    let maxTimer = 0;
    const minDuration = new Promise<void>((resolve) => {
      minTimer = window.setTimeout(resolve, reduced ? 160 : 1050);
    });
    const maxCap = new Promise<void>((resolve) => {
      maxTimer = window.setTimeout(resolve, 3000);
    });

    const ctx = gsap.context(() => {
      if (reduced) {
        updateCount(100);
        return;
      }

      const introTl = gsap.timeline();

      // 8 architectural pillars grow upward in staircase cadence
      introTl.fromTo(
        stemRefs.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.52,
          stagger: 0.045,
          ease: 'expo.out',
        }
      );

      // Crowned G-E-M-T-R-A-C-K tiles lock onto column peaks
      introTl.fromTo(
        tileRefs.current,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.04,
          ease: 'power3.out',
        },
        '-=0.38'
      );

      // Masked baseline reveal for corporate title
      if (wordmarkRef.current) {
        introTl.fromTo(
          wordmarkRef.current,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.48, ease: 'expo.out' },
          '-=0.3'
        );
      }

      gsap.to(progressState, {
        value: 88,
        duration: 0.95,
        ease: 'power2.out',
        onUpdate: () => updateCount(progressState.value),
      });
    }, rootRef);

    const runExit = () => {
      if (cancelled || exited) return;
      exited = true;

      const finish = () => {
        if (cancelled) return;
        document.body.style.overflow = prevOverflow;
        setUnmounted(true);
      };

      gsap.to(progressState, {
        value: 100,
        duration: reduced ? 0.08 : 0.24,
        ease: 'power2.out',
        onUpdate: () => updateCount(progressState.value),
        onComplete: () => {
          if (cancelled) return;

          if (reduced) {
            gsap.to(rootRef.current, { opacity: 0, duration: 0.18, onComplete: finish });
            return;
          }

          const exitTl = gsap.timeline({ onComplete: finish });

          exitTl.to(stageRef.current, {
            opacity: 0,
            y: -18,
            duration: 0.28,
            ease: 'power3.in',
          });

          // 8 vertical architectural shutters lift sequentially (matching G-E-M-T-R-A-C-K pillars)
          exitTl.to(
            bladeRefs.current,
            {
              yPercent: -102,
              duration: 0.68,
              stagger: { each: 0.036, from: 'start' },
              ease: 'expo.inOut',
            },
            '-=0.04'
          );
        },
      });
    };

    Promise.race([Promise.all([minDuration, fontsReady, preloadFirstHero]), maxCap]).then(runExit);

    return () => {
      cancelled = true;
      exited = true;
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  if (unmounted) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${COMPANY_INFO.name}`}
      className="fixed inset-0 z-[100] select-none overflow-hidden"
    >
      {/* 8-Column Architectural Background Shutters */}
      <div className="absolute inset-0 grid grid-cols-8 pointer-events-none">
        {LETTERS.map((letter, idx) => (
          <div
            key={letter}
            ref={(el) => {
              bladeRefs.current[idx] = el;
            }}
            className="h-full bg-white border-r border-slate-100 last:border-r-0 will-change-transform"
          />
        ))}
      </div>

      {/* Center & Corner Editorial Layer */}
      <div
        ref={stageRef}
        className="relative z-10 h-full w-full flex flex-col justify-between p-6 sm:p-10"
      >
        {/* Top Metadata Rail */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500">
          <span>GEMTRACK®</span>
          <span>Junagadh • Est. {COMPANY_INFO.established}</span>
        </div>

        {/* Center Geometric Staircase Mark Faithful to Gemtrack Identity */}
        <div className="flex flex-col items-center justify-center my-auto py-8">
          <div
            className="flex items-end gap-1.5 sm:gap-2.5 h-36 sm:h-44 px-4"
            aria-hidden="true"
          >
            {LETTERS.map((letter, idx) => {
              const stemHeightPct = 8 + idx * 8.5;
              return (
                <div
                  key={letter}
                  className="flex flex-col items-center justify-end h-full w-7 sm:w-9"
                >
                  <div
                    ref={(el) => {
                      tileRefs.current[idx] = el;
                    }}
                    className="w-full aspect-square rounded-[3px] bg-[#c81e3a] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center shadow-xs mb-1 will-change-transform"
                  >
                    {letter}
                  </div>
                  <div
                    ref={(el) => {
                      stemRefs.current[idx] = el;
                    }}
                    style={{ height: `${stemHeightPct}%` }}
                    className="w-full rounded-t-[2px] bg-[#084c61] origin-bottom will-change-transform"
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-5 overflow-hidden text-center">
            <div ref={wordmarkRef} className="space-y-1 will-change-transform">
              <div className="text-sm sm:text-base font-extrabold tracking-[0.24em] uppercase text-slate-900">
                E-Procurement Private Limited
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#084c61]">
                Digital Engineering &amp; GeM Solutions
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Footer Bar + Oversized Counter */}
        <div className="flex items-end justify-between gap-4 border-t border-slate-200 pt-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-600">
            ISO 9001:2015 • ISO 13485:2016 • WHO : GMP
          </div>
          <div className="flex items-baseline gap-1 font-mono text-slate-900">
            <span
              ref={counterRef}
              className="text-4xl sm:text-6xl font-extrabold tracking-tighter tabular-nums leading-none"
            >
              000
            </span>
            <span className="text-xs font-semibold text-[#c81e3a]">/ 100</span>
          </div>
        </div>
      </div>
    </div>
  );
}
