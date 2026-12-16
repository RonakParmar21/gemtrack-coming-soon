import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { COLLABORATING_BRANDS, type BrandPartner } from '../data/gemtrackData';
import { BrandLogo } from './BrandLogo';

interface DraggableBrandTrackProps {
  title: string;
  brands: BrandPartner[];
  direction?: 1 | -1;
  speedPxPerFrame?: number;
}

function DraggableBrandTrack({
  title,
  brands,
  direction = -1,
  speedPxPerFrame = 0.55,
}: DraggableBrandTrackProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const halfWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);

  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Measure single sequence width so seamless wrapping works infinitely in BOTH drag directions
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const fullWidth = trackRef.current.scrollWidth;
      halfWidthRef.current = fullWidth / 2;
      if (offsetRef.current === 0 && direction === 1 && halfWidthRef.current > 0) {
        offsetRef.current = -halfWidthRef.current;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [direction, brands.length]);

  // Smooth RAF auto-glide + hover pause + drag inertia
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const wrapOffset = (val: number, half: number) => {
      if (half <= 0) return val;
      let next = val;
      while (next <= -half) next += half;
      while (next > 0) next -= half;
      return next;
    };

    const tick = () => {
      const track = trackRef.current;
      const half = halfWidthRef.current;

      if (track && half > 0) {
        if (!isDraggingRef.current) {
          if (Math.abs(velocityRef.current) > 0.08) {
            offsetRef.current += velocityRef.current;
            velocityRef.current *= 0.93;
          } else if (!isHoveredRef.current && !reduced) {
            offsetRef.current += direction * speedPxPerFrame;
          }
        }

        offsetRef.current = wrapOffset(offsetRef.current, half);
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [direction, speedPxPerFrame]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setDragging(true);
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    offsetRef.current += dx;
    velocityRef.current = dx * 0.65;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#c81e3a]" aria-hidden="true" />
          <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
            {title}
          </h3>
          <span className="text-xs font-mono text-slate-600">({brands.length})</span>
        </div>

        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-600">
          {dragging ? 'Dragging ↔' : hovered ? 'Paused • Click & Drag' : 'Hover to Pause • Drag ↔'}
        </span>
      </div>

      {/* Interactive Draggable Viewport */}
      <div
        ref={viewportRef}
        data-cursor="DRAG"
        onMouseEnter={() => {
          isHoveredRef.current = true;
          setHovered(true);
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          setHovered(false);
          isDraggingRef.current = false;
          setDragging(false);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative overflow-hidden select-none touch-pan-y py-2 ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Subtle edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#f8f8f6] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#f8f8f6] to-transparent z-10"
        />

        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-4 will-change-transform px-2"
        >
          {[...brands, ...brands].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="w-48 sm:w-52 shrink-0 rounded-xl border border-slate-200/90 bg-white hover:border-[#084c61]/60 p-3.5 shadow-2xs transition-colors flex flex-col justify-between gap-2.5 [&_img]:pointer-events-none [&_img]:select-none"
            >
              <BrandLogo
                name={brand.name}
                logo={brand.logo}
                darkBg={brand.darkBg}
                monogram={brand.monogram}
                accent={brand.accent}
              />
              <div className="px-0.5">
                <div className="text-xs font-bold text-slate-900 truncate">{brand.name}</div>
                <div className="text-[11px] text-slate-500 truncate">{brand.specialty}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BrandsSliderSection() {
  const entries = Object.entries(COLLABORATING_BRANDS);
  const totalCount = entries.reduce((sum, [, list]) => sum + list.length, 0);

  return (
    <section
      id="brands"
      className="py-16 sm:py-24 bg-[#f8f8f6] border-b border-slate-200/80 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
            OEM &amp; Channel Partner Ecosystem
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Segment-Wise Collaborating Brands ({totalCount} Partners)
          </h2>
        </div>
        <p className="text-sm text-slate-600 max-w-md">
          Each segment glides slowly across the showcase. Hover to pause, or click and drag left or
          right to inspect partner logos directly.
        </p>
      </div>

      <div className="space-y-10">
        {entries.map(([segmentTitle, brands], idx) => (
          <DraggableBrandTrack
            key={segmentTitle}
            title={segmentTitle}
            brands={brands}
            direction={idx % 2 === 1 ? 1 : -1}
            speedPxPerFrame={idx === 1 ? 0.46 : 0.54}
          />
        ))}
      </div>
    </section>
  );
}
