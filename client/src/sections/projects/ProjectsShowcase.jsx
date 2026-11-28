import { cn } from '@/lib/cn.js';
import { capFirst } from '@/lib/text.js';
import { Img } from '@/components/ui/Img.jsx';
import { Pill } from '@/components/ui/Pill.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "our projects" — three staggered project tiles. */
export function ProjectsShowcase({ eyebrow, title, items }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} highlight="at your fingertips!" />
        <div className="mt-16 grid gap-6 md:grid-cols-3 md:gap-8">
          {items.map((item, i) => (
            <Reveal key={`${item.image}-${i}`} delay={i * 140} className={cn(i === 1 && 'md:translate-y-16')}>
              <figure className="group relative overflow-hidden rounded-[2rem] bg-lilac">
                <Img
                  src={item.image}
                  alt={capFirst(item.title)}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-premium)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <Pill tone="mist">{item.category}</Pill>
                    <p className="mt-3 text-xl font-medium text-mist capitalize">{item.title}</p>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mist text-ink transition-transform duration-700 ease-[var(--ease-premium)] group-hover:rotate-45">
                    <Icon name="arrow-up-right" size={18} />
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
