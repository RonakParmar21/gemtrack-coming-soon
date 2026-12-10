import { useState } from 'react';

interface BrandLogoProps {
  name: string;
  logo?: string;
  darkBg?: boolean;
  monogram?: string;
  accent?: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({
  name,
  logo,
  darkBg = false,
  monogram,
  accent = '#084c61',
  size = 'md',
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials =
    monogram ||
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

  const heightClass = size === 'sm' ? 'h-9' : 'h-12';

  if (logo && !imgFailed) {
    return (
      <div
        className={`${heightClass} w-full rounded-md flex items-center justify-center px-3 py-1.5 transition-colors ${
          darkBg ? 'bg-[#0b2230] border border-[#14394e]' : 'bg-white border border-slate-100'
        }`}
      >
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          draggable={false}
          onError={() => setImgFailed(true)}
          className="max-h-full max-w-full object-contain select-none"
        />
      </div>
    );
  }

  // Crisp bespoke vector emblem fallback for local/niche partners without public SVG assets
  return (
    <div
      className={`${heightClass} w-full rounded-md flex items-center justify-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200/80`}
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 shrink-0"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="7" fill={accent} />
        <path
          d="M6 25 L26 7"
          stroke="white"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
        <text
          x="16"
          y="20"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="-0.03em"
        >
          {initials.slice(0, 3)}
        </text>
      </svg>
      <span className="text-xs font-extrabold tracking-tight text-slate-800 truncate">
        {name}
      </span>
    </div>
  );
}
