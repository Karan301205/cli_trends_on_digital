/**
 * Tailwind entry for the whole app, authored in JS (the project has no .css files).
 * `client/vite.config.js` serves this string as the virtual module `virtual:styles.css`.
 *
 * Palette
 *   mist        #F4EEFF  page background
 *   lilac       #DCD6F7  soft surfaces, borders
 *   periwinkle  #A6B1E1  accents, highlights
 *   ink         #424874  text, dark sections
 */
const css = String.raw;

const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.26 0 0 0 0 0.28 0 0 0 0 0.45 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default css`
@import 'tailwindcss' source('../');

@theme {
  --font-sans: 'Poppins', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;

  --color-mist: #f4eeff;
  --color-lilac: #dcd6f7;
  --color-periwinkle: #a6b1e1;
  --color-ink: #424874;
  --color-ink-deep: color-mix(in oklab, #424874 80%, #10122a);

  --ease-premium: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-soft: cubic-bezier(0.22, 1, 0.36, 1);

  --animate-marquee: marquee var(--marquee-duration, 45s) linear infinite;
  --animate-float: float 16s ease-in-out infinite;
  --animate-float-reverse: float 22s ease-in-out infinite reverse;
  --animate-page-in: page-in 0.9s var(--ease-premium) both;
  --animate-fade-in: fade-in 0.5s var(--ease-soft) both;
  --animate-pop-in: pop-in 0.6s var(--ease-premium) both;
  --animate-spin-slow: spin 24s linear infinite;
  --animate-pulse-soft: pulse-soft 3.2s ease-in-out infinite;
  --animate-draw: draw 1.6s var(--ease-premium) both;

  @keyframes marquee {
    from { transform: translate3d(0, 0, 0); }
    to { transform: translate3d(-50%, 0, 0); }
  }
  @keyframes float {
    0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
    50% { transform: translate3d(3%, -5%, 0) scale(1.06); }
  }
  @keyframes page-in {
    from { opacity: 0; transform: translate3d(0, 14px, 0); filter: blur(6px); }
    to { opacity: 1; transform: none; filter: none; }
  }
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes pop-in {
    from { opacity: 0; transform: translate3d(0, 16px, 0) scale(0.97); }
    to { opacity: 1; transform: none; }
  }
  @keyframes pulse-soft {
    0%, 100% { opacity: 0.55; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.08); }
  }
  @keyframes draw {
    from { stroke-dashoffset: 1; }
    to { stroke-dashoffset: 0; }
  }
}

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-tap-highlight-color: transparent;
    text-rendering: optimizeLegibility;
  }
  body {
    background-color: var(--color-mist);
    color: var(--color-ink);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: clip;
  }
  h1, h2, h3, h4, h5, h6 {
    letter-spacing: -0.02em;
    text-wrap: balance;
  }
  p { text-wrap: pretty; }
  ::selection {
    background-color: var(--color-ink);
    color: var(--color-mist);
  }
  :focus-visible {
    outline: 2px solid var(--color-ink);
    outline-offset: 3px;
    border-radius: 6px;
  }
  img { -webkit-user-drag: none; }
  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-track { background: var(--color-mist); }
  ::-webkit-scrollbar-thumb {
    background: var(--color-periwinkle);
    border-radius: 999px;
    border: 3px solid var(--color-mist);
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, ::before, ::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      transition-delay: 0ms !important;
    }
  }
}

/* Layout */
@utility container-page {
  width: 100%;
  max-width: 80rem;
  margin-inline: auto;
  padding-inline: 1.25rem;
  @media (width >= 48rem) { padding-inline: 2rem; }
  @media (width >= 80rem) { padding-inline: 2.5rem; }
}

@utility section-y {
  padding-block: 5rem;
  @media (width >= 64rem) { padding-block: 7.5rem; }
}

/* Subtle film grain for depth on large surfaces */
@utility bg-grain {
  background-image: ${grain};
  background-size: 160px 160px;
}

/* Fine dotted grid used behind hero areas */
@utility bg-dots {
  background-image: radial-gradient(color-mix(in oklab, var(--color-ink) 18%, transparent) 1px, transparent 1px);
  background-size: 22px 22px;
}

@utility text-gradient {
  background-image: linear-gradient(100deg, var(--color-ink) 10%, color-mix(in oklab, var(--color-ink) 55%, var(--color-periwinkle)) 55%, var(--color-ink) 95%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@utility mask-fade-x {
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}

@utility no-scrollbar {
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
}

/* Scroll reveal (driven by <Reveal/>, which sets data-shown when in view) */
@layer components {
  [data-reveal] {
    opacity: 0;
    transition:
      opacity 0.9s var(--ease-premium),
      transform 1.1s var(--ease-premium),
      filter 0.9s var(--ease-premium);
    transition-delay: var(--reveal-delay, 0ms);
  }
  [data-reveal='up'] { transform: translate3d(0, 32px, 0); }
  [data-reveal='down'] { transform: translate3d(0, -24px, 0); }
  [data-reveal='left'] { transform: translate3d(-32px, 0, 0); }
  [data-reveal='right'] { transform: translate3d(32px, 0, 0); }
  [data-reveal='scale'] { transform: scale(0.95); }
  [data-reveal='blur'] { transform: translate3d(0, 14px, 0); filter: blur(10px); }
  [data-reveal][data-shown] { opacity: 1; transform: none; filter: none; }

  /* Word-by-word heading reveal (driven by <SplitText/>) */
  .split-word {
    display: inline-block;
    overflow: hidden;
    vertical-align: top;
    padding-bottom: 0.12em;
    margin-bottom: -0.12em;
  }
  .split-word > span {
    display: inline-block;
    transform: translate3d(0, 110%, 0);
    transition: transform 1.1s var(--ease-premium);
    transition-delay: calc(var(--i, 0) * 55ms + var(--split-delay, 0ms));
  }
  [data-shown] .split-word > span { transform: none; }

  /* Rich text inside blog posts */
  .prose-tod { color: color-mix(in oklab, var(--color-ink) 82%, transparent); font-size: 1.0625rem; line-height: 1.85; }
  .prose-tod > * + * { margin-top: 1.25em; }
  .prose-tod h2 { color: var(--color-ink); font-size: 1.65rem; line-height: 1.3; font-weight: 500; margin-top: 2.2em; }
  .prose-tod h3 { color: var(--color-ink); font-size: 1.3rem; line-height: 1.4; font-weight: 500; margin-top: 1.8em; }
  .prose-tod h4 { color: var(--color-ink); font-size: 1.1rem; font-weight: 600; margin-top: 1.6em; }
  .prose-tod strong { color: var(--color-ink); font-weight: 600; }
  .prose-tod a { color: var(--color-ink); text-decoration: underline; text-decoration-color: var(--color-periwinkle); text-underline-offset: 4px; text-decoration-thickness: 1.5px; transition: text-decoration-color 0.3s; }
  .prose-tod a:hover { text-decoration-color: var(--color-ink); }
  .prose-tod ul, .prose-tod ol { padding-left: 1.25rem; }
  .prose-tod ul { list-style: none; padding-left: 0; }
  .prose-tod ul > li { position: relative; padding-left: 1.6rem; }
  .prose-tod ul > li + li, .prose-tod ol > li + li { margin-top: 0.6em; }
  .prose-tod ul > li::before { content: ''; position: absolute; left: 0.2rem; top: 0.72em; width: 0.5rem; height: 0.5rem; border-radius: 999px; background: var(--color-periwinkle); }
  .prose-tod ol { list-style: decimal; }
  .prose-tod ol > li::marker { color: var(--color-ink); font-weight: 600; }
}
`;
