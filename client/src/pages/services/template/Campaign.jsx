import { Img } from '@/components/ui/Img.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { CheckList } from '@/components/ui/CheckList.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "Efficient Consulting Agency". */
export function Campaign({ data }) {
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal variant="scale" className="overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-lilac to-periwinkle/50">
          <Img src={data.image} alt="" className="aspect-[5/5.2] w-full object-contain object-bottom" />
        </Reveal>
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="Consulting Agency" text={data.text} />
          <CheckList items={data.points} className="mt-8" />
          <Reveal delay={250} className="mt-10">
            <Button to={data.cta.to}>{data.cta.label}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
