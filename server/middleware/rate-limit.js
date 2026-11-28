/**
 * Minimal in-memory rate limiter (per IP, per route). Good enough for a single
 * server instance; swap for a shared store if the site is scaled horizontally.
 */
export function rateLimit({ windowMs, max }) {
  const hits = new Map();

  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
  }, windowMs);
  sweep.unref();

  return (req, res, next) => {
    const key = req.ip ?? 'unknown';
    const now = Date.now();
    const entry = hits.get(key);

    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (entry.count >= max) {
      res.set('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
      return res.status(429).json({ ok: false, message: 'Too many requests. Please try again in a few minutes.' });
    }
    entry.count += 1;
    return next();
  };
}
