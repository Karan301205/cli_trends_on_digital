import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Rail } from '@/components/ui/Rail.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "2356+ customer feedback's". */
export function Feedback({ data }) {
  return (
    <section className="section-y overflow-hidden">
      <div className="container-page">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />
        <Reveal delay={150} className="mt-14">
          <Rail label="reviews" trackClassName="lg:grid lg:grid-cols-3 lg:overflow-visible" className="lg:[&>div:last-child]:hidden">
            {data.items.map((item, i) => (
              <figure key={i} className="group w-[85%] shrink-0 snap-start overflow-hidden rounded-[2rem] bg-white/50 ring-1 ring-ink/8 sm:w-[60%] lg:w-auto">
                <div className="overflow-hidden">
                  <Img src={item.image} alt="" className="aspect-[3/2] w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-105" />
                </div>
                <div className="p-8">
                  <Icon name="quote" size={28} className="text-periwinkle" />
                  <blockquote className="mt-4 text-[15px] leading-relaxed text-ink/75">{item.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-ink/10 pt-5">
                    <span className="font-medium capitalize">{item.name}</span>
                    <span className="text-ink/55"> · {item.role}</span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </Rail>
        </Reveal>
      </div>
    </section>
  );
}
