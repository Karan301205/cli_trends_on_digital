import { pad } from '@/lib/text.js';
import { Img } from '@/components/ui/Img.jsx';
import { Pill } from '@/components/ui/Pill.jsx';
import { CheckList } from '@/components/ui/CheckList.jsx';
import { TextLink } from '@/components/ui/Button.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "smart ideas for your brands are here!" — three idea cards. */
export function SmartIdeas({ data }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="are here!" align="center" />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {data.items.map((item, i) => (
            <Reveal key={`${item.title}-${i}`} delay={i * 120} className="h-full">
              <article className="group flex h-full flex-col rounded-[2rem] bg-white/45 p-3 ring-1 ring-ink/8 transition-all duration-700 ease-[var(--ease-premium)] hover:-translate-y-1.5 hover:bg-white/75 hover:shadow-[0_40px_70px_-40px_rgba(66,72,116,0.45)]">
                {item.image ? (
                  <div className="overflow-hidden rounded-[1.5rem] bg-lilac/60">
                    <Img src={item.image} alt="" className="aspect-[4/3] w-full object-contain p-6 transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-105" />
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/9] items-end justify-between overflow-hidden rounded-[1.5rem] bg-ink p-6 text-mist">
                    <span aria-hidden="true" className="absolute -top-16 -right-10 size-48 rounded-full bg-periwinkle/40 blur-2xl transition-transform duration-1000 group-hover:scale-125" />
                    {item.tag && <Pill tone="mist" className="relative">{item.tag}</Pill>}
                    <span className="relative text-6xl font-light text-mist/30">{pad(i)}</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5 pt-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-medium capitalize">{item.title}</h3>
                    {item.image && <span className="text-xs text-ink/40 tabular-nums">{pad(i)}</span>}
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{item.text}</p>
                  <CheckList items={item.points} columns={2} size="sm" className="mt-6" stagger={40} />
                  {item.cta && (
                    <div className="mt-auto pt-7">
                      <TextLink to={item.cta.to}>{item.cta.label}</TextLink>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
