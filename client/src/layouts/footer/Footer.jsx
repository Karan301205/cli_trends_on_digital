import { footer, site } from '@shared/content/site.js';
import { cn } from '@/lib/cn.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { NewsletterForm } from '@/features/newsletter/NewsletterForm.jsx';

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden rounded-t-[2.5rem] bg-ink-deep text-mist md:rounded-t-[3.5rem]">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-overlay" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-periwinkle/25 blur-[120px]" />

      <div className="container-page relative">
        {/* Contact strip */}
        <div className="grid gap-px overflow-hidden border-b border-mist/10 md:grid-cols-3">
          {footer.contactStrip.map((item, i) => (
            <Reveal key={item.label} delay={i * 90} className={cn('py-8 md:py-12', i > 0 && 'md:border-l md:border-mist/10 md:pl-10')}>
              <a href={item.href} className="group flex items-center gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-mist/8 ring-1 ring-mist/15 transition-all duration-500 group-hover:bg-mist group-hover:text-ink">
                  <Icon name={item.icon} size={20} />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-mist/50">{item.label}</span>
                  <span className="mt-1 block text-base font-medium text-mist/90 transition-colors group-hover:text-mist md:text-[17px]">
                    {item.value}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Main */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-5">
            <SmartLink to="/" className="inline-flex items-center gap-3 rounded-2xl bg-mist p-2 pr-4" aria-label={`${site.name} — home`}>
              <img src={site.logo.src} alt="" width="300" height="288" className="h-10 w-auto" />
              <span className="text-sm font-medium text-ink">{site.name}</span>
            </SmartLink>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-mist/60">{footer.about}</p>
            <ul className="mt-8 flex gap-3">
              {footer.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full ring-1 ring-mist/15 transition-all duration-500 hover:-translate-y-0.5 hover:bg-mist hover:text-ink"
                  >
                    <Icon name={s.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-mist/50">{footer.company.title}</h2>
            <ul className="mt-6 space-y-3">
              {footer.company.links.map((link) => (
                <li key={link.label}>
                  <SmartLink to={link.to} className="group inline-flex items-center text-[15px] text-mist/75 transition-colors hover:text-mist">
                    <span className="h-px w-0 bg-mist transition-all duration-500 ease-[var(--ease-premium)] group-hover:mr-2 group-hover:w-4" />
                    <span className="first-letter:uppercase">{link.label}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-4">
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-mist/50">{footer.newsletter.title}</h2>
            <p className="mt-6 mb-6 max-w-sm text-[15px] leading-relaxed text-mist/60">{footer.newsletter.text}</p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-mist/10 py-8 text-[13px] text-mist/55 md:flex-row md:items-center md:justify-between">
          <p>{footer.copyright}</p>
          <ul className="flex gap-6">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition-colors hover:text-mist">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none relative -mb-[0.22em] select-none text-center text-[10.5vw] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-mist/[0.04]">
        Trends On Digital
      </div>
    </footer>
  );
}
