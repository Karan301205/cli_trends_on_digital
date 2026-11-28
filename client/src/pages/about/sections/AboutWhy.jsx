import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

const ICONS = ['blocks', 'pen', 'user'];

/** "right reason choosing digital marketing". */
export function AboutWhy({ data }) {
  const [main, secondary] = data.images;
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} text={data.text} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {data.items.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 110}>
                <div className="group flex h-full flex-col gap-6 rounded-[1.75rem] bg-white/45 p-6 ring-1 ring-ink/8 transition-all duration-500 hover:-translate-y-1 hover:bg-ink hover:text-mist">
                  <span className="grid size-12 place-items-center rounded-2xl bg-lilac text-ink transition-colors duration-500 group-hover:bg-mist/15 group-hover:text-mist">
                    <Icon name={ICONS[i % ICONS.length]} size={22} />
                  </span>
                  <span className="text-lg font-medium capitalize">{item}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal variant="scale" className="relative pb-12">
          <div className="overflow-hidden rounded-[2.5rem] bg-lilac">
            <Img src={main} alt="" className="aspect-[5/4] w-full object-cover" />
          </div>
          <div className="absolute bottom-0 -left-4 w-[42%] overflow-hidden rounded-[1.75rem] bg-lilac ring-8 ring-mist md:-left-10">
            <Img src={secondary} alt="" className="aspect-square w-full object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
