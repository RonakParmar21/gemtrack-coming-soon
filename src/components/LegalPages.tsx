import { COMPANY_INFO } from '../data/gemtrackData';
import { ChevronLeftIcon } from './Icons';

interface PageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PageProps) {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#084c61] hover:text-[#c81e3a] transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          <span>Back to Main Portfolio</span>
        </button>

        <header className="space-y-2 pb-6 border-b border-slate-200">
          <div className="text-xs font-mono uppercase tracking-wider text-[#084c61]">
            Legal &amp; Data Protection
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-600 font-mono">
            Effective Date: December 2026 • {COMPANY_INFO.name}
          </p>
        </header>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Overview</h2>
            <p>
              {COMPANY_INFO.name} (&ldquo;GEMTRACK&rdquo;, &ldquo;we&rdquo;, or &ldquo;our&rdquo;),
              headquartered at {COMPANY_INFO.headOffice.address}, respects visitor privacy. This
              static corporate portfolio website does not sell personal data or store inquiry form
              submissions in third-party databases on our server.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Inquiry Information You Share</h2>
            <p>
              When you use the tender or product inquiry composer, the details you enter (name,
              organization, email address, phone number, and requirements) are formatted locally in
              your browser to open an email draft in your own mail application addressed to{' '}
              <a
                href={`mailto:${COMPANY_INFO.emails[0].address}`}
                className="text-[#084c61] font-semibold underline"
              >
                {COMPANY_INFO.emails[0].address}
              </a>{' '}
              or{' '}
              <a
                href={`mailto:${COMPANY_INFO.emails[1].address}`}
                className="text-[#084c61] font-semibold underline"
              >
                {COMPANY_INFO.emails[1].address}
              </a>
              . Any correspondence received by email is used solely for responding to quotations,
              GeM tender bids, and institutional support requests.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Cookies &amp; Optional Analytics</h2>
            <p>
              We store your cookie consent preference in browser <code>localStorage</code> under the
              key <code>gemtrack_cookie_consent</code>. Optional Google Analytics measurement scripts
              are initialized only if you choose <strong>Accept All</strong> on the consent notice.
              You can clear site data in your browser at any time to reset this preference.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. External Links &amp; Security</h2>
            <p>
              This website enforces HTTPS in production and does not embed sensitive credentials or
              API secrets in frontend code. For privacy inquiries, contact our Head &amp; Corporate
              Office in Junagadh at{' '}
              <a
                href={`mailto:${COMPANY_INFO.emails[0].address}`}
                className="text-[#084c61] font-semibold underline"
              >
                {COMPANY_INFO.emails[0].address}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TermsPage({ onNavigate }: PageProps) {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#084c61] hover:text-[#c81e3a] transition-colors"
        >
          <ChevronLeftIcon className="w-4 h-4" />
          <span>Back to Main Portfolio</span>
        </button>

        <header className="space-y-2 pb-6 border-b border-slate-200">
          <div className="text-xs font-mono uppercase tracking-wider text-[#084c61]">
            Corporate Governance &amp; Usage
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-600 font-mono">
            Effective Date: December 2026 • {COMPANY_INFO.name}
          </p>
        </header>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Corporate Information Purpose</h2>
            <p>
              This website provides an official overview of {COMPANY_INFO.name}, our registered
              quality standards (ISO 9001:2015, ISO 13485:2016, CE, WHO : GMP), healthcare divisions,
              20 business verticals, institutional clientele, and sister entities.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Quotations, GeM Bids &amp; Specifications</h2>
            <p>
              Product descriptions and segment summaries are informational. Formal pricing, technical
              compliance sheets, OEM authorizations, warranty terms, and delivery timelines are
              governed strictly by issued quotations, purchase orders, or official Government
              e-Marketplace (GeM) tender contracts.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Trademarks &amp; Partner Logos</h2>
            <p>
              GEMTRACK® is a registered trademark. All OEM partner, government body, and corporate
              client trademarks and emblems displayed on this portfolio remain the intellectual
              property of their respective organizations and are shown purely to denote institutional
              supply and brand collaborations.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Jurisdiction</h2>
            <p>
              All corporate matters and contractual disputes relating to {COMPANY_INFO.name} are
              subject to the jurisdiction of courts in Junagadh, Gujarat, India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NotFoundPage({ onNavigate }: PageProps) {
  return (
    <section className="py-24 sm:py-32 bg-slate-50 border-b border-slate-200">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="inline-block font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#c81e3a] bg-rose-50 border border-rose-200 px-3.5 py-1.5 rounded-full">
          Error 404 • Page Not Found
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          The URL you visited does not match a published route on {COMPANY_INFO.name}. Return to the
          main portfolio to view our 20 business segments or contact our Junagadh Head &amp;
          Corporate Office.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-6 py-3 rounded-full bg-[#084c61] hover:bg-[#c81e3a] text-white text-sm font-semibold transition-colors"
          >
            Return to Homepage
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
              window.setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 80);
            }}
            className="px-6 py-3 rounded-full border border-slate-300 bg-white hover:border-[#084c61] text-slate-800 text-sm font-semibold transition-colors"
          >
            Contact Junagadh Office
          </a>
        </div>
      </div>
    </section>
  );
}
