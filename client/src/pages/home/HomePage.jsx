import { home } from '@shared/content/pages/home.js';
import { AboutIntro } from '@/sections/about-intro/AboutIntro.jsx';
import { ServicesGrid } from '@/sections/services-grid/ServicesGrid.jsx';
import { SmartIdeas } from '@/sections/smart-ideas/SmartIdeas.jsx';
import { ProjectsShowcase } from '@/sections/projects/ProjectsShowcase.jsx';
import { TeamGrid } from '@/sections/team/TeamGrid.jsx';
import { ClientLogos } from '@/sections/client-logos/ClientLogos.jsx';
import { BlogPreview } from '@/sections/blog-preview/BlogPreview.jsx';
import { FaqSection } from '@/sections/faq/FaqSection.jsx';
import { HomeHero } from './sections/HomeHero.jsx';
import { KeywordMarquee } from './sections/KeywordMarquee.jsx';
import { WhyChooseUs } from './sections/WhyChooseUs.jsx';
import { MetricsBand } from './sections/MetricsBand.jsx';
import { Results } from './sections/Results.jsx';
import { Process } from '@/sections/process/Process.jsx';
import { Testimonials } from './sections/Testimonials.jsx';
import { Achievements } from './sections/Achievements.jsx';
import { InstagramGallery } from './sections/InstagramGallery.jsx';

export default function HomePage() {
  return (
    <>
      <HomeHero data={home.hero} metrics={home.metrics} />
      <KeywordMarquee words={[...home.hero.points, ...home.results.list]} />
      <WhyChooseUs data={home.whyChooseUs} />
      <AboutIntro data={home.about} brands={home.brands} />
      <ServicesGrid {...home.services} />
      <SmartIdeas data={home.smartIdeas} />
      <ProjectsShowcase {...home.projects} />
      <MetricsBand metrics={home.metrics} />
      <Results data={home.results} />
      <Process data={home.process} />
      <TeamGrid {...home.team} />
      <Testimonials data={home.testimonials} />
      <ClientLogos clients={home.clients} />
      <BlogPreview {...home.blog} />
      <Achievements data={home.achievements} />
      <FaqSection {...home.faq} />
      <InstagramGallery data={home.instagram} />
    </>
  );
}
