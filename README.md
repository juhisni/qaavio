# Qaavio

A bilingual website for Qaavio Oy, an independent Finnish consultancy specialising in software quality, test architecture, test leadership and test automation, supported by technical and systems design expertise. Finnish is the default language.

## Development

Requires Node.js 22.12+ (or 20.19+) and npm. Uses React, strict TypeScript, Vite and plain CSS. No component libraries, analytics or backend. The Inter variable font is served locally without third-party font requests.

```sh
npm install
npm run dev
npm run build
npm run preview
```

The build checks TypeScript and produces the static website in `dist/`.

## Editing

- `src/content.ts`: typed Finnish and English content. Edit both language objects together. Contact information, LinkedIn URL and business ID are in `company` at the top.
- `src/components/`: Header, Hero, Expertise (services), About, Contact and Footer.
- `src/App.tsx`: language state and metadata updates. `src/types.ts`: content contract. `src/main.tsx`: entry point.
- `src/styles.css`: responsive styles and brand variables in `:root`. The palette follows the supplied brand board: midnight, purple, lavender, sky and cloud. Interactive text uses a darker purple for contrast. Inter matches the brand typography; one locally hosted WOFF2 file uses font-display: swap and a preload. Its OFL license is in public/fonts/OFL.txt.
- `src/components/Header.tsx`: path-only SVG wordmark in public/qaavio-wordmark-light.svg. The primary version is public/qaavio-wordmark.svg. Letter shapes are fixed outlines, with a consistent gap around the purple Q tail. public/favicon.svg uses the same geometry. These are reconstructions of the brand board; replace with original vector artwork if available.
- `index.html`: initial Finnish metadata; update this alongside `content.ts` when changing default metadata.
- `public/robots.txt` and `public/sitemap.xml`: production domain.

The header switches languages immediately and saves explicit selections under `qaavio-language` in localStorage. Returning visitors keep their selection; first-time visitors always see Finnish. Browser locale is never consulted. If storage is blocked, switching still works during the current visit. The HTML language, title, description and social metadata follow the selection.

## Cloudflare Pages

Connect the repository with framework preset **Vite**, build command **`npm run build`**, and output directory **`dist`**. Use a supported Node.js version as above. Alternatively upload `dist/` through Pages Direct Upload. Configure `qaavio.fi` as the custom domain. No functions, secrets or backend are required.

## Before publishing

Review the shared company and contact details in `src/content.ts` before publication. The contact section separates the consultant name, personal email, phone and LinkedIn from the company name, business ID, registered domicile and business email. Both languages use the company voice. The consultant name appears only in the contact section. The page order is hero, services, consultant and contact. Confirm the contact email is active.

Both languages share one canonical URL. Finnish metadata is in the initial HTML; English metadata changes in the browser. The shared 1200 x 630 PNG preview is public/social-preview.png and is referenced by Open Graph and Twitter metadata in index.html. It uses Finnish copy, matching the default HTML. Dedicated language URLs can be considered later if multilingual search visibility becomes a priority. No tracking scripts or cookie banner are included.
