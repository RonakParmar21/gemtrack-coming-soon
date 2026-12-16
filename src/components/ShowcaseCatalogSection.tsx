import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BUSINESS_SEGMENTS,
  HEALTHCARE_SPECIALTIES,
  type SegmentCategory,
} from '../data/gemtrackData';
import { handleSpotlightMove } from '../hooks/useMotion';
import { AmbientCanvas } from './AmbientCanvas';
import { ArrowUpRightIcon, DivisionIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseCatalogSectionProps {
  onEnquireTopic: (topic: string) => void;
}

const SECTOR_STYLE: Record<SegmentCategory, { short: string; accent: string }> = {
  'Healthcare & Lab': { short: 'Healthcare & Lab', accent: '#084c61' },
  'Infrastructure & Engineering': { short: 'Infrastructure & Engg.', accent: '#0b6e82' },
  'IT, Safety & Services': { short: 'IT, Safety & Services', accent: '#c81e3a' },
};

export function ShowcaseCatalogSection({ onEnquireTopic }: ShowcaseCatalogSectionProps) {
  const divisionsGridRef = useRef<HTMLDivElement | null>(null);
  const verticalsRef = useRef<HTMLDivElement | null>(null);
  const segmentsSectionRef = useRef<HTMLElement | null>(null);

  const posFrameRef = useRef<HTMLDivElement | null>(null);
  const scaleFrameRef = useRef<HTMLDivElement | null>(null);
  const posPillRef = useRef<HTMLDivElement | null>(null);
  const scalePillRef = useRef<HTMLDivElement | null>(null);
  const reelRef = useRef<HTMLDivElement | null>(null);

  const targetMouseRef = useRef({ x: 0, y: 0 });
  const framePosRef = useRef({ x: 0, y: 0 });
  const pillPosRef = useRef({ x: 0, y: 0 });
  const isPointerTrackingRef = useRef(false);
  const isDesktopFineRef = useRef(false);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [preloadSegments, setPreloadSegments] = useState(false);

  // Detect fine mouse pointer for desktop floating cursor preview
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerKind = () => {
      isDesktopFineRef.current = mq.matches && window.innerWidth >= 768;
      if (!isDesktopFineRef.current) {
        setHoveredIdx(null);
      }
    };
    syncPointerKind();
    mq.addEventListener('change', syncPointerKind);
    window.addEventListener('resize', syncPointerKind);
    return () => {
      mq.removeEventListener('change', syncPointerKind);
      window.removeEventListener('resize', syncPointerKind);
    };
  }, []);

  // Preload lightweight thumbnails cleanly once visitor scrolls near #segments
  useEffect(() => {
    const section = segmentsSectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPreloadSegments(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const setPortalCoords = (fx: number, fy: number, px: number, py: number) => {
    if (posFrameRef.current) {
      gsap.set(posFrameRef.current, { x: fx, y: fy, xPercent: -50, yPercent: -52 });
    }
    if (posPillRef.current) {
      gsap.set(posPillRef.current, { x: px, y: py, xPercent: -50, yPercent: -52 });
    }
  };

  // GSAP inertia follow loop (image frame @ 0.13 lerp, "View" pill @ 0.24 lerp)
  useLayoutEffect(() => {
    if (scaleFrameRef.current) {
      gsap.set(scaleFrameRef.current, { scale: 0, opacity: 0 });
    }
    if (scalePillRef.current) {
      gsap.set(scalePillRef.current, { scale: 0, opacity: 0 });
    }

    const tick = () => {
      if (!isPointerTrackingRef.current || !isDesktopFineRef.current) return;

      const target = targetMouseRef.current;
      const frame = framePosRef.current;
      const pill = pillPosRef.current;

      frame.x += (target.x - frame.x) * 0.13;
      frame.y += (target.y - frame.y) * 0.13;
      pill.x += (target.x - pill.x) * 0.24;
      pill.y += (target.y - pill.y) * 0.24;

      setPortalCoords(frame.x, frame.y, pill.x, pill.y);
    };

    const handleWindowBlur = () => {
      isPointerTrackingRef.current = false;
      setHoveredIdx(null);
    };

    gsap.ticker.add(tick);
    window.addEventListener('blur', handleWindowBlur);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, []);

  // Animate floating modal open/close & stacked reel transitions on active row change
  useEffect(() => {
    const scaleFrame = scaleFrameRef.current;
    const scalePill = scalePillRef.current;
    const reel = reelRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isActive = hoveredIdx !== null && isDesktopFineRef.current;

    if (scaleFrame && scalePill) {
      if (isActive) {
        if (reduced) {
          gsap.set(scaleFrame, { scale: 1, opacity: 1 });
          gsap.set(scalePill, { scale: 1, opacity: 1 });
        } else {
          gsap.to(scaleFrame, {
            scale: 1,
            opacity: 1,
            duration: 0.42,
            ease: 'back.out(1.2)',
            overwrite: 'auto',
          });
          gsap.to(scalePill, {
            scale: 1,
            opacity: 1,
            duration: 0.36,
            ease: 'back.out(1.3)',
            overwrite: 'auto',
          });
        }
      } else {
        gsap.to([scaleFrame, scalePill], {
          scale: 0,
          opacity: 0,
          duration: reduced ? 0.01 : 0.26,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      }
    }

    if (reel && hoveredIdx !== null) {
      const targetPercent = -(hoveredIdx * 100) / BUSINESS_SEGMENTS.length;
      if (reduced) {
        gsap.set(reel, { yPercent: targetPercent });
      } else {
        gsap.to(reel, {
          yPercent: targetPercent,
          duration: 0.56,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    }
  }, [hoveredIdx]);

  const handleListPointerEnter = (e: React.PointerEvent<HTMLElement>, index: number) => {
    if (e.pointerType !== 'mouse' || !isDesktopFineRef.current) return;
    targetMouseRef.current = { x: e.clientX, y: e.clientY };
    if (!isPointerTrackingRef.current) {
      framePosRef.current = { x: e.clientX, y: e.clientY };
      pillPosRef.current = { x: e.clientX, y: e.clientY };
      setPortalCoords(e.clientX, e.clientY, e.clientX, e.clientY);
    }
    isPointerTrackingRef.current = true;
    setHoveredIdx(index);
  };

  const handleListPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !isDesktopFineRef.current) return;
    targetMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleListPointerLeave = () => {
    isPointerTrackingRef.current = false;
    setHoveredIdx(null);
  };

  const handleSegmentClick = (segmentName: string) => {
    handleListPointerLeave();
    onEnquireTopic(segmentName);
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (divisionsGridRef.current) {
        const cards = divisionsGridRef.current.querySelectorAll('.division-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: divisionsGridRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (verticalsRef.current) {
        const rows = verticalsRef.current.querySelectorAll('.vertical-row');
        gsap.fromTo(
          rows,
          { opacity: 0, x: -14 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.025,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: verticalsRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 12 Core Medical & Hospital Divisions */}
      <section
        id="healthcare"
        className="relative py-16 sm:py-24 bg-[#0d141a] text-white border-b border-white/10 overflow-hidden"
      >
        <AmbientCanvas />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-200 font-semibold">
                Clinical &amp; Turnkey Divisions
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                12 Core Medical &amp; Hospital Divisions
              </h2>
            </div>
            <p className="text-sm text-slate-200 max-w-md leading-relaxed">
              Equipment import, in-house fabrication, turnkey commissioning, and biomedical
              calibration. Select any division to prepare an inquiry.
            </p>
          </div>

          <div
            ref={divisionsGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {HEALTHCARE_SPECIALTIES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => onEnquireTopic(item.name)}
                onPointerMove={handleSpotlightMove}
                data-cursor="VIEW"
                className="division-card spotlight-card group text-left rounded-2xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] hover:border-cyan-300/60 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.name} clinical equipment and hospital setup`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041d27] via-[#041d27]/25 to-transparent" />
                    <span className="absolute top-3 left-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#041d27]/90 backdrop-blur-md border border-white/25 text-cyan-200 group-hover:bg-[#c81e3a] group-hover:border-[#c81e3a] group-hover:text-white transition-colors duration-200">
                      <DivisionIcon code={item.code} className="w-4 h-4" />
                    </span>
                    <span className="absolute bottom-2.5 right-3 text-[11px] font-mono text-white bg-slate-950/75 backdrop-blur-xs px-2 py-0.5 rounded">
                      {item.code}
                    </span>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-200 leading-relaxed">{item.scope}</p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2.5 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-cyan-200 group-hover:text-white transition-colors">
                  <span>Request specifications</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 20 Main Business Segments */}
      <section
        id="segments"
        ref={segmentsSectionRef}
        className="py-16 sm:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
                Complete GeM &amp; Institutional Portfolio
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d141a] tracking-tight">
                20 Main Business Segments
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Every vertical is active on Government e-Marketplace (GeM) for direct rate contracts
              and turnkey supply. Move over any vertical to preview imagery or select to enquire.
            </p>
          </div>

          <div ref={verticalsRef}>
            {/* Editorial Table Header */}
            <div className="hidden md:grid grid-cols-12 items-center gap-4 px-4 pb-3 border-b border-slate-300 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
              <span className="col-span-1">No.</span>
              <span className="col-span-5">Business Vertical</span>
              <span className="col-span-3">Procurement Scope</span>
              <span className="col-span-3 text-right">Sector &amp; Action</span>
            </div>

            <ul
              onPointerMove={handleListPointerMove}
              onPointerLeave={handleListPointerLeave}
              className="divide-y divide-slate-200 border-b border-slate-200"
            >
              {BUSINESS_SEGMENTS.map((seg, idx) => {
                const isActive = hoveredIdx === idx;
                const isDimmed = hoveredIdx !== null && !isActive;
                const sectorMeta = SECTOR_STYLE[seg.category];

                return (
                  <li key={seg.id} className="vertical-row">
                    <button
                      type="button"
                      onPointerEnter={(e) => handleListPointerEnter(e, idx)}
                      onClick={() => handleSegmentClick(seg.name)}
                      className={`group/row relative w-full text-left py-4 sm:py-5 px-2 sm:px-4 grid grid-cols-12 items-center gap-3 sm:gap-4 transition-opacity duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] cursor-pointer ${
                        isDimmed ? 'md:opacity-35' : 'opacity-100'
                      }`}
                    >
                      {/* Number Index */}
                      <span
                        className={`col-span-2 sm:col-span-1 font-mono text-xs sm:text-sm font-bold transition-colors duration-300 ${
                          isActive
                            ? 'text-[#c81e3a]'
                            : 'text-slate-400 group-hover/row:text-[#c81e3a]'
                        }`}
                      >
                        {String(seg.id).padStart(2, '0')}
                      </span>

                      {/* Mobile thumbnail + Vertical Title (glides softly inward on hover) */}
                      <div className="col-span-9 md:col-span-5 flex items-center gap-3.5 transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] md:group-hover/row:-translate-x-1.5">
                        <div className="md:hidden w-14 h-12 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-slate-200">
                          <img
                            src={seg.image}
                            alt={seg.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <span
                            className={`block text-base sm:text-xl lg:text-[22px] font-bold tracking-tight transition-colors duration-300 truncate sm:whitespace-normal ${
                              isActive ? 'text-[#084c61]' : 'text-[#0d141a]'
                            }`}
                          >
                            {seg.name}
                          </span>
                          <span className="md:hidden block text-xs text-slate-500 line-clamp-1 mt-0.5">
                            {seg.summary}
                          </span>
                        </div>
                      </div>

                      {/* Desktop Scope Summary */}
                      <p className="hidden md:block md:col-span-3 text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2 pr-2">
                        {seg.summary}
                      </p>

                      {/* Sector & Action (glides softly outward opposite the title on hover) */}
                      <div className="col-span-1 md:col-span-3 flex items-center justify-end gap-3 transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] md:group-hover/row:translate-x-1.5">
                        <span className="hidden lg:inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: sectorMeta.accent }}
                          />
                          {sectorMeta.short}
                        </span>
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors duration-300 ${
                            isActive
                              ? 'border-[#084c61] bg-[#084c61] text-white'
                              : 'border-slate-200 text-slate-500 group-hover/row:border-[#084c61] group-hover/row:text-[#084c61]'
                          }`}
                        >
                          <ArrowUpRightIcon className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Snellenberg-style Cursor-Following Floating Image Modal + View Pill (Desktop Portal) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <div
              ref={posFrameRef}
              aria-hidden="true"
              className="hidden md:block fixed top-0 left-0 z-40 pointer-events-none select-none will-change-transform"
            >
              <div
                ref={scaleFrameRef}
                className="w-[clamp(240px,22vw,340px)] aspect-[4/3] bg-[#0d141a] shadow-[0_28px_60px_-15px_rgba(13,20,26,0.5)] border border-white/15 overflow-hidden relative will-change-transform"
              >
                <div
                  ref={reelRef}
                  style={{ height: `${BUSINESS_SEGMENTS.length * 100}%` }}
                  className="w-full flex flex-col will-change-transform"
                >
                  {BUSINESS_SEGMENTS.map((seg) => (
                    <div
                      key={seg.id}
                      style={{ height: `${100 / BUSINESS_SEGMENTS.length}%` }}
                      className="relative w-full shrink-0 bg-[#142029] overflow-hidden"
                    >
                      <img
                        src={seg.image}
                        alt=""
                        loading={preloadSegments ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d141a]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-200 truncate">
                          {String(seg.id).padStart(2, '0')} &bull; {seg.category}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              ref={posPillRef}
              aria-hidden="true"
              className="hidden md:block fixed top-0 left-0 z-[41] pointer-events-none select-none will-change-transform"
            >
              <div
                ref={scalePillRef}
                className="w-16 h-16 rounded-full bg-[#084c61] text-white shadow-xl shadow-slate-950/35 flex items-center justify-center border border-white/20 will-change-transform"
              >
                <span className="text-[11px] font-semibold tracking-wide">View</span>
              </div>
            </div>
          </>,
          document.body
        )}
    </>
  );
}
