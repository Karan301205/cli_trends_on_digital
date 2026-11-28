import { useParams } from 'react-router';
import { getService, serviceCategories } from '@shared/content/services.js';
import { ROUTES } from '@shared/routes.js';
import { PageHero } from '@/sections/page-hero/PageHero.jsx';
import NotFoundPage from '@/pages/not-found/NotFoundPage.jsx';
import { ServiceTemplate } from './template/ServiceTemplate.jsx';
import { ServiceCatalog } from './sections/ServiceCatalog.jsx';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFoundPage />;

  const category = serviceCategories.find((c) => c.key === service.category);

  return (
    <>
      <PageHero
        eyebrow={`Seo Service · ${category.title}`}
        title={service.name}
        crumbs={[
          { label: 'Home', to: ROUTES.home },
          { label: 'Seo Service', to: ROUTES.services },
          { label: service.name },
        ]}
      />
      <ServiceTemplate source={`service:${service.slug}`} />
      <ServiceCatalog current={service.slug} />
    </>
  );
}
