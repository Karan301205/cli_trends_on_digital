import { pad } from '@/lib/text.js';
import { Icon } from '@/components/ui/Icon.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';

const ICONS = ['pen', 'layers', 'spark'];

export function Features({ items }) {
  return (
    <section className="pb-10">
      <div className="container-page grid gap-5 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={i} delay={i * 110}>
            <div className="group h-full rounded-[2rem] bg-white/45 p-8 ring-1 ring-ink/8 transition-all duration-700 ease-[var(--ease-premium)] hover:-translate-y-1 hover:bg-ink hover:text-mist">
              <div className="flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-lilac text-ink transition-colors duration-700 group-hover:bg-mist">
                  <Icon name={ICONS[i % ICONS.length]} size={22} />
                </span>
                <span className="text-sm text-ink/35 tabular-nums transition-colors group-hover:text-mist/40">{pad(i)}</span>
              </div>
              <h3 className="mt-10 text-xl font-medium">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65 transition-colors group-hover:text-mist/70">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
