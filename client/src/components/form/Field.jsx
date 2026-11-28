import { useId } from 'react';
import { cn } from '@/lib/cn.js';

/**
 * Text input / textarea with a floating label. Pass `multiline` for a textarea.
 * tone="mist" for dark backgrounds.
 */
export function Field({ label, name, type = 'text', multiline = false, required = false, error, tone = 'ink', className, ...rest }) {
  const id = useId();
  const Tag = multiline ? 'textarea' : 'input';
  const dark = tone === 'mist';

  return (
    <div className={cn('relative', className)}>
      <Tag
        id={id}
        name={name}
        type={multiline ? undefined : type}
        required={required}
        placeholder=" "
        rows={multiline ? 5 : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          'peer block w-full resize-none rounded-2xl border bg-transparent px-5 pt-6 pb-2.5 text-[15px] outline-none transition-[border-color,background-color,box-shadow] duration-300',
          dark
            ? 'border-mist/15 bg-mist/5 text-mist focus:border-mist/50 focus:bg-mist/10'
            : 'border-ink/12 bg-white/50 text-ink focus:border-ink/50 focus:bg-white/80 focus:shadow-[0_10px_30px_-20px_rgba(66,72,116,0.5)]',
          error && (dark ? 'border-periwinkle' : 'border-ink/70'),
          multiline && 'min-h-36',
        )}
        {...rest}
      />
      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute left-5 top-4 origin-left text-[15px] transition-all duration-300 ease-[var(--ease-soft)]',
          'peer-focus:top-2 peer-focus:text-[11px] peer-focus:tracking-wide peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-wide',
          dark ? 'text-mist/55' : 'text-ink/50',
        )}
      >
        <span className="first-letter:uppercase inline-block">{label}</span>
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {error && (
        <p id={`${id}-error`} className={cn('mt-1.5 pl-2 text-xs', dark ? 'text-periwinkle' : 'text-ink')}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="nickname" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
