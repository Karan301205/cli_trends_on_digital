import { cn } from '@/lib/cn.js';

export function CarouselDots({ count, index, onSelect, tone = 'ink', label = 'slide' }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Go to ${label} ${i + 1}`}
          aria-current={i === index}
          onClick={() => onSelect(i)}
          className={cn(
            'h-1.5 rounded-full transition-all duration-700 ease-[var(--ease-premium)]',
            i === index ? 'w-10' : 'w-4',
            tone === 'ink' ? (i === index ? 'bg-ink' : 'bg-ink/20 hover:bg-ink/40') : i === index ? 'bg-mist' : 'bg-mist/30 hover:bg-mist/50',
          )}
        />
      ))}
    </div>
  );
}
