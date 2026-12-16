import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  BUSINESS_SEGMENTS,
  COMPANY_INFO,
  HEALTHCARE_SPECIALTIES,
  IT_SERVICES,
  SOFTWARE_PRODUCTS,
} from '../data/gemtrackData';
import { handleSpotlightMove, useReveal } from '../hooks/useMotion';
import { trackEvent } from '../utils/analytics';
import {
  sendEmailOtp,
  sendInquiryEmail,
  verifyEmailOtp,
  type MailDeliveryStatus,
} from '../utils/mailer';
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

const KNOWN_DIVISIONS = new Set<string>([
  ...IT_SERVICES.map((s) => s.title),
  ...SOFTWARE_PRODUCTS.map((p) => p.name),
  ...BUSINESS_SEGMENTS.map((b) => b.name),
  ...HEALTHCARE_SPECIALTIES.map((h) => h.name),
]);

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

  const [submitting, setSubmitting] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<MailDeliveryStatus | null>(null);
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  // Email OTP Verification state (gates Send Inquiry until verified)
  const [otpChallengeId, setOtpChallengeId] = useState('');
  const [otpSentEmail, setOtpSentEmail] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpVerifiedToken, setOtpVerifiedToken] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [otpFeedback, setOtpFeedback] = useState<{ type: 'error' | 'info'; text: string } | null>(
    null
  );

  const isEmailVerified =
    Boolean(otpVerifiedToken) &&
    Boolean(otpChallengeId) &&
    email.trim().toLowerCase() === otpSentEmail.toLowerCase();

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const clearOtpState = () => {
    setOtpChallengeId('');
    setOtpSentEmail('');
    setOtpInput('');
    setOtpVerifiedToken('');
    setResendCooldown(0);
    setOtpFeedback(null);
  };

  const handleEmailChange = (nextEmail: string) => {
    setEmail(nextEmail);
    if (
      otpChallengeId ||
      otpVerifiedToken ||
      otpFeedback ||
      nextEmail.trim().toLowerCase() !== otpSentEmail.toLowerCase()
    ) {
      setOtpChallengeId('');
      setOtpSentEmail('');
      setOtpInput('');
      setOtpVerifiedToken('');
      setOtpFeedback(null);
    }
  };

  const handleSendOtp = async () => {
    if (sendingOtp || resendCooldown > 0) return;
    const cleanEmail = email.trim();
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setErrors((prev) => ({ ...prev, email: 'Please enter a valid email address first.' }));
      return;
    }
    setErrors((prev) => ({ ...prev, email: undefined }));
    setOtpFeedback(null);
    setSendingOtp(true);

    const res = await sendEmailOtp(cleanEmail, name.trim());
    setSendingOtp(false);

    if (res.ok && res.challengeId) {
      setOtpChallengeId(res.challengeId);
      setOtpSentEmail(cleanEmail);
      setOtpVerifiedToken('');
      setOtpInput('');
      setResendCooldown(res.cooldownSeconds ?? 45);
      setOtpFeedback({
        type: 'info',
        text: `6-digit OTP sent to ${cleanEmail}. Check inbox or spam folder.`,
      });
    } else {
      if (res.retryAfterSeconds) {
        setResendCooldown(res.retryAfterSeconds);
      }
      setOtpFeedback({ type: 'error', text: res.message });
    }
  };

  const handleVerifyOtp = async () => {
    if (verifyingOtp || !otpChallengeId) return;
    const cleanCode = otpInput.replace(/\D/g, '');
    if (cleanCode.length !== 6) {
      setOtpFeedback({ type: 'error', text: 'Please enter the 6-digit verification code.' });
      return;
    }
    setVerifyingOtp(true);
    setOtpFeedback(null);

    const res = await verifyEmailOtp(otpSentEmail || email.trim(), otpChallengeId, cleanCode);
    setVerifyingOtp(false);

    if (res.ok && res.verificationToken) {
      setOtpVerifiedToken(res.verificationToken);
      setOtpFeedback(null);
    } else {
      setOtpFeedback({ type: 'error', text: res.message });
    }
  };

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
      next.organization = 'Please enter your hospital, company, or organization name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.phone = 'Please enter a valid 10-to-15 digit contact number.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please enter at least 15 characters describing your requirement or message.';
    }

    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || !isEmailVerified) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    const payload = {
      name: name.trim(),
      organization: organization.trim(),
      email: email.trim(),
      phone: phone.trim(),
      division: selectedTopic,
      message: message.trim(),
      otpChallengeId,
      otpToken: otpVerifiedToken,
    };

    const result = await sendInquiryEmail(payload, targetEmail);
    setDeliveryStatus(result);
    setSubmitting(false);

    trackEvent('inquiry_submitted', { topic: selectedTopic, status: result.mode });

    if (result.mode === 'sent') {
      setName('');
      setOrganization('');
      setEmail('');
      setPhone('');
      setMessage('');
      clearOtpState();
    }
  };

  const resetComposer = () => {
    setDeliveryStatus(null);
  };

  return (
    <section
      id="contact"
      ref={ref}
      data-visible={visible}
      className="reveal-up relative py-16 sm:py-24 bg-[#0d141a] text-white border-b border-white/10 overflow-hidden"
    >
      <AmbientCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header & Presence Badges */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-cyan-200 font-semibold">
              <GlobeIcon className="w-4 h-4" />
              <span>Project Desk &amp; Procurement Inquiries</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Connect With Gemtrack
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Reach our IT engineering &amp; GeM procurement desks for custom software, product
              demos, web/mobile builds, and healthcare tender quotations.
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
          {/* Left: Junagadh Head & Corporate Office + 5 Telephone Desks + 2 Emails */}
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
                <strong className="text-white">Also Available In (Our Presence):</strong>{' '}
                {COMPANY_INFO.availableCities.join(' • ')}
              </div>
            </div>

            {/* Telephone Desks */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-200">
                Direct Contact Numbers
              </div>
              <div className="grid gap-2.5">
                {COMPANY_INFO.phones.map((item) => (
                  <div
                    key={item.id}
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

            {/* Official Email Desks */}
            <div className="space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-200">
                Official Emails
              </div>
              <div className="grid gap-2.5">
                {COMPANY_INFO.emails.map((mail) => {
                  const isMailAddr = mail.address.includes('@');
                  return (
                    <div
                      key={mail.label}
                      onPointerMove={handleSpotlightMove}
                      className="spotlight-card rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.09] hover:border-cyan-300/45 px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-[#c81e3a]/25 text-rose-200 flex items-center justify-center shrink-0">
                          <MailIcon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-slate-300">{mail.label}</div>
                          {isMailAddr ? (
                            <a
                              href={`mailto:${mail.address}`}
                              className="text-xs sm:text-sm font-bold text-cyan-200 hover:text-white hover:underline truncate block"
                            >
                              {mail.address}
                            </a>
                          ) : (
                            <span className="text-xs sm:text-sm font-bold text-cyan-200 truncate block">
                              {mail.address}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => copyText(mail.address, mail.label)}
                        aria-label={`Copy ${mail.label}`}
                        title="Copy email"
                        className="p-1.5 rounded-md border border-white/20 bg-white/10 text-slate-200 hover:text-white hover:border-cyan-300 transition-colors shrink-0"
                      >
                        {copiedContact === mail.label ? (
                          <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <CopyIcon className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: 6-Field Validated + Spam-Protected SMTP Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white text-slate-900 p-6 sm:p-8 shadow-2xl">
            <div className="pb-5 border-b border-slate-200 mb-6">
              <h3 className="text-xl font-extrabold text-slate-900">
                Send Project or Procurement Inquiry
              </h3>
            </div>

            {deliveryStatus ? (
              <div
                className={`animate-panel-in rounded-xl border p-6 sm:p-7 space-y-4 ${deliveryStatus.mode === 'error'
                  ? 'border-rose-200 bg-rose-50/70'
                  : 'border-emerald-300 bg-emerald-50/70'
                  }`}
              >
                <div className="flex items-start gap-3">
                  <CheckCircleIcon
                    className={`w-6 h-6 shrink-0 mt-0.5 ${deliveryStatus.mode === 'error' ? 'text-[#c81e3a]' : 'text-emerald-700'
                      }`}
                  />
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-slate-900">
                      {deliveryStatus.mode === 'error'
                        ? 'Unable to Send Inquiry'
                        : 'Message Sent Successfully'}
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {deliveryStatus.detail}
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={resetComposer}
                    className="inline-flex items-center justify-center rounded-full bg-[#084c61] hover:bg-[#c81e3a] text-white text-xs font-semibold px-6 py-2.5 transition-colors"
                  >
                    {deliveryStatus.mode === 'error' ? 'Try Again' : 'Send Another Message'}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                onFocus={recordInteractionStart}
                className="space-y-4"
              >
                {/* Silent Honeypot Spam Trap */}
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
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs font-semibold text-[#c81e3a]"
                  >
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
                      placeholder="Hospital, Company, or Organization"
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
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-slate-800"
                      >
                        Email *
                      </label>
                      {isEmailVerified && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                          <CheckCircleIcon className="w-3.5 h-3.5" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                    <div className="flex items-stretch gap-2">
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        placeholder="name@company.com"
                        className={`flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-white border rounded-lg focus:outline-none focus:ring-1 ${errors.email
                          ? 'border-[#c81e3a] focus:border-[#c81e3a] focus:ring-[#c81e3a]'
                          : isEmailVerified
                            ? 'border-emerald-500 focus:border-emerald-600 focus:ring-emerald-600'
                            : 'border-slate-300 focus:border-[#084c61] focus:ring-[#084c61]'
                          }`}
                      />
                      {!isEmailVerified && (
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          disabled={sendingOtp || resendCooldown > 0}
                          className="shrink-0 px-3.5 py-2.5 rounded-lg bg-[#0d141a] hover:bg-[#084c61] disabled:bg-slate-200 disabled:text-slate-500 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
                        >
                          {sendingOtp
                            ? 'Sending...'
                            : resendCooldown > 0
                              ? `${resendCooldown}s`
                              : otpChallengeId
                                ? 'Resend OTP'
                                : 'Send OTP'}
                        </button>
                      )}
                    </div>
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
                      placeholder="+91 XXXXX XXXXX"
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

                {/* Inline OTP Verification Strip */}
                {(otpChallengeId || otpFeedback) && !isEmailVerified && (
                  <div className="rounded-xl border border-slate-200 bg-[#f8f8f6] p-3.5 sm:p-4 space-y-2.5">
                    {otpChallengeId && (
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                        <div className="flex-1 min-w-0">
                          <label
                            htmlFor="inquiry-otp"
                            className="block text-xs font-semibold text-slate-800 mb-1"
                          >
                            Enter 6-Digit Email OTP *
                          </label>
                          <input
                            id="inquiry-otp"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={6}
                            value={otpInput}
                            onChange={(e) =>
                              setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))
                            }
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                void handleVerifyOtp();
                              }
                            }}
                            placeholder="Enter 6-digit code"
                            className="w-full px-3.5 py-2 text-sm font-mono tracking-[0.22em] bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#084c61] focus:ring-1 focus:ring-[#084c61]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          disabled={verifyingOtp || otpInput.length !== 6}
                          className="sm:self-end shrink-0 px-5 py-2.5 rounded-lg bg-[#084c61] hover:bg-[#0d141a] disabled:bg-slate-300 disabled:text-slate-500 text-white text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                        >
                          {verifyingOtp ? 'Verifying...' : 'Verify OTP'}
                        </button>
                      </div>
                    )}

                    {otpFeedback && (
                      <p
                        className={`text-xs font-medium ${otpFeedback.type === 'error' ? 'text-[#c81e3a]' : 'text-[#084c61]'
                          }`}
                      >
                        {otpFeedback.text}
                      </p>
                    )}
                  </div>
                )}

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
                    {!KNOWN_DIVISIONS.has(selectedTopic) && (
                      <option value={selectedTopic}>{selectedTopic}</option>
                    )}
                    <optgroup label="IT Services &amp; Custom Engineering">
                      {IT_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.index}. {srv.title}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Proprietary Software Products">
                      {SOFTWARE_PRODUCTS.map((prod) => (
                        <option key={prod.id} value={prod.name}>
                          {prod.code} — {prod.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="20 GeM &amp; Business Verticals">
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
                    placeholder="Tell us about your website, app, custom CRM/software, product demo, or medical procurement requirements..."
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

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={!isEmailVerified || submitting}
                    className={`inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold px-7 py-3.5 transition-colors duration-200 ${isEmailVerified
                      ? 'bg-[#084c61] hover:bg-[#c81e3a] text-white shadow-sm cursor-pointer disabled:opacity-60'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                  >
                    <MailIcon className="w-4 h-4" />
                    <span>{submitting ? 'Sending via SMTP...' : 'Send Inquiry'}</span>
                  </button>
                  <p
                    className={`text-xs font-medium ${isEmailVerified ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                  >
                    {isEmailVerified
                      ? 'Email verified via OTP. You can now send your inquiry.'
                      : 'Send and verify your email OTP above to enable Send Inquiry.'}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
