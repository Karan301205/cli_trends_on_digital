import { cn } from '@/lib/cn.js';
import { Counter } from '@/components/motion/Counter.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** Six headline numbers that count up as they come into view. */
export function MetricsBand({ metrics }) {
  return (
    <section aria-label="Results in numbers" className="py-10">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-lilac via-lilac/70 to-periwinkle/60 p-2">
          <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-40" />
          <dl className="relative grid grid-cols-2 lg:grid-cols-3">
            {metrics.map((m, i) => (
              <Reveal
                key={m.label}
                delay={(i % 3) * 120}
                className={cn(
                  'flex flex-col gap-5 border-ink/10 p-6 md:gap-7 md:p-10',
                  i % 2 === 1 && 'max-lg:border-l',
                  i >= 2 && 'max-lg:border-t',
                  i % 3 !== 0 && 'lg:border-l',
                  i >= 3 && 'lg:border-t',
                )}
              >
                <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink/55 first-letter:uppercase">{m.label}</dt>
                <dd>
                  <span className="block text-5xl font-light tracking-tight text-ink md:text-7xl">
                    <Counter value={m.value} suffix={m.suffix} />
                  </span>
                  {m.note && <span className="mt-2 block text-sm text-ink/60">{m.note}</span>}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
