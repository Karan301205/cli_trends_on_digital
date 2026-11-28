import { useState } from 'react';
import { cn } from '@/lib/cn.js';
import { Img } from '@/components/ui/Img.jsx';
import { Pill } from '@/components/ui/Pill.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "our best projects" with category filters; non-matching tiles fade back. */
export function ProjectFilter({ data }) {
  const [active, setActive] = useState('All');

  return (
    <section className="section-y">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} />
          <Reveal delay={150} className="no-scrollbar -mx-5 overflow-x-auto px-5">
            <div role="group" aria-label="Filter projects" className="inline-flex gap-1 rounded-full bg-white/50 p-1.5 ring-1 ring-ink/8">
              {data.filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active === f}
                  onClick={() => setActive(f)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm whitespace-nowrap capitalize transition-all duration-500',
                    active === f ? 'bg-ink text-mist shadow-md' : 'text-ink/65 hover:text-ink',
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="mt-14 grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => {
            const shown = active === 'All' || item.category === active;
            return (
              <Reveal
                key={item.image}
                delay={(i % 3) * 100}
                className={cn(i === 0 && 'sm:col-span-2', i === 2 && 'lg:row-span-2')}
              >
                <figure
                  className={cn(
                    'group relative size-full overflow-hidden rounded-[2rem] bg-lilac transition-all duration-700 ease-[var(--ease-premium)]',
                    shown ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-25 grayscale',
                  )}
                >
                  <Img src={item.image} alt="" className="size-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-0 left-0 p-6">
                    <Pill tone="mist">{item.category}</Pill>
                    <p className="mt-2 text-lg font-medium text-mist capitalize">{item.title}</p>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
