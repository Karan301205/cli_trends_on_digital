import { capFirst } from '@/lib/text.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "Putting our focus On Changing the Way of Web & Mobile UX." */
export function FocusBanner({ data }) {
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <Reveal variant="scale" className="relative rounded-[2.5rem] bg-gradient-to-br from-lilac to-periwinkle/60 p-8 md:p-14">
          <div aria-hidden="true" className="absolute inset-0 rounded-[2.5rem] bg-dots opacity-40" />
          <div className="relative animate-float rounded-[1.75rem] bg-white p-4 shadow-[0_40px_80px_-40px_rgba(66,72,116,0.6)]">
            <Img src={data.image} alt="Performance chart" className="w-full" />
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight="Web & Mobile UX." />
          <Reveal delay={200} className="mt-8 inline-flex items-center gap-4 rounded-full bg-white/60 py-3 pr-6 pl-3 ring-1 ring-ink/8">
            <span className="flex gap-0.5 rounded-full bg-ink px-3 py-2 text-periwinkle">
              {Array.from({ length: 5 }, (_, i) => (
                <Icon key={i} name="star" size={14} />
              ))}
            </span>
            <span className="text-sm">
              <span className="font-medium">{capFirst(data.rating.label)}</span> <span className="text-ink/60">on {data.rating.source}</span>
            </span>
          </Reveal>
          <Reveal delay={300} className="mt-10">
            <Button to={data.cta.to}>{data.cta.label}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
