import { about } from '@shared/content/pages/about.js';
import { home } from '@shared/content/pages/home.js';
import { PageHero } from '@/sections/page-hero/PageHero.jsx';
import { AboutIntro } from '@/sections/about-intro/AboutIntro.jsx';
import { SmartIdeas } from '@/sections/smart-ideas/SmartIdeas.jsx';
import { TeamGrid } from '@/sections/team/TeamGrid.jsx';
import { ProjectsShowcase } from '@/sections/projects/ProjectsShowcase.jsx';
import { ClientLogos } from '@/sections/client-logos/ClientLogos.jsx';
import { BlogPreview } from '@/sections/blog-preview/BlogPreview.jsx';
import { AboutTestimonials } from './sections/AboutTestimonials.jsx';
import { AboutWhy } from './sections/AboutWhy.jsx';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />
      <AboutIntro data={about.intro} brands={home.brands} />
      <SmartIdeas data={about.smartIdeas} />
      <TeamGrid {...about.team} columns={4} />
      <ProjectsShowcase {...about.projects} items={home.projects.items} />
      <AboutTestimonials data={about.testimonials} />
      <ClientLogos clients={home.clients} />
      <AboutWhy data={about.whyChooseUs} />
      <BlogPreview {...about.blog} />
    </>
  );
}
