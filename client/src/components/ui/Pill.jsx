import { cn } from '@/lib/cn.js';

export function Pill({ children, tone = 'ink', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em]',
        tone === 'ink' && 'bg-lilac/70 text-ink/80',
        tone === 'mist' && 'bg-mist/15 text-mist backdrop-blur-md',
        tone === 'white' && 'bg-white/80 text-ink backdrop-blur-md',
        className,
      )}
    >
      {children}
    </span>
  );
}
