import { useEffect, useState, type KeyboardEvent } from 'react';
import { ANIMATED_METRICS, HERO_SLIDES } from '../data/gemtrackData';
import { useCountUp } from '../hooks/useMotion';
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

function MetricCounter({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix: string;
}) {
  const { ref, value: animated } = useCountUp(value, 1100);
  return (
    <div ref={ref} className="border-l-2 border-[#084c61] pl-3.5 sm:pl-4 py-1">
      <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums tracking-tight">
        {animated}
        {suffix}
      </div>
      <div className="text-xs text-slate-600 font-medium mt-0.5">{label}</div>
    </div>
  );
}

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total);
  const goNext = () => setCurrent((prev) => (prev + 1) % total);

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <>
      {/* Exact remaining height so Navbar (76px) + Hero Slider = 100svh (100vh) */}
      <section
        id="home"
        aria-roledescription="carousel"
        aria-label="Gemtrack Showcase Slider"
        tabIndex={0}
        onKeyDown={handleSliderKeyDown}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="relative h-[calc(100svh-76px)] min-h-[540px] bg-[#041d27] overflow-hidden focus:outline-none"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === current;
          return (
            <div
              key={slide.id}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
            >
              <img
                key={active ? `active-${slide.id}` : `idle-${slide.id}`}
                src={slide.image}
                alt={slide.imageAlt}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover object-center ${active ? 'hero-ken-burns' : ''
                  }`}
              />

              {/* High-contrast directional gradient overlay tailored for left-side text */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#031922]/95 via-[#04232e]/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031922]/85 via-transparent to-[#031922]/25" />

              <div className="relative z-20 max-w-7xl mx-auto px-6 sm:pl-20 lg:pl-24 sm:pr-14 h-full flex items-center">
                <div className="w-full max-w-2xl pb-12">
                  {/* Left Side Narrative Only */}
                  {active && (
                    <div key={slide.id} className="space-y-4 sm:space-y-5">
                      {/* <div className="hero-enter inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-cyan-100 text-[11px] sm:text-xs font-mono uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c81e3a]" />
                        <span>{slide.eyebrow}</span>
                      </div> */}

                      <h1
                        className="hero-enter text-2xl sm:text-4xl lg:text-[3.1rem] font-extrabold text-white tracking-tight leading-[1.1]"
                        style={{ animationDelay: '60ms' }}
                      >
                        {slide.title}
                      </h1>

                      <p
                        className="hero-enter text-sm sm:text-base lg:text-lg text-slate-100 leading-relaxed max-w-xl"
                        style={{ animationDelay: '120ms' }}
                      >
                        {slide.subtitle}
                      </p>

                      <div
                        className="hero-enter flex flex-wrap items-center gap-3 pt-1"
                        style={{ animationDelay: '170ms' }}
                      >
                        <a
                          href={slide.primaryHref}
                          tabIndex={active ? 0 : -1}
                          className="group inline-flex items-center gap-2 bg-[#c81e3a] hover:bg-[#a6162e] text-white font-semibold text-xs sm:text-sm px-6 py-3 sm:py-3.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-black/30"
                        >
                          <span>{slide.primaryCta}</span>
                          <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <a
                          href={slide.secondaryHref}
                          tabIndex={active ? 0 : -1}
                          className="inline-flex items-center justify-center bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/35 font-semibold text-xs sm:text-sm px-6 py-3 sm:py-3.5 rounded-full transition-colors duration-200"
                        >
                          {slide.secondaryCta}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous hero slide"
          data-cursor="PREV"
          className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#031922]/75 hover:bg-[#c81e3a] text-white border border-white/30 backdrop-blur-md items-center justify-center transition-colors duration-200"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Next hero slide"
          data-cursor="NEXT"
          className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#031922]/75 hover:bg-[#c81e3a] text-white border border-white/30 backdrop-blur-md items-center justify-center transition-colors duration-200"
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>

        {/* Bottom Controls: Pagination Dots + Mobile Arrows + Scroll Cue */}
        <div className="absolute bottom-5 inset-x-0 z-30 max-w-7xl mx-auto px-5 sm:px-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide pagination">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setCurrent(idx)}
                  className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 ${active ? 'w-12 bg-white/35' : 'w-2.5 bg-white/45 hover:bg-white/80'
                    }`}
                >
                  {active && (
                    <span
                      key={`${current}-${paused ? 'p' : 'r'}`}
                      className={`block h-full w-full bg-cyan-300 ${paused ? '' : 'animate-slide-progress'
                        }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full bg-white/20 text-white border border-white/30 flex items-center justify-center"
              >
                <ChevronLeftIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="w-9 h-9 rounded-full bg-white/20 text-white border border-white/30 flex items-center justify-center"
              >
                <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>

            <a
              href="#portfolio"
              className="hidden md:inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-100 hover:text-white transition-colors"
            >
              <span>Scroll to explore</span>
              <span aria-hidden="true" className="inline-block animate-bounce">
                ↓
              </span>
            </a>

            <span className="hidden sm:inline-block font-mono text-xs text-cyan-100 border-l border-white/25 pl-3">
              {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>
      </section>

      {/* Animated Count-Up Metrics Band */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {ANIMATED_METRICS.map((item) => (
            <MetricCounter
              key={item.label}
              label={item.label}
              value={item.value}
              suffix={item.suffix}
            />
          ))}
        </div>
      </section>
    </>
  );
}
