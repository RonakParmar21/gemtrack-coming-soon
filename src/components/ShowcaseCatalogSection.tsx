import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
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

const SECTOR_GROUPS: { category: SegmentCategory; accent: string; index: string }[] = [
  { category: 'Healthcare & Lab', accent: '#084c61', index: '01' },
  { category: 'Infrastructure & Engineering', accent: '#0b6e82', index: '02' },
  { category: 'IT, Safety & Services', accent: '#c81e3a', index: '03' },
];

export function ShowcaseCatalogSection({ onEnquireTopic }: ShowcaseCatalogSectionProps) {
  const divisionsGridRef = useRef<HTMLDivElement | null>(null);
  const verticalsRef = useRef<HTMLDivElement | null>(null);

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
        className="relative py-16 sm:py-24 bg-[#041d27] text-white border-b border-[#084c61] overflow-hidden"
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
      <section id="segments" className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
                Complete GeM &amp; Institutional Portfolio
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                20 Main Business Segments
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Every vertical is active on Government e-Marketplace (GeM) for direct rate contracts
              and turnkey institutional supply—organized cleanly by domain.
            </p>
          </div>

          <div ref={verticalsRef} className="grid lg:grid-cols-3 gap-8">
            {SECTOR_GROUPS.map((group) => {
              const items = BUSINESS_SEGMENTS.filter((seg) => seg.category === group.category);
              return (
                <div
                  key={group.category}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-2 border-b border-slate-200">
                      <div className="space-y-0.5">
                        <span
                          className="font-mono text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: group.accent }}
                        >
                          Sector {group.index}
                        </span>
                        <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                          {group.category}
                        </h3>
                      </div>
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                        {items.length} Verticals
                      </span>
                    </div>

                    <ul className="divide-y divide-slate-200/80">
                      {items.map((seg) => (
                        <li key={seg.id} className="vertical-row">
                          <button
                            type="button"
                            onClick={() => onEnquireTopic(seg.name)}
                            className="group w-full text-left py-3.5 flex items-start justify-between gap-3 transition-colors"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2.5">
                                <span className="font-mono text-xs font-bold text-slate-500 group-hover:text-[#c81e3a] transition-colors">
                                  {String(seg.id).padStart(2, '0')}
                                </span>
                                <span className="text-sm font-bold text-slate-900 group-hover:text-[#084c61] transition-colors">
                                  {seg.name}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed pl-6">
                                {seg.summary}
                              </p>
                            </div>
                            <ArrowUpRightIcon className="w-4 h-4 text-slate-500 group-hover:text-[#c81e3a] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
