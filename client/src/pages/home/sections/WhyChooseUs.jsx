import { cn } from '@/lib/cn.js';
import { pad } from '@/lib/text.js';
import { Img } from '@/components/ui/Img.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** Five reasons, laid out as a bento grid (two wide cards, three narrow). */
export function WhyChooseUs({ data }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="in Hyderabad?" text={data.text} layout="split" />
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {data.items.map((item, i) => {
            const wide = i < 2;
            return (
              <Reveal key={item.title} delay={(i % 3) * 110} className={cn(wide ? 'lg:col-span-3' : 'lg:col-span-2', i === 4 && 'md:col-span-2 lg:col-span-2')}>
                <article
                  className={cn(
                    'group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white/45 ring-1 ring-ink/8 transition-all duration-700 ease-[var(--ease-premium)] hover:bg-white/75 hover:shadow-[0_40px_70px_-45px_rgba(66,72,116,0.5)]',
                    wide && 'xl:flex-row',
                  )}
                >
                  <div className={cn('relative overflow-hidden bg-gradient-to-br from-lilac/80 to-periwinkle/40', wide ? 'xl:w-[46%]' : '')}>
                    <Img
                      src={item.image}
                      alt=""
                      className="aspect-[16/10] h-full w-full object-contain p-6 transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <span className="text-xs text-ink/40 tabular-nums">{pad(i)}</span>
                    <h3 className="mt-3 text-xl leading-snug font-medium">{item.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
