import { contactPage } from '@shared/content/pages/contact.js';
import { PageHero } from '@/sections/page-hero/PageHero.jsx';
import { KeepInTouch } from './sections/KeepInTouch.jsx';
import { ContactInformation } from './sections/ContactInformation.jsx';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactPage.hero.eyebrow}
        title={contactPage.hero.title}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />
      <KeepInTouch />
      <ContactInformation />
    </>
  );
}
