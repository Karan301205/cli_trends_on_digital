import path from 'node:path';
import { Router } from 'express';
import { getPageMeta } from '../../shared/seo.js';
import { renderDocument } from '../../shared/document.js';
import { env } from '../config/env.js';
import { getAssetTags } from '../render/assets.js';

/**
 * Production only: renders the HTML document for any page route using the client
 * build manifest. The React app takes over in the browser; the server provides the
 * shell plus the correct meta tags and HTTP status for each URL.
 */
export function createPagesRouter() {
  const router = Router();

  router.get('/{*path}', (req, res) => {
    // Unknown files (e.g. /missing.png) get a plain 404 instead of the app shell
    if (path.extname(req.path)) return res.status(404).type('text/plain').send('Not found');

    const meta = getPageMeta(req.path);
    const html = renderDocument({ meta, pathname: req.path, siteUrl: env.siteUrl, ...getAssetTags() });

    return res.status(meta.status).set('Cache-Control', 'no-cache').type('html').send(html);
  });

  return router;
}
