import { useState } from 'react';
import { NavLink } from 'react-router';
import { mainNav } from '@shared/content/navigation.js';
import { header, contact } from '@shared/content/site.js';
import { cn } from '@/lib/cn.js';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll.js';
import { useEscape } from '@/hooks/useEscape.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';

export function MobileMenu({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);
  useLockBodyScroll(open);
  useEscape(open, onClose);

  return (
    <div
      id="mobile-menu"
      aria-hidden={!open}
      inert={!open || undefined}
      className={cn(
        'fixed inset-0 z-40 overflow-y-auto bg-mist transition-[clip-path,visibility] duration-700 ease-[var(--ease-premium)] xl:hidden',
        open ? 'visible [clip-path:inset(0_0_0_0)]' : 'invisible [clip-path:inset(0_0_100%_0)]',
      )}
    >
      <div className="pointer-events-none absolute -top-20 -right-24 size-80 rounded-full bg-periwinkle/40 blur-3xl" />
      <div className="container-page relative flex min-h-full flex-col pt-28 pb-10">
        <nav aria-label="Mobile">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {mainNav.map((item, i) => (
              <li
                key={item.label}
                className={cn('transition-all duration-700 ease-[var(--ease-premium)]', open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0')}
                style={{ transitionDelay: open ? `${120 + i * 55}ms` : '0ms' }}
              >
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) => cn('block flex-1 py-4 text-2xl font-medium tracking-tight', isActive ? 'text-ink' : 'text-ink/70')}
                  >
                    {item.label}
                  </NavLink>
                  {item.groups && (
                    <button
                      type="button"
                      aria-expanded={expanded === item.label}
                      aria-label={`Show ${item.label} pages`}
                      onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                      className="grid size-10 place-items-center rounded-full bg-lilac/70"
                    >
                      <Icon name="chevron-down" size={18} className={cn('transition-transform duration-500', expanded === item.label && 'rotate-180')} />
                    </button>
                  )}
                </div>
                {item.groups && (
                  <div className={cn('grid transition-[grid-template-rows] duration-500 ease-[var(--ease-premium)]', expanded === item.label ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-6 sm:grid-cols-3">
                        {item.groups.map((group) => (
                          <div key={group.title}>
                            <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-ink/45">{group.title}</p>
                            <ul className="space-y-1">
                              {group.links.map((link) => (
                                <li key={link.to}>
                                  <SmartLink to={link.to} onClick={onClose} className="block py-1.5 text-[15px] text-ink/75">
                                    {link.label}
                                  </SmartLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={cn('mt-auto pt-10 transition-all delay-500 duration-700', open ? 'opacity-100' : 'opacity-0')}
        >
          <p className="text-xs tracking-wide text-ink/55 first-letter:uppercase">{header.question}</p>
          <a href={contact.phoneHref} className="mt-1 block text-xl font-medium">{contact.phone}</a>
          <a href={contact.emailHref} className="mt-1 block text-ink/70">{contact.email}</a>
          <Button to={header.cta.to} className="mt-6" onClick={onClose}>
            {header.cta.label}
          </Button>
        </div>
      </div>
    </div>
  );
}
