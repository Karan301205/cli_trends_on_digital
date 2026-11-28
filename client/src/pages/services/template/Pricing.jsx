import { cn } from '@/lib/cn.js';
import { Button } from '@/components/ui/Button.jsx';
import { CheckList } from '@/components/ui/CheckList.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

/** "pricing & plans". */
export function Pricing({ data }) {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} align="center" />
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {data.plans.map((plan, i) => {
            const featured = plan.featured;
            return (
              <Reveal key={plan.name} delay={i * 120} className={cn(featured && 'lg:-my-4')}>
                <article
                  className={cn(
                    'relative flex h-full flex-col overflow-hidden rounded-[2.25rem] p-8 transition-all duration-700 ease-[var(--ease-premium)] hover:-translate-y-1.5 md:p-10',
                    featured ? 'bg-ink text-mist shadow-[0_50px_90px_-50px_rgba(66,72,116,0.9)] lg:py-14' : 'bg-white/50 ring-1 ring-ink/8 hover:bg-white/80',
                  )}
                >
                  {featured && <span aria-hidden="true" className="absolute -top-20 -right-16 size-56 rounded-full bg-periwinkle/40 blur-3xl" />}
                  <h3 className={cn('relative text-sm font-medium uppercase tracking-[0.2em]', featured ? 'text-mist/70' : 'text-ink/60')}>{plan.name}</h3>
                  <p className="relative mt-6 flex items-baseline gap-2">
                    <span className="text-6xl font-light tracking-tight">{plan.price}</span>
                    <span className={cn('text-sm', featured ? 'text-mist/60' : 'text-ink/55')}>{plan.period}</span>
                  </p>
                  <p className={cn('relative mt-5 text-[15px] leading-relaxed', featured ? 'text-mist/70' : 'text-ink/65')}>{plan.text}</p>
                  <div className={cn('relative my-8 h-px', featured ? 'bg-mist/15' : 'bg-ink/10')} />
                  <CheckList items={plan.features} tone={featured ? 'mist' : 'ink'} size="sm" className="relative" stagger={50} />
                  <div className="relative mt-auto pt-10">
                    <Button to={plan.cta.to} variant={featured ? 'light' : 'outline'} className="w-full">
                      {plan.cta.label}
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
