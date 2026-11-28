import { pad } from '@/lib/text.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "Helping Hyderabad Businesses Grow Online" with the list of focus areas. */
export function Results({ data }) {
  return (
    <section className="section-y">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="Grow Online" text={data.text} />
          <Reveal delay={250} className="mt-10">
            <Button to={data.cta.to} size="lg">{data.cta.label}</Button>
          </Reveal>
        </div>
        <ul className="border-t border-ink/10 lg:col-span-7">
          {data.list.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 80} variant="left" className="border-b border-ink/10">
              <div className="group flex items-center gap-6 px-2 py-6 transition-all duration-500 ease-[var(--ease-premium)] hover:bg-white/50 hover:px-6 md:py-7">
                <span className="text-sm text-ink/35 tabular-nums">{pad(i)}</span>
                <span className="flex-1 text-xl font-medium tracking-tight md:text-2xl">{item}</span>
                <span className="grid size-11 place-items-center rounded-full ring-1 ring-ink/15 transition-all duration-500 group-hover:rotate-45 group-hover:bg-ink group-hover:text-mist">
                  <Icon name="arrow-up-right" size={16} />
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
