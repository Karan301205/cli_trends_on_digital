import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

app.listen(env.port, env.host, () => {
  const mode = env.isProd ? 'production' : 'development';
  console.log(`\n  Trends On Digital API → http://localhost:${env.port}  (${mode})`);
  if (!env.isProd) console.log(`  Website (client dev server) → ${env.clientUrl}\n`);
});
