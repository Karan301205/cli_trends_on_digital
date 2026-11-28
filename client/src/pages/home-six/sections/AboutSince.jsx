import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

export function AboutSince({ data }) {
  const [main, secondary] = data.images;
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-16 lg:grid-cols-2">
        <Reveal variant="scale" className="relative pr-10 pb-10">
          <div className="overflow-hidden rounded-[2.5rem] bg-lilac">
            <Img src={main} alt="" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute right-0 bottom-0 w-1/2 overflow-hidden rounded-[2rem] bg-lilac ring-8 ring-mist">
            <Img src={secondary} alt="" className="aspect-[317/246] w-full object-cover" />
          </div>
          <div className="absolute top-8 -left-4 rounded-[1.5rem] bg-ink px-6 py-5 text-center text-mist shadow-xl md:-left-8">
            <span className="block text-xs uppercase tracking-[0.25em] text-mist/60">{data.since.label}</span>
            <span className="mt-1 block text-4xl font-light">{data.since.value}</span>
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} text={data.text} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {data.items.map((item, i) => (
              <Reveal as="li" key={i} delay={i * 90}>
                <div className="flex items-center gap-4 rounded-[1.5rem] bg-white/50 p-4 ring-1 ring-ink/8">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-mist">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <span className="text-[15px] font-medium">{item.title}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
