import { useState } from 'react';
import { capFirst } from '@/lib/text.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { TextLink } from '@/components/ui/Button.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { SplitText } from '@/components/motion/SplitText.jsx';
import { VideoLightbox } from '@/features/video/VideoLightbox.jsx';

/** Video cover with play button; the YouTube player loads only on click. */
export function VideoShowcase({ data }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="section-y">
      <div className="container-page">
        <Reveal variant="scale" className="group relative overflow-hidden rounded-[2.5rem] bg-ink">
          <Img src={data.cover} alt="" className="aspect-[16/9] w-full object-cover opacity-90 transition-transform duration-[1.6s] ease-[var(--ease-premium)] group-hover:scale-[1.03] md:aspect-[21/9]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Play video"
            className="absolute top-1/2 left-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-mist text-ink transition-transform duration-500 hover:scale-110 md:size-28"
          >
            <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-mist/40 [animation-duration:2.4s]" />
            <Icon name="play" size={28} className="relative translate-x-0.5" />
          </button>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SplitText text={capFirst(data.title)} className="text-3xl leading-tight font-medium md:text-[2.6rem]" />
            <Reveal delay={200} className="mt-8">
              <TextLink to={data.cta.to}>{data.cta.label}</TextLink>
            </Reveal>
          </div>
          <ul className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7">
            {data.items.map((item, i) => (
              <Reveal as="li" key={i} delay={i * 100} className="flex items-start gap-5 py-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lilac text-ink">
                  <Icon name="plus" size={16} />
                </span>
                <span>
                  <span className="block text-lg font-medium">{item.title}</span>
                  <span className="mt-1 block text-[15px] text-ink/60">{item.text}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
      <VideoLightbox open={open} onClose={() => setOpen(false)} youtubeId={data.youtubeId} title={capFirst(data.title)} />
    </section>
  );
}
