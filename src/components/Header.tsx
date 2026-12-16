import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  COMPANY_INFO,
  INDUSTRIES_NAV_LIST,
  NAV_LINKS,
  SERVICES_NAV_TREE,
  WORK_SHOWCASE_ITEMS,
  type IndustryMenuItem,
} from '../data/gemtrackData';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  BuildingIcon,
  ChevronDownIcon,
  CloseIcon,
  CloudIcon,
  CodeIcon,
  CpuIcon,
  DropletIcon,
  FactoryIcon,
  GraduationCapIcon,
  HeartPulseIcon,
  LandmarkIcon,
  LeafIcon,
  MenuIcon,
  PaletteIcon,
  ScaleIcon,
  ShieldIcon,
  ShoppingBagIcon,
  SmartphoneIcon,
  TruckIcon,
  ZapIcon,
} from './Icons';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onSelectTopic?: (topic: string) => void;
}

type MegaMenuType = 'services' | 'work' | 'industries' | null;

function getServiceCategoryIcon(id: string) {
  switch (id) {
    case 'web':
      return <CodeIcon className="w-4 h-4" />;
    case 'software':
      return <CpuIcon className="w-4 h-4" />;
    case 'mobile':
      return <SmartphoneIcon className="w-4 h-4" />;
    case 'cloud':
      return <CloudIcon className="w-4 h-4" />;
    case 'design':
      return <PaletteIcon className="w-4 h-4" />;
    default:
      return <ZapIcon className="w-4 h-4" />;
  }
}

function getIndustryIcon(icon: IndustryMenuItem['icon']) {
  switch (icon) {
    case 'heart':
      return <HeartPulseIcon className="w-4 h-4" />;
    case 'landmark':
      return <LandmarkIcon className="w-4 h-4" />;
    case 'shield':
      return <ShieldIcon className="w-4 h-4" />;
    case 'briefcase':
      return <BriefcaseIcon className="w-4 h-4" />;
    case 'factory':
      return <FactoryIcon className="w-4 h-4" />;
    case 'bag':
      return <ShoppingBagIcon className="w-4 h-4" />;
    case 'edu':
      return <GraduationCapIcon className="w-4 h-4" />;
    case 'zap':
      return <ZapIcon className="w-4 h-4" />;
    case 'truck':
      return <TruckIcon className="w-4 h-4" />;
    case 'code':
      return <CodeIcon className="w-4 h-4" />;
    case 'leaf':
      return <LeafIcon className="w-4 h-4" />;
    case 'building':
      return <BuildingIcon className="w-4 h-4" />;
    case 'droplet':
      return <DropletIcon className="w-4 h-4" />;
    case 'scale':
      return <ScaleIcon className="w-4 h-4" />;
  }
}

export function Header({ currentPath, onNavigate, onSelectTopic }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuType>('services');
  const [mobileServiceCatId, setMobileServiceCatId] = useState<string>(SERVICES_NAV_TREE[0].id);

  const [openMenu, setOpenMenu] = useState<MegaMenuType>(null);
  const [activeServiceCatId, setActiveServiceCatId] = useState<string>(SERVICES_NAV_TREE[0].id);

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('#home');

  const closeTimerRef = useRef<number | null>(null);
  const headerShellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min((y / maxScroll) * 100, 100) : 0);

      const sections = NAV_LINKS.map((l) => document.querySelector(l.href) as HTMLElement | null);
      let current = '#home';
      const offset = y + 160;
      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= offset) {
          current = NAV_LINKS[i].href;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [currentPath]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    const onDocClick = (e: MouseEvent) => {
      if (
        openMenu &&
        headerShellRef.current &&
        !headerShellRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onDocClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onDocClick);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [openMenu]);

  const triggerOpenMenu = (menu: Exclude<MegaMenuType, null>) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(menu);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const scrollToTarget = (href: string, topicValue?: string) => {
    setMobileOpen(false);
    setOpenMenu(null);
    if (topicValue && onSelectTopic) {
      onSelectTopic(topicValue);
    }

    if (currentPath !== '/' && currentPath !== '/index.html') {
      onNavigate('/');
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeCategory =
    SERVICES_NAV_TREE.find((cat) => cat.id === activeServiceCatId) ?? SERVICES_NAV_TREE[0];

  return (
    <header
      ref={headerShellRef}
      onMouseLeave={scheduleCloseMenu}
      className={`sticky top-0 z-40 h-[84px] transition-colors duration-300 ${
        scrolled
          ? 'bg-[#f8f8f6]/90 backdrop-blur-md border-b border-slate-200/70'
          : 'bg-[#f8f8f6]/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[82px] flex items-center justify-between gap-4 relative">
        {/* Left Logo */}
        <a
          href="#home"
          onClick={(e) => {
            if (currentPath !== '/' && currentPath !== '/index.html') {
              e.preventDefault();
              onNavigate('/');
            } else {
              e.preventDefault();
              scrollToTarget('#home');
            }
          }}
          className="flex items-center shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#084c61]"
        >
          <img
            src="/full-logo.png"
            alt={COMPANY_INFO.name}
            className="hidden sm:block h-11 md:h-12 w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
          />
          <img
            src="/half-logo.png"
            alt={COMPANY_INFO.shortName}
            className="sm:hidden h-10 w-auto object-contain"
          />
        </a>

        {/* Center Floating Pill Navbar (Inspired by Reference Layout) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-white/95 border border-slate-200/90 px-2 py-1.5 shadow-[0_8px_28px_-12px_rgba(13,20,26,0.12)]"
        >
          {NAV_LINKS.map((link) => {
            const hasMenu = 'menu' in link ? link.menu : null;
            const isMenuOpen = hasMenu && openMenu === hasMenu;
            const isActive = currentPath === '/' && activeId === link.href;
            const isContactPill = 'isContactPill' in link && link.isContactPill;

            if (hasMenu) {
              return (
                <button
                  key={link.label}
                  type="button"
                  onMouseEnter={() => triggerOpenMenu(hasMenu)}
                  onFocus={() => triggerOpenMenu(hasMenu)}
                  onClick={() => setOpenMenu((prev) => (prev === hasMenu ? null : hasMenu))}
                  aria-expanded={Boolean(isMenuOpen)}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold tracking-tight transition-all duration-200 ${
                    isMenuOpen
                      ? 'bg-[#eef1f3] text-[#0d141a]'
                      : isActive
                        ? 'text-[#084c61]'
                        : 'text-slate-600 hover:text-[#0d141a] hover:bg-slate-100/70'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronDownIcon
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isMenuOpen ? 'rotate-180 text-[#084c61]' : ''
                    }`}
                  />
                </button>
              );
            }

            if (isContactPill) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => setOpenMenu(null)}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget(link.href);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#188fa7]/55 bg-[#f4fbfc] hover:border-[#084c61] hover:bg-white text-[13px] font-semibold text-[#0d141a] transition-all duration-200 shadow-[0_2px_10px_-4px_rgba(8,76,97,0.25)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#188fa7]" aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(link.href);
                }}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold tracking-tight transition-colors ${
                  isActive
                    ? 'text-[#084c61] bg-[#084c61]/5'
                    : 'text-slate-600 hover:text-[#0d141a] hover:bg-slate-100/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Primary Dark CTA Pill ("Let's talk ->") + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#contact');
            }}
            className="group hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#0d141a] hover:bg-[#084c61] text-white text-xs sm:text-[13px] font-semibold pl-5 pr-2 py-2 transition-colors duration-200 shadow-sm"
          >
            <span>Let&apos;s talk</span>
            <span className="w-7 h-7 rounded-full bg-white/15 group-hover:bg-white group-hover:text-[#084c61] flex items-center justify-center transition-colors">
              <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-full border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors"
          >
            {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>

        {/* FLOATING MEGA MENUS (Desktop — Services / Work / Industries matching uploaded references) */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: 10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => triggerOpenMenu(openMenu)}
              onMouseLeave={scheduleCloseMenu}
              className="hidden lg:block absolute inset-x-4 xl:inset-x-6 top-[78px] pt-2 z-50"
            >
              <div className="rounded-[28px] bg-white border border-slate-200/90 shadow-[0_24px_60px_-18px_rgba(13,20,26,0.18)] p-5 overflow-hidden">
                {/* 1. SERVICES 3-COLUMN MEGA MENU */}
                {openMenu === 'services' && (
                  <div className="grid grid-cols-12 gap-5 items-stretch">
                    {/* Left Category Rail */}
                    <div className="col-span-3 space-y-1 border-r border-slate-100 pr-3">
                      {SERVICES_NAV_TREE.map((cat) => {
                        const selected = cat.id === activeCategory.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseEnter={() => setActiveServiceCatId(cat.id)}
                            onFocus={() => setActiveServiceCatId(cat.id)}
                            onClick={() => scrollToTarget(cat.href, cat.label)}
                            className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-all duration-150 ${
                              selected
                                ? 'bg-[#f4f7f8] text-[#0d141a]'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-[#0d141a]'
                            }`}
                          >
                            <span
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                selected
                                  ? 'bg-[#084c61] text-white'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {getServiceCategoryIcon(cat.id)}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">{cat.label}</div>
                              <div className="text-[11px] text-slate-500 truncate">
                                {cat.tagline}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Center Sub-Dropdown Technology Grid */}
                    <div className="col-span-6 flex flex-col justify-between px-1">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                          <h3 className="text-base font-extrabold text-[#0d141a] tracking-tight">
                            {activeCategory.label}
                          </h3>
                          <button
                            type="button"
                            onClick={() =>
                              scrollToTarget(activeCategory.href, activeCategory.label)
                            }
                            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#084c61] hover:text-[#c81e3a] transition-colors"
                          >
                            <span>{activeCategory.label}</span>
                            <ArrowRightIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {activeCategory.items.map((sub) => (
                            <button
                              key={sub.name}
                              type="button"
                              onClick={() => scrollToTarget(sub.targetSection, sub.topicValue)}
                              className="group text-left rounded-xl border border-slate-200/80 hover:border-[#084c61]/55 hover:bg-[#f8fbfc] p-3.5 transition-all duration-150 flex items-start gap-3"
                            >
                              <span className="w-8 h-8 rounded-lg bg-[#eef6f8] text-[#084c61] group-hover:bg-[#084c61] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                                <CodeIcon className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-[#0d141a] group-hover:text-[#084c61] truncate">
                                  {sub.name}
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-snug">
                                  {sub.detail}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Dark Ink Expert Promo Card */}
                    <div className="col-span-3">
                      <div className="relative h-full rounded-2xl bg-[#0d141a] text-white p-6 flex flex-col justify-between overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-[#188fa7]/35 blur-2xl pointer-events-none"
                        />
                        <div className="space-y-2.5 relative z-10">
                          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-slate-400">
                            Speak With An Expert
                          </div>
                          <h4 className="text-xl font-extrabold tracking-tight leading-snug">
                            Not sure what you need?
                          </h4>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            Talk with our technical consultants to map your software stack,
                            platforms, or GeM deployment roadmap.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => scrollToTarget('#contact', 'Custom Consultation')}
                          className="relative z-10 mt-6 inline-flex items-center justify-between gap-2 rounded-full bg-white hover:bg-slate-100 text-[#0d141a] text-xs font-bold pl-5 pr-2 py-2 transition-colors self-start"
                        >
                          <span>CONTACT</span>
                          <span className="w-6 h-6 rounded-full bg-[#0d141a] text-white flex items-center justify-center">
                            <ArrowRightIcon className="w-3 h-3" />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. WORK MEGA MENU (Left Summary + 3 Live Deployed Showcase Links) */}
                {openMenu === 'work' && (
                  <div className="grid grid-cols-12 gap-6 items-stretch">
                    <div className="col-span-3 flex flex-col justify-between pr-3 border-r border-slate-100">
                      <div className="space-y-3">
                        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#084c61] font-semibold">
                          Selected Work
                        </div>
                        <h3 className="text-2xl font-extrabold text-[#0d141a] tracking-tight">
                          Live Portfolio
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Production web and expense platforms alongside pre-release testing builds.
                        </p>

                        <div className="rounded-xl border border-slate-200 bg-[#f8f8f6] px-4 py-3 flex items-center gap-3">
                          <span className="font-mono text-2xl font-extrabold text-[#084c61] tabular-nums">
                            03
                          </span>
                          <span className="text-[11px] text-slate-600 leading-tight">
                            2 live production portals &amp; 1 pre-launch testing build
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3 pt-4">
                        <button
                          type="button"
                          onClick={() => scrollToTarget('#products')}
                          className="w-full inline-flex items-center justify-between rounded-full bg-[#0d141a] hover:bg-[#084c61] text-white text-xs font-bold pl-5 pr-2 py-2 transition-colors cursor-pointer"
                        >
                          <span>VIEW PORTFOLIO</span>
                          <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                            <ArrowRightIcon className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="col-span-9 grid grid-cols-3 gap-4">
                      {WORK_SHOWCASE_ITEMS.map((item) => {
                        const isTesting = item.environment === 'testing';
                        return (
                          <a
                            key={item.id}
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpenMenu(null)}
                            className="group text-left rounded-2xl border border-slate-200/80 hover:border-[#084c61]/55 bg-[#f8f8f6] hover:bg-white p-2.5 transition-all duration-200 flex flex-col justify-between gap-2.5 hover:-translate-y-1 hover:shadow-md"
                          >
                            <div className="space-y-2">
                              <div className="px-2 py-1 rounded-lg bg-white border border-slate-200/70 flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] text-slate-500 truncate">
                                  {item.domainLabel}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-wider shrink-0 ${
                                    isTesting ? 'text-amber-700' : 'text-[#084c61]'
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      isTesting ? 'bg-[#d97724]' : 'bg-[#084c61]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  {isTesting ? 'Testing' : 'Live'}
                                </span>
                              </div>
                              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60">
                                <img
                                  src={item.image}
                                  alt={item.imageAlt}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                />
                              </div>
                            </div>

                            <div className="px-1 pb-0.5 flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <div className="text-xs font-extrabold text-[#0d141a] group-hover:text-[#084c61] truncate">
                                  {item.title}
                                </div>
                                <div className="text-[11px] text-slate-500 truncate">
                                  {item.subtitle}
                                </div>
                              </div>
                              <span className="w-7 h-7 rounded-full border border-slate-200 bg-white group-hover:bg-[#084c61] group-hover:border-[#084c61] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                                <ArrowUpRightIcon className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. INDUSTRIES MEGA MENU (Left Dark Card + 4x4 Grid) */}
                {openMenu === 'industries' && (
                  <div className="grid grid-cols-12 gap-6 items-stretch">
                    <div className="col-span-3">
                      <div className="relative h-full rounded-2xl bg-[#0d141a] text-white p-6 flex flex-col justify-between overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-[#188fa7]/35 blur-2xl pointer-events-none"
                        />
                        <div className="space-y-2.5 relative z-10">
                          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#38b6cf] font-semibold">
                            Industries
                          </div>
                          <h3 className="text-2xl font-extrabold tracking-tight leading-snug">
                            Built for your market.
                          </h3>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            Websites, stores, custom ERP/CashVoucher workflows, medical equipment,
                            and GeM supply shaped around how your sector works.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => scrollToTarget('#segments')}
                          className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-100 text-[#0d141a] text-xs font-bold pl-5 pr-2 py-2 transition-colors self-start"
                        >
                          <span>ALL INDUSTRIES</span>
                          <span className="w-6 h-6 rounded-full bg-[#0d141a] text-white flex items-center justify-center">
                            <ArrowRightIcon className="w-3 h-3" />
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="col-span-9 grid grid-cols-4 gap-x-4 gap-y-3 content-center py-2">
                      {INDUSTRIES_NAV_LIST.map((ind) => (
                        <button
                          key={ind.id}
                          type="button"
                          onClick={() => scrollToTarget(ind.targetSection, ind.topicValue)}
                          className="group text-left rounded-xl px-3 py-2.5 hover:bg-[#f4f7f8] transition-colors flex items-center gap-3"
                        >
                          <span className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-[#084c61] text-slate-700 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                            {getIndustryIcon(ind.icon)}
                          </span>
                          <span className="text-xs font-semibold text-slate-800 group-hover:text-[#084c61] leading-snug">
                            {ind.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Scroll Progress */}
      <div aria-hidden="true" className="h-[2px] w-full bg-slate-200/60 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#084c61] via-[#188fa7] to-[#c81e3a] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          data-lenis-prevent
          data-lenis-prevent-wheel
          className="lg:hidden bg-white border-b border-slate-200 px-4 sm:px-6 py-4 space-y-2.5 shadow-xl max-h-[82vh] overflow-y-auto overscroll-contain animate-panel-in"
        >
          <a
            href="#portfolio"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#portfolio');
            }}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            About
          </a>

          {/* Mobile Services Accordion */}
          <div className="rounded-xl border border-slate-200/80 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion((prev) => (prev === 'services' ? null : 'services'))
              }
              className="w-full px-3.5 py-2.5 flex items-center justify-between text-sm font-bold text-slate-900 bg-slate-50"
            >
              <span>Services</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'services' ? 'rotate-180 text-[#084c61]' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'services' && (
              <div className="p-2 space-y-1.5 bg-white">
                {SERVICES_NAV_TREE.map((cat) => {
                  const open = mobileServiceCatId === cat.id;
                  return (
                    <div key={cat.id} className="border border-slate-100 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setMobileServiceCatId(open ? '' : cat.id)}
                        className="w-full px-2.5 py-2 flex items-center justify-between text-xs font-bold text-slate-800"
                      >
                        <span>{cat.label}</span>
                        <ChevronDownIcon
                          className={`w-3.5 h-3.5 transition-transform ${
                            open ? 'rotate-180 text-[#c81e3a]' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="px-2.5 pb-2 grid gap-1">
                          {cat.items.map((sub) => (
                            <button
                              key={sub.name}
                              type="button"
                              onClick={() => scrollToTarget(sub.targetSection, sub.topicValue)}
                              className="text-left px-2.5 py-1.5 rounded bg-slate-50 text-xs font-semibold text-slate-700 flex items-center justify-between"
                            >
                              <span>{sub.name}</span>
                              <ArrowUpRightIcon className="w-3 h-3 text-[#084c61]" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Work Accordion */}
          <div className="rounded-xl border border-slate-200/80 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileAccordion((prev) => (prev === 'work' ? null : 'work'))}
              className="w-full px-3.5 py-2.5 flex items-center justify-between text-sm font-bold text-slate-900 bg-slate-50"
            >
              <span>Work</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'work' ? 'rotate-180 text-[#084c61]' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'work' && (
              <div className="p-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white">
                {WORK_SHOWCASE_ITEMS.map((item) => {
                  const isTesting = item.environment === 'testing';
                  return (
                    <a
                      key={item.id}
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="text-left rounded-lg border border-slate-200 p-2.5 bg-slate-50 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {item.title}
                          </span>
                          {isTesting && (
                            <span className="font-mono text-[9px] uppercase text-amber-700 font-semibold">
                              Testing
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-[10px] text-[#084c61] truncate">
                          {item.domainLabel}
                        </div>
                      </div>
                      <ArrowUpRightIcon className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Industries Accordion */}
          <div className="rounded-xl border border-slate-200/80 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion((prev) => (prev === 'industries' ? null : 'industries'))
              }
              className="w-full px-3.5 py-2.5 flex items-center justify-between text-sm font-bold text-slate-900 bg-slate-50"
            >
              <span>Industries</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'industries' ? 'rotate-180 text-[#084c61]' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'industries' && (
              <div className="p-2.5 grid grid-cols-2 gap-1.5 bg-white">
                {INDUSTRIES_NAV_LIST.map((ind) => (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => scrollToTarget(ind.targetSection, ind.topicValue)}
                    className="text-left px-2.5 py-2 rounded-md bg-slate-50 text-xs font-semibold text-slate-800 truncate"
                  >
                    {ind.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#technologies"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#technologies');
            }}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Tech Stack
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#contact');
            }}
            className="block w-full text-center px-4 py-3 rounded-full bg-[#0d141a] text-white text-sm font-bold"
          >
            Let&apos;s talk →
          </a>
        </div>
      )}
    </header>
  );
}
