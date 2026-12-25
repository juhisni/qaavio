# Qaavio

A bilingual website for Qaavio Oy, an independent Finnish consultancy specialising in software quality, test architecture, test leadership and test automation, supported by technical and systems design expertise. Finnish is the default language.

## Development

Requires Node.js 22.20+ on the Node 22 LTS line and npm. Uses React, strict TypeScript, Vite and plain CSS. No component libraries, analytics or backend. The Inter variable font is served locally without third-party font requests.

```sh
npm install
npm run dev
npm run build
npm run preview
```

The build checks TypeScript and prerenders 16 complete Finnish and English pages into `dist/`: homepages, service overviews, four services a consultant profile and a contact page in each language. React hydrates the same content in the browser. The preview serves that production build with a local noindex header.

## Editing

- `src/content.ts`: typed Finnish and English content. Edit both language objects together. Contact information, LinkedIn URL and business ID are in `company` at the top.
- `src/routes.ts`: localized route registry, service keys and shared navigation labels. `src/page-content.ts`: service, overview and consultant content and metadata.
- `src/components/`: shared header/footer and homepage sections; `LandingPage` renders the new pages, breadcrumbs and related services.
- `src/App.tsx`: shared page. `src/types.ts`: content contract. `src/main.tsx`: hydration entry. The URL determines the language; no localStorage preference or browser-language redirect.
- `src/styles.css`: responsive styles and brand variables in `:root`. The palette follows the supplied brand board: midnight, purple, lavender, sky and cloud. Interactive text uses a darker purple for contrast. Inter matches the brand typography; one locally hosted WOFF2 file uses font-display: swap and a preload. Its OFL license is in public/fonts/OFL.txt.
- `src/site.ts`: canonical origin, language URLs, approved SVG wordmark/favicon and sharing image paths. Original logo files remain available; the site uses the approved purple checkmark version.
- `src/seo.ts`: typed metadata and factual JSON-LD, including contact-page titles and descriptions. Other SEO titles and descriptions live in `content.ts` and `page-content.ts`; `index.html` is the shared template, populated by Vite and the prerender step.
- `src/entry-server.tsx` and `scripts/build.mjs`: static page generation, sitemap, robots and 404. Do not edit generated `dist/` files.
- `public/_headers`: static response policies. `scripts/assets/social-preview-en-text.svg`: editable English sharing-image overlay; its exported PNG is in `public/`.

## Checks

```sh
npm run check
npx playwright install chromium
npm run test:browser
```

Tests inspect the production build: initial content, metadata, canonical/hreflang, schema, links, sitemap, HTTP routing, accessibility, keyboard use and both languages without JavaScript. No tracking scripts are included. See [SEO maintenance](docs/SEO_MAINTENANCE.md) for technical decisions and post-deployment checks.
