# Trends On Digital — website

Redesign of trendsondigital.in, built with **React + Tailwind CSS** (client) and **Node + Express** (server).
The project contains no `.html` or `.css` files: Express writes the page document in JavaScript, and the
Tailwind setup lives in `client/src/styles/theme.js`.

## Run it (development)

The client and the server are separate apps. Run each one in its own terminal:

```bash
# Terminal 1 — API server (Express) → http://localhost:3000
cd server
npm install
npm run dev

# Terminal 2 — website (React + Vite, hot reload) → http://localhost:5173
cd client
npm install
npm run dev
```

Open **http://localhost:5173**. The client forwards `/api/*` requests (the forms) to the server on port 3000.
If the server isn't running, the site still works, but forms will show a network error.

Requires Node 22.9 or newer. Optional settings:
- `server/.env` (copy `server/.env.example`): port, site URL, SMTP details for email notifications
- `client/.env` (copy `client/.env.example`): dev port, API address, site URL

## Production

```bash
cd client && npm run build      # → client/dist
cd ../server && npm start       # serves the API + the built site on port 3000
```

In production Express serves `client/dist`, writes each page's HTML with the right meta tags, and handles old-URL redirects and the sitemap.

## Folder structure

```
client/                     React app — own package.json, `npm run dev` (port 5173)
  vite.config.js            dev server + build, incl. the "styles from JS" and
                            "document from JS" plugins, and the /api proxy
  public/                   static files: images (WebP), favicon, robots.txt
  src/
    main.jsx                entry point
    app/                    router, lazy page list, hover prefetching
    layouts/                RootLayout, header/ (nav, mega menu, mobile menu), footer/
    pages/<page>/           one folder per page; page-only sections live in <page>/sections
      services/template/    the shared body of every service page (+ /seo)
    sections/               sections reused by several pages (page hero, FAQ, team, blog preview…)
    features/               self-contained features: contact form, newsletter, comments,
                            blog rendering, announcement popup, video lightbox
    components/ui|motion|form   design-system building blocks and animation primitives
    hooks/  lib/            shared hooks and small helpers
    styles/theme.js         Tailwind entry: palette, fonts, animations
server/                     Express — own package.json, `npm run dev` (port 3000)
  index.js / app.js         start-up and middleware
  routes/                   api, legacy redirects, sitemap, page shell (production)
  controllers/              contact, newsletter, comments
  middleware/               validation, rate limiting, errors
  services/                 storage (JSON lines) and mailer
  render/                   reads the client build manifest (production)
  storage/                  form submissions (git-ignored)
shared/                     used by both client and server (no dependencies)
  content/                  ALL site copy — edit text here
  routes.js                 URL map + old WordPress redirects
  seo.js                    page titles / descriptions
  document.js               the HTML document, written in JS
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/services` | Seo Service overview |
| `/services/:slug` | Service pages (local-seo, small-business-seo, on-page-seo, aeo-services, ai-seo-services, google-ai-mode, search-everywhere-optimization, blogger-outreach-services, guest-post-services, link-building-services) |
| `/seo` | SEO |
| `/blog`, `/blog?page=2`, `/blog?q=…` | Blog list, pagination, search |
| `/blog/:slug` | Blog post |
| `/contact` | Contact Us |
| `/home-6` | Home 6 |
| `/sitemap.xml` | Generated sitemap |
| anything else | 404 page (with a real 404 status) |

Old WordPress URLs (`/local-seo-2/`, `/home-6-2/`, `/<post-slug>/`, `/blog/page/2/`, trailing slashes) get a 301 redirect to the new URLs.
The server handles these redirects, so they apply in production (and on port 3000), not on the client dev server.

## API

| Method | Path | Body |
| --- | --- | --- |
| POST | `/api/contact` | `name*`, `email*`, `message*`, `phone`, `subject`, `source` |
| POST | `/api/newsletter` | `email*` |
| POST | `/api/comments` | `slug*`, `name*`, `email*`, `comment*`, `website` |

Submissions are validated, rate-limited (5 per 10 minutes per IP), protected by a hidden honeypot field,
and saved to `server/storage/*.jsonl`. If SMTP is configured, the owner also receives an email.
Blog comments are saved for moderation and are not published automatically.

## Editing content

All text, images and lists are plain data in `shared/content/`. Pages read from there, so changing copy never
means touching components. Blog post bodies are in `shared/content/blog/posts/<slug>.json` and only load when that post is opened.

## Design system

- Palette: `mist #F4EEFF` (background), `lilac #DCD6F7` (surfaces), `periwinkle #A6B1E1` (accents), `ink #424874` (text, dark bands)
- Type: Poppins (300–600, self-hosted Latin subset) for everything
- Motion: scroll reveals, word-by-word headings, count-up numbers and marquees, built with IntersectionObserver
  and CSS (no animation library). It switches off for visitors who prefer reduced motion.
- Performance: each page is its own code chunk and is prefetched on hover. Images are compressed WebP and lazy-loaded,
  the YouTube player only loads on click, and static assets are cached long-term and served compressed.
