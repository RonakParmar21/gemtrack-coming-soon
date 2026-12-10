import { useEffect, useState } from 'react';
import { COMPANY_INFO, NAV_LINKS } from '../data/gemtrackData';
import { CloseIcon, MenuIcon } from './Icons';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('#home');

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min((y / maxScroll) * 100, 100) : 0);

      const sections = NAV_LINKS.map((l) => document.querySelector(l.href) as HTMLElement | null);
      let current = '#home';
      const offset = y + 140;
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
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    if (currentPath !== '/' && currentPath !== '/index.html') {
      onNavigate('/');
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 h-[76px] bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow duration-300 ${
        scrolled ? 'shadow-md shadow-slate-900/5' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            if (currentPath !== '/' && currentPath !== '/index.html') {
              e.preventDefault();
              onNavigate('/');
            }
          }}
          className="flex items-center shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#084c61]"
        >
          <img
            src="/full-logo.png"
            alt={COMPANY_INFO.name}
            className="hidden sm:block h-12 w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
          />
          <img
            src="/half-logo.png"
            alt={COMPANY_INFO.shortName}
            className="sm:hidden h-11 w-auto object-contain"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === '/' && activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative text-[13px] font-semibold tracking-tight py-2 transition-colors ${
                  isActive ? 'text-[#084c61]' : 'text-slate-700 hover:text-[#084c61]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-[#c81e3a] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={() => handleLinkClick('#contact')}
            className="inline-flex items-center justify-center rounded-full bg-[#084c61] hover:bg-[#c81e3a] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 shadow-xs"
          >
            Tender Inquiry
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Hairline Scroll Progress Bar */}
      <div aria-hidden="true" className="h-[2px] w-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#084c61] via-[#0b6e82] to-[#c81e3a] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white border-b border-slate-200 px-4 sm:px-6 py-4 space-y-3 shadow-lg animate-panel-in"
        >
          <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`px-3 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                  activeId === link.href
                    ? 'bg-[#084c61]/10 text-[#084c61]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2.5 border-t border-slate-100 text-xs text-slate-600 space-y-1">
            <p className="font-semibold text-[#084c61]">
              ISO 9001:2015 • ISO 13485:2016 • CE • WHO : GMP
            </p>
            <p>
              Head &amp; Corporate Office: Junagadh • Also Available In:{' '}
              {COMPANY_INFO.availableCities.join(', ')}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
