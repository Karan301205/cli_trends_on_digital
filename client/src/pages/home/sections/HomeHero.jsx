import { useRef } from 'react';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Orbs } from '@/components/ui/Orbs.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { CommunityBadge } from '@/components/ui/CommunityBadge.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { SplitText } from '@/components/motion/SplitText.jsx';
import { Counter } from '@/components/motion/Counter.jsx';

export function HomeHero({ data, metrics }) {
  const ref = useRef(null);
  const traffic = metrics.find((m) => m.label === 'Average Traffic Growth');
  const keywords = metrics.find((m) => m.label === 'Keywords Ranked');

  // A soft light that follows the cursor (CSS variables only, no re-renders).
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative overflow-hidden pt-32 pb-20 md:pt-40 lg:pb-28">
      <Orbs />
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000_15%,transparent_70%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ background: 'radial-gradient(520px circle at var(--mx, 70%) var(--my, 30%), rgba(255,255,255,0.55), transparent 60%)' }}
      />

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal variant="blur">
            <Eyebrow>{data.eyebrow}</Eyebrow>
          </Reveal>
          <SplitText
            as="h1"
            text={data.title}
            highlight={data.highlight}
            delay={150}
            className="mt-7 text-[2.5rem] leading-[1.06] font-medium tracking-tight text-ink sm:text-[3.4rem] lg:text-[3.7rem] xl:text-[4.1rem]"
          />
          <Reveal delay={450} className="mt-7 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">
            <p>{data.text}</p>
          </Reveal>
          <Reveal as="ul" delay={550} className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {data.points.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-[15px] font-medium text-ink/85">
                <span className="grid size-6 place-items-center rounded-full bg-ink text-mist">
                  <Icon name="check" size={13} strokeWidth={2.4} />
                </span>
                {point}
              </li>
            ))}
          </Reveal>
          <Reveal delay={650} className="mt-10 flex flex-wrap items-center gap-5">
            <Button to={data.cta.to} size="lg">{data.cta.label}</Button>
            <CommunityBadge community={data.community} />
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal variant="scale" delay={250} className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-gradient-to-b from-white/70 via-lilac to-periwinkle/70 px-6 pt-24 pb-8 ring-1 ring-white/60">
              <div aria-hidden="true" className="absolute inset-x-10 top-10 bottom-1/3 rounded-t-[999px] border border-ink/10" />
              <Img src={data.image} alt="Digital marketing growth illustration" priority className="relative w-full" />
            </div>

            <div className="absolute top-1/3 -left-4 animate-float rounded-2xl bg-white/95 px-5 py-4 shadow-[0_24px_50px_-28px_rgba(66,72,116,0.6)] ring-1 ring-ink/5 md:-left-12">
              <p className="text-3xl font-medium tracking-tight">
                <Counter value={traffic.value} suffix={traffic.suffix} />
              </p>
              <p className="mt-1 text-xs text-ink/60">{traffic.label}</p>
            </div>
            <div className="absolute -right-2 bottom-16 animate-float-reverse rounded-2xl bg-ink px-5 py-4 text-mist shadow-[0_24px_50px_-24px_rgba(66,72,116,0.9)] md:-right-8">
              <p className="text-3xl font-medium tracking-tight">
                <Counter value={keywords.value} suffix={keywords.suffix} />
              </p>
              <p className="mt-1 text-xs text-mist/65">{keywords.label}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
