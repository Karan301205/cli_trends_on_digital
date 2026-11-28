import { useCarousel } from '@/hooks/useCarousel.js';
import { cn } from '@/lib/cn.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { CarouselDots } from '@/components/ui/CarouselDots.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** Client quote slider with portrait and preview thumbnails (About page). */
export function AboutTestimonials({ data }) {
  const { index, goTo, next, prev, pauseProps } = useCarousel(data.items.length, { interval: 7000 });

  return (
    <section className="section-y">
      <div className="container-page">
        <div {...pauseProps} className="grid items-center gap-12 rounded-[2.5rem] bg-white/45 p-6 ring-1 ring-ink/8 md:p-12 lg:grid-cols-12 lg:gap-16">
          <Reveal variant="scale" className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] bg-gradient-to-b from-lilac to-periwinkle/60">
              <Img src={data.image} alt="Client portrait" className="aspect-[4/4.6] w-full object-cover object-top" />
            </div>
            <div className="absolute -bottom-6 left-6 flex gap-3">
              {data.previews.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" decoding="async" className="size-16 rounded-2xl bg-mist object-cover ring-4 ring-mist" />
              ))}
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Icon name="quote" size={44} className="text-periwinkle" />
            <div className="relative mt-6 grid">
              {data.items.map((item, i) => (
                <figure
                  key={i}
                  aria-hidden={i !== index}
                  className={cn(
                    '[grid-area:1/1] transition-all duration-1000 ease-[var(--ease-premium)]',
                    i === index ? 'translate-y-0 opacity-100 blur-0' : 'pointer-events-none translate-y-4 opacity-0 blur-sm',
                  )}
                >
                  <blockquote className="text-2xl leading-snug font-light tracking-tight md:text-[2rem]">“{item.quote}”</blockquote>
                  <figcaption className="mt-8">
                    <span className="block text-lg font-medium capitalize">{item.name}</span>
                    <span className="block text-sm text-ink/60 capitalize">{item.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-10 flex items-center justify-between gap-6 border-t border-ink/10 pt-6">
              <CarouselDots count={data.items.length} index={index} onSelect={goTo} label="testimonial" />
              <div className="flex gap-3">
                <button type="button" onClick={prev} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-mist">
                  <Icon name="arrow-left" size={18} />
                </button>
                <button type="button" onClick={next} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-mist">
                  <Icon name="arrow-right" size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
