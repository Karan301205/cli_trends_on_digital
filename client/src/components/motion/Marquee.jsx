import { cn } from '@/lib/cn.js';

/**
 * Endless horizontal ticker. Content is rendered twice and shifted by 50% for a
 * seamless loop; it pauses on hover and stops for reduced-motion users.
 */
export function Marquee({ children, duration = 45, reverse = false, className, itemClassName, fade = true }) {
  return (
    <div className={cn('group relative flex overflow-hidden', fade && 'mask-fade-x', className)}>
      <div
        className="flex w-max shrink-0 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ '--marquee-duration': `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1 || undefined} className={cn('flex shrink-0 items-center', itemClassName)}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
