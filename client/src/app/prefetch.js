import { matchPath } from 'react-router';
import { ROUTES } from '@shared/routes.js';
import { pages } from './pages.js';

const table = [
  [ROUTES.home, pages.home],
  [ROUTES.about, pages.about],
  [ROUTES.services, pages.services],
  [ROUTES.service(), pages.serviceDetail],
  [ROUTES.seo, pages.seo],
  [ROUTES.blog, pages.blog],
  [ROUTES.post(), pages.blogPost],
  [ROUTES.contact, pages.contact],
  [ROUTES.homeSix, pages.homeSix],
];

const warmed = new Set();

/** Starts downloading a page's code before the visitor clicks (on hover/focus). */
export function prefetchRoute(to) {
  const path = to.split(/[?#]/)[0];
  const hit = table.find(([pattern]) => matchPath({ path: pattern, end: true }, path));
  if (!hit || warmed.has(hit[1])) return;
  warmed.add(hit[1]);
  hit[1]().catch(() => warmed.delete(hit[1]));
}
