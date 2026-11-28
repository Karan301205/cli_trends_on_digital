import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { CheckList } from '@/components/ui/CheckList.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

const ICONS = ['share', 'chart', 'youtube'];

/** "Our SEO Services Agency in Hyderabad". */
export function ServiceWhy({ data }) {
  const [main, secondary] = data.images;
  return (
    <section className="section-y">
      <div className="container-page grid items-start gap-16 lg:grid-cols-12">
        <Reveal variant="scale" className="relative pb-16 lg:col-span-5">
          <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-lilac to-periwinkle/50">
            <Img src={main} alt="" className="aspect-[4/4.6] w-full object-contain object-bottom pt-6" />
          </div>
          <div className="absolute right-0 bottom-0 w-1/2 overflow-hidden rounded-[2rem] bg-mist ring-8 ring-mist">
            <Img src={secondary} alt="" className="aspect-square w-full rounded-[1.5rem] bg-lilac object-cover" />
          </div>
          <img src={data.badge} alt="Certified" loading="lazy" decoding="async" className="absolute top-6 -left-4 size-24 animate-spin-slow rounded-full bg-mist p-2 shadow-lg md:size-28" />
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="in Hyderabad" text={data.text} />
          <CheckList items={data.points} className="mt-8 sm:grid-cols-3" />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {data.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 110}>
                <div className="group h-full rounded-[1.75rem] bg-white/50 p-6 ring-1 ring-ink/8 transition-all duration-500 hover:-translate-y-1 hover:bg-white/80">
                  <span className="grid size-11 place-items-center rounded-2xl bg-ink text-mist transition-transform duration-500 group-hover:rotate-[-6deg]">
                    <Icon name={ICONS[i % ICONS.length]} size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-medium capitalize">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200} className="mt-10 flex flex-col gap-6 rounded-[1.75rem] border border-dashed border-ink/20 p-6 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-2">
              {data.checklist.map((item) => (
                <li key={item} className="rounded-full bg-lilac/70 px-3.5 py-1.5 text-[13px] text-ink/80 first-letter:uppercase">
                  {item}
                </li>
              ))}
            </ul>
            <Button to={data.cta.to} size="sm" className="self-start md:self-auto">{data.cta.label}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
