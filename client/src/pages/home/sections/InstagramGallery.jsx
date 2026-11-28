import { Icon } from '@/components/ui/Icon.jsx';
import { Marquee } from '@/components/motion/Marquee.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "@instagram" strip of social posts. */
export function InstagramGallery({ data }) {
  return (
    <section aria-label="Instagram" className="pb-10">
      <Reveal className="container-page mb-8 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-ink text-mist">
          <Icon name="instagram" size={18} />
        </span>
        <h2 className="text-2xl font-medium tracking-tight">{data.title}</h2>
      </Reveal>
      <Marquee duration={70} itemClassName="gap-4 pr-4" fade={false}>
        {data.images.map((src, i) => (
          <a key={src} href="#" aria-label={`Instagram post ${i + 1}`} className="group relative block size-44 shrink-0 overflow-hidden rounded-[1.5rem] bg-lilac md:size-56">
            <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-110" />
            <span className="absolute inset-0 grid place-items-center bg-ink/50 text-mist opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <Icon name="instagram" size={26} />
            </span>
          </a>
        ))}
      </Marquee>
    </section>
  );
}
