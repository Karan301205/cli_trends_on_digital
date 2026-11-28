import { Img } from '@/components/ui/Img.jsx';
import { CheckList } from '@/components/ui/CheckList.jsx';
import { RotatingBadge } from '@/components/ui/RotatingBadge.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { BrandMarquee } from './BrandMarquee.jsx';

/** "we want to give you the best service" — image, years of experience, highlights, brand strip. */
export function AboutIntro({ data, brands }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="scale" className="relative">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-lilac via-mist to-periwinkle/50 p-10 md:p-14">
              <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-50" />
              <Img src={data.image} alt="" className="relative mx-auto w-full max-w-md" />
            </div>
            <div className="absolute -bottom-8 left-6 flex items-center gap-4 rounded-[1.75rem] bg-ink py-5 pr-8 pl-6 text-mist shadow-[0_30px_60px_-30px_rgba(66,72,116,0.9)] md:left-10">
              <span className="text-5xl font-light tracking-tight md:text-6xl">{data.experience.value}</span>
              <span className="text-[13px] leading-tight tracking-wide text-mist/70 uppercase">
                {data.experience.label.split(' ').map((w) => (
                  <span key={w} className="block">{w}</span>
                ))}
              </span>
            </div>
            <RotatingBadge text="best digital marketing • trends on digital • " className="absolute -top-10 -right-4 hidden size-36 rounded-full bg-mist/80 backdrop-blur-md md:block">
              <span className="grid size-12 place-items-center rounded-full bg-ink text-mist">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </RotatingBadge>
          </Reveal>

          <div className="pt-6 lg:pt-0">
            <SectionHeading eyebrow={data.eyebrow} title={data.title} text={data.text} />
            <div className="mt-10 rounded-[1.75rem] bg-white/45 p-6 ring-1 ring-ink/8 md:p-8">
              <CheckList items={data.list} columns={2} />
            </div>
          </div>
        </div>
      </div>
      {brands && <BrandMarquee brands={brands} className="mt-24 md:mt-28" />}
    </section>
  );
}
