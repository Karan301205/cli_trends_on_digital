import { site } from '@shared/content/site.js';
import { cn } from '@/lib/cn.js';
import { SmartLink } from '@/components/ui/SmartLink.jsx';

export function Logo({ className, onClick }) {
  return (
    <SmartLink to="/" onClick={onClick} aria-label={`${site.name} — home`} className={cn('group inline-flex items-center', className)}>
      <img
        src={site.logo.src}
        alt={site.logo.alt}
        width="300"
        height="288"
        className="h-11 w-auto transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04] md:h-12"
      />
    </SmartLink>
  );
}
