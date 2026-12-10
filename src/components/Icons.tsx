import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m15 18-6-6 6-6" />
    </IconBase>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m9 18 6-6-6-6" />
    </IconBase>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </IconBase>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </IconBase>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </IconBase>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </IconBase>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </IconBase>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </IconBase>
  );
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </IconBase>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </IconBase>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </IconBase>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </IconBase>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
    </IconBase>
  );
}

export function BuildingIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01" />
      <path d="M16 6h.01" />
      <path d="M12 6h.01" />
      <path d="M12 10h.01" />
      <path d="M12 14h.01" />
      <path d="M16 10h.01" />
      <path d="M16 14h.01" />
      <path d="M8 10h.01" />
      <path d="M8 14h.01" />
    </IconBase>
  );
}

export function WrenchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </IconBase>
  );
}

export function FileCheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="m9 15 2 2 4-4" />
    </IconBase>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </IconBase>
  );
}

export function DivisionIcon({ code, className = 'w-5 h-5' }: { code: string; className?: string }) {
  switch (code) {
    case 'MED-01':
      return (
        <IconBase className={className}>
          <path d="M2 8v10" />
          <path d="M22 12v6" />
          <path d="M2 14h20" />
          <path d="M6 14v-3a2 2 0 0 1 2-2h6l4 2v3" />
        </IconBase>
      );
    case 'MED-02':
      return (
        <IconBase className={className}>
          <path d="M4 12h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6Z" />
          <path d="M6 12V8a6 6 0 0 1 12 0v4" />
          <path d="M9 16h6" />
        </IconBase>
      );
    case 'MED-03':
      return (
        <IconBase className={className}>
          <path d="M7 4a4 4 0 0 1 5 1 4 4 0 0 1 5-1c2 1 3 3 2 6-1 3-2 9-3 10-.7 0-1.6-3-2.5-5h-3C9.6 17 8.7 20 8 20c-1-1-2-7-3-10-1-3 0-5 2-6Z" />
        </IconBase>
      );
    case 'MED-04':
      return (
        <IconBase className={className}>
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M12 9v4" />
          <path d="M10 11h4" />
        </IconBase>
      );
    case 'MED-05':
      return (
        <IconBase className={className}>
          <rect width="18" height="13" x="3" y="4" rx="2" />
          <path d="M6 11h3l1.5-3 2 6 1.5-3H18" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </IconBase>
      );
    case 'MED-06':
      return (
        <IconBase className={className}>
          <path d="M12 2v20" />
          <path d="m17 5-5 5-5-5" />
          <path d="m17 19-5-5-5 5" />
          <path d="M2 12h20" />
          <path d="m5 7 5 5-5 5" />
          <path d="m19 7-5 5 5 5" />
        </IconBase>
      );
    case 'MED-07':
      return (
        <IconBase className={className}>
          <path d="M9 3h6" />
          <path d="M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3" />
          <path d="M7.5 14h9" />
        </IconBase>
      );
    case 'MED-08':
      return (
        <IconBase className={className}>
          <rect width="18" height="14" x="3" y="5" rx="2" />
          <circle cx="10" cy="12" r="3" />
          <path d="M17 9v6" />
        </IconBase>
      );
    case 'MED-09':
      return (
        <IconBase className={className}>
          <path d="m14.5 4.5 5 5L8 21H3v-5L14.5 4.5Z" />
          <path d="m12 7 5 5" />
        </IconBase>
      );
    case 'MED-10':
      return (
        <IconBase className={className}>
          <path d="M12 3c-3.5 4.5-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-2.5-6.5-6-11Z" />
          <path d="M12 11v5" />
          <path d="M9.5 13.5h5" />
        </IconBase>
      );
    case 'MED-11':
      return (
        <IconBase className={className}>
          <path d="M4 6h16" />
          <path d="M12 6v4" />
          <path d="M7 10h10l-1.5 3h-7L7 10Z" />
          <path d="M5 18h14" />
          <path d="M8 18v2" />
          <path d="M16 18v2" />
        </IconBase>
      );
    default:
      return (
        <IconBase className={className}>
          <path d="m18 2 4 4" />
          <path d="m17 7 3-3" />
          <path d="M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5" />
          <path d="m9 11 4 4" />
          <path d="m5 19-3 3" />
        </IconBase>
      );
  }
}
