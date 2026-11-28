import { capFirst } from '@/lib/text.js';
import { Orbs } from '@/components/ui/Orbs.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { SplitText } from '@/components/motion/SplitText.jsx';

/** Banner at the top of inner pages: eyebrow, page title and breadcrumbs. */
export function PageHero({ eyebrow = 'find what you need', title, crumbs, children }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-48 md:pb-24">
      <Orbs />
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-60 [mask-image:radial-gradient(ellipse_at_70%_30%,#000_10%,transparent_65%)]" />
      <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute top-16 -right-24 hidden w-[30rem] animate-spin-slow text-ink/10 md:block">
        <circle cx="200" cy="200" r="198" fill="none" stroke="currentColor" strokeDasharray="2 8" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" />
        <circle cx="200" cy="50" r="5" className="fill-periwinkle" />
      </svg>
      <div className="container-page relative">
        <Reveal variant="blur">
          <Eyebrow>{capFirst(eyebrow)}</Eyebrow>
        </Reveal>
        <SplitText
          as="h1"
          text={title}
          className="mt-7 max-w-4xl text-[2.75rem] leading-[1.04] font-medium tracking-tight text-ink sm:text-6xl lg:text-[5.25rem]"
        />
        {children}
        {crumbs && (
          <Reveal delay={250} className="mt-10 border-t border-ink/10 pt-6">
            <Breadcrumbs items={crumbs} />
          </Reveal>
        )}
      </div>
    </section>
  );
}
