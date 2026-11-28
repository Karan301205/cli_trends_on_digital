import { useRef } from 'react';
import { useInView } from '@/hooks/useInView.js';
import { cn } from '@/lib/cn.js';

/**
 * Headline that rises in word by word. Words inside `highlight` get the accent style.
 * Screen readers get the plain sentence via aria-label.
 */
export function SplitText({ as: Tag = 'h2', text, highlight, highlightClassName, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref);

  const start = highlight ? text.indexOf(highlight) : -1;
  const segments =
    start >= 0
      ? [
          { text: text.slice(0, start), accent: false },
          { text: highlight, accent: true },
          { text: text.slice(start + highlight.length), accent: false },
        ]
      : [{ text, accent: false }];

  let index = 0;
  return (
    <Tag
      ref={ref}
      aria-label={text}
      data-shown={inView ? '' : undefined}
      className={className}
      style={{ '--split-delay': `${delay}ms` }}
    >
      {segments.map((segment, s) =>
        segment.text
          .split(/\s+/)
          .filter(Boolean)
          .map((word, w) => {
            const i = index++;
            return (
              <span key={`${s}-${w}`} aria-hidden="true">
                <span className="split-word">
                  <span
                    style={{ '--i': i }}
                    className={cn(segment.accent && (highlightClassName ?? 'font-light italic text-gradient'))}
                  >
                    {word}
                  </span>
                </span>{' '}
              </span>
            );
          }),
      )}
    </Tag>
  );
}
