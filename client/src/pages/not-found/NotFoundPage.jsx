import { mainNav } from '@shared/content/navigation.js';
import { Orbs } from '@/components/ui/Orbs.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { SmartLink } from '@/components/ui/SmartLink.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

export default function NotFoundPage() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden pt-32 pb-20">
      <Orbs />
      <div className="container-page relative text-center">
        <Reveal variant="blur">
          <p className="text-[9rem] leading-none font-light tracking-tighter text-ink/15 md:text-[14rem]">404</p>
        </Reveal>
        <Reveal delay={150}>
          <h1 className="-mt-6 text-3xl font-medium md:-mt-10 md:text-5xl">This page took a different route.</h1>
          <p className="mx-auto mt-5 max-w-md text-ink/65">The page you’re looking for doesn’t exist or has moved. Try one of these instead.</p>
        </Reveal>
        <Reveal delay={300} className="mt-10 flex flex-wrap justify-center gap-3">
          {mainNav.map((item) => (
            <SmartLink key={item.to} to={item.to} className="rounded-full bg-white/55 px-5 py-2.5 text-sm ring-1 ring-ink/10 transition-colors hover:bg-ink hover:text-mist">
              {item.label}
            </SmartLink>
          ))}
        </Reveal>
        <Reveal delay={400} className="mt-10 flex justify-center">
          <Button to="/">Back to home</Button>
        </Reveal>
      </div>
    </section>
  );
}
