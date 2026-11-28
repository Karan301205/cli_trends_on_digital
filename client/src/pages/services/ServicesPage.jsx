import { home } from '@shared/content/pages/home.js';
import { serviceTemplate } from '@shared/content/pages/service-template.js';
import { PageHero } from '@/sections/page-hero/PageHero.jsx';
import { ServicesGrid } from '@/sections/services-grid/ServicesGrid.jsx';
import { FaqSection } from '@/sections/faq/FaqSection.jsx';
import { LetsTalk } from '@/sections/lets-talk/LetsTalk.jsx';
import { Process } from '@/sections/process/Process.jsx';
import { ServiceCatalog } from './sections/ServiceCatalog.jsx';

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Seo Service" crumbs={[{ label: 'Home', to: '/' }, { label: 'Seo Service' }]} />
      <ServicesGrid eyebrow={home.services.eyebrow} title={home.services.title} />
      <ServiceCatalog />
      <Process data={home.process} />
      <FaqSection {...home.faq} />
      <LetsTalk data={serviceTemplate.letsTalk} source="services" />
    </>
  );
}
