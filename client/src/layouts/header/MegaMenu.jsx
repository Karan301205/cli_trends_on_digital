import { cn } from '@/lib/cn.js';
import { SmartLink } from '@/components/ui/SmartLink.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { useEscape } from '@/hooks/useEscape.js';

/** Dropdown panel listing every service page, grouped like the original menu. */
export function MegaMenu({ item, open, onClose }) {
  useEscape(open, onClose);

  return (
    <div
      className={cn(
        'absolute top-full left-1/2 w-[min(820px,90vw)] -translate-x-1/2 pt-5 transition-all duration-500 ease-[var(--ease-premium)]',
        open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
      )}
    >
      <div className="grid grid-cols-[1fr_1fr_1fr_0.9fr] gap-2 rounded-[2rem] bg-mist/95 p-3 shadow-[0_40px_80px_-40px_rgba(66,72,116,0.55)] ring-1 ring-ink/8 backdrop-blur-xl">
        {item.groups.map((group) => (
          <div key={group.title} className="p-4">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink/45">{group.title}</p>
            <ul className="space-y-0.5">
              {group.links.map((link) => (
                <li key={link.to}>
                  <SmartLink
                    to={link.to}
                    className="group/item -mx-2 flex items-center justify-between rounded-xl px-2 py-2 text-[14px] text-ink/75 transition-colors duration-300 hover:bg-white/70 hover:text-ink"
                  >
                    {link.label}
                    <Icon
                      name="arrow-right"
                      size={14}
                      className="-translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                    />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <SmartLink
          to={item.to}
          className="group/card relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] bg-ink p-5 text-mist"
        >
          <span className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-periwinkle/40 blur-2xl transition-transform duration-700 group-hover/card:scale-125" />
          <span className="relative text-[11px] uppercase tracking-[0.2em] text-mist/60">{item.label}</span>
          <span className="relative mt-10 text-lg leading-snug font-medium">View All Services</span>
          <span className="relative mt-4 grid size-10 place-items-center rounded-full bg-mist text-ink transition-transform duration-500 group-hover/card:rotate-45">
            <Icon name="arrow-up-right" size={16} />
          </span>
        </SmartLink>
      </div>
    </div>
  );
}
