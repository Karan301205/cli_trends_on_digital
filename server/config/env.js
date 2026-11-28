import path from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rootDir = path.resolve(serverDir, '..');

const bool = (value, fallback = false) =>
  value === undefined || value === '' ? fallback : ['1', 'true', 'yes'].includes(String(value).toLowerCase());

export const env = {
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 3000,
  host: process.env.HOST || '0.0.0.0',
  siteUrl: (process.env.SITE_URL || 'https://trendsondigital.in').replace(/\/+$/, ''),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  trustProxy: bool(process.env.TRUST_PROXY, false),
  mail: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: bool(process.env.SMTP_SECURE, false),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    from: process.env.MAIL_FROM || 'Trends On Digital <no-reply@trendsondigital.in>',
    to: process.env.MAIL_TO || 'contact@trendsondigital.in',
  },
};

export const paths = {
  root: rootDir,
  server: serverDir,
  // Built client (client/dist), served by Express in production
  clientDist: process.env.CLIENT_DIST ? path.resolve(serverDir, process.env.CLIENT_DIST) : path.join(rootDir, 'client/dist'),
  storage: path.join(serverDir, 'storage'),
};
