import { Icon } from '@/components/ui/Icon.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** Contact block from the original Home 6 page footer. */
export function HomeSixFooter({ data }) {
  return (
    <section className="pt-10">
      <div className="container-page">
        <Reveal className="grid gap-10 rounded-[2.5rem] bg-white/45 p-8 ring-1 ring-ink/8 md:p-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <img src={data.logo} alt="Gesto" width="164" height="40" loading="lazy" className="h-9 w-auto rounded-md bg-ink p-1.5" />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/65">{data.text}</p>
            <a href={`tel:${data.phone.replace(/\s/g, '')}`} className="mt-6 inline-flex items-center gap-3 text-2xl font-medium">
              <span className="grid size-11 place-items-center rounded-full bg-ink text-mist">
                <Icon name="phone" size={18} />
              </span>
              {data.phone}
            </a>
          </div>
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-ink/50">{data.quickLinks.title}</h2>
            <ul className="mt-5 space-y-2.5 text-[15px] text-ink/75">
              {data.quickLinks.links.map((l) => (
                <li key={l} className="first-letter:uppercase">{l}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-ink/50">{data.hello.title}</h2>
            <a href={`mailto:${data.hello.email}`} className="mt-5 block text-lg font-medium">{data.hello.email}</a>
            <ul className="mt-6 flex gap-3">
              {data.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} aria-label={s.label} className="grid size-11 place-items-center rounded-full ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-mist">
                    <Icon name={s.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="border-t border-ink/10 pt-6 text-[13px] text-ink/55 lg:col-span-4">{data.copyright}</p>
        </Reveal>
      </div>
    </section>
  );
}
