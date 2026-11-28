import { Router } from 'express';
import { env } from '../config/env.js';
import { ROUTES } from '../../shared/routes.js';
import { seoServices } from '../../shared/content/services.js';
import { posts } from '../../shared/content/blog/index.js';

export const sitemapRouter = Router();

sitemapRouter.get('/sitemap.xml', (_req, res) => {
  const pages = [
    { path: ROUTES.home, priority: '1.0' },
    { path: ROUTES.about, priority: '0.8' },
    { path: ROUTES.services, priority: '0.9' },
    ...seoServices.map((s) => ({ path: ROUTES.service(s.slug), priority: '0.8' })),
    { path: ROUTES.seo, priority: '0.7' },
    { path: ROUTES.blog, priority: '0.7' },
    ...posts.map((p) => ({ path: ROUTES.post(p.slug), priority: '0.6', lastmod: p.date })),
    { path: ROUTES.contact, priority: '0.8' },
    { path: ROUTES.homeSix, priority: '0.3' },
  ];

  const urls = pages
    .map(
      (p) =>
        `  <url><loc>${env.siteUrl}${p.path === '/' ? '' : p.path}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}<priority>${p.priority}</priority></url>`,
    )
    .join('\n');

  res
    .type('application/xml')
    .set('Cache-Control', 'public, max-age=3600')
    .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
});
