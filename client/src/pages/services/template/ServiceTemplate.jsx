import { serviceTemplate as t } from '@shared/content/pages/service-template.js';
import { BlogPreview } from '@/sections/blog-preview/BlogPreview.jsx';
import { FaqSection } from '@/sections/faq/FaqSection.jsx';
import { LetsTalk } from '@/sections/lets-talk/LetsTalk.jsx';
import { ShowcaseSlider } from './ShowcaseSlider.jsx';
import { FocusBanner } from './FocusBanner.jsx';
import { ServiceWhy } from './ServiceWhy.jsx';
import { SpeedOptimization } from './SpeedOptimization.jsx';
import { Toolbox } from './Toolbox.jsx';
import { Campaign } from './Campaign.jsx';
import { VideoShowcase } from './VideoShowcase.jsx';
import { Progress } from './Progress.jsx';
import { Pricing } from './Pricing.jsx';
import { ChooseUs } from './ChooseUs.jsx';
import { Feedback } from './Feedback.jsx';
import { OfficesBand } from './OfficesBand.jsx';

/** The shared body of every service page (and /seo), in the original order. */
export function ServiceTemplate({ source }) {
  return (
    <>
      <ShowcaseSlider slides={t.slides} />
      <FocusBanner data={t.focus} />
      <ServiceWhy data={t.whyChooseUs} />
      <SpeedOptimization data={t.speed} />
      <Toolbox data={t.toolbox} />
      <Campaign data={t.campaign} />
      <VideoShowcase data={t.video} />
      <Progress data={t.progress} />
      <Pricing data={t.pricing} />
      <ChooseUs data={t.chooseUs} />
      <Feedback data={t.feedback} />
      <BlogPreview {...t.blog} />
      <FaqSection {...t.faq} />
      <LetsTalk data={t.letsTalk} source={source} />
      <OfficesBand data={t.offices} />
    </>
  );
}
