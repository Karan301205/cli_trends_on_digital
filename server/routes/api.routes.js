import { Router } from 'express';
import { rateLimit } from '../middleware/rate-limit.js';
import { submitContact } from '../controllers/contact.controller.js';
import { subscribeNewsletter } from '../controllers/newsletter.controller.js';
import { submitComment } from '../controllers/comments.controller.js';

export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => res.json({ ok: true }));

apiRouter.post('/contact', rateLimit({ windowMs: 10 * 60_000, max: 5 }), submitContact);
apiRouter.post('/newsletter', rateLimit({ windowMs: 10 * 60_000, max: 5 }), subscribeNewsletter);
apiRouter.post('/comments', rateLimit({ windowMs: 10 * 60_000, max: 5 }), submitComment);
