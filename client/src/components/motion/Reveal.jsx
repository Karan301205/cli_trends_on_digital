import { useRef } from 'react';
import { useInView } from '@/hooks/useInView.js';

/**
 * Fades/slides its content in when it scrolls into view.
 * variant: up | down | left | right | scale | blur
 */
export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className, style, children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-shown={inView ? '' : undefined}
      className={className}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
