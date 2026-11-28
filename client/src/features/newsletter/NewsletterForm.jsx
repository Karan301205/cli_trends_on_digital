import { useFormSubmit } from '@/hooks/useFormSubmit.js';
import { Honeypot } from '@/components/form/Field.jsx';
import { FormStatus } from '@/components/form/FormStatus.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { cn } from '@/lib/cn.js';

export function NewsletterForm({ tone = 'mist' }) {
  const dark = tone === 'mist';
  const { onSubmit, status, message, errors, submitting } = useFormSubmit('/api/newsletter');

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <div className="relative">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={errors.email ? true : undefined}
          className={cn(
            'h-14 w-full rounded-full border pr-16 pl-6 text-[15px] outline-none transition-colors duration-300',
            dark
              ? 'border-mist/15 bg-mist/5 text-mist placeholder:text-mist/40 focus:border-mist/45 focus:bg-mist/10'
              : 'border-ink/12 bg-white/60 text-ink placeholder:text-ink/40 focus:border-ink/40 focus:bg-white/90',
          )}
        />
        <button
          type="submit"
          disabled={submitting}
          aria-label="Subscribe"
          className={cn(
            'group absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full transition-transform duration-500 hover:scale-105 disabled:opacity-60',
            dark ? 'bg-mist text-ink' : 'bg-ink text-mist',
          )}
        >
          <Icon name={submitting ? 'refresh' : 'arrow-right'} size={18} className={submitting ? 'animate-spin' : 'transition-transform duration-500 group-hover:translate-x-0.5'} />
        </button>
        <Honeypot />
      </div>
      <FormStatus status={status} message={message} tone={tone} />
    </form>
  );
}
