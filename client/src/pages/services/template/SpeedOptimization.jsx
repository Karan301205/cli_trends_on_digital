import { pad } from '@/lib/text.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

const ICONS = ['chart', 'target', 'mail'];

/** "complete site speed optimization services" on a dark band. */
export function SpeedOptimization({ data }) {
  return (
    <section className="relative overflow-hidden bg-ink text-mist md:mx-4 md:rounded-[3rem]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-overlay" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-20 size-[32rem] animate-float rounded-full bg-periwinkle/25 blur-[120px]" />
      <div className="container-page section-y relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading title={data.title} highlight="optimization services" text={data.text} tone="mist" />
          <Reveal delay={150} className="shrink-0">
            <Button to={data.cta.to} variant="light">{data.cta.label}</Button>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {data.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <div className="group h-full rounded-[2rem] bg-mist/6 p-8 ring-1 ring-mist/10 transition-colors duration-700 hover:bg-mist/12 md:p-10">
                <div className="flex items-center justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-mist text-ink transition-transform duration-700 ease-[var(--ease-premium)] group-hover:-translate-y-1">
                    <Icon name={ICONS[i % ICONS.length]} size={22} />
                  </span>
                  <span className="text-sm text-mist/35 tabular-nums">{pad(i)}</span>
                </div>
                <h3 className="mt-10 text-2xl font-medium">{item.title}</h3>
                <p className="mt-3 text-[15px] text-mist/65 first-letter:uppercase">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
