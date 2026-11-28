import { pad } from '@/lib/text.js';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "choose us" — numbered reasons; the illustration slides in on hover. */
export function ChooseUs({ data }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />
        <ol className="mt-14 grid border-t border-ink/10 md:grid-cols-2 md:gap-x-12">
          {data.items.map((item, i) => (
            <Reveal as="li" key={`${item}-${i}`} delay={(i % 2) * 100} className="border-b border-ink/10">
              <div className="group flex items-center gap-6 py-6 md:py-8">
                <span className="text-4xl font-light text-ink/25 tabular-nums transition-colors duration-500 group-hover:text-ink">{pad(i)}</span>
                <span className="flex-1 text-lg font-medium md:text-xl">{item}</span>
                <img
                  src={data.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-14 scale-50 rounded-2xl bg-lilac object-cover opacity-0 transition-all duration-700 ease-[var(--ease-premium)] group-hover:scale-100 group-hover:rotate-[-6deg] group-hover:opacity-100"
                />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
