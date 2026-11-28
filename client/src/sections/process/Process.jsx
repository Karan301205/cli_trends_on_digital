import { Img } from '@/components/ui/Img.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "How We Grow Your Business in 3 Simple Steps" — dark band with a step timeline. */
export function Process({ data }) {
  const [main, secondary] = data.images;
  return (
    <section className="relative overflow-hidden bg-ink text-mist md:mx-4 md:rounded-[3rem]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-overlay" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-20 size-[34rem] animate-float-reverse rounded-full bg-periwinkle/25 blur-[120px]" />
      <div className="container-page section-y relative">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="3 Simple Steps" text={data.text} tone="mist" layout="split" />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal variant="scale" className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] bg-mist/10">
              <Img src={main} alt="Our team planning a client campaign" className="aspect-[4/4.2] w-full object-cover" />
            </div>
            <div className="absolute -right-4 -bottom-10 w-[46%] overflow-hidden rounded-[1.5rem] bg-mist/10 ring-8 ring-ink md:-right-10">
              <Img src={secondary} alt="" className="aspect-square w-full object-cover" />
            </div>
          </Reveal>

          <ol className="relative lg:col-span-7">
            <span aria-hidden="true" className="absolute top-3 bottom-3 left-[27px] w-px bg-mist/15" />
            {data.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 160} className="relative flex gap-7 pb-12 last:pb-0">
                <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-mist text-lg font-medium text-ink shadow-[0_0_0_8px_var(--color-ink)]">
                  {i + 1}
                </span>
                <div className="pt-2">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-mist/45">Step {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-2 text-2xl font-medium">{step.title}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-mist/65">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
