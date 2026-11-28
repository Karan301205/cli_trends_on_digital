/**
 * Page titles and descriptions per URL. Used by the server to write meta tags into
 * the first HTML response, and by the client to update them on navigation.
 */
import { site } from './content/site.js';
import { getService } from './content/services.js';
import { getPost } from './content/blog/index.js';

const withBrand = (title) => `${title} | ${site.name}`;

const STATIC_META = {
  '/': { title: site.defaultTitle, description: site.defaultDescription },
  '/about': {
    title: withBrand('About Us'),
    description:
      'Trends On Digital is a dedicated digital marketing agency based in Hyderabad, helping businesses grow online through proven, ethical digital marketing strategies.',
  },
  '/services': {
    title: withBrand('Our Services'),
    description:
      'Strategy & planning, SEO audits, social media management, content marketing, paid ads and web design & development — digital marketing services in Hyderabad.',
  },
  '/seo': {
    title: withBrand('SEO'),
    description: 'Our SEO Services Agency in Hyderabad — SEO audit, keyword research, content marketing, competitor analysis and SEO reporting.',
  },
  '/blog': {
    title: withBrand('Blog'),
    description: 'Insights on SEO, digital marketing, websites and growth from the Trends On Digital team in Hyderabad.',
  },
  '/contact': {
    title: withBrand('Contact Us'),
    description: 'Talk to Trends On Digital about SEO, social media marketing, paid ads and website development. Call +916309321421 or email contact@trendsondigital.in.',
  },
  '/home-6': {
    title: withBrand('Home 6'),
    description: 'Digital solutions to better engage your audience.',
  },
};

const NOT_FOUND = {
  title: withBrand('Page not found'),
  description: site.defaultDescription,
  status: 404,
};

/**
 * @param {string} pathname
 * @returns {{ title: string, description: string, image: string, type: string, status: number }}
 */
export function getPageMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const base = { image: site.defaultImage, type: 'website', status: 200 };

  if (STATIC_META[path]) return { ...base, ...STATIC_META[path] };

  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const service = getService(serviceMatch[1]);
    if (service) {
      return {
        ...base,
        title: withBrand(service.name),
        description: `${service.name} — Our SEO Services Agency in Hyderabad. SEO audit, keyword research, content marketing, competitor analysis and SEO reporting.`,
      };
    }
  }

  const postMatch = path.match(/^\/blog\/([^/]+)$/);
  if (postMatch) {
    const post = getPost(postMatch[1]);
    if (post) {
      return {
        ...base,
        title: withBrand(post.title),
        description: post.description || post.excerpt,
        image: post.image,
        type: 'article',
      };
    }
  }

  return { ...base, ...NOT_FOUND };
}
