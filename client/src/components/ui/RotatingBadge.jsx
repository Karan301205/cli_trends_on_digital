import { useId } from 'react';
import { cn } from '@/lib/cn.js';

/**
 * Circular text that turns slowly — a quiet decorative accent.
 * `className` positions/sizes the badge; the inner layer handles layout.
 */
export function RotatingBadge({ text, children, className, tone = 'ink' }) {
  const id = useId();
  return (
    <div className={cn('size-32', className)}>
      <div className="relative grid size-full place-items-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
          <defs>
            <path id={id} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
          </defs>
          <text className={cn('text-[8.6px] uppercase tracking-[0.28em]', tone === 'ink' ? 'fill-ink' : 'fill-mist')}>
            <textPath href={`#${id}`}>{text}</textPath>
          </text>
        </svg>
        {children}
      </div>
    </div>
  );
}
