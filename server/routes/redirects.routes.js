import { Router } from 'express';
import { LEGACY_REDIRECTS } from '../../shared/routes.js';

export const redirectsRouter = Router();

redirectsRouter.get('/{*path}', (req, res, next) => {
  const { path } = req;
  if (path.startsWith('/api/')) return next();

  const query = req.originalUrl.slice(req.path.length);
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;

  // Old WordPress pagination: /blog/page/2/ → /blog?page=2
  const page = clean.match(/^\/blog\/page\/(\d+)$/);
  if (page) return res.redirect(301, `/blog?page=${page[1]}`);

  if (LEGACY_REDIRECTS[clean]) return res.redirect(301, LEGACY_REDIRECTS[clean] + query);

  // Drop trailing slashes so every page has one canonical URL
  if (clean !== path) return res.redirect(301, clean + query);

  return next();
});
