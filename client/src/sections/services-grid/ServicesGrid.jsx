import { coreServices } from '@shared/content/services.js';
import { pad } from '@/lib/text.js';
import { Img } from '@/components/ui/Img.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "we provide best services" — the six core services on a dark band. */
export function ServicesGrid({ eyebrow, title, cta }) {
  return (
    <section className="relative overflow-hidden bg-ink text-mist md:mx-4 md:rounded-[3rem]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-overlay" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 right-0 size-[36rem] animate-float rounded-full bg-periwinkle/25 blur-[120px]" />
      <div className="container-page section-y relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={eyebrow} title={title} highlight="best services" tone="mist" />
          {cta && (
            <Reveal delay={150} className="shrink-0">
              <Button to={cta.to} variant="light">{cta.label}</Button>
            </Reveal>
          )}
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] bg-mist/10 ring-1 ring-mist/10 sm:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 110} className="h-full">
              <article className="group relative flex h-full flex-col bg-ink p-8 transition-colors duration-700 ease-[var(--ease-premium)] hover:bg-[color-mix(in_oklab,var(--color-ink)_88%,var(--color-periwinkle))] md:p-10">
                <div className="flex items-start justify-between">
                  <span className="grid size-20 place-items-center rounded-[1.5rem] bg-mist/8 ring-1 ring-mist/10 transition-transform duration-700 ease-[var(--ease-premium)] group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
                    <Img src={service.image} alt="" className="size-14 object-contain" />
                  </span>
                  <span className="text-sm text-mist/35 tabular-nums">{pad(i)}</span>
                </div>
                <h3 className="mt-10 text-[1.4rem] leading-snug font-medium capitalize">{service.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-mist/65">{service.text}</p>
                <span aria-hidden="true" className="mt-8 h-px w-full origin-left scale-x-[0.15] bg-periwinkle transition-transform duration-1000 ease-[var(--ease-premium)] group-hover:scale-x-100" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
