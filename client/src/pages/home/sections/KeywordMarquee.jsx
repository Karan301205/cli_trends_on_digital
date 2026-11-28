import { Marquee } from '@/components/motion/Marquee.jsx';
import { Icon } from '@/components/ui/Icon.jsx';

/** Slow ticker of what we do, alternating solid and outlined type. */
export function KeywordMarquee({ words }) {
  return (
    <div aria-hidden="true" className="border-y border-ink/10 py-6 md:py-8">
      <Marquee duration={60} itemClassName="gap-10 pr-10 md:gap-14 md:pr-14">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center gap-10 md:gap-14">
            <span
              className={
                i % 2
                  ? 'text-3xl font-light tracking-tight whitespace-nowrap text-transparent [-webkit-text-stroke:1px_var(--color-ink)] md:text-5xl'
                  : 'text-3xl font-light tracking-tight whitespace-nowrap text-ink md:text-5xl'
              }
            >
              {word}
            </span>
            <Icon name="spark" size={26} className="shrink-0 text-periwinkle" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
