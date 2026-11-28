import { Accordion } from '@/components/ui/Accordion.jsx';
import { Img } from '@/components/ui/Img.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** Questions & answers; the heading stays in view while reading on large screens. */
export function FaqSection({ eyebrow, title, items, image, children }) {
  return (
    <section className="section-y">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow={eyebrow} title={title} />
            {image && (
              <Reveal variant="scale" delay={150} className="mt-10 overflow-hidden rounded-[2rem] bg-lilac">
                <Img src={image} alt="" className="aspect-[4/3] w-full object-cover" />
              </Reveal>
            )}
            {children}
          </div>
        </div>
        <Reveal delay={120} className="lg:col-span-7">
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
