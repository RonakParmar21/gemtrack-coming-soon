import gsap from 'gsap';
import type React from 'react';
import { useLayoutEffect, useRef } from 'react';

interface TechVisualMeta {
  color: string;
  renderIcon: (active: boolean) => React.ReactNode;
}

function glyph(color: string, active: boolean, children: React.ReactNode, filled = false) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? (active ? color : '#64748b') : 'none'}
      stroke={filled ? 'none' : active ? color : '#64748b'}
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-5 h-5 transition-colors duration-300"
    >
      {children}
    </svg>
  );
}

const TECH_META: Record<string, TechVisualMeta> = {
  React: {
    color: '#087EA4',
    renderIcon: (active) =>
      glyph(
        '#087EA4',
        active,
        <>
          <circle cx="12" cy="12" r="2" fill={active ? '#087EA4' : '#64748b'} stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </>
      ),
  },
  TypeScript: {
    color: '#2563EB',
    renderIcon: (active) => (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 transition-colors duration-300">
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="3.5"
          fill={active ? '#2563EB' : '#e2e8f0'}
          className="transition-colors duration-300"
        />
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fill={active ? '#ffffff' : '#475569'}
        >
          TS
        </text>
      </svg>
    ),
  },
  'Next.js': {
    color: '#0d141a',
    renderIcon: (active) =>
      glyph(
        '#0d141a',
        active,
        <>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 15.5V8.5l6.8 8.3" />
          <path d="M15 8.5v4.2" />
        </>
      ),
  },
  'Node.js': {
    color: '#2B7A2B',
    renderIcon: (active) =>
      glyph(
        '#2B7A2B',
        active,
        <>
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2Z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </>
      ),
  },
  'E-Commerce': {
    color: '#c81e3a',
    renderIcon: (active) =>
      glyph(
        '#c81e3a',
        active,
        <>
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </>
      ),
  },
  SEO: {
    color: '#084c61',
    renderIcon: (active) =>
      glyph(
        '#084c61',
        active,
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m20 20-4.3-4.3" />
          <path d="M7.5 12l2-2 1.5 1.5 2.5-3" />
        </>
      ),
  },
  Java: {
    color: '#C92526',
    renderIcon: (active) =>
      glyph(
        '#C92526',
        active,
        <>
          <path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4Z" />
          <path d="M16 11h2a2 2 0 0 1 0 4h-2" />
          <path d="M8.5 3.5c0 1.5 1.5 1.8 1.5 3.2" />
          <path d="M12.5 3c0 1.5 1.5 1.8 1.5 3.2" />
          <path d="M4 21h14" />
        </>
      ),
  },
  'Spring Boot': {
    color: '#4D8A24',
    renderIcon: (active) =>
      glyph(
        '#4D8A24',
        active,
        <>
          <path d="M12 2.8 20 7.3v9.4L12 21.2 4 16.7V7.3Z" />
          <path d="M12 8.5v7" />
          <path d="M8.5 11.5a3.5 3.5 0 1 0 7 0" />
        </>
      ),
  },
  Python: {
    color: '#2B5B84',
    renderIcon: (active) =>
      glyph(
        '#2B5B84',
        active,
        <>
          <path d="M12 3H8.5A2.5 2.5 0 0 0 6 5.5V8h7.5" />
          <path d="M12 21h3.5a2.5 2.5 0 0 0 2.5-2.5V16h-7.5" />
          <rect x="4" y="8" width="16" height="8" rx="3" />
          <circle cx="9" cy="5.5" r=".7" fill={active ? '#2B5B84' : '#64748b'} stroke="none" />
          <circle cx="15" cy="18.5" r=".7" fill={active ? '#2B5B84' : '#64748b'} stroke="none" />
        </>
      ),
  },
  FastAPI: {
    color: '#00796B',
    renderIcon: (active) =>
      glyph(
        '#00796B',
        active,
        <>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M13 6.5 8.5 13h3.5l-1 4.5 4.5-6.5H12l1-4.5Z" />
        </>
      ),
  },
  DRF: {
    color: '#A30000',
    renderIcon: (active) =>
      glyph(
        '#A30000',
        active,
        <>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M7.5 15V9h2a3 3 0 0 1 0 6h-2Z" />
          <path d="M14.5 15v-6h2.2a1.7 1.7 0 0 1 0 3.4h-2.2" />
          <path d="M16.2 12.4 17.5 15" />
        </>
      ),
  },
  Django: {
    color: '#0C4B33',
    renderIcon: (active) => (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 transition-colors duration-300">
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="4"
          fill={active ? '#0C4B33' : '#e2e8f0'}
          className="transition-colors duration-300"
        />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fill={active ? '#ffffff' : '#475569'}
        >
          dj
        </text>
      </svg>
    ),
  },
  '.NET': {
    color: '#512BD4',
    renderIcon: (active) => (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 transition-colors duration-300">
        <rect
          x="2"
          y="3.5"
          width="20"
          height="17"
          rx="3.5"
          fill={active ? '#512BD4' : '#e2e8f0'}
          className="transition-colors duration-300"
        />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fontSize="7.2"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fill={active ? '#ffffff' : '#475569'}
        >
          .NET
        </text>
      </svg>
    ),
  },
  'CRM Systems': {
    color: '#084c61',
    renderIcon: (active) =>
      glyph(
        '#084c61',
        active,
        <>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
          <path d="M16 11h5" />
          <path d="M18.5 8.5v5" />
        </>
      ),
  },
  Kotlin: {
    color: '#6D38EB',
    renderIcon: (active) =>
      glyph(
        '#6D38EB',
        active,
        <polygon points="3.5,3.5 20.5,3.5 12,12 20.5,20.5 3.5,20.5" />,
        true
      ),
  },
  Dart: {
    color: '#0166AC',
    renderIcon: (active) =>
      glyph(
        '#0166AC',
        active,
        <>
          <path d="m6 6 8-3 7 7v7l-5 4H7l-4-4V9l3-3Z" />
          <path d="m6 6 11 11" />
        </>
      ),
  },
  'Offline Field Sync': {
    color: '#084c61',
    renderIcon: (active) =>
      glyph(
        '#084c61',
        active,
        <>
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </>
      ),
  },
  'Mobile APIs': {
    color: '#c81e3a',
    renderIcon: (active) =>
      glyph(
        '#c81e3a',
        active,
        <>
          <rect width="12" height="18" x="6" y="3" rx="2" />
          <path d="M10 10h4" />
          <path d="M12 8v4" />
          <path d="M12 17h.01" />
        </>
      ),
  },
  PostgreSQL: {
    color: '#295782',
    renderIcon: (active) =>
      glyph(
        '#295782',
        active,
        <>
          <ellipse cx="12" cy="5.5" rx="8" ry="3" />
          <path d="M4 5.5v13c0 1.65 3.58 3 8 3s8-1.35 8-3v-13" />
          <path d="M4 12c0 1.65 3.58 3 8 3s8-1.35 8-3" />
        </>
      ),
  },
  MySQL: {
    color: '#00657D',
    renderIcon: (active) =>
      glyph(
        '#00657D',
        active,
        <>
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
          <path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" />
          <path d="M8.5 11.5v3.5l3.5-2 3.5 2v-3.5" />
        </>
      ),
  },
  MongoDB: {
    color: '#2E8537',
    renderIcon: (active) =>
      glyph(
        '#2E8537',
        active,
        <>
          <path d="M12 2.5c3.5 4.2 5.5 7.4 5.5 11.2a5.5 5.5 0 0 1-11 0c0-3.8 2-7 5.5-11.2Z" />
          <path d="M12 8v13.5" />
        </>
      ),
  },
  Supabase: {
    color: '#058258',
    renderIcon: (active) =>
      glyph(
        '#058258',
        active,
        <path d="M13 2 4 14h7l-1 8 10-12h-7l0-8Z" />,
        true
      ),
  },
  Firebase: {
    color: '#B45309',
    renderIcon: (active) =>
      glyph(
        '#B45309',
        active,
        <path d="M5.5 18 9 4l3.5 6.5L17 7l1.5 11L12 21.5Z" />
      ),
  },
  AWS: {
    color: '#C25900',
    renderIcon: (active) =>
      glyph(
        '#C25900',
        active,
        <>
          <path d="M17.5 15H8a4.5 4.5 0 0 1-.8-8.9A5.5 5.5 0 0 1 18 7.5a3.8 3.8 0 0 1-.5 7.5Z" />
          <path d="M5 18.5c4.5 2 9.5 2 14-.3" />
          <path d="m17 17.3 2 .9-.9 2" />
        </>
      ),
  },
  Azure: {
    color: '#0066B8',
    renderIcon: (active) =>
      glyph(
        '#0066B8',
        active,
        <>
          <path d="m12.5 4-8 14h5.5l2.5-4.5" />
          <path d="m11 18 5.5-9.5L21 18Z" />
        </>
      ),
  },
  'UI/UX Design': {
    color: '#7D2E78',
    renderIcon: (active) =>
      glyph(
        '#7D2E78',
        active,
        <>
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="13" width="8" height="8" rx="4" />
          <path d="M13 7h8" />
          <path d="M7 13v8" />
        </>
      ),
  },
  'Mobile App Design': {
    color: '#c81e3a',
    renderIcon: (active) =>
      glyph(
        '#c81e3a',
        active,
        <>
          <rect width="12" height="18" x="6" y="3" rx="2.5" />
          <path d="M9 8h6" />
          <path d="M9 12h4" />
        </>
      ),
  },
  'Website Design': {
    color: '#084c61',
    renderIcon: (active) =>
      glyph(
        '#084c61',
        active,
        <>
          <rect width="18" height="16" x="3" y="4" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 9v11" />
        </>
      ),
  },
  Prototyping: {
    color: '#188FA7',
    renderIcon: (active) =>
      glyph(
        '#188FA7',
        active,
        <>
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="13" width="7" height="7" rx="1.5" />
          <path d="M10 7.5h3.5a2 2 0 0 1 2 2V13" />
        </>
      ),
  },
  Wireframing: {
    color: '#334155',
    renderIcon: (active) =>
      glyph(
        '#334155',
        active,
        <>
          <rect width="18" height="16" x="3" y="4" rx="2" />
          <path d="M7 9h10" />
          <path d="M7 14h5" />
          <rect x="14" y="12.5" width="3" height="3" rx=".5" />
        </>
      ),
  },
  'Graphic Design': {
    color: '#b45309',
    renderIcon: (active) =>
      glyph(
        '#b45309',
        active,
        <>
          <path d="m12 19 7-7 3 3-7 7-3-3z" />
          <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <circle cx="11" cy="11" r="1.5" />
        </>
      ),
  },
  'AI / ML Development': {
    color: '#084c61',
    renderIcon: (active) =>
      glyph(
        '#084c61',
        active,
        <>
          <path d="M12 3v3" />
          <path d="M12 18v3" />
          <path d="m5.6 5.6 2.1 2.1" />
          <path d="m16.3 16.3 2.1 2.1" />
          <path d="M3 12h3" />
          <path d="M18 12h3" />
          <circle cx="12" cy="12" r="4" />
        </>
      ),
  },
};

export function TechLogoBadge({ name, active }: { name: string; active: boolean }) {
  const entry = TECH_META[name];
  if (entry) {
    return <>{entry.renderIcon(active)}</>;
  }
  return glyph('#084c61', active, <circle cx="12" cy="12" r="6" />);
}

interface TechTileProps {
  name: string;
  active: boolean;
  dimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}

/**
 * Dennis Snellenberg-inspired individual highlight tile:
 * - Curved liquid `.btn-fill` backdrop sweeps upward from 78% -> 0% on hover enter,
 *   and exits upward 0% -> -78% on leave using cubic-bezier(0.7, 0, 0.3, 1).
 * - Non-hovered sibling technologies gently dim so ONLY the hovered technology shines.
 * - Opposing horizontal micro-drift (`icon` & `name`) creates tactile directional balance.
 */
export function TechTile({
  name,
  active,
  dimmed,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: TechTileProps) {
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const brandColor = TECH_META[name]?.color ?? '#084c61';

  useLayoutEffect(() => {
    const fill = fillRef.current;
    if (fill) gsap.set(fill, { yPercent: 80 });
    return () => {
      if (fill) gsap.killTweensOf(fill);
    };
  }, []);

  const handleEnter = () => {
    onHoverStart();
    const fill = fillRef.current;
    if (!fill) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(fill, { yPercent: 0 });
      return;
    }
    gsap.killTweensOf(fill);
    gsap.fromTo(
      fill,
      { yPercent: 80 },
      { yPercent: 0, duration: 0.5, ease: 'power3.out' }
    );
  };

  const handleLeave = () => {
    onHoverEnd();
    const fill = fillRef.current;
    if (!fill) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(fill, { yPercent: 80 });
      return;
    }
    gsap.killTweensOf(fill);
    gsap.to(fill, {
      yPercent: -82,
      duration: 0.44,
      ease: 'power3.in',
    });
  };

  return (
    <button
      type="button"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      onClick={onSelect}
      style={{ borderColor: active ? brandColor : undefined }}
      className={`relative overflow-hidden inline-flex items-center gap-3 rounded-xl border border-slate-200/90 bg-[#f8f8f6] px-4 py-3 text-left transition-[opacity,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] ${
        dimmed ? 'opacity-40' : 'opacity-100'
      } ${active ? 'shadow-md' : ''}`}
    >
      {/* Curved Elliptical Wipe Backdrop (GSAP owns transform exclusively) */}
      <span
        ref={fillRef}
        aria-hidden="true"
        style={{ backgroundColor: brandColor }}
        className="pointer-events-none absolute -top-1/2 -left-[25%] w-[150%] h-[210%] rounded-[50%] will-change-transform"
      />

      {/* Foreground Icon + Name with subtle opposing directional glide */}
      <span
        className={`relative z-10 w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] ${
          active
            ? 'bg-white border-white/90 -translate-x-0.5 scale-105'
            : 'bg-white border-slate-200 translate-x-0'
        }`}
      >
        <TechLogoBadge name={name} active={active} />
      </span>

      <span
        className={`relative z-10 text-xs sm:text-sm font-bold tracking-tight transition-all duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] ${
          active ? 'text-white translate-x-0.5' : 'text-[#0d141a] translate-x-0'
        }`}
      >
        {name}
      </span>
    </button>
  );
}
