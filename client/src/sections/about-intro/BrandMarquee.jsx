import { cn } from '@/lib/cn.js';
import { Marquee } from '@/components/motion/Marquee.jsx';

/** Strip of partner brand marks (from the original about slider). */
export function BrandMarquee({ brands, className }) {
  return (
    <div className={cn('border-y border-ink/10 py-8', className)}>
      <Marquee duration={40} itemClassName="gap-16 pr-16 md:gap-24 md:pr-24">
        {brands.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-14 w-auto opacity-55 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 md:h-16"
          />
        ))}
      </Marquee>
    </div>
  );
}
