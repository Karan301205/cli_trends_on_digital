import fs from 'node:fs';
import path from 'node:path';
import { paths } from '../config/env.js';

const ENTRY = 'src/main.jsx';
let cached;

/**
 * Script/style tags for the built client, read from the Vite build manifest
 * (hashed file names). Production only — in development the client runs its own
 * Vite dev server.
 */
export function getAssetTags() {
  if (cached) return cached;

  const manifestPath = path.join(paths.clientDist, '.vite/manifest.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Client build not found at ${paths.clientDist}. Run \`npm run build\` in client/ first.`);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const entry = manifest[ENTRY];

  const css = new Set(entry.css ?? []);
  const preloads = new Set();
  const collect = (key) => {
    const chunk = manifest[key];
    if (!chunk || preloads.has(chunk.file)) return;
    preloads.add(chunk.file);
    chunk.css?.forEach((file) => css.add(file));
    chunk.imports?.forEach(collect);
  };
  entry.imports?.forEach(collect);

  const head = [
    ...[...css].map((file) => `<link rel="stylesheet" href="/${file}">`),
    ...[...preloads].map((file) => `<link rel="modulepreload" href="/${file}">`),
  ].join('\n    ');

  cached = { head, body: `<script type="module" src="/${entry.file}"></script>` };
  return cached;
}
