import { useRef, useState, type FormEvent } from 'react';
import {
  BUSINESS_SEGMENTS,
  COMPANY_INFO,
  HEALTHCARE_SPECIALTIES,
} from '../data/gemtrackData';
import { handleSpotlightMove, useReveal } from '../hooks/useMotion';
import { trackEvent } from '../utils/analytics';
import { AmbientCanvas } from './AmbientCanvas';
import {
  BuildingIcon,
  CheckCircleIcon,
  CopyIcon,
  FileCheckIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  WrenchIcon,
} from './Icons';

interface ContactSectionProps {
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
}

interface FormErrors {
  name?: string;
  organization?: string;
  email?: string;
  phone?: string;
  message?: string;
  spam?: string;
}

function getDeskIcon(id: string) {
  switch (id) {
    case 'hq':
      return <BuildingIcon className="w-4 h-4" />;
    case 'gem':
      return <FileCheckIcon className="w-4 h-4" />;
    case 'sales':
      return <ShieldIcon className="w-4 h-4" />;
    case 'service':
      return <WrenchIcon className="w-4 h-4" />;
    default:
      return <PhoneIcon className="w-4 h-4" />;
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ selectedTopic, onTopicChange }: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const formLoadedAtRef = useRef<number>(0);

  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  // Silent static spam protection (honeypot + submit timing guard)
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const targetEmail = COMPANY_INFO.emails[1].address;

  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedBody, setPreparedBody] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  const recordInteractionStart = () => {
    if (formLoadedAtRef.current === 0) {
      formLoadedAtRef.current = Date.now();
    }
  };

  const copyText = async (value: string, key: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedContact(key);
      window.setTimeout(() => {
        setCopiedContact((curr) => (curr === key ? null : curr));
      }, 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (honeypot.trim().length > 0) {
      next.spam = 'Automated submission blocked.';
      return next;
    }

    if (formLoadedAtRef.current > 0 && Date.now() - formLoadedAtRef.current < 1500) {
      next.spam = 'Please review your details for a moment before submitting.';
      return next;
    }

    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (organization.trim().length < 2) {
      next.organization = 'Please enter your hospital, ministry, or company name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please enter a valid official email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid 10-to-15 digit phone number.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please enter at least 15 characters describing your requirement or message.';
    }

    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    const subject = `[Gemtrack Inquiry] ${selectedTopic} — ${organization.trim()}`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Hospital / Organization: ${organization.trim()}`,
      `Email: ${email.trim()}`,
      `Contact: ${phone.trim()}`,
      `Division: ${selectedTopic}`,
      '',
      'Requirement / Message:',
      message.trim(),
    ];
    const bodyText = bodyLines.join('\n');
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;

    setPreparedBody(`To: ${targetEmail}\nSubject: ${subject}\n\n${bodyText}`);
    setPreparedMailto(mailtoUrl);
    setCopiedSummary(false);

    trackEvent('inquiry_prepared', { topic: selectedTopic });
    window.location.href = mailtoUrl;
  };

  const handleCopySummary = async () => {
    if (!preparedBody || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(preparedBody);
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      data-visible={visible}
      className="reveal-up relative py-16 sm:py-24 bg-[#041d27] text-white border-b border-[#084c61] overflow-hidden"
    >
      <AmbientCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header & Supply Cities */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-200 font-semibold">
              <GlobeIcon className="w-4 h-4" />
              <span>Official Contact &amp; Tender Desk</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Connect With Gemtrack
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Our Head Office &amp; Corporate Office are located exclusively in{' '}
              <strong className="text-white">Junagadh (Gujarat)</strong>, with our presence across major cities.
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3.5 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-200">
              Also Available In (Our Presence)
            </div>
            <div className="flex flex-wrap gap-2">
              {COMPANY_INFO.availableCities.map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border bg-white/10 text-slate-100 border-white/20"
                >
                  <MapPinIcon className="w-3 h-3 text-cyan-200" />
                  <span>{city}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Junagadh Head & Corporate Office + 5 Icon Desks + 2 Emails */}
          <div className="lg:col-span-5 space-y-5">
            <div
              onPointerMove={handleSpotlightMove}
              className="spotlight-card rounded-2xl border border-cyan-300/30 bg-white/[0.07] backdrop-blur-md p-6 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-200">
                  <BuildingIcon className="w-4 h-4" />
                  <span>Junagadh Only Office</span>
                </span>
                <span className="text-[11px] font-mono bg-[#c81e3a] px-2.5 py-0.5 rounded-full text-white font-semibold">
                  Head &amp; Corporate Office
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{COMPANY_INFO.headOffice.title}</h3>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed flex items-start gap-2">
                <MapPinIcon className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.headOffice.address}</span>
              </p>
              <div className="pt-2.5 border-t border-white/15 text-xs text-cyan-100">
                <strong className="text-white">Also Available In:</strong>{' '}
                {COMPANY_INFO.availableCities.join(' • ')}
              </div>
            </div>

            {/* 5 Telephone Desks */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-200">
                Direct Telephone Desks
              </div>
              <div className="grid gap-2.5">
                {COMPANY_INFO.phones.map((item) => (
                  <div
                    key={item.number}
                    onPointerMove={handleSpotlightMove}
                    className="spotlight-card rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.09] hover:border-cyan-300/45 px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-cyan-400/15 text-cyan-200 flex items-center justify-center shrink-0">
                        {getDeskIcon(item.id)}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{item.label}</div>
                        <div className="text-[11px] text-slate-300">{item.ext}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`tel:${item.number.replace(/\s+/g, '')}`}
                        className="text-xs sm:text-sm font-bold text-cyan-200 hover:text-white tabular-nums transition-colors"
                      >
                        {item.number}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(item.number, item.id)}
                        aria-label={`Copy ${item.label} number`}
                        title="Copy number"
                        className="p-1.5 rounded-md border border-white/20 bg-white/10 text-slate-200 hover:text-white hover:border-cyan-300 transition-colors"
                      >
                        {copiedContact === item.id ? (
                          <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <CopyIcon className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2 Official Email Desks */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-200">
                Official Email Desks
              </div>
              <div className="grid gap-2.5">
                {COMPANY_INFO.emails.map((mail) => (
                  <div
                    key={mail.address}
                    onPointerMove={handleSpotlightMove}
                    className="spotlight-card rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.09] hover:border-cyan-300/45 px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#c81e3a]/25 text-rose-200 flex items-center justify-center shrink-0">
                        <MailIcon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium text-slate-300">{mail.label}</div>
                        <a
                          href={`mailto:${mail.address}`}
                          className="text-xs sm:text-sm font-bold text-cyan-200 hover:text-white hover:underline truncate block"
                        >
                          {mail.address}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyText(mail.address, mail.address)}
                      aria-label={`Copy ${mail.address}`}
                      title="Copy email"
                      className="p-1.5 rounded-md border border-white/20 bg-white/10 text-slate-200 hover:text-white hover:border-cyan-300 transition-colors shrink-0"
                    >
                      {copiedContact === mail.address ? (
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <CopyIcon className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Validated + Spam-Protected Static Inquiry Composer */}
          <div className="lg:col-span-7 rounded-2xl bg-white text-slate-900 p-6 sm:p-8 shadow-2xl">
            <div className="pb-5 border-b border-slate-200 mb-6">
              <h3 className="text-xl font-extrabold text-slate-900">
                Draft Tender or Equipment Inquiry
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Submitting opens your default email app pre-filled for our Junagadh Head &amp;
                Corporate Office—protected against automated spam.
              </p>
            </div>

            {preparedMailto ? (
              <div className="animate-panel-in rounded-xl border border-[#084c61]/25 bg-slate-50 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircleIcon className="w-6 h-6 text-[#084c61] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-slate-900">
                      Email Draft Prepared for {targetEmail}
                    </h4>
                    <p className="text-sm text-slate-600">
                      Your mail app should open with your inquiry for{' '}
                      <strong>{selectedTopic}</strong>. Use the buttons below to reopen or copy the
                      inquiry text manually.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={preparedMailto}
                    className="inline-flex items-center gap-2 rounded-full bg-[#084c61] hover:bg-[#053545] text-white text-xs font-semibold px-5 py-2.5 transition-colors"
                  >
                    <MailIcon className="w-4 h-4" />
                    <span>Open Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:border-[#084c61] text-slate-800 text-xs font-semibold px-5 py-2.5 transition-colors"
                  >
                    <CopyIcon className="w-4 h-4" />
                    <span>{copiedSummary ? 'Copied to Clipboard' : 'Copy Inquiry Text'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreparedMailto(null)}
                    className="text-xs font-semibold text-slate-700 hover:text-slate-950 px-2 py-2.5"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate onFocus={recordInteractionStart} className="space-y-4">
                {/* Honeypot Spam Trap */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="company-website-hp">Company Website</label>
                  <input
                    id="company-website-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {errors.spam && (
                  <div role="alert" className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs font-semibold text-[#c81e3a]">
                    {errors.spam}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                      placeholder="Full Name"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 ${errors.name
                        ? 'border-[#c81e3a] focus:border-[#c81e3a] focus:ring-[#c81e3a]'
                        : 'border-slate-300 focus:border-[#084c61] focus:ring-[#084c61]'
                        }`}
                    />
                    {errors.name && (
                      <p id="err-name" className="mt-1 text-xs font-medium text-[#c81e3a]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-org"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Hospital or Organization *
                    </label>
                    <input
                      id="inquiry-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      aria-invalid={Boolean(errors.organization)}
                      aria-describedby={errors.organization ? 'err-org' : undefined}
                      placeholder="Hospital or Organization Name"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 ${errors.organization
                        ? 'border-[#c81e3a] focus:border-[#c81e3a] focus:ring-[#c81e3a]'
                        : 'border-slate-300 focus:border-[#084c61] focus:ring-[#084c61]'
                        }`}
                    />
                    {errors.organization && (
                      <p id="err-org" className="mt-1 text-xs font-medium text-[#c81e3a]">
                        {errors.organization}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      placeholder="name@organization.in"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 ${errors.email
                        ? 'border-[#c81e3a] focus:border-[#c81e3a] focus:ring-[#c81e3a]'
                        : 'border-slate-300 focus:border-[#084c61] focus:ring-[#084c61]'
                        }`}
                    />
                    {errors.email && (
                      <p id="err-email" className="mt-1 text-xs font-medium text-[#c81e3a]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Contact *
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                      placeholder="+91 98XXX XXXXX"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 ${errors.phone
                        ? 'border-[#c81e3a] focus:border-[#c81e3a] focus:ring-[#c81e3a]'
                        : 'border-slate-300 focus:border-[#084c61] focus:ring-[#084c61]'
                        }`}
                    />
                    {errors.phone && (
                      <p id="err-phone" className="mt-1 text-xs font-medium text-[#c81e3a]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-segment"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Division
                  </label>
                  <select
                    id="inquiry-segment"
                    value={selectedTopic}
                    onChange={(e) => onTopicChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#084c61] focus:ring-1 focus:ring-[#084c61]"
                  >
                    <optgroup label="20 Business Verticals">
                      {BUSINESS_SEGMENTS.map((seg) => (
                        <option key={seg.id} value={seg.name}>
                          {String(seg.id).padStart(2, '0')}. {seg.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="12 Healthcare &amp; Hospital Divisions">
                      {HEALTHCARE_SPECIALTIES.map((spec) => (
                        <option key={spec.code} value={spec.name}>
                          {spec.code} — {spec.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Requirement or Message *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                    placeholder="Specify equipment quantities, hospital department, or tender requirement..."
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 ${errors.message
                      ? 'border-[#c81e3a] focus:border-[#c81e3a] focus:ring-[#c81e3a]'
                      : 'border-slate-300 focus:border-[#084c61] focus:ring-[#084c61]'
                      }`}
                  />
                  {errors.message && (
                    <p id="err-message" className="mt-1 text-xs font-medium text-[#c81e3a]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084c61] hover:bg-[#c81e3a] text-white text-sm font-semibold px-7 py-3.5 transition-colors duration-200 shadow-sm"
                >
                  <MailIcon className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
