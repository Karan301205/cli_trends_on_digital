import { cn } from '@/lib/cn.js';
import { Icon } from './Icon.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** List with round check marks. columns=2 splits into two columns on larger screens. */
export function CheckList({ items, columns = 1, tone = 'ink', className, size = 'md', stagger = 70 }) {
  const dark = tone === 'mist';
  return (
    <ul className={cn('grid gap-x-8 gap-y-3.5', columns === 2 && 'sm:grid-cols-2', className)}>
      {items.map((item, i) => (
        <Reveal as="li" key={`${item}-${i}`} delay={i * stagger} className="flex items-start gap-3">
          <span
            className={cn(
              'mt-0.5 grid shrink-0 place-items-center rounded-full',
              size === 'sm' ? 'size-5' : 'size-6',
              dark ? 'bg-mist/12 text-mist' : 'bg-ink text-mist',
            )}
          >
            <Icon name="check" size={size === 'sm' ? 11 : 13} strokeWidth={2.4} />
          </span>
          <span className={cn('first-letter:uppercase', size === 'sm' ? 'text-sm' : 'text-[15px]', dark ? 'text-mist/85' : 'text-ink/85')}>
            {item}
          </span>
        </Reveal>
      ))}
    </ul>
  );
}
