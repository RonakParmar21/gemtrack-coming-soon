import { useState } from 'react';
import { getStoredConsent, saveConsent } from '../utils/analytics';
import { ShieldIcon } from './Icons';

interface CookieBannerProps {
  onNavigate: (path: string) => void;
}

export function CookieBanner({ onNavigate }: CookieBannerProps) {
  const [visible, setVisible] = useState(() => getStoredConsent() === null);

  if (!visible) return null;

  const handleChoice = (choice: 'accepted' | 'essential') => {
    saveConsent(choice);
    setVisible(false);
  };

  return (
    <aside
      role="region"
      aria-label="Cookie consent notice"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-md p-5 shadow-2xl shadow-slate-900/20 animate-panel-in"
    >
      <div className="flex items-start gap-3">
        <span className="w-8 h-8 rounded-lg bg-[#084c61]/10 text-[#084c61] flex items-center justify-center shrink-0 mt-0.5">
          <ShieldIcon className="w-4 h-4" />
        </span>
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900">Cookie &amp; Privacy Preferences</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            We use essential browser storage for site preferences and optional privacy-friendly
            analytics. Read our{' '}
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="font-semibold text-[#084c61] underline hover:text-[#c81e3a]"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="px-3.5 py-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="px-4 py-2 rounded-full bg-[#084c61] hover:bg-[#c81e3a] text-white text-xs font-semibold transition-colors"
        >
          Accept All
        </button>
      </div>
    </aside>
  );
}
