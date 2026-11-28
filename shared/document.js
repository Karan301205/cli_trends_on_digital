/**
 * The HTML document for every page, written in JS (the project has no .html files).
 * Used by the Vite dev server (client) and by Express in production (server),
 * so both serve identical markup with page-specific meta tags.
 */
import { site, contact, socials } from './content/site.js';

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const organizationSchema = (siteUrl, absolute) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: siteUrl,
    logo: absolute(site.logo.src),
    image: absolute(site.defaultImage),
    telephone: contact.phone,
    email: contact.email,
    areaServed: 'Hyderabad, India',
    sameAs: socials.map((s) => s.href).filter((href) => href.startsWith('http')),
  }).replace(/</g, '\\u003c');

/**
 * @param {object} options
 * @param {{ title: string, description: string, image: string, type: string, status: number }} options.meta
 * @param {string} options.pathname  current path, for the canonical URL
 * @param {string} options.siteUrl   public origin, e.g. https://trendsondigital.in
 * @param {string} [options.head]    extra tags for <head> (stylesheets, preloads)
 * @param {string} [options.body]    tags for the end of <body> (the app script)
 */
export function renderDocument({ meta, pathname, siteUrl, head = '', body = '' }) {
  const origin = siteUrl.replace(/\/+$/, '');
  const absolute = (url) => (url.startsWith('http') ? url : `${origin}${url}`);
  const canonical = `${origin}${pathname === '/' ? '' : pathname}`;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const image = escapeHtml(absolute(meta.image));

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <meta name="theme-color" content="#F4EEFF" />
    <meta name="robots" content="${meta.status === 404 ? 'noindex' : 'index, follow'}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:site_name" content="${escapeHtml(site.name)}" />
    <meta property="og:type" content="${meta.type}" />
    <meta property="og:locale" content="${site.locale}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${organizationSchema(origin, absolute)}</script>
    ${head}
  </head>
  <body style="background:#F4EEFF">
    <div id="root"><div style="min-height:100vh;display:grid;place-items:center;font-family:Poppins,system-ui,sans-serif;color:#424874;letter-spacing:.3em;font-size:12px;text-transform:uppercase;opacity:.6">${escapeHtml(site.name)}</div></div>
    <noscript><p style="padding:24px;font-family:system-ui,sans-serif;color:#424874">Please enable JavaScript to view ${escapeHtml(site.name)}. Call ${escapeHtml(contact.phone)} or email ${escapeHtml(contact.email)}.</p></noscript>
    ${body}
  </body>
</html>`;
}
