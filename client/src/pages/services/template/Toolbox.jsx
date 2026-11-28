import { cn } from '@/lib/cn.js';
import { Img } from '@/components/ui/Img.jsx';
import { Pill } from '@/components/ui/Pill.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Rail } from '@/components/ui/Rail.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "afford expensive digital tools" — swipeable image cards. */
export function Toolbox({ data }) {
  return (
    <section className="section-y overflow-hidden">
      <div className="container-page">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="digital tools" />
        <Reveal delay={150} className="mt-14">
          <Rail label="tools">
            {data.items.map((item, i) => (
              <article
                key={item.image}
                className={cn(
                  'group relative h-[420px] shrink-0 snap-start overflow-hidden rounded-[2rem] bg-lilac',
                  i % 2 === 1 ? 'w-[85%] sm:w-[520px]' : 'w-[75%] sm:w-[340px]',
                )}
              >
                <Img src={item.image} alt="" className="size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-mist">
                  <div>
                    <Pill tone="mist">{item.eyebrow}</Pill>
                    <h3 className="mt-3 text-xl font-medium capitalize">{item.title}</h3>
                    <p className="mt-1 text-sm text-mist/70">{item.text}</p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-ink transition-transform duration-700 group-hover:rotate-45">
                    <Icon name="arrow-up-right" size={16} />
                  </span>
                </div>
              </article>
            ))}
          </Rail>
        </Reveal>
      </div>
    </section>
  );
}
