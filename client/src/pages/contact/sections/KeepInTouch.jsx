import { contactPage } from '@shared/content/pages/contact.js';
import { Img } from '@/components/ui/Img.jsx';
import { Icon } from '@/components/ui/Icon.jsx';
import { SectionHeading } from '@/components/ui/SectionHeading.jsx';
import { Reveal } from '@/components/motion/Reveal.jsx';
import { ContactForm } from '@/features/contact/ContactForm.jsx';

export function KeepInTouch() {
  const { form, info } = contactPage;
  return (
    <section className="pb-24">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading title={form.title} text={form.text} />
          <Reveal delay={150} className="mt-10">
            <ContactForm variant="page" submitLabel={form.submitLabel} source="contact-page" />
          </Reveal>
        </div>
        <Reveal variant="scale" className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-[2.5rem] bg-lilac">
            <Img src={form.image} alt="Our team at work" className="aspect-[4/4.6] w-full object-cover" />
          </div>
          <div className="absolute inset-x-5 bottom-5 rounded-[1.75rem] bg-mist/85 p-5 shadow-[0_30px_60px_-30px_rgba(66,72,116,0.6)] backdrop-blur-xl">
            <a href={`tel:${info.phone}`} className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-ink text-mist">
                <Icon name="phone" size={18} />
              </span>
              <span>
                <span className="block text-xs text-ink/55">have any question?</span>
                <span className="block text-lg font-medium">{info.phone}</span>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
