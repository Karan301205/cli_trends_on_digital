import { useEffect } from 'react';
import { getPageMeta } from '@shared/seo.js';

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
};

/** Keeps <title>, description and social tags in sync on client-side navigation. */
export function usePageMeta(pathname) {
  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', window.location.href);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', `${window.location.origin}${pathname === '/' ? '' : pathname}`);
  }, [pathname]);
}
