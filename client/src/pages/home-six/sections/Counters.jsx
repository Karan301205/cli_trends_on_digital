import { Counter } from '@/components/motion/Counter.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

export function Counters({ items }) {
  return (
    <section aria-label="In numbers" className="py-10">
      <div className="container-page">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[2.5rem] bg-ink/10 ring-1 ring-ink/10 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={i * 100} className="flex flex-col-reverse bg-lilac/70 p-8 md:p-10">
              <dt className="mt-3 text-sm text-ink/60">{item.label}</dt>
              <dd className="text-5xl font-light tracking-tight md:text-6xl">
                <Counter value={item.value} suffix={item.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
