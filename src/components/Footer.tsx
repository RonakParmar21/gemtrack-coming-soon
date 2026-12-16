import { COMPANY_INFO, NAV_LINKS } from '../data/gemtrackData';
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  XSocialIcon,
} from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (path: string) => void;
}

function getSocialIcon(id: string) {
  switch (id) {
    case 'facebook':
      return <FacebookIcon className="w-4 h-4" />;
    case 'instagram':
      return <InstagramIcon className="w-4 h-4" />;
    case 'x':
      return <XSocialIcon className="w-4 h-4" />;
    default:
      return <GitHubIcon className="w-4 h-4" />;
  }
}

export function Footer({ onNavigate }: FooterProps) {
  const handleSectionOrRoute = (href: string) => {
    if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
      onNavigate('/');
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    }
  };

  return (
    <footer className="bg-[#f8f8f6] text-slate-700 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Column 1: Logo + Company Text + Social Icons (href="#") */}
        <div className="md:col-span-5 space-y-4">
          <a
            href="#home"
            onClick={(e) => {
              if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="inline-block bg-white p-2.5 rounded-lg border border-slate-200"
          >
            <img
              src="/full-logo.png"
              alt={COMPANY_INFO.name}
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </a>

          <p className="text-sm text-slate-600 leading-relaxed max-w-md">
            {COMPANY_INFO.footerSummary}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {COMPANY_INFO.certifications.map((cert) => (
              <span
                key={cert}
                className="text-[11px] font-semibold px-2.5 py-1 rounded bg-white text-slate-700 border border-slate-200"
              >
                {cert}
              </span>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2 pt-2">
            {COMPANY_INFO.socialLinks.map((soc) => {
              const isExternal = soc.href.startsWith('http');
              return (
                <a
                  key={soc.id}
                  href={soc.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={soc.label}
                  title={soc.label}
                  className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#084c61] hover:border-[#084c61] text-slate-700 hover:text-white flex items-center justify-center transition-colors"
                >
                  {getSocialIcon(soc.id)}
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: Quick Navigation & Legal */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
            Quick Navigation
          </h4>
          <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-sm">
            {[
              ...NAV_LINKS,
              { label: 'Healthcare Divisions', href: '#healthcare' },
              { label: 'Clients & Group', href: '#clients' },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => handleSectionOrRoute(link.href)}
                  className="text-slate-600 hover:text-[#084c61] transition-colors font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-slate-200 space-y-1.5 text-xs">
            <div>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="text-slate-600 hover:text-[#084c61] font-semibold"
              >
                Privacy Policy
              </a>
            </div>
            <div>
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms-and-conditions');
                }}
                className="text-slate-600 hover:text-[#084c61] font-semibold"
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>

        {/* Column 3: Head Office & Corporate Office Location (Junagadh Only) */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
            Head Office &amp; Corporate Office
          </h4>
          <div className="text-sm font-bold text-slate-900">{COMPANY_INFO.headOffice.title}</div>
          <p className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
            <MapPinIcon className="w-4 h-4 text-[#084c61] shrink-0 mt-0.5" />
            <span>{COMPANY_INFO.headOffice.address}</span>
          </p>

          <div className="pt-1 space-y-1.5 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-3.5 h-3.5 text-[#084c61] shrink-0" />
              <a
                href={`tel:${COMPANY_INFO.phones[0].number.replace(/\s+/g, '')}`}
                className="hover:text-[#084c61] font-medium tabular-nums"
              >
                {COMPANY_INFO.phones[0].number}
              </a>
              <span className="text-slate-400">|</span>
              <a
                href={`tel:${COMPANY_INFO.phones[4].number.replace(/\s+/g, '')}`}
                className="hover:text-[#084c61] font-medium tabular-nums"
              >
                {COMPANY_INFO.phones[4].number}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <MailIcon className="w-3.5 h-3.5 text-[#084c61] shrink-0" />
              <a
                href={`mailto:${COMPANY_INFO.emails[1].address}`}
                className="hover:text-[#084c61] font-medium"
              >
                {COMPANY_INFO.emails[1].address}
              </a>
              <span className="text-slate-400">|</span>
              <a
                href={`mailto:${COMPANY_INFO.emails[0].address}`}
                className="hover:text-[#084c61] font-medium"
              >
                {COMPANY_INFO.emails[0].address}
              </a>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-600">
            <strong className="text-slate-800">Also Available In (Our Presence):</strong>{' '}
            {COMPANY_INFO.availableCities.join(' • ')}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#0d141a] text-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span>
            © {CURRENT_YEAR} {COMPANY_INFO.name}. All Rights Reserved.
          </span>
          <span className="text-cyan-200">
            {COMPANY_INFO.motto} • {COMPANY_INFO.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
