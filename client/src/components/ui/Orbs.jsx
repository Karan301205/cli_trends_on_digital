import { cn } from '@/lib/cn.js';

/** Soft, slowly drifting colour fields used behind heroes and dark bands. */
export function Orbs({ className, tone = 'light' }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]', className)}
    >
      <div
        className={cn(
          'absolute -top-32 -right-24 size-[32rem] animate-float rounded-full blur-[110px]',
          tone === 'light' ? 'bg-periwinkle/55' : 'bg-periwinkle/30',
        )}
      />
      <div
        className={cn(
          'absolute top-1/3 -left-40 size-[26rem] animate-float-reverse rounded-full blur-[110px]',
          tone === 'light' ? 'bg-lilac' : 'bg-lilac/15',
        )}
      />
    </div>
  );
}
