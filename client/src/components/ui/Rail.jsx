import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn.js';
import { Icon } from './Icon.jsx';

/**
 * Horizontal, swipeable list with scroll-snap and prev/next controls.
 * Used for testimonials, team and other card rows on small screens.
 */
export function Rail({ children, className, trackClassName, controls = true, tone = 'ink', label = 'items' }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const btn = cn(
    'grid size-12 place-items-center rounded-full ring-1 ring-inset transition-all duration-500 disabled:opacity-30',
    tone === 'ink' ? 'ring-ink/15 text-ink enabled:hover:bg-ink enabled:hover:text-mist' : 'ring-mist/25 text-mist enabled:hover:bg-mist enabled:hover:text-ink',
  );

  return (
    <div className={className}>
      <div
        ref={track}
        onScroll={measure}
        className={cn('no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-2 md:-mx-8 md:scroll-px-8 md:px-8', trackClassName)}
      >
        {children}
      </div>
      {controls && (
        <div className="mt-8 flex gap-3">
          <button type="button" className={btn} onClick={() => scroll(-1)} disabled={edges.start} aria-label={`Previous ${label}`}>
            <Icon name="arrow-left" size={18} />
          </button>
          <button type="button" className={btn} onClick={() => scroll(1)} disabled={edges.end} aria-label={`Next ${label}`}>
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
