import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

export function WorkingTogether({ data }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal variant="scale" className="relative overflow-hidden rounded-[2.5rem] bg-lilac lg:col-span-8">
            <Img src={data.image} alt="" className="aspect-[1195/618] size-full object-cover" />
            <div className="absolute right-5 bottom-5 left-5 flex flex-col gap-4 rounded-[1.75rem] bg-mist/85 p-6 backdrop-blur-xl sm:right-auto sm:max-w-sm">
              <h3 className="text-xl font-medium">{data.card.title}</h3>
              <Button to={data.card.cta.to} size="sm" className="self-start">{data.card.cta.label}</Button>
            </div>
          </Reveal>
          <ul className="grid gap-4 lg:col-span-4">
            {data.tools.map((tool, i) => (
              <Reveal as="li" key={tool.name} delay={i * 120}>
                <div className="group flex h-full items-center gap-5 rounded-[1.75rem] bg-white/50 p-6 ring-1 ring-ink/8 transition-colors duration-500 hover:bg-ink hover:text-mist">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-lilac text-ink transition-colors duration-500 group-hover:bg-mist">
                    <Icon name={tool.icon} size={22} />
                  </span>
                  <div className="flex-1">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-ink/50 transition-colors group-hover:text-mist/55">{tool.badge}</p>
                    <h3 className="mt-1 font-medium">{tool.name}</h3>
                  </div>
                  <span className="text-lg font-light line-through decoration-periwinkle decoration-2">{tool.price}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
