import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import {
  COMPANY_INFO,
  OPERATIONAL_PILLARS,
  PORTFOLIO_CHAPTERS,
} from '../data/gemtrackData';
import { CheckCircleIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export function PortfolioSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  const [activePillar, setActivePillar] = useState<number>(0);

  const rowContainerRef = useRef<HTMLDivElement | null>(null);
  const pillarsSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (rowContainerRef.current) {
        const cards = rowContainerRef.current.querySelectorAll('.portfolio-row-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: rowContainerRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (pillarsSectionRef.current) {
        const pillarSteps = pillarsSectionRef.current.querySelectorAll('.pillar-step');
        pillarSteps.forEach((step, idx) => {
          ScrollTrigger.create({
            trigger: step,
            start: 'top 58%',
            end: 'bottom 42%',
            onEnter: () => setActivePillar(idx),
            onEnterBack: () => setActivePillar(idx),
          });
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const currentPillar = OPERATIONAL_PILLARS[activePillar] ?? OPERATIONAL_PILLARS[0];

  return (
    <section id="portfolio" className="bg-white border-b border-slate-200 overflow-x-clip">
      {/* PART 1: ONE-ROW ANIMATED PORTFOLIO SHOWCASE */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
              Corporate Architecture • Flagship Brand GEMTRACK
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.08]">
              Mission, Vision, Capabilities, Market Reach &amp; Compliance
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            All five institutional dimensions presented together in one interactive showcase row.
            Hover any panel to expand full specifications.
          </p>
        </div>

        {/* One-Row Smooth Flex Expanding Showcase (Zero Jitter, Zero Clipping) */}
        <div
          ref={rowContainerRef}
          className="flex flex-col lg:flex-row gap-3 lg:h-[500px]"
          data-cursor="EXPLORE"
        >
          {PORTFOLIO_CHAPTERS.map((chapter, idx) => {
            const isExpanded = hoveredIndex === idx;
            return (
              <article
                key={chapter.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
                onClick={() => setHoveredIndex(idx)}
                tabIndex={0}
                className={`portfolio-row-card relative rounded-2xl overflow-hidden cursor-pointer min-w-0 min-h-[290px] lg:min-h-0 border transition-[flex,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isExpanded
                    ? 'lg:flex-[2.6] border-[#084c61] shadow-2xl shadow-slate-900/15'
                    : 'lg:flex-[0.85] border-slate-200/80'
                }`}
              >
                <img
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
                    isExpanded ? 'scale-105' : 'scale-100'
                  }`}
                />

                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isExpanded
                      ? 'bg-gradient-to-t from-[#031922]/96 via-[#04232e]/80 to-[#04232e]/40'
                      : 'bg-gradient-to-t from-[#031922]/92 via-[#04232e]/82 to-[#04232e]/70'
                  }`}
                />

                <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full border backdrop-blur-md transition-colors duration-300 ${
                        isExpanded
                          ? 'bg-[#c81e3a] border-[#c81e3a] text-white'
                          : 'bg-white/15 border-white/25 text-cyan-100'
                      }`}
                    >
                      {chapter.index} / {chapter.label.toUpperCase()}
                    </span>

                    <span
                      className={`font-mono text-xs font-semibold text-cyan-200 transition-opacity duration-300 ${
                        isExpanded ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {chapter.statValue}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="space-y-3">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-200 mb-1 truncate">
                        {chapter.statValue} — {chapter.statLabel}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight">
                        {chapter.label}
                      </h3>
                    </div>

                    {/* Smooth opacity + translate reveal without height jumps */}
                    <div
                      className={`space-y-3 transition-all duration-300 ${
                        isExpanded
                          ? 'opacity-100 translate-y-0'
                          : 'lg:opacity-0 lg:translate-y-2 lg:pointer-events-none lg:hidden'
                      }`}
                    >
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                        {chapter.summary}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-2">
                        {chapter.highlights.map((h) => (
                          <div
                            key={h.title}
                            className="rounded-lg bg-white/10 backdrop-blur-md border border-white/20 p-2.5 text-white"
                          >
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-cyan-200">
                              <CheckCircleIcon className="w-3.5 h-3.5 shrink-0" />
                              <span>{h.title}</span>
                            </div>
                            <p className="text-[11px] text-slate-100 mt-1 leading-snug">{h.detail}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {chapter.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/15 text-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* PART 2: CORE OPERATIONAL PILLARS */}
      <div
        ref={pillarsSectionRef}
        className="bg-slate-50 border-t border-slate-200 py-16 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
                Real Business Execution Engine
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Core Operational Pillars
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Four business execution divisions operating from our Junagadh Head &amp; Corporate
              Office across manufacturing, imports, GeM compliance, and biomedical engineering.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Visual Frame */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#041d27] shadow-xl shadow-slate-900/10">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {OPERATIONAL_PILLARS.map((pillar, idx) => (
                    <img
                      key={pillar.code}
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                        activePillar === idx
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-105 pointer-events-none'
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#031922] via-[#041d27]/40 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-mono font-bold text-white">
                      {currentPillar.code}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#c81e3a] text-[11px] font-semibold text-white">
                      {currentPillar.metric}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                    <div className="text-xs font-mono text-cyan-200 uppercase tracking-wider">
                      {currentPillar.subtitle}
                    </div>
                    <h3 className="text-xl font-extrabold tracking-tight">
                      {currentPillar.title}
                    </h3>
                  </div>
                </div>

                <div className="p-4 bg-[#052936] flex items-center justify-between gap-2 border-t border-white/10">
                  <span className="text-xs font-mono text-cyan-100">
                    Active Division {String(activePillar + 1).padStart(2, '0')} / 04
                  </span>
                  <div className="flex items-center gap-1.5">
                    {OPERATIONAL_PILLARS.map((p, i) => (
                      <button
                        key={p.code}
                        type="button"
                        aria-label={`Select ${p.title}`}
                        onClick={() => setActivePillar(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          activePillar === i
                            ? 'w-8 bg-[#c81e3a]'
                            : 'w-2.5 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Scrolling Business Chapters */}
            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {OPERATIONAL_PILLARS.map((pillar, idx) => {
                const isActive = activePillar === idx;
                return (
                  <div
                    key={pillar.code}
                    onMouseEnter={() => setActivePillar(idx)}
                    onClick={() => setActivePillar(idx)}
                    className={`pillar-step py-7 sm:py-8 px-4 sm:px-6 transition-colors duration-300 cursor-pointer ${
                      isActive ? 'bg-white' : 'bg-transparent hover:bg-white/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-3">
                          <span
                            className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded transition-colors ${
                              isActive
                                ? 'bg-[#084c61] text-white'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {pillar.code}
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#084c61]">
                            {pillar.subtitle}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                          {pillar.title}
                        </h3>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                          {pillar.description}
                        </p>
                      </div>

                      <span
                        className={`hidden sm:inline-block shrink-0 font-mono text-xs font-bold px-3 py-1 rounded-full border transition-colors ${
                          isActive
                            ? 'border-[#c81e3a] text-[#c81e3a] bg-rose-50'
                            : 'border-slate-300 text-slate-600'
                        }`}
                      >
                        {pillar.metric}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
              In-House Departmental Backbone
            </div>
            <div className="flex flex-wrap gap-2">
              {COMPANY_INFO.departments.map((dept, i) => (
                <span
                  key={dept}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  <span className="font-mono text-[10px] text-[#c81e3a] font-bold">
                    0{i + 1}
                  </span>
                  <span>{dept}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
