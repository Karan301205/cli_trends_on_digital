import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import { env, paths } from './config/env.js';
import { apiRouter } from './routes/api.routes.js';
import { redirectsRouter } from './routes/redirects.routes.js';
import { sitemapRouter } from './routes/sitemap.routes.js';
import { createPagesRouter } from './routes/pages.routes.js';
import { errorHandler, notFoundApi } from './middleware/error-handler.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  if (env.trustProxy) app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: env.isProd
        ? {
            directives: {
              defaultSrc: ["'self'"],
              scriptSrc: ["'self'"],
              styleSrc: ["'self'", "'unsafe-inline'"],
              imgSrc: ["'self'", 'data:', 'https://i.ytimg.com'],
              fontSrc: ["'self'", 'data:'],
              connectSrc: ["'self'"],
              frameSrc: ['https://www.youtube-nocookie.com'],
              objectSrc: ["'none'"],
              baseUri: ["'self'"],
              formAction: ["'self'"],
              upgradeInsecureRequests: [],
            },
          }
        : false,
      crossOriginEmbedderPolicy: false,
    }),
  );
  app.use(compression());

  // JSON API (contact form, newsletter, blog comments)
  app.use('/api', express.json({ limit: '20kb' }), apiRouter, notFoundApi);

  app.use(sitemapRouter);

  // Old WordPress URLs → new routes, trailing-slash cleanup
  app.use(redirectsRouter);

  if (env.isProd) {
    // Serve the built client (client/dist) and the page documents
    app.use(
      '/assets',
      express.static(`${paths.clientDist}/assets`, { immutable: true, maxAge: '1y', index: false, fallthrough: false }),
    );
    app.use(express.static(paths.clientDist, { index: false, maxAge: '30d' }));
    app.use(createPagesRouter());
  } else {
    // In development the client runs on its own Vite dev server.
    app.get('/', (_req, res) =>
      res.json({ ok: true, message: `API server running. Open the website at ${env.clientUrl}`, api: '/api/health' }),
    );
  }

  app.use(errorHandler);
  return app;
}
