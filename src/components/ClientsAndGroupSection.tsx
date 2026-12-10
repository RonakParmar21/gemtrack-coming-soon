import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import {
  GOVERNMENT_CLIENTS,
  GOV_SECTOR_SPOTLIGHTS,
  GROUP_COMPANIES,
  PRIVATE_CLIENTS,
} from '../data/gemtrackData';
import { handleSpotlightMove } from '../hooks/useMotion';
import { BrandLogo } from './BrandLogo';
import { MapPinIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_GOV_CLIENTS = Object.values(GOVERNMENT_CLIENTS).reduce(
  (sum, list) => sum + list.length,
  0
);

function getGovEmblem(name: string, category: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('isro')) return '/logos/isro.svg';
  if (lower.includes('indian army')) return '/logos/indian-army.svg';
  if (lower.includes('bsf') || lower.includes('border security')) return '/logos/bsf.svg';
  if (lower.includes('ministry of defence')) return '/logos/ministry-defence.svg';
  if (lower.includes('railways')) return '/logos/indian-railways.svg';
  if (category === 'Defense, Security & Transport') return '/logos/ministry-defence.svg';
  return '/logos/emblem-of-india.svg';
}

export function ClientsAndGroupSection() {
  const govGridRef = useRef<HTMLDivElement | null>(null);
  const corpGridRef = useRef<HTMLDivElement | null>(null);
  const groupGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (govGridRef.current) {
        const cards = govGridRef.current.querySelectorAll('.gov-sector-panel');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: govGridRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (corpGridRef.current) {
        const cards = corpGridRef.current.querySelectorAll('.corp-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: corpGridRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (groupGridRef.current) {
        const rows = groupGridRef.current.querySelectorAll('.group-entity');
        gsap.fromTo(
          rows,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: groupGridRef.current,
              start: 'top 86%',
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
      {/* Government Ministries & Corporate Clients */}
      <section id="clients" className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          {/* Government Ministries & Public Sector Accounts */}
          <div className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
                  Institutional Public Sector Mandate
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Government Ministries &amp; Public Sector Accounts
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                {TOTAL_GOV_CLIENTS}+ central ministries, defense commands, medical corporations, and
                state authorities displayed across all four institutional sectors.
              </p>
            </div>

            <div ref={govGridRef} className="grid lg:grid-cols-2 gap-6">
              {GOV_SECTOR_SPOTLIGHTS.map((spot) => {
                const accounts = GOVERNMENT_CLIENTS[spot.category] ?? [];
                return (
                  <article
                    key={spot.category}
                    className="gov-sector-panel rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden flex flex-col"
                  >
                    <div className="relative h-48 bg-slate-900 overflow-hidden group">
                      <img
                        src={spot.image}
                        alt={`${spot.category} institutional infrastructure`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#031922]/95 via-[#052936]/55 to-transparent" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/95 p-2 flex items-center justify-center shadow-md">
                          <img
                            src={spot.emblem}
                            alt={`${spot.category} official emblem`}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-mono font-semibold text-cyan-100">
                          {accounts.length} Accounts
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                        <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
                          {spot.category}
                        </h3>
                        <p className="text-xs text-slate-100">{spot.description}</p>
                      </div>
                    </div>

                    <div
                      data-lenis-prevent
                      data-lenis-prevent-wheel
                      className="p-4 sm:p-5 pr-3 grid sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto overscroll-contain custom-scrollbar"
                    >
                      {accounts.map((client) => (
                        <div
                          key={client}
                          className="bg-white border border-slate-200/90 hover:border-[#084c61]/60 rounded-lg px-3 py-2.5 flex items-center gap-2.5 transition-colors"
                        >
                          <div className="w-7 h-7 rounded bg-slate-50 border border-slate-200/70 p-1 flex items-center justify-center shrink-0">
                            <img
                              src={getGovEmblem(client, spot.category)}
                              alt={`${client} emblem`}
                              loading="lazy"
                              decoding="async"
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                          <span className="text-xs font-semibold text-slate-800 leading-snug">
                            {client}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Corporate & Trust Clients with Real Official Logos */}
          <div className="pt-10 border-t border-slate-200 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold mb-1.5">
                  Enterprise, Industrial &amp; CSR Partners
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Corporate &amp; Trust Clients
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-600">
                {PRIVATE_CLIENTS.length} Private &amp; PSU Accounts
              </span>
            </div>

            <div ref={corpGridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PRIVATE_CLIENTS.map((corp) => (
                <div
                  key={corp.name}
                  onPointerMove={handleSpotlightMove}
                  className="corp-card spotlight-card bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-[#084c61]/60 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4"
                >
                  <BrandLogo name={corp.name} logo={corp.logo} darkBg={corp.darkBg} />
                  <div className="border-t border-slate-200/80 pt-3">
                    <div className="text-sm font-bold text-slate-900">{corp.name}</div>
                    <div className="text-xs text-slate-600 font-medium mt-0.5">{corp.sector}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Group of Companies */}
      <section id="group" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
                Sister Enterprises &amp; Regional Entities
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Group of Companies ({GROUP_COMPANIES.length} Registered Entities)
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Seven sister procurement entities operating across Gujarat and Maharashtra with
              dedicated ministry alignments.
            </p>
          </div>

          <div ref={groupGridRef} className="grid md:grid-cols-2 gap-4">
            {GROUP_COMPANIES.map((company, index) => (
              <article
                key={company.name}
                onPointerMove={handleSpotlightMove}
                className="group-entity spotlight-card rounded-xl border border-slate-200 bg-white hover:border-[#084c61]/60 p-5 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900">
                    <span className="font-mono text-xs text-[#c81e3a] mr-2">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {company.name}
                  </h3>
                  <div className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#084c61]/10 text-[#084c61]">
                    {company.ministry}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-2 pt-2.5 border-t border-slate-100">
                  <MapPinIcon className="w-3.5 h-3.5 text-[#084c61] shrink-0 mt-0.5" />
                  <span>{company.address}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
