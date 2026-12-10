import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

export function CursorFollower() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.14, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.14, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      setVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorZone) {
        setLabel(cursorZone.dataset.cursor || null);
      } else if (target?.closest('a, button')) {
        setLabel('');
      } else {
        setLabel(null);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const hasTextLabel = Boolean(label && label.length > 0);
  const isInteractive = label !== null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 hidden lg:block transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#dc2645] transition-transform duration-150 ${
          isInteractive ? 'scale-0' : 'w-2 h-2 scale-100'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-200 ${
          hasTextLabel
            ? 'w-16 h-16 bg-[#084c61]/90 text-white border border-cyan-300/60 shadow-lg backdrop-blur-xs'
            : isInteractive
              ? 'w-10 h-10 border border-[#dc2645] bg-[#dc2645]/10'
              : 'w-8 h-8 border border-[#084c61]/45'
        }`}
      >
        {hasTextLabel && (
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
