import { Reveal } from '@/components/motion/Reveal.jsx';
import { NewsletterForm } from '@/features/newsletter/NewsletterForm.jsx';

/** Newsletter, company details, link columns and offices (from the original service page footer). */
export function OfficesBand({ data }) {
  return (
    <section className="pt-10">
      <div className="container-page">
        <Reveal className="rounded-[2.5rem] bg-gradient-to-br from-lilac via-lilac/70 to-periwinkle/50 p-6 md:p-12">
          <div className="grid gap-10 border-b border-ink/10 pb-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-medium tracking-tight md:text-4xl">{data.newsletter.title}</h2>
              <p className="mt-2 text-ink/65">{data.newsletter.text}</p>
            </div>
            <NewsletterForm tone="ink" />
          </div>

          <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <h3 className="text-[11px] uppercase tracking-[0.22em] text-ink/50">{data.about.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{data.about.text}</p>
              <dl className="mt-5 space-y-3 text-sm">
                {data.about.contacts.map((c) => (
                  <div key={c.label}>
                    <dt className="text-ink/55 first-letter:uppercase">{c.label}</dt>
                    <dd>
                      <a href={`mailto:${c.email}`} className="font-medium transition-colors hover:text-ink/70">{c.email}</a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            {data.columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-ink/50">{col.title}</h3>
                <ul className="mt-4 space-y-2.5 text-[15px] text-ink/75">
                  {col.links.map((link) => (
                    <li key={link} className="first-letter:uppercase">{link}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.22em] text-ink/50">{data.countries.title}</h3>
              <ul className="mt-4 space-y-5">
                {data.countries.items.map((c) => (
                  <li key={c.name}>
                    <p className="flex items-center gap-2 font-medium capitalize">
                      <img src={c.flag} alt="" width="20" height="13" className="rounded-sm" loading="lazy" />
                      {c.name}
                    </p>
                    <p className="mt-1 text-sm text-ink/65">
                      {c.address.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-10 border-t border-ink/10 pt-6 text-[13px] text-ink/55">{data.copyright}</p>
        </Reveal>
      </div>
    </section>
  );
}
