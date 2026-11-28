import { contactPage } from '@shared/content/pages/contact.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

export function ContactInformation() {
  const { info } = contactPage;
  const rows = [
    { icon: 'mail', label: 'Email', value: info.email, href: `mailto:${info.email}` },
    { icon: 'phone', label: 'Phone', value: info.phone, href: `tel:${info.phone}` },
    { icon: 'pin', label: 'Address', value: info.address },
  ];

  return (
    <section className="pb-10">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-mist md:px-14 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-overlay" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-40 size-[30rem] animate-float rounded-full bg-periwinkle/30 blur-[110px]" />
          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading title={info.title} text={info.text} tone="mist" />
              <Reveal delay={200} className="mt-10 flex gap-3">
                {info.socials.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} className="grid size-12 place-items-center rounded-full ring-1 ring-mist/20 transition-all duration-500 hover:-translate-y-0.5 hover:bg-mist hover:text-ink">
                    <Icon name={s.icon} size={18} />
                  </a>
                ))}
              </Reveal>
            </div>
            <ul className="grid gap-4 lg:col-span-7">
              {rows.map((row, i) => {
                const content = (
                  <>
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-mist text-ink transition-transform duration-500 group-hover:rotate-[-6deg]">
                      <Icon name={row.icon} size={20} />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.22em] text-mist/50">{row.label}</span>
                      <span className="mt-1 block text-lg font-medium md:text-xl">{row.value}</span>
                    </span>
                  </>
                );
                return (
                  <Reveal as="li" key={row.label} delay={i * 120}>
                    {row.href ? (
                      <a href={row.href} className="group flex items-center gap-5 rounded-[1.75rem] bg-mist/6 p-5 ring-1 ring-mist/10 transition-colors duration-500 hover:bg-mist/12">
                        {content}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-5 rounded-[1.75rem] bg-mist/6 p-5 ring-1 ring-mist/10">{content}</div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
