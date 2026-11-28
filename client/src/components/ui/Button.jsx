import { cn } from '@/lib/cn.js';
import { Icon } from './Icon.jsx';
import { SmartLink } from './SmartLink.jsx';

const variants = {
  primary:
    'bg-ink text-mist shadow-[0_12px_30px_-14px_rgba(66,72,116,0.65)] hover:shadow-[0_22px_44px_-18px_rgba(66,72,116,0.8)] hover:-translate-y-0.5',
  light: 'bg-mist text-ink hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(10,12,40,0.6)]',
  outline: 'text-ink ring-1 ring-inset ring-ink/20 hover:bg-ink hover:text-mist hover:ring-ink',
  'outline-light': 'text-mist ring-1 ring-inset ring-mist/30 hover:bg-mist hover:text-ink hover:ring-mist',
};

const iconWrap = {
  primary: 'bg-mist/15 text-mist',
  light: 'bg-ink text-mist',
  outline: 'bg-ink/8 group-hover/btn:bg-mist/15',
  'outline-light': 'bg-mist/15 group-hover/btn:bg-ink/10',
};

const sizes = {
  sm: 'h-10 pl-4 pr-1.5 text-[13px] gap-2.5',
  md: 'h-12 pl-6 pr-2 text-sm gap-3',
  lg: 'h-14 pl-7 pr-2 text-[15px] gap-4',
};

/** Pill button with a sliding arrow. Renders a link when `to` is set. */
export function Button({ to, type = 'button', variant = 'primary', size = 'md', icon = 'arrow-up-right', className, children, ...rest }) {
  const classes = cn(
    'group/btn relative inline-flex shrink-0 items-center justify-between rounded-full font-medium tracking-wide',
    'transition-all duration-500 ease-[var(--ease-premium)] disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    !icon && 'pr-6',
    className,
  );

  const content = (
    <>
      <span className="first-letter:uppercase">{children}</span>
      {icon && (
        <span
          className={cn(
            'relative grid size-8 place-items-center overflow-hidden rounded-full transition-colors duration-500',
            size === 'lg' && 'size-10',
            size === 'sm' && 'size-7',
            iconWrap[variant],
          )}
        >
          <Icon
            name={icon}
            size={size === 'sm' ? 14 : 16}
            className="transition-transform duration-500 ease-[var(--ease-premium)] group-hover/btn:translate-x-5 group-hover/btn:-translate-y-5"
          />
          <Icon
            name={icon}
            size={size === 'sm' ? 14 : 16}
            className="absolute -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-premium)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
          />
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <SmartLink to={to} className={classes} {...rest}>
        {content}
      </SmartLink>
    );
  }
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}

/** Understated text link with an animated underline and arrow. */
export function TextLink({ to, children, className, tone = 'ink' }) {
  return (
    <SmartLink
      to={to}
      className={cn(
        'group/link inline-flex items-center gap-2 text-sm font-medium tracking-wide',
        tone === 'ink' ? 'text-ink' : 'text-mist',
        className,
      )}
    >
      <span className="relative first-letter:uppercase">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-premium)] group-hover/link:origin-left group-hover/link:scale-x-100" />
      </span>
      <Icon name="arrow-right" size={16} className="transition-transform duration-500 ease-[var(--ease-premium)] group-hover/link:translate-x-1" />
    </SmartLink>
  );
}
