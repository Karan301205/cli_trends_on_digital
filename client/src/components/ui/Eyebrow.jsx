import { cn } from '@/lib/cn.js';

export function Eyebrow({ children, tone = 'ink', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] sm:text-[11px] sm:tracking-[0.22em]',
        tone === 'ink' ? 'bg-white/45 text-ink/75 ring-1 ring-inset ring-ink/10' : 'bg-mist/8 text-mist/80 ring-1 ring-inset ring-mist/15',
        className,
      )}
    >
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 animate-pulse-soft rounded-full bg-periwinkle" />
        <span className="relative size-1.5 rounded-full bg-periwinkle" />
      </span>
      {children}
    </span>
  );
}
