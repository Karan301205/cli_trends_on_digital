import { useRef } from 'react';
import { useInView } from '@/hooks/useInView.js';
import { useCountUp } from '@/hooks/useCountUp.js';

/** Number that counts up the first time it becomes visible. */
export function Counter({ value, prefix = '', suffix = '', pad = 0, duration, className }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const current = useCountUp(value, { start: inView, duration });

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {String(current).padStart(pad, '0')}
        {suffix}
      </span>
    </span>
  );
}
