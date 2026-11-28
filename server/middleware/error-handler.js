export function notFoundApi(_req, res) {
  res.status(404).json({ ok: false, message: 'Not found' });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, _next) {
  const status = error.status || error.statusCode || 500;
  if (status >= 500) console.error(error);

  if (req.path.startsWith('/api/')) {
    return res.status(status).json({ ok: false, message: status >= 500 ? 'Something went wrong. Please try again.' : error.message });
  }
  return res.status(status).type('text/plain').send(status >= 500 ? 'Something went wrong.' : error.message);
}
