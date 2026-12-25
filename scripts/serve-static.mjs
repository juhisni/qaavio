import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const mime = { '.html': 'text/html; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
/** Local production-build test server; models file routing, not Cloudflare's edge implementation. */
export async function createStaticServer({ directory = 'dist', noindex = true } = {}) {
  const root = resolve(directory);
  const headerRules = (await readFile(resolve(root, '_headers'), 'utf8').catch(() => '')).split(/\r?\n/);
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      let pathname = decodeURIComponent(url.pathname);
      const indexAlias = pathname.endsWith('/index.html') ? pathname.slice(0, -10) : undefined;
      const directoryAlias = !pathname.endsWith('/') && await stat(resolve(root, `.${pathname}/index.html`)).then(s => s.isFile()).catch(() => false) ? `${pathname}/` : undefined;
      const normalized = indexAlias ?? directoryAlias;
      if (normalized && !/(^|\/)\./.test(pathname)) {
        res.writeHead(308, { Location: `${normalized}${url.search}` }); res.end(); return;
      }
      const file = resolve(root, `.${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`);
      let status = 200, target = file;
      if (!file.startsWith(`${root}${sep}`) || /(^|\/)\.|^\/_(headers|redirects)$/.test(pathname) || !await stat(file).then(s => s.isFile()).catch(() => false)) {
        target = resolve(root, '404.html'); status = 404;
      }
      const headers = {};
      let matches = false;
      for (const line of headerRules) {
        if (!line.trim() || line.trimStart().startsWith('#')) continue;
        if (!/^\s/.test(line)) {
          matches = line === '/*' || (line === '/assets/*' && pathname.startsWith('/assets/'));
        } else if (matches) {
          const colon = line.indexOf(':');
          if (colon > 0) headers[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
        }
      }
      if (noindex) headers['X-Robots-Tag'] = 'noindex';
      const extension = target.slice(target.lastIndexOf('.'));
      res.writeHead(status, { ...headers, 'Content-Type': mime[extension] ?? 'application/octet-stream' });
      res.end(req.method === 'HEAD' ? undefined : await readFile(target));
    } catch { res.writeHead(400); res.end('Bad request'); }
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const server = await createStaticServer();
  const portFlag = process.argv.indexOf('--port');
  const port = Number(portFlag >= 0 ? process.argv[portFlag + 1] : process.env.PORT ?? 4173);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid preview port');
  server.listen(port, '127.0.0.1', () => console.log(`Static production preview: http://127.0.0.1:${port}`));
}
