import { useEffect, useState, type KeyboardEvent } from 'react';
import { TESTIMONIALS } from '../data/gemtrackData';
import { handleSpotlightMove, useReveal } from '../hooks/useMotion';
import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon, ShieldIcon } from './Icons';

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, visible } = useReveal<HTMLElement>();

  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total);
  const goNext = () => setCurrent((prev) => (prev + 1) % total);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const active = TESTIMONIALS[current];

  return (
    <section
      id="testimonials"
      ref={ref}
      data-visible={visible}
      className="reveal-up py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#084c61]">
              Client Stories
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              What Our Customers Say
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous customer testimonial"
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#084c61] hover:text-white hover:border-[#084c61] text-slate-700 flex items-center justify-center transition-colors"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next customer testimonial"
              className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#084c61] hover:text-white hover:border-[#084c61] text-slate-700 flex items-center justify-center transition-colors"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slider Stage */}
        <div
          aria-roledescription="carousel"
          aria-label="Customer testimonials slider"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="focus:outline-none"
        >
          <div
            key={active.id}
            onPointerMove={handleSpotlightMove}
            className="animate-panel-in spotlight-card rounded-2xl border border-slate-200 bg-[#f8f8f6] p-6 sm:p-10 lg:p-12 shadow-xs"
          >
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#084c61] bg-[#084c61]/8 px-3 py-1.5 rounded-md">
                  <ShieldIcon className="w-3.5 h-3.5" />
                  <span>{active.sector}</span>
                </div>

                <blockquote className="text-lg sm:text-2xl font-semibold text-slate-900 leading-relaxed tracking-tight">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 space-y-4">
                <div className="w-11 h-11 rounded-xl bg-[#084c61] text-white flex items-center justify-center">
                  <QuoteIcon className="w-5 h-5" />
                </div>

                <div>
                  <div className="text-base font-bold text-slate-900">{active.author}</div>
                  <div className="text-sm font-medium text-[#084c61] mt-0.5">
                    {active.designation}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">{active.organization}</div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-600">
                    Supplied Scope
                  </div>
                  <div className="text-xs font-semibold text-slate-700 mt-0.5">
                    {active.segment}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Dots & Slide Counter */}
          <div className="flex items-center justify-between pt-5">
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS.map((item, idx) => {
                const selected = idx === current;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`View testimonial ${idx + 1} from ${item.organization}`}
                    onClick={() => setCurrent(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      selected
                        ? 'w-10 bg-[#084c61]'
                        : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>

            <span className="text-xs font-mono text-slate-500">
              {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
