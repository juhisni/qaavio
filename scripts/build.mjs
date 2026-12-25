import { build, createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { isPreviewBuild, preventIndexing } from './preview-policy.mjs';

await build();
// Vite loads TSX for this build step; no extra transpiler or production server.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const { renderPage, renderSitemap, site, allRoutes } = await server.ssrLoadModule('/src/entry-server.tsx');
  const template = await readFile('dist/index.html', 'utf8');
  if (!template.includes('<!--seo:start-->') || !template.includes('<div id="root"></div>')) throw new Error('Missing prerender template markers');
  const year = new Date().getFullYear();
  for (const { language, page, path } of allRoutes) {
    const folder = `dist${path}`;
    await mkdir(folder, { recursive: true });
    await writeFile(`${folder}index.html`, renderPage(template, language, year, page));
  }
  await writeFile('dist/sitemap.xml', renderSitemap());
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
  const style = template.match(/<link[^>]*rel="stylesheet"[^>]*>/)?.[0] ?? '';
  await writeFile('dist/404.html', `<!doctype html><html lang="fi"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0"/><title>Sivua ei löytynyt | Qaavio Oy</title><meta name="robots" content="noindex, follow"/>${style}</head><body><main class="container section"><h1>Sivua ei löytynyt</h1><p>Osoite on virheellinen tai sivu on siirretty. <a class="text-link" href="/">Palaa etusivulle</a>.</p><div lang="en"><h2>Page not found</h2><p>The address is incorrect or the page has moved. <a class="text-link" href="/en/">Visit our English homepage</a>.</p></div></main></body></html>`);
  // Cloudflare adds noindex to preview deployments. Also protect local/staging builds.
  if (isPreviewBuild(process.env)) {
    for (const route of allRoutes) {
      const path = `dist${route.path}index.html`;
      await writeFile(path, preventIndexing(await readFile(path, 'utf8')));
    }
    await writeFile('dist/_headers', `${await readFile('dist/_headers', 'utf8')}\n/*\n  X-Robots-Tag: noindex\n`);
  }
  console.log(`Prerendered ${allRoutes.length} localized pages; generated sitemap, robots and 404.`);
} finally {
  await server.close();
}
