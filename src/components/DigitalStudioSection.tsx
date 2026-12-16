import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  ENGAGEMENT_MODELS,
  IT_SERVICES,
  SOFTWARE_PRODUCTS,
  STUDIO_CHARTER,
  WORK_SHOWCASE_ITEMS,
} from '../data/gemtrackData';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import { BlurText, MagneticWrapper, MotionReveal, SpotlightSurface } from './MotionPrimitives';
import { TechTile } from './TechIcons';

gsap.registerPlugin(ScrollTrigger);

interface DigitalStudioSectionProps {
  onEnquireTopic: (topic: string) => void;
}

const DOMAIN_STACK_GROUPS = [
  {
    index: '01',
    domain: 'Web & E-Commerce',
    note: 'Full-stack portals, conversion storefronts & technical SEO engineering',
    items: ['React', 'TypeScript', 'Next.js', 'Node.js', 'E-Commerce', 'SEO'],
  },
  {
    index: '02',
    domain: 'Software & Backend APIs',
    note: 'Enterprise Java systems, Python async REST services, CRM & workflows',
    items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'DRF', 'Django', '.NET', 'CRM Systems'],
  },
  {
    index: '03',
    domain: 'Mobile Applications',
    note: 'Native Android apps & cross-platform iOS / Android field products',
    items: ['Kotlin', 'Dart', 'Offline Field Sync', 'Mobile APIs'],
  },
  {
    index: '04',
    domain: 'Databases, BaaS & Cloud',
    note: 'Relational storage, real-time BaaS backends & cloud-native deployment',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Firebase', 'AWS', 'Azure'],
  },
  {
    index: '05',
    domain: 'Design Studio & AI / ML',
    note: 'Wireframing, clickable prototypes, brand identity & applied intelligence',
    items: [
      'UI/UX Design',
      'Mobile App Design',
      'Website Design',
      'Prototyping',
      'Wireframing',
      'Graphic Design',
      'AI / ML Development',
    ],
  },
] as const;

export function DigitalStudioSection({ onEnquireTopic }: DigitalStudioSectionProps) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const techBlocksRef = useRef<HTMLDivElement | null>(null);
  const charterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (techBlocksRef.current) {
        const blocks = techBlocksRef.current.querySelectorAll('.tech-domain-block');
        gsap.fromTo(
          blocks,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: techBlocksRef.current, start: 'top 86%', once: true },
          }
        );
      }

      if (charterRef.current) {
        const rules = charterRef.current.querySelectorAll('.charter-rule');
        gsap.fromTo(
          rules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: charterRef.current, start: 'top 88%', once: true },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeService = IT_SERVICES[activeServiceIdx] ?? IT_SERVICES[0];
  const emsProduct = SOFTWARE_PRODUCTS.find((p) => p.id === 'ems');

  return (
    <div ref={rootRef} id="digital-studio" className="scroll-mt-24">
      {/* PART A: SERVICES & ENGAGEMENT MODELS */}
      <section className="bg-[#f8f8f6] text-[#0d141a] py-16 sm:py-24 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#084c61]">
                Digital Engineering &amp; Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0d141a] tracking-[-0.03em] leading-[1.1]">
                <BlurText text="Engineering software and platforms for" />{' '}
                <span className="italic font-medium text-[#084c61]">measurable growth.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Operating both as a <strong>product-based</strong> software firm and a{' '}
              <strong>service-based</strong> custom development partner—delivering web portals,
              mobile apps, CRM/ERP workflows, UI/UX design, SEO, e-commerce, and AI/ML solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <MotionReveal key={model.code} delay={idx * 0.06}>
                <SpotlightSurface className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#084c61]/45 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#c81e3a]">
                      {model.code}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#188fa7]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0d141a] tracking-tight">{model.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{model.description}</p>
                </SpotlightSurface>
              </MotionReveal>
            ))}
          </div>

          <div className="rounded-3xl bg-[#0d141a] text-white p-6 sm:p-10 lg:p-12 shadow-xl overflow-hidden relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#188fa7]/20 blur-3xl"
            />
            <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
                {IT_SERVICES.map((srv, idx) => {
                  const selected = idx === activeServiceIdx;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onFocus={() => setActiveServiceIdx(idx)}
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`group w-full text-left py-4 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors duration-200 ${
                        selected ? 'bg-white/[0.07]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`font-mono text-xs shrink-0 transition-colors ${
                            selected ? 'text-[#c81e3a] font-bold' : 'text-slate-500'
                          }`}
                        >
                          {srv.index}
                        </span>
                        <span
                          className={`text-base sm:text-lg font-bold tracking-tight block truncate transition-transform duration-200 ${
                            selected
                              ? 'text-white translate-x-1'
                              : 'text-slate-300 group-hover:text-white'
                          }`}
                        >
                          {srv.title}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-medium shrink-0 transition-colors ${
                          selected ? 'text-[#38b6cf]' : 'text-slate-500'
                        }`}
                      >
                        {srv.category}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-8 space-y-6"
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#38b6cf]">
                        {activeService.category}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {activeService.index} / {String(IT_SERVICES.length).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {activeService.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        {activeService.description}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                        Core Scope &amp; Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeService.deliverables.map((item) => (
                          <span
                            key={item}
                            className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/8 border border-white/12 text-slate-100"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <MagneticWrapper>
                        <button
                          type="button"
                          onClick={() => onEnquireTopic(activeService.title)}
                          className="group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#c81e3a] text-[#0d141a] hover:text-white text-xs sm:text-sm font-bold pl-6 pr-2.5 py-2.5 transition-colors"
                        >
                          <span>Scope {activeService.title}</span>
                          <span className="w-7 h-7 rounded-full bg-[#0d141a] group-hover:bg-white text-white group-hover:text-[#c81e3a] flex items-center justify-center transition-colors">
                            <ArrowRightIcon className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      </MagneticWrapper>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART B: SELECTED WORK PORTFOLIO (Real Live Deployments) & IN-HOUSE SYSTEMS */}
      <section
        id="products"
        className="scroll-mt-24 bg-white text-[#0d141a] py-16 sm:py-24 border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#084c61] font-semibold">
                Selected Work &amp; Deployed Software
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0d141a]">
                Software platforms &amp; active builds.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Live production systems alongside pre-launch testing environments—inspect active
              deployments directly or request a guided walkthrough or tester invite.
            </p>
          </div>

          {/* Alternating Editorial Work Case Studies */}
          <div className="divide-y divide-slate-200">
            {WORK_SHOWCASE_ITEMS.map((item, idx) => {
              const reversed = idx % 2 === 1;
              const isTesting = item.environment === 'testing';
              return (
                <article
                  key={item.id}
                  className="py-10 first:pt-2 last:pb-4 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  {/* Real URL Browser Screenshot Frame */}
                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/shot block rounded-2xl border border-slate-200 bg-[#f8f8f6] overflow-hidden shadow-[0_18px_45px_-28px_rgba(13,20,26,0.28)] hover:border-[#084c61]/55 hover:shadow-[0_24px_55px_-24px_rgba(8,76,97,0.3)] transition-all duration-300"
                    >
                      <div className="px-4 py-2.5 bg-[#f8f8f6] border-b border-slate-200/80 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              isTesting ? 'bg-[#d97724]' : 'bg-[#084c61]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[11px] sm:text-xs text-slate-600 truncate">
                            {item.domainLabel}
                          </span>
                          <span
                            className={`hidden sm:inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider shrink-0 ${
                              isTesting
                                ? 'bg-amber-100/90 text-amber-800 border border-amber-200'
                                : 'bg-[#eef6f8] text-[#084c61] border border-[#084c61]/15'
                            }`}
                          >
                            {item.environmentLabel}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#084c61] group-hover/shot:text-[#c81e3a] transition-colors shrink-0">
                          <span>{isTesting ? 'Preview' : 'Visit'}</span>
                          <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover/shot:translate-x-0.5 group-hover/shot:-translate-y-0.5" />
                        </span>
                      </div>

                      <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.025]"
                        />
                      </div>
                    </a>
                  </div>

                  {/* Project Spec Column */}
                  <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <span className="font-mono text-xs font-bold text-[#c81e3a]">
                        {item.index} / {item.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isTesting
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-[#f4fbfc] text-[#084c61] border border-[#084c61]/20'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full ${
                            isTesting ? 'bg-[#d97724]' : 'bg-[#084c61]'
                          }`}
                        />
                        {item.environmentLabel}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#0d141a] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <ul className="space-y-2 border-l-2 border-slate-200 pl-4">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="text-xs sm:text-[13px] font-medium text-slate-700 leading-snug"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <MagneticWrapper>
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#0d141a] hover:bg-[#084c61] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors"
                        >
                          <span>{isTesting ? 'Open Testing Preview' : 'Open Live Site'}</span>
                          <ArrowUpRightIcon className="w-4 h-4" />
                        </a>
                      </MagneticWrapper>

                      <button
                        type="button"
                        onClick={() => onEnquireTopic(item.topicValue)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 hover:border-[#0d141a] text-[#0d141a] text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                      >
                        <span>
                          {isTesting ? 'Request Tester Access' : 'Request Walkthrough'}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Ready-to-Deploy Internal System Strip (EMS) */}
          {emsProduct && (
            <div className="rounded-2xl border border-slate-200 bg-[#f8f8f6] p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#084c61] font-semibold">
                  Also Available In-House &bull; {emsProduct.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0d141a] tracking-tight">
                  {emsProduct.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {emsProduct.summary}
                </p>
              </div>
              <div className="lg:col-span-5 grid sm:grid-cols-2 gap-2.5">
                {emsProduct.modules.map((mod) => (
                  <div
                    key={mod}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
                  >
                    {mod}
                  </div>
                ))}
              </div>
              <div className="lg:col-span-2 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onEnquireTopic(emsProduct.name)}
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#084c61] text-[#0d141a] hover:text-white border border-slate-300 hover:border-[#084c61] text-xs font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                >
                  <span>Enquire</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PART C: CORE TECHNOLOGIES — Individual Per-Tech Icon Highlight ONLY (Zero Row Hover Highlight) */}
      <section
        id="technologies"
        className="scroll-mt-24 bg-[#f8f8f6] text-[#0d141a] py-16 sm:py-24 border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#084c61]">
                Technology Stack &amp; Design Practices
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0d141a]">
                <BlurText text="Core technologies across" />{' '}
                <span className="italic font-medium text-[#084c61]">every software layer.</span>
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Point over any individual technology icon to inspect its stack role—covering React,
              Spring Boot, FastAPI, DRF, Supabase, Firebase, Kotlin, Dart, AWS &amp; Azure.
            </p>
          </div>

          <div ref={techBlocksRef} className="space-y-6">
            {DOMAIN_STACK_GROUPS.map((group) => (
              <div
                key={group.domain}
                className="tech-domain-block rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8"
              >
                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  {/* Static Category Info (No Hover Highlight on Category Row) */}
                  <div className="lg:col-span-4 space-y-1.5">
                    <div className="font-mono text-xs text-slate-400">{group.index}</div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0d141a] tracking-tight">
                      {group.domain}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {group.note}
                    </p>
                  </div>

                  {/* Interactive Per-Technology Tiles — Snellenberg curved wipe & sibling dim ONLY when hovering a tech item */}
                  <div className="lg:col-span-8 flex flex-wrap gap-3">
                    {group.items.map((tech) => {
                      const active = hoveredTech === tech;
                      const isGroupHighlighted =
                        hoveredTech !== null &&
                        (group.items as readonly string[]).includes(hoveredTech);

                      return (
                        <TechTile
                          key={tech}
                          name={tech}
                          active={active}
                          dimmed={isGroupHighlighted && !active}
                          onHoverStart={() => setHoveredTech(tech)}
                          onHoverEnd={() =>
                            setHoveredTech((curr) => (curr === tech ? null : curr))
                          }
                          onSelect={() => onEnquireTopic(`${group.domain} — ${tech}`)}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PART D: MISSION, VISION, VALUES + "YOUR PROJECT COULD BE NEXT" CTA */}
      <section className="bg-white text-[#0d141a] py-16 sm:py-24 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div ref={charterRef} className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {STUDIO_CHARTER.map((item) => (
              <article key={item.title} className="space-y-4">
                <div className="h-[2px] w-full bg-slate-200 overflow-hidden">
                  <div className="charter-rule h-full w-full bg-[#084c61] origin-left will-change-transform" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0d141a]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.statement}
                </p>
              </article>
            ))}
          </div>

          <div className="relative rounded-3xl bg-[#0d141a] text-white p-8 sm:p-12 lg:p-14 border border-white/10 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#c81e3a]/25 blur-3xl"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
                  <BlurText text="Your Project Could Be NEXT" />
                </h2>
                <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
                  Talk to our experts and get a clear roadmap for your project.
                </p>
              </div>

              <div className="shrink-0">
                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={() => onEnquireTopic('Custom IT / Software Project Roadmap')}
                    className="group inline-flex items-center gap-3 rounded-full bg-white hover:bg-[#c81e3a] text-[#0d141a] hover:text-white font-bold text-sm sm:text-base pl-7 pr-3 py-3 transition-colors duration-200 shadow-xl shadow-black/30"
                  >
                    <span>Get Started Today</span>
                    <span className="w-9 h-9 rounded-full bg-[#0d141a] group-hover:bg-white text-white group-hover:text-[#c81e3a] flex items-center justify-center transition-colors">
                      <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </MagneticWrapper>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
