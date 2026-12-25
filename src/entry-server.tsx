import { renderToString } from 'react-dom/server';
import App from './App';
import { renderSeoHead } from './seo';
import { canonicalUrl, site } from './site';
import type { Language } from './types';
import { allRoutes, type PageKey } from './routes';

export { site, canonicalUrl, allRoutes };
export function renderPage(template: string, language: Language, year: number, page: PageKey = 'home'): string {
  const html = renderToString(<App language={language} year={year} page={page} />);
  // React 19 emits eager image hints before the fragment; put resources in <head>.
  const imagePreloads = html.match(/^(?:<link rel="preload"[^>]+>)+/)?.[0] ?? '';
  return template.replace('<html lang="fi">', `<html lang="${language}">`)
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, renderSeoHead(language, page))
    .replace('</head>', `${imagePreloads}</head>`)
    .replace('<div id="root"></div>', `<div id="root" data-year="${year}">${html.slice(imagePreloads.length)}</div>`);
}
export function renderSitemap(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allRoutes.map(route => `  <url><loc>${canonicalUrl(route.language, route.page)}</loc></url>`).join('\n')}\n</urlset>\n`;
}
