import { cn } from '@/lib/cn.js';
import { capFirst } from '@/lib/text.js';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { SplitText } from '@/components/motion/SplitText.jsx';
import { Eyebrow } from './Eyebrow.jsx';

/**
 * Eyebrow + animated title + optional intro text.
 * layout="split" puts the text in a second column on large screens.
 */
export function SectionHeading({ eyebrow, title, highlight, text, align = 'left', tone = 'ink', layout = 'stack', as = 'h2', className, children }) {
  const dark = tone === 'mist';
  const paragraphs = Array.isArray(text) ? text : text ? [text] : [];

  const intro = paragraphs.length > 0 && (
    <Reveal delay={150} className={cn('space-y-4 text-[15px] leading-relaxed md:text-base', dark ? 'text-mist/70' : 'text-ink/70')}>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </Reveal>
  );

  return (
    <div
      className={cn(
        layout === 'split' ? 'grid gap-8 lg:grid-cols-12 lg:items-end' : 'flex flex-col gap-6',
        align === 'center' && layout !== 'split' && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('flex flex-col gap-6', layout === 'split' && 'lg:col-span-7', align === 'center' && 'items-center')}>
        {eyebrow && (
          <Reveal variant="blur">
            <Eyebrow tone={dark ? 'mist' : 'ink'}>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <SplitText
          as={as}
          text={capFirst(title)}
          highlight={highlight}
          highlightClassName={dark ? 'font-light italic text-periwinkle' : undefined}
          className={cn(
            'max-w-3xl text-[2rem] leading-[1.12] font-medium sm:text-4xl lg:text-[3.15rem] lg:leading-[1.08]',
            dark ? 'text-mist' : 'text-ink',
          )}
        />
      </div>
      {layout === 'split' ? <div className="lg:col-span-5 lg:pb-2">{intro}{children}</div> : (
        <>
          {intro && <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>{intro}</div>}
          {children}
        </>
      )}
    </div>
  );
}
