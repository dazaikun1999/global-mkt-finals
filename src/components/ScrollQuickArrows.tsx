import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';

/**
 * Cell-division (mitosis) quick scroll control.
 * Soft, low-contrast neutral palette that blends quietly into light and dark themes.
 * Uses an SVG gooey filter (stdDeviation="6") WITHOUT feComposite operator="atop" so the
 * organic liquid membrane stays visible while dividing and merging.
 */
export function ScrollQuickArrows() {
  const [expanded, setExpanded] = useState(false);
  const [canScroll, setCanScroll] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkScrollable = () => {
      const scrollable = document.documentElement.scrollHeight > window.innerHeight + 120;
      setCanScroll(scrollable);
    };
    checkScrollable();
    window.addEventListener('resize', checkScrollable);
    const observer = new MutationObserver(checkScrollable);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener('resize', checkScrollable);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener('pointerdown', onDocClick);
    return () => document.removeEventListener('pointerdown', onDocClick);
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleEnter = () => {
    clearCloseTimer();
    setExpanded(true);
  };

  const handleLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setExpanded(false);
    }, 100);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
  };

  const mitosisTiming = expanded
    ? 'transform 800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease'
    : 'transform 850ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms ease';

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`fixed right-5 bottom-24 lg:right-6 lg:bottom-6 z-30 no-print select-none transition-opacity duration-300 ${
        canScroll ? 'opacity-100' : 'opacity-65 hover:opacity-100'
      }`}
      aria-label="Quick scroll controls"
    >
      {/* Hidden SVG goo filter — stdDeviation="6" and NO feComposite operator="atop" */}
      <svg className="absolute h-0 w-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="scroll-cell-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      {/* Container tall enough for expanded Top + Bottom daughter cells */}
      <div className="relative h-[112px] w-[48px] flex items-end justify-center">
        {/* Outer dividing gooey membrane */}
        <div
          className="absolute inset-0 pointer-events-none flex items-end justify-center"
          style={{ filter: 'url(#scroll-cell-goo)' }}
          aria-hidden="true"
        >
          {/* Top membrane lobe */}
          <span
            className="absolute bottom-[1px] h-[46px] w-[46px] rounded-full bg-[#F2EDE6] dark:bg-[#181B22]"
            style={{
              transform: expanded
                ? 'translate3d(0, -54px, 0) scale(1)'
                : 'translate3d(0, 0, 0) scale(0.95)',
              transition: mitosisTiming,
            }}
          />
          {/* Bottom membrane lobe */}
          <span
            className="absolute bottom-[1px] h-[46px] w-[46px] rounded-full bg-[#F2EDE6] dark:bg-[#181B22]"
            style={{
              transform: 'translate3d(0, 0, 0) scale(1)',
              transition: mitosisTiming,
            }}
          />
        </div>

        {/* Top daughter circle (Scroll Up) */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className={`absolute bottom-[4px] h-10 w-10 rounded-full border border-black/[0.06] bg-white shadow-sm flex items-center justify-center text-[#5C5852] hover:bg-[#F2EDE6] hover:text-[#141413] dark:border-white/[0.08] dark:bg-[#232730] dark:text-[#B9B3A9] dark:hover:bg-[#2B303B] dark:hover:text-[#F3EFE9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC5228] transition-colors duration-200 ${
            expanded ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
          style={{
            transform: expanded ? 'translate3d(0, -54px, 0)' : 'translate3d(0, 0, 0)',
            transition: mitosisTiming,
          }}
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2} />
        </button>

        {/* Bottom resting / daughter circle (Expand or Scroll Down) */}
        <button
          type="button"
          onClick={() => {
            if (!expanded) {
              setExpanded(true);
            } else {
              scrollToBottom();
            }
          }}
          aria-label={expanded ? 'Scroll to bottom' : 'Show quick scroll arrows'}
          title={expanded ? 'Scroll to bottom' : 'Quick scroll'}
          className="absolute bottom-[4px] h-10 w-10 rounded-full border border-black/[0.06] bg-white shadow-sm flex items-center justify-center text-[#5C5852] hover:bg-[#F2EDE6] hover:text-[#141413] dark:border-white/[0.08] dark:bg-[#232730] dark:text-[#B9B3A9] dark:hover:bg-[#2B303B] dark:hover:text-[#F3EFE9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC5228] transition-colors duration-200"
        >
          {expanded ? (
            <ArrowDown className="h-4 w-4 transition-transform duration-300" strokeWidth={2} />
          ) : (
            <ChevronsUpDown className="h-4 w-4 transition-transform duration-300" strokeWidth={1.9} />
          )}
        </button>
      </div>
    </div>
  );
}
