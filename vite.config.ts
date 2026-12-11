import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { renderSeoHead } from './src/seo';
import { languageForPath } from './src/site';

export default defineConfig({
  plugins: [react(), {
    name: 'qaavio-seo-head',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        // SPA fallback rewrites context.path to /index.html in development.
        const pathname = new URL(context.originalUrl ?? context.path, 'http://localhost').pathname;
        const language = languageForPath(pathname);
        return html.replace('<html lang="fi">', `<html lang="${language}">`)
          .replace('<!--seo:content-->', renderSeoHead(language));
      },
    },
  }],
  server: { headers: { 'X-Robots-Tag': 'noindex' } },
});
