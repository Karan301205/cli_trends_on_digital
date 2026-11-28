import { Marquee } from '@/components/motion/Marquee.jsx';

/** Client logo ticker. */
export function ClientLogos({ clients }) {
  const row = [...clients, ...clients];
  return (
    <section aria-label="Clients" className="py-14">
      <div className="container-page">
        <div className="rounded-full bg-white/40 py-7 ring-1 ring-ink/8">
          <Marquee duration={35} itemClassName="gap-16 pr-16 md:gap-24 md:pr-24">
            {row.map((c, i) => (
              <img
                key={`${c.name}-${i}`}
                src={c.image}
                alt={c.name}
                loading="lazy"
                decoding="async"
                className="h-7 w-auto opacity-50 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 md:h-8"
              />
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
