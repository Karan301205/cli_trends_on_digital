import { cn } from '@/lib/cn.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

const SOCIALS = ['facebook', 'linkedin', 'instagram', 'youtube'];

/** Team members with portrait, role or skills, and social links revealed on hover. */
export function TeamGrid({ eyebrow, title, members, columns = 3 }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} align="center" />
        <div className={cn('mt-16 grid gap-6 sm:grid-cols-2', columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
          {members.map((m, i) => (
            <Reveal key={`${m.name}-${i}`} delay={i * 110}>
              <article className="group">
                <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-lilac to-periwinkle/60">
                  <Img
                    src={m.image}
                    alt={m.name}
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-premium)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-4 justify-center gap-2 bg-gradient-to-t from-ink/70 to-transparent pt-16 pb-5 opacity-0 transition-all duration-700 ease-[var(--ease-premium)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {SOCIALS.map((s) => (
                      <a
                        key={s}
                        href="#"
                        aria-label={`${m.name} on ${s}`}
                        className="grid size-10 place-items-center rounded-full bg-mist/90 text-ink transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <Icon name={s} size={16} />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4 px-2 pt-5">
                  <div>
                    <h3 className="text-xl font-medium capitalize">{m.name}</h3>
                    {m.role && <p className="mt-1 text-sm text-ink/60 capitalize">{m.role}</p>}
                  </div>
                  {m.skills && (
                    <ul className="flex flex-wrap justify-end gap-1.5 pt-1">
                      {m.skills.map((skill) => (
                        <li key={skill} className="rounded-full bg-white/60 px-2.5 py-1 text-[11px] uppercase tracking-wider text-ink/70 ring-1 ring-ink/8">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
