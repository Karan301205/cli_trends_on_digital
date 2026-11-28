import { cn } from '@/lib/cn.js';

/** "Joined Our Community — 150k Creators" chip with avatar stack. */
export function CommunityBadge({ community, className }) {
  return (
    <div className={cn('inline-flex items-center gap-4 rounded-full bg-white/60 py-2 pr-6 pl-2 ring-1 ring-ink/8 backdrop-blur-md', className)}>
      <img src={community.image} alt="" width="103" height="48" className="h-10 w-auto" loading="lazy" decoding="async" />
      <p className="text-[13px] leading-tight text-ink/65">
        {community.label}
        <span className="mt-0.5 block text-base font-medium text-ink">
          {community.value} <span className="font-normal text-ink/70">{community.suffix}</span>
        </span>
      </p>
    </div>
  );
}
