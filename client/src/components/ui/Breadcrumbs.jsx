import { SmartLink } from './SmartLink.jsx';
import { Icon } from './Icon.jsx';

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[13px] text-ink/60">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {last || !item.to ? (
                <span aria-current={last ? 'page' : undefined} className="text-ink">
                  {item.label}
                </span>
              ) : (
                <SmartLink to={item.to} className="transition-colors hover:text-ink">
                  {item.label}
                </SmartLink>
              )}
              {!last && <Icon name="chevron-right" size={14} className="text-ink/30" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
