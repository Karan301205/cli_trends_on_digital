import { useId, useState } from 'react';
import { cn } from '@/lib/cn.js';
import { Icon } from './Icon.jsx';

/** FAQ-style accordion; one panel open at a time, smooth height animation. */
export function Accordion({ items, defaultOpen = 0, tone = 'ink', className }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();
  const dark = tone === 'mist';

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <div
            key={`${item.q}-${i}`}
            className={cn(
              'rounded-3xl transition-colors duration-500',
              dark
                ? isOpen ? 'bg-mist/10' : 'bg-mist/5 hover:bg-mist/8'
                : isOpen ? 'bg-white/70 shadow-[0_24px_50px_-30px_rgba(66,72,116,0.35)]' : 'bg-white/35 hover:bg-white/55',
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className={cn('flex w-full items-center gap-5 px-6 py-5 text-left md:px-7 md:py-6', dark ? 'text-mist' : 'text-ink')}
              >
                <span className={cn('text-xs font-medium tabular-nums', dark ? 'text-mist/40' : 'text-ink/35')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-base font-medium md:text-[17px]">{item.q}</span>
                <span
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[var(--ease-premium)]',
                    isOpen ? 'rotate-180 bg-ink text-mist' : dark ? 'bg-mist/10' : 'bg-lilac/70',
                    isOpen && dark && 'bg-mist text-ink',
                  )}
                >
                  <Icon name={isOpen ? 'minus' : 'plus'} size={16} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-premium)]',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className={cn('px-6 pb-6 pl-[3.75rem] text-[15px] leading-relaxed md:px-7 md:pl-[4.25rem]', dark ? 'text-mist/70' : 'text-ink/70')}>
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
