import { CheckList } from '@/components/ui/CheckList.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Counter } from '@/components/motion/Counter.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "Numbers That Speak For Themselves". */
export function Achievements({ data }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-deep px-6 py-14 text-mist md:px-14 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-overlay" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 right-10 size-[26rem] animate-float rounded-full bg-periwinkle/30 blur-[100px]" />
          <div className="relative grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="Speak For Themselves" text={data.text} tone="mist" />
              <Reveal delay={200} className="mt-8 flex items-center gap-4">
                <img src={data.image} alt="" width="166" height="100" loading="lazy" decoding="async" className="h-12 w-auto" />
              </Reveal>
              <CheckList items={data.points} tone="mist" className="mt-8" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {data.stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 150} variant="scale">
                  <div className="rounded-[2rem] bg-mist/8 p-8 ring-1 ring-mist/12 backdrop-blur-sm transition-colors duration-500 hover:bg-mist/12 md:p-10">
                    <p className="text-6xl font-light tracking-tight md:text-7xl">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-3 text-sm tracking-wide text-mist/65">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
