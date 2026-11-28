import { useRef } from 'react';
import { useInView } from '@/hooks/useInView.js';
import { Img } from '@/components/ui/Img.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { CommunityBadge } from '@/components/ui/CommunityBadge.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { Counter } from '@/components/motion/Counter.jsx';

function Bar({ label, value, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between text-[15px]">
        <span className="font-medium capitalize">{label}</span>
        <Counter value={value} suffix="%" className="text-ink/60 tabular-nums" />
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-lilac">
        <div
          className="h-full rounded-full bg-gradient-to-r from-periwinkle to-ink transition-[width] duration-[1.8s] ease-[var(--ease-premium)]"
          style={{ width: inView ? `${value}%` : '0%', transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

/** "our progress" — animated progress bars with an image collage. */
export function Progress({ data }) {
  const [main, ...thumbs] = data.images;
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} text={data.text} />
          <div className="mt-10 space-y-7">
            {data.bars.map((bar, i) => (
              <Bar key={bar.label} {...bar} delay={i * 150} />
            ))}
          </div>
          <Reveal delay={200} className="mt-10 flex flex-wrap items-center gap-5">
            <Button to={data.cta.to}>{data.cta.label}</Button>
            <CommunityBadge community={data.community} />
          </Reveal>
        </div>

        <Reveal variant="scale" className="relative">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 row-span-3 overflow-hidden rounded-[2rem] bg-lilac">
              <Img src={main} alt="" className="size-full object-cover" />
            </div>
            {thumbs.map((src) => (
              <div key={src} className="overflow-hidden rounded-[1.5rem] bg-lilac">
                <Img src={src} alt="" className="aspect-[174/198] w-full object-cover" />
              </div>
            ))}
          </div>
          <img src={data.cards[1]} alt="" loading="lazy" decoding="async" className="absolute -bottom-8 -left-6 w-48 animate-float rounded-2xl shadow-[0_30px_60px_-30px_rgba(66,72,116,0.6)] md:w-60" />
          <img src={data.cards[0]} alt="" loading="lazy" decoding="async" className="absolute -top-8 right-1/3 w-32 animate-float-reverse rounded-2xl shadow-[0_30px_60px_-30px_rgba(66,72,116,0.6)] md:w-40" />
        </Reveal>
      </div>
    </section>
  );
}
