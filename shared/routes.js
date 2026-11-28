/**
 * Single source of truth for URLs. Used by the React router (client) and by the
 * Express server (legacy redirects + per-page meta tags).
 */
import { seoServices } from './content/services.js';
import { posts } from './content/blog/index.js';

export const ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  service: (slug = ':slug') => `/services/${slug}`,
  seo: '/seo',
  blog: '/blog',
  post: (slug = ':slug') => `/blog/${slug}`,
  contact: '/contact',
  homeSix: '/home-6',
};

/**
 * Old WordPress URLs (trendsondigital.in) mapped to their new home, so existing
 * links and search rankings keep working. Served as 301 redirects by Express.
 */
export const LEGACY_REDIRECTS = {
  '/home-6-2': ROUTES.homeSix,
  ...Object.fromEntries(
    seoServices.filter((s) => s.legacyPath).map((s) => [s.legacyPath, ROUTES.service(s.slug)]),
  ),
  ...Object.fromEntries(posts.map((p) => [`/${p.slug}`, ROUTES.post(p.slug)])),
};
