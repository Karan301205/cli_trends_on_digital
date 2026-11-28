import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const clientDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(clientDir, '..');

/**
 * The project ships no .css files. Styles are authored in `src/styles/theme.js`
 * (a JS module that exports the Tailwind entry) and exposed to the app as the
 * virtual import `virtual:styles.css`, which Tailwind then compiles as usual.
 */
function stylesFromJs() {
  const VIRTUAL_ID = 'virtual:styles.css';
  const themeFile = path.resolve(clientDir, 'src/styles/theme.js');
  const resolvedId = path.resolve(clientDir, 'src/styles/__generated__.css');

  return {
    name: 'tod:styles-from-js',
    enforce: 'pre',
    resolveId(id) {
      if (id === VIRTUAL_ID || id === resolvedId || id.endsWith('/src/styles/__generated__.css')) {
        return resolvedId;
      }
      return undefined;
    },
    async load(id) {
      if (id !== resolvedId) return undefined;
      this.addWatchFile(themeFile);
      const mod = await import(`${pathToFileURL(themeFile).href}?v=${Date.now()}`);
      return mod.default;
    },
    hotUpdate({ file, modules }) {
      if (file !== themeFile) return undefined;
      const mod = this.environment.moduleGraph.getModuleById(resolvedId);
      return mod ? [...modules, mod] : modules;
    },
  };
}

/**
 * The project ships no .html files either. In development this plugin answers
 * every page request with the document from `shared/document.js` (with the
 * right title/description for that URL). In production Express does the same
 * using the build manifest.
 */
function documentFromJs({ siteUrl }) {
  return {
    name: 'tod:document-from-js',
    apply: 'serve',
    configureServer(server) {
      // Returned function = runs after Vite's own middlewares (modules, assets, proxy).
      return () => {
        server.middlewares.use(async (req, res, next) => {
          if (req.method !== 'GET' && req.method !== 'HEAD') return next();
          const url = req.originalUrl ?? req.url ?? '/';
          const { pathname } = new URL(url, 'http://localhost');
          if (path.extname(pathname) || pathname.startsWith('/api/')) return next();

          try {
            const { getPageMeta } = await server.ssrLoadModule('@shared/seo.js');
            const { renderDocument } = await server.ssrLoadModule('@shared/document.js');
            const meta = getPageMeta(pathname);
            const html = renderDocument({
              meta,
              pathname,
              siteUrl,
              body: '<script type="module" src="/src/main.jsx"></script>',
            });
            const transformed = await server.transformIndexHtml(url, html);
            res.statusCode = meta.status;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(transformed);
          } catch (error) {
            server.ssrFixStacktrace(error);
            next(error);
          }
        });
      };
    },
  };
}

/**
 * Static hosting (Vercel) needs an index.html in the build output. This writes one
 * at build time from `shared/document.js`, pointing at the hashed bundle files.
 * Page titles/descriptions are then updated in the browser on every route.
 */
function indexHtmlForStaticHosting({ siteUrl }) {
  return {
    name: 'tod:index-html',
    apply: 'build',
    async generateBundle(_options, bundle) {
      const entry = Object.values(bundle).find((chunk) => chunk.type === 'chunk' && chunk.isEntry);
      if (!entry) return;

      const css = [...(entry.viteMetadata?.importedCss ?? [])];
      entry.imports.forEach((file) => bundle[file]?.viteMetadata?.importedCss?.forEach((f) => css.push(f)));

      const head = [
        ...css.map((file) => `<link rel="stylesheet" href="/${file}">`),
        ...entry.imports.map((file) => `<link rel="modulepreload" href="/${file}">`),
      ].join('\n    ');

      const { renderDocument } = await import(pathToFileURL(path.resolve(rootDir, 'shared/document.js')).href);
      const { getPageMeta } = await import(pathToFileURL(path.resolve(rootDir, 'shared/seo.js')).href);

      this.emitFile({
        type: 'asset',
        fileName: 'index.html',
        source: renderDocument({
          meta: getPageMeta('/'),
          pathname: '/',
          siteUrl,
          head,
          body: `<script type="module" src="/${entry.fileName}"></script>`,
        }),
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Reads client/.env (see client/.env.example)
  const env = loadEnv(mode, clientDir, '');
  const apiUrl = env.API_URL || 'http://localhost:3000';
  const siteUrl = env.SITE_URL || 'https://trendsondigital.in';

  return {
    root: clientDir,
    publicDir: path.resolve(clientDir, 'public'),
    appType: 'custom',
    plugins: [
      stylesFromJs(),
      tailwindcss(),
      react(),
      documentFromJs({ siteUrl }),
      indexHtmlForStaticHosting({ siteUrl }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(clientDir, 'src'),
        '@shared': path.resolve(rootDir, 'shared'),
      },
    },
    server: {
      port: Number(env.PORT) || 5173,
      fs: { allow: [rootDir] },
      // Forms talk to the Express server running in its own terminal.
      proxy: {
        '/api': { target: apiUrl, changeOrigin: true },
        '/sitemap.xml': { target: apiUrl, changeOrigin: true },
      },
    },
    build: {
      outDir: path.resolve(clientDir, 'dist'),
      emptyOutDir: true,
      manifest: true,
      target: 'es2020',
      cssCodeSplit: true,
      assetsInlineLimit: 2048,
      rollupOptions: {
        // No index.html: Express renders the document and reads the build manifest
        // to inject the right script and style tags.
        input: path.resolve(clientDir, 'src/main.jsx'),
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router'],
          },
        },
      },
    },
  };
});
