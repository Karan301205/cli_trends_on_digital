import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { mainNav } from '@shared/content/navigation.js';
import { cn } from '@/lib/cn.js';
import { prefetchRoute } from '@/app/prefetch.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { MegaMenu } from './MegaMenu.jsx';

const linkClass = ({ isActive }) =>
  cn(
    'group relative px-3.5 py-2 text-[14px] font-medium tracking-wide transition-colors duration-300',
    isActive ? 'text-ink' : 'text-ink/65 hover:text-ink',
  );

function Underline() {
  return (
    <span className="absolute inset-x-3.5 -bottom-0.5 h-px origin-center scale-x-0 bg-ink transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
  );
}

export function DesktopNav() {
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimer = useRef();
  const { pathname } = useLocation();

  useEffect(() => setOpenMenu(null), [pathname]);

  const open = (label) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  };

  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center">
        {mainNav.map((item) =>
          item.groups ? (
            <li key={item.label} className="relative" onMouseEnter={() => open(item.label)} onMouseLeave={scheduleClose}>
              <div className="flex items-center">
                <NavLink to={item.to} end={false} className={linkClass} onFocus={() => prefetchRoute(item.to)}>
                  {item.label}
                  <Underline />
                </NavLink>
                <button
                  type="button"
                  aria-expanded={openMenu === item.label}
                  aria-label={`${item.label} menu`}
                  onClick={() => (openMenu === item.label ? setOpenMenu(null) : open(item.label))}
                  className="-ml-2.5 grid size-7 place-items-center rounded-full text-ink/60 transition-colors hover:text-ink"
                >
                  <Icon
                    name="chevron-down"
                    size={14}
                    className={cn('transition-transform duration-500', openMenu === item.label && 'rotate-180')}
                  />
                </button>
              </div>
              <MegaMenu item={item} open={openMenu === item.label} onClose={() => setOpenMenu(null)} />
            </li>
          ) : (
            <li key={item.label}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={linkClass}
                onMouseEnter={() => prefetchRoute(item.to)}
                onFocus={() => prefetchRoute(item.to)}
              >
                {item.label}
                <Underline />
              </NavLink>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
