import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  COMPANY_INFO,
  OPERATIONAL_PILLARS,
  PORTFOLIO_CHAPTERS,
} from '../data/gemtrackData';
import { CheckCircleIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export function PortfolioSection() {
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [activePillar, setActivePillar] = useState<number>(0);

  const pillarsSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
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

  const activeChapter = PORTFOLIO_CHAPTERS[activeChapterIdx] ?? PORTFOLIO_CHAPTERS[0];
  const currentPillar = OPERATIONAL_PILLARS[activePillar] ?? OPERATIONAL_PILLARS[0];

  return (
    <section id="portfolio" className="bg-[#f8f8f6] border-b border-slate-200/80 overflow-x-clip">
      {/* PART 1: CLEAN EDITORIAL INSTITUTIONAL PROFILE (ZERO CLUTTERED DARK OVERLAYS) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#084c61]">
              Corporate Profile • Flagship Brand GEMTRACK
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0d141a] tracking-[-0.03em] leading-[1.08]">
              Mission, Vision, Capabilities, Market Reach &amp;{' '}
              <span className="italic font-medium text-[#084c61]">Compliance</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Built on cost-effective medical infrastructure, compliant public tenders, and
            full-stack engineering. Hover or select any pillar to inspect full details.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Clean Uncluttered Domain Visual Frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeChapter.id}
                    src={activeChapter.image}
                    alt={activeChapter.imageAlt}
                    initial={{ opacity: 0.35, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              <div className="p-5 flex items-center justify-between gap-4 border-t border-slate-100 bg-white">
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#084c61] font-semibold">
                    {activeChapter.label}
                  </div>
                  <div className="text-sm font-bold text-[#0d141a] truncate mt-0.5">
                    {activeChapter.statLabel}
                  </div>
                </div>
                <span className="shrink-0 text-xl font-extrabold text-[#c81e3a] tabular-nums">
                  {activeChapter.statValue}
                </span>
              </div>
            </div>
          </div>

          {/* Right Complete 5-Pillar Architectural Accordion (All 5 Titles & Summaries Visible) */}
          <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-2xl border overflow-hidden">
            {PORTFOLIO_CHAPTERS.map((chapter, idx) => {
              const isOpen = activeChapterIdx === idx;
              return (
                <div
                  key={chapter.id}
                  onMouseEnter={() => setActiveChapterIdx(idx)}
                  className={`transition-colors duration-200 ${
                    isOpen ? 'bg-white' : 'bg-[#fbfbf9] hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isOpen ? 'text-[#c81e3a]' : 'text-slate-400'
                          }`}
                        >
                          {chapter.index}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-[#0d141a] tracking-tight">
                          {chapter.label}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#084c61] pl-7">
                        {chapter.headline}
                      </p>
                    </div>

                    <span
                      className={`text-xs font-mono font-bold shrink-0 px-2.5 py-1 rounded-full border transition-colors ${
                        isOpen
                          ? 'bg-[#084c61] text-white border-[#084c61]'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {chapter.statValue}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`content-${chapter.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pl-13 space-y-4">
                          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                            {chapter.summary}
                          </p>

                          <div className="grid sm:grid-cols-2 gap-3 pt-1">
                            {chapter.highlights.map((h) => (
                              <div
                                key={h.title}
                                className="rounded-xl border border-slate-200/80 bg-[#f8f8f6] p-3.5 space-y-1"
                              >
                                <div className="flex items-center gap-1.5 text-xs font-bold text-[#084c61]">
                                  <CheckCircleIcon className="w-3.5 h-3.5 shrink-0" />
                                  <span>{h.title}</span>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed">
                                  {h.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* PART 2: CORE OPERATIONAL PILLARS */}
      <div
        ref={pillarsSectionRef}
        className="bg-white border-t border-slate-200/80 py-16 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
                Real Business Execution Engine
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#0d141a] tracking-[-0.03em]">
                Core Operational Pillars
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Four business execution divisions operating from our Junagadh Head &amp; Corporate
              Office across manufacturing, imports, GeM compliance, and biomedical engineering.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#0d141a] shadow-xl shadow-slate-900/10">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d141a] via-[#0d141a]/35 to-transparent" />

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
                    <h3 className="text-xl font-bold tracking-tight">{currentPillar.title}</h3>
                  </div>
                </div>

                <div className="p-4 bg-[#121a22] flex items-center justify-between gap-2 border-t border-white/10">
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

            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {OPERATIONAL_PILLARS.map((pillar, idx) => {
                const isActive = activePillar === idx;
                return (
                  <div
                    key={pillar.code}
                    onMouseEnter={() => setActivePillar(idx)}
                    onClick={() => setActivePillar(idx)}
                    className={`pillar-step py-7 sm:py-8 px-4 sm:px-6 transition-colors duration-300 cursor-pointer ${
                      isActive ? 'bg-[#f8f8f6]' : 'bg-transparent hover:bg-[#f8f8f6]/70'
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

                        <h3 className="text-xl sm:text-2xl font-bold text-[#0d141a] tracking-tight">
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

          <div className="rounded-2xl border border-slate-200 bg-[#f8f8f6] px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0d141a]">
              In-House Departmental Backbone
            </div>
            <div className="flex flex-wrap gap-2">
              {COMPANY_INFO.departments.map((dept, i) => (
                <span
                  key={dept}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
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
