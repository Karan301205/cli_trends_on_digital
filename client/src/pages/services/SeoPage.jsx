import { ROUTES } from '@shared/routes.js';
import { PageHero } from '@/sections/page-hero/PageHero.jsx';
import { ServiceTemplate } from './template/ServiceTemplate.jsx';
import { ServiceCatalog } from './sections/ServiceCatalog.jsx';

export default function SeoPage() {
  return (
    <>
      <PageHero title="SEO" crumbs={[{ label: 'Home', to: ROUTES.home }, { label: 'SEO' }]} />
      <ServiceTemplate source="seo" />
      <ServiceCatalog />
    </>
  );
}
