import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { header } from '@shared/content/site.js';
import { cn } from '@/lib/cn.js';
import { useScrollState } from '@/hooks/useScrollState.js';
import { Button } from '@/components/ui/Button.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Logo } from './Logo.jsx';
import { DesktopNav } from './DesktopNav.jsx';
import { MobileMenu } from './MobileMenu.jsx';

export function Header() {
  const { scrolled, hidden } = useScrollState();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-premium)]',
          hidden && !menuOpen && '-translate-y-full',
        )}
      >
        <div className={cn('transition-[padding] duration-700 ease-[var(--ease-premium)]', scrolled ? 'px-3 pt-3 md:px-5' : 'px-0 pt-0')}>
          <div
            className={cn(
              'mx-auto flex items-center justify-between gap-6 transition-all duration-700 ease-[var(--ease-premium)]',
              scrolled
                ? 'h-[68px] max-w-[78rem] rounded-full bg-white/65 pr-2.5 pl-5 shadow-[0_18px_50px_-28px_rgba(66,72,116,0.45)] ring-1 ring-ink/8 backdrop-blur-xl md:pl-6'
                : 'h-[88px] max-w-[80rem] px-5 md:px-8 xl:px-10',
            )}
          >
            <Logo />
            <DesktopNav />
            <div className="flex items-center gap-3">
              <a href={header.phoneHref} className="group hidden items-center gap-3 2xl:flex">
                <span className="grid size-10 place-items-center rounded-full bg-lilac/70 text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-mist">
                  <Icon name="phone" size={16} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] tracking-wide text-ink/55 first-letter:uppercase">{header.question}</span>
                  <span className="block text-sm font-medium text-ink">{header.phone}</span>
                </span>
              </a>
              <Button to={header.cta.to} size="sm" className="hidden sm:inline-flex">
                {header.cta.label}
              </Button>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="relative grid size-11 place-items-center rounded-full bg-ink text-mist transition-transform duration-500 hover:scale-105 xl:hidden"
              >
                <span className={cn('absolute h-px w-4 bg-current transition-transform duration-500', menuOpen ? 'rotate-45' : '-translate-y-[4px]')} />
                <span className={cn('absolute h-px bg-current transition-all duration-500', menuOpen ? 'w-4 -rotate-45' : 'w-2.5 translate-x-[3px] translate-y-[4px]')} />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
