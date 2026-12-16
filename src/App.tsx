import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useState } from 'react';
import { BrandsSliderSection } from './components/BrandsSliderSection';
import { ClientsAndGroupSection } from './components/ClientsAndGroupSection';
import { ContactSection } from './components/ContactSection';
import { CookieBanner } from './components/CookieBanner';
// import { CursorFollower } from './components/CursorFollower';
import { DigitalStudioSection } from './components/DigitalStudioSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { NotFoundPage, PrivacyPolicyPage, TermsPage } from './components/LegalPages';
import { LoadingScreen } from './components/LoadingScreen';
import { PortfolioSection } from './components/PortfolioSection';
import { ShowcaseCatalogSection } from './components/ShowcaseCatalogSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { initAnalytics, trackPageView } from './utils/analytics';

gsap.registerPlugin(ScrollTrigger);

function normalizeRoute(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean === '/index.html' ? '/' : clean;
}

export function App() {
  const [selectedInquiryTopic, setSelectedInquiryTopic] = useState('Software Development');
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );

  // Sync browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Route-aware Meta Title, Meta Description & consented Analytics page view
  useEffect(() => {
    initAnalytics();
    trackPageView(currentPath);

    let title = 'GEMTRACK — Custom IT Solutions, Software Products & GeM Infrastructure';
    let desc =
      'Gemtrack E-Procurement Private Limited — Product & service software engineering (Web, Mobile, CRM, ERP, AI/ML, SEO, UI/UX) alongside ISO-certified medical infrastructure and GeM procurement.';

    if (currentPath === '/privacy-policy') {
      title = 'Privacy Policy — GEMTRACK E-Procurement Private Limited';
      desc = 'Privacy policy, inquiry data handling, and cookie preferences for Gemtrack E-Procurement Private Limited.';
    } else if (currentPath === '/terms-and-conditions') {
      title = 'Terms & Conditions — GEMTRACK E-Procurement Private Limited';
      desc = 'Terms and conditions governing use of the Gemtrack E-Procurement Private Limited corporate website.';
    } else if (currentPath !== '/') {
      title = '404 Page Not Found — GEMTRACK E-Procurement Private Limited';
      desc = 'The requested page could not be found on Gemtrack E-Procurement Private Limited.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }, [currentPath]);

  // Lenis smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    if (currentPath !== '/') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length <= 1) return;
      const el = document.querySelector(href);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -86 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [currentPath]);

  const navigate = (path: string) => {
    const normalized = normalizeRoute(path);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleEnquireTopic = (topic: string) => {
    setSelectedInquiryTopic(topic);
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f8f8f6] text-[#0d141a] selection:bg-[#084c61] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#0d141a] focus:text-white focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>
      <LoadingScreen />
      {/* <CursorFollower /> */}
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onSelectTopic={setSelectedInquiryTopic}
      />

      <main id="main-content">
        {currentPath === '/' ? (
          <>
            <HeroSlider />
            <DigitalStudioSection onEnquireTopic={handleEnquireTopic} />
            <PortfolioSection />
            <ShowcaseCatalogSection onEnquireTopic={handleEnquireTopic} />
            <BrandsSliderSection />
            <ClientsAndGroupSection />
            <TestimonialsSection />
            <ContactSection
              selectedTopic={selectedInquiryTopic}
              onTopicChange={setSelectedInquiryTopic}
            />
          </>
        ) : currentPath === '/privacy-policy' ? (
          <PrivacyPolicyPage onNavigate={navigate} />
        ) : currentPath === '/terms-and-conditions' ? (
          <TermsPage onNavigate={navigate} />
        ) : (
          <NotFoundPage onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <CookieBanner onNavigate={navigate} />
    </div>
  );
}

export default App;
