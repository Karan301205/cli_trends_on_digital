import { cn } from '@/lib/cn.js';
import { Icon } from '@/components/ui/Icon.jsx';

/** Success / error line shown under a form after submitting. */
export function FormStatus({ status, message, tone = 'ink' }) {
  if (status !== 'success' && status !== 'error') return <p aria-live="polite" className="sr-only" />;
  const ok = status === 'success';
  return (
    <p
      aria-live="polite"
      className={cn(
        'flex animate-pop-in items-start gap-2.5 rounded-2xl px-4 py-3 text-sm',
        tone === 'ink' ? 'bg-white/70 text-ink' : 'bg-mist/10 text-mist',
      )}
    >
      <span className={cn('mt-0.5 grid size-5 shrink-0 place-items-center rounded-full', ok ? 'bg-ink text-mist' : 'bg-periwinkle text-ink')}>
        <Icon name={ok ? 'check' : 'close'} size={12} strokeWidth={2.2} />
      </span>
      {message}
    </p>
  );
}
