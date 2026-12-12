# Pycrafters website

Vite-powered static website.

## Local development

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; Vite writes it to `dist/`.

## Vercel deployment

Import this repository in Vercel and use the repository root as the project root. Vercel should detect Vite automatically; the build command is `npm run build` and the output directory is `dist`.

## Structure
- `index.html` — all page content (hero, about, services, why, work, process, FAQ, footer)
- `css/styles.css` — all styles (footer colour `#00555A` is set at the end of the file)
- `js/main.js` — menu, animations, work-section scroll slider, WhatsApp links
- `assets/images/` — the logo and project/hero images
- `404.html`, `robots.txt`, `sitemap.xml` — replace `YOUR-DOMAIN.com` with your real domain
- `package.json` — Vite scripts and development dependency

## Edit
- WhatsApp number: search `918959277086` in `index.html` and `js/main.js`
- Email / Instagram: footer in `index.html`
- Project titles and descriptions: the `.pj` blocks in the Work section
- Fonts load from Google Fonts. Satoshi is listed first in `--s` (css) and works only where installed; add the Satoshi files via Fontshare to self-host it.
