import { cn } from '@/lib/cn.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';

export function Pagination({ page, pages, hrefFor }) {
  if (pages < 2) return null;
  const item = 'grid size-12 place-items-center rounded-full text-sm font-medium transition-colors duration-300';
  return (
    <nav aria-label="Blog pages" className="flex items-center gap-2">
      {page > 1 && (
        <SmartLink to={hrefFor(page - 1)} aria-label="Previous page" className={cn(item, 'ring-1 ring-ink/15 hover:bg-ink hover:text-mist')}>
          <Icon name="arrow-left" size={16} />
        </SmartLink>
      )}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <SmartLink
          key={n}
          to={hrefFor(n)}
          aria-current={n === page ? 'page' : undefined}
          className={cn(item, n === page ? 'bg-ink text-mist' : 'ring-1 ring-ink/15 hover:bg-ink hover:text-mist')}
        >
          {n}
        </SmartLink>
      ))}
      {page < pages && (
        <SmartLink to={hrefFor(page + 1)} aria-label="Next page" className={cn(item, 'ring-1 ring-ink/15 hover:bg-ink hover:text-mist')}>
          <Icon name="arrow-right" size={16} />
        </SmartLink>
      )}
    </nav>
  );
}
