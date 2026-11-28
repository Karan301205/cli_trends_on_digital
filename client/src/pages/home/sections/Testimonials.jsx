import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Rail } from '@/components/ui/Rail.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "what our clients say about us" — swipeable quote cards. */
export function Testimonials({ data }) {
  return (
    <section className="section-y overflow-hidden">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="about us" />
        </div>
        <Reveal delay={150} className="mt-14">
          <Rail label="testimonials" trackClassName="lg:grid lg:grid-cols-3 lg:overflow-visible" className="lg:[&>div:last-child]:hidden">
            {data.items.map((t, i) => (
              <figure
                key={`${t.name}-${i}`}
                className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-[2rem] bg-white/50 p-8 ring-1 ring-ink/8 transition-all duration-700 ease-[var(--ease-premium)] hover:bg-white/80 hover:shadow-[0_40px_70px_-45px_rgba(66,72,116,0.5)] sm:w-[60%] md:p-10 lg:w-auto"
              >
                <div>
                  <Icon name="quote" size={34} className="text-periwinkle" />
                  <blockquote className="mt-6 text-lg leading-relaxed text-ink/85">“{t.quote}”</blockquote>
                </div>
                <figcaption className="mt-10 flex items-center gap-4 border-t border-ink/10 pt-6">
                  <Img src={t.image} alt={t.name} className="size-14 rounded-full bg-lilac object-cover object-top" />
                  <span>
                    <span className="block font-medium capitalize">{t.name}</span>
                    <span className="block text-sm text-ink/60 capitalize">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Rail>
        </Reveal>
      </div>
    </section>
  );
}
