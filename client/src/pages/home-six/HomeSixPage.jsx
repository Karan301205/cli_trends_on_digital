import { homeSix } from '@shared/content/pages/home-six.js';
import { BlogPreview } from '@/sections/blog-preview/BlogPreview.jsx';
import { LetsTalk } from '@/sections/lets-talk/LetsTalk.jsx';
import { HeroSlider } from './sections/HeroSlider.jsx';
import { Features } from './sections/Features.jsx';
import { AboutSince } from './sections/AboutSince.jsx';
import { ProjectFilter } from './sections/ProjectFilter.jsx';
import { TeamBios } from './sections/TeamBios.jsx';
import { WorkingTogether } from './sections/WorkingTogether.jsx';
import { Counters } from './sections/Counters.jsx';
import { HomeSixFooter } from './sections/HomeSixFooter.jsx';

export default function HomeSixPage() {
  return (
    <>
      <HeroSlider slides={homeSix.slides} />
      <Features items={homeSix.features} />
      <AboutSince data={homeSix.about} />
      <ProjectFilter data={homeSix.projects} />
      <TeamBios data={homeSix.team} />
      <WorkingTogether data={homeSix.working} />
      <Counters items={homeSix.counters} />
      <BlogPreview {...homeSix.blog} />
      <LetsTalk data={homeSix.letsTalk} source="home-6" />
      <HomeSixFooter data={homeSix.footer} />
    </>
  );
}
