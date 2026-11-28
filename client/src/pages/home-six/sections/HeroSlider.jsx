import { useCarousel } from '@/hooks/useCarousel.js';
import { cn } from '@/lib/cn.js';
import { Orbs } from '@/components/ui/Orbs.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { CarouselDots } from '@/components/ui/CarouselDots.jsx';

/** Typographic hero slider ("Digital solutions to better engage your audience"). */
export function HeroSlider({ slides }) {
  const { index, goTo, pauseProps } = useCarousel(slides.length, { interval: 6000 });

  return (
    <section {...pauseProps} className="relative overflow-hidden pt-40 pb-20 md:pt-52 md:pb-28">
      <Orbs />
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000_15%,transparent_70%)]" />
      <div className="container-page relative">
        <div className="grid">
          {slides.map((slide, i) => (
            <div
              key={i}
              aria-hidden={i !== index}
              className={cn(
                '[grid-area:1/1] transition-all duration-[1.1s] ease-[var(--ease-premium)]',
                i === index ? 'translate-y-0 opacity-100 blur-0' : 'pointer-events-none translate-y-8 opacity-0 blur-md',
              )}
            >
              {i === 0 ? (
                <h1 className="max-w-5xl text-[2.75rem] leading-[1.04] font-medium tracking-tight sm:text-6xl lg:text-[5.5rem]">{slide.title}</h1>
              ) : (
                <p className="max-w-5xl text-[2.75rem] leading-[1.04] font-medium tracking-tight sm:text-6xl lg:text-[5.5rem]">{slide.title}</p>
              )}
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">{slide.text}</p>
              <Button to={slide.cta.to} size="lg" className="mt-10" tabIndex={i === index ? 0 : -1}>
                {slide.cta.label}
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-14 flex items-center gap-5 border-t border-ink/10 pt-6">
          <span className="text-sm text-ink/55 tabular-nums">
            <span className="text-ink">{String(index + 1).padStart(2, '0')}</span> / {String(slides.length).padStart(2, '0')}
          </span>
          <CarouselDots count={slides.length} index={index} onSelect={goTo} />
        </div>
      </div>
    </section>
  );
}
