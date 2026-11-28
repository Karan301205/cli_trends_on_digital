import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { TextLink } from '@/components/ui/Button.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

const SOCIALS = ['facebook', 'linkedin', 'instagram', 'youtube'];

export function TeamBios({ data }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} align="center" />
        <Reveal delay={100} className="mt-10 flex justify-center">
          <div className="flex -space-x-3">
            {data.members.map((m, i) => (
              <img key={i} src={m.image} alt="" loading="lazy" decoding="async" className="size-14 rounded-full object-cover object-top ring-4 ring-mist" />
            ))}
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {data.members.map((m, i) => (
            <Reveal key={i} delay={(i % 2) * 120}>
              <article className="group grid h-full gap-6 rounded-[2rem] bg-white/45 p-3 ring-1 ring-ink/8 transition-colors duration-500 hover:bg-white/75 sm:grid-cols-[180px_1fr]">
                <div className="overflow-hidden rounded-[1.5rem] bg-lilac">
                  <Img src={m.image} alt={m.name} className="aspect-[273/399] size-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-105" />
                </div>
                <div className="flex flex-col p-3 sm:py-5 sm:pr-5">
                  <h3 className="text-xl font-medium">{m.name}</h3>
                  <p className="text-sm text-ink/55">{m.role}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/65">{m.text}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                    <div className="flex gap-2">
                      {SOCIALS.map((s) => (
                        <a key={s} href="#" aria-label={`${m.name} on ${s}`} className="grid size-9 place-items-center rounded-full ring-1 ring-ink/12 transition-colors hover:bg-ink hover:text-mist">
                          <Icon name={s} size={15} />
                        </a>
                      ))}
                    </div>
                    <TextLink to="/about">Read More</TextLink>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
