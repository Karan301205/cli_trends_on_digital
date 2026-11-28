import { servicesByCategory } from '@shared/content/services.js';
import { ROUTES } from '@shared/routes.js';
import { cn } from '@/lib/cn.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** Every SEO service page, grouped as in the main menu. */
export function ServiceCatalog({ eyebrow = 'Seo Service', title = 'Organic SEO, AI SEO & Backlinks', current }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {servicesByCategory.map((group, g) => (
            <Reveal key={group.key} delay={g * 120}>
              <div className="h-full rounded-[2rem] bg-white/45 p-3 ring-1 ring-ink/8">
                <div className="flex items-center justify-between rounded-[1.5rem] bg-ink px-6 py-5 text-mist">
                  <h3 className="text-lg font-medium">{group.title}</h3>
                  <span className="text-sm text-mist/50 tabular-nums">{String(group.services.length).padStart(2, '0')}</span>
                </div>
                <ul className="p-2">
                  {group.services.map((service) => {
                    const active = service.slug === current;
                    return (
                      <li key={service.slug}>
                        <SmartLink
                          to={ROUTES.service(service.slug)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'group flex items-center justify-between gap-4 rounded-2xl px-4 py-4 text-[15px] font-medium transition-all duration-500',
                            active ? 'bg-lilac text-ink' : 'text-ink/80 hover:bg-white/80 hover:pl-6 hover:text-ink',
                          )}
                        >
                          {service.name}
                          <Icon name="arrow-up-right" size={16} className="shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                        </SmartLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
