import { cn } from '@/lib/cn.js';

/** Thin progress line at the top while the next page's code is loading. */
export function RouteProgress({ active }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[150] h-[2px] overflow-hidden">
      <div
        className={cn(
          'h-full origin-left bg-gradient-to-r from-periwinkle via-ink to-periwinkle transition-[transform,opacity] ease-[var(--ease-premium)]',
          active ? 'scale-x-75 opacity-100 duration-[2500ms]' : 'scale-x-100 opacity-0 duration-500',
        )}
      />
    </div>
  );
}
