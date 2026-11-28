import { useCarousel } from '@/hooks/useCarousel.js';
import { cn } from '@/lib/cn.js';
import { capFirst } from '@/lib/text.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Pill } from '@/components/ui/Pill.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { CarouselDots } from '@/components/ui/CarouselDots.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** Cross-fading feature slider ("full cycle software development"). */
export function ShowcaseSlider({ slides }) {
  const { index, goTo, next, prev, pauseProps } = useCarousel(slides.length, { interval: 6500 });

  return (
    <section className="pb-10">
      <div className="container-page">
        <Reveal variant="scale" {...pauseProps} className="relative h-[560px] overflow-hidden rounded-[2.5rem] bg-ink md:h-[600px]">
          {slides.map((slide, i) => (
            <div
              key={i}
              aria-hidden={i !== index}
              className={cn('absolute inset-0 transition-opacity duration-[1.4s] ease-[var(--ease-soft)]', i === index ? 'opacity-100' : 'opacity-0')}
            >
              <Img
                src={slide.image}
                alt=""
                priority={i === 0}
                className={cn('size-full object-cover transition-transform duration-[7s] ease-out', i === index ? 'scale-105' : 'scale-100')}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
            </div>
          ))}

          <div className="relative flex h-full flex-col justify-between p-7 text-mist md:p-14">
            <div className="grid max-w-2xl">
              {slides.map((slide, i) => (
                <div
                  key={i}
                  aria-hidden={i !== index}
                  className={cn(
                    '[grid-area:1/1] transition-all duration-1000 ease-[var(--ease-premium)]',
                    i === index ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0',
                  )}
                >
                  <Pill tone="mist">{slide.eyebrow}</Pill>
                  <h2 className="mt-6 text-5xl leading-[1.02] font-medium tracking-tight md:text-7xl">{capFirst(slide.title)}</h2>
                  <p className="mt-6 max-w-lg text-base leading-relaxed text-mist/75 md:text-lg">{slide.text}</p>
                  <Button to={slide.cta.to} variant="light" className="mt-9" tabIndex={i === index ? 0 : -1}>
                    {slide.cta.label}
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <span className="text-sm text-mist/60 tabular-nums">
                  <span className="text-mist">{String(index + 1).padStart(2, '0')}</span> / {String(slides.length).padStart(2, '0')}
                </span>
                <CarouselDots count={slides.length} index={index} onSelect={goTo} tone="mist" />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={prev} aria-label="Previous slide" className="grid size-12 place-items-center rounded-full ring-1 ring-mist/30 backdrop-blur-sm transition-colors hover:bg-mist hover:text-ink">
                  <Icon name="arrow-left" size={18} />
                </button>
                <button type="button" onClick={next} aria-label="Next slide" className="grid size-12 place-items-center rounded-full ring-1 ring-mist/30 backdrop-blur-sm transition-colors hover:bg-mist hover:text-ink">
                  <Icon name="arrow-right" size={18} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
