/**
 * Services.
 * - `coreServices`: the six service cards shown on the home page ("we provide best services").
 * - `seoServices`: the service pages from the "Seo Service" menu. On the original site each of
 *   these pages used the same shared content (see ./service-template.js).
 */
export const coreServices = [
  {
    title: 'strategy & planning',
    text: 'We build data-driven digital marketing strategies tailored to your business goals. From competitor analysis to campaign planning - every decision is backed by insights.',
    image: '/images/services/strategy-planning.webp',
  },
  {
    title: 'Social Media Management',
    text: 'We help your website rank higher on Google with proven on-page SEO, technical fixes, keyword research, and content strategies that attract the right audience in Hyderabad and beyond.',
    image: '/images/services/social-media.webp',
  },
  {
    title: 'seo audits & strategy',
    text: "Our in-depth SEO audits identify what's holding your website back. We fix technical issues, on-page content, and backlink gaps to improve your Hyderabad rankings.",
    image: '/images/services/seo-audits.webp',
  },
  {
    title: 'design & development',
    text: 'We design fast, mobile-friendly, and SEO-ready websites that not only look great but are built to convert visitors into leads. Every site we build is optimised for speed and search engines from day one.',
    image: '/images/services/design-development.webp',
  },
  {
    title: 'content marketing',
    text: 'We help your website rank higher on Google with proven on-page SEO, technical fixes, keyword research, and content strategies that attract the right audience in Hyderabad and beyond.',
    image: '/images/services/content-marketing.webp',
  },
  {
    title: 'Paid Ads (Google & Meta)',
    text: 'Get instant visibility with targeted Google Ads and Meta (Facebook & Instagram) campaigns. We manage your ad budget efficiently to deliver maximum ROI — more clicks, more leads, lower cost per acquisition.',
    image: '/images/services/paid-ads.webp',
  },
];

export const serviceCategories = [
  { key: 'organic-seo', title: 'Organic SEO' },
  { key: 'ai-seo', title: 'AI SEO' },
  { key: 'backlinks', title: 'Backlinks' },
];

export const seoServices = [
  { slug: 'local-seo', name: 'Local SEO', category: 'organic-seo', legacyPath: '/local-seo-2' },
  { slug: 'small-business-seo', name: 'Small Business SEO', category: 'organic-seo', legacyPath: '/small-business-seo' },
  { slug: 'on-page-seo', name: 'On-Page SEO', category: 'organic-seo', legacyPath: '/on-page-seo' },
  { slug: 'aeo-services', name: 'AEO Services', category: 'ai-seo', legacyPath: '/aeo-services' },
  { slug: 'ai-seo-services', name: 'AI SEO Services', category: 'ai-seo', legacyPath: '/ai-seo-services' },
  { slug: 'google-ai-mode', name: 'Google AI Mode', category: 'ai-seo', legacyPath: '/google-ai-mode' },
  {
    slug: 'search-everywhere-optimization',
    name: 'Search Everywhere Optimization',
    category: 'ai-seo',
    legacyPath: '/search-everywhere-optimization',
  },
  {
    slug: 'blogger-outreach-services',
    name: 'Blogger Outreach Services',
    category: 'backlinks',
    legacyPath: '/blogger-outreach-services',
  },
  { slug: 'guest-post-services', name: 'Guest Post Services', category: 'backlinks', legacyPath: '/guest-post-services' },
  {
    slug: 'link-building-services',
    name: 'Link Building Services',
    category: 'backlinks',
    legacyPath: '/link-building-services',
  },
];

export const getService = (slug) => seoServices.find((s) => s.slug === slug);

export const servicesByCategory = serviceCategories.map((category) => ({
  ...category,
  services: seoServices.filter((s) => s.category === category.key),
}));
