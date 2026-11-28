import { Img } from '@/components/ui/Img.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { ContactForm } from '@/features/contact/ContactForm.jsx';

/** "Let’s Start Your Next Dream Project" — enquiry form on a dark panel. */
export function LetsTalk({ data, source }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-mist md:px-14 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-overlay" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-20 size-[28rem] animate-float rounded-full bg-periwinkle/30 blur-[100px]" />
          <div className="relative grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="Next Dream Project" tone="mist" />
              {data.image && (
                <Reveal variant="scale" delay={200} className="mt-10 hidden overflow-hidden rounded-[2rem] bg-mist/10 lg:block">
                  <Img src={data.image} alt="" className="aspect-[4/3] w-full object-cover object-top" />
                </Reveal>
              )}
            </div>
            <Reveal delay={150} className="lg:col-span-7">
              <ContactForm variant="talk" tone="mist" submitLabel={data.submitLabel} source={source} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
