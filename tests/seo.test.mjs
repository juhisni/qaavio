import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { createServer } from 'vite';
import { createStaticServer } from '../scripts/serve-static.mjs';
import { isPreviewBuild, preventIndexing } from '../scripts/preview-policy.mjs';

let vite, server, origin, site, canonicalUrl, getSeo, content, company;
const pages = new Map();
const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key.toLowerCase(), decode(value)]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(match => attributes(match[0]));
const meta = (html, key) => tags(html, 'meta').filter(item => item.name === key || item.property === key);
const text = html => decode(html.replace(/<[^>]+>/g, ''));

before(async () => {
  vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
  ({ site, canonicalUrl } = await vite.ssrLoadModule('/src/site.ts'));
  ({ getSeo } = await vite.ssrLoadModule('/src/seo.ts'));
  ({ content, company } = await vite.ssrLoadModule('/src/content.ts'));
  for (const language of site.languages) pages.set(language, await readFile(`dist${site.paths[language]}index.html`, 'utf8'));
  server = await createStaticServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  if (server) { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
  await vite?.close();
});

test('all configured languages have complete initial HTML, not a JS-only shell', () => {
  for (const language of site.languages) {
    const html = pages.get(language), copy = content[language];
    assert.match(html, new RegExp(`<html lang="${language}">`));
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    assert.equal((html.match(/<main\b/g) ?? []).length, 1);
    assert.ok(text(html).includes(copy.hero.title));
    for (const item of copy.expertise.items) {
      assert.ok(text(html).includes(item.title));
      for (const paragraph of item.description.split('\n\n')) assert.ok(text(html).includes(paragraph));
    }
    for (const value of [copy.about.description, company.name, company.person, company.businessId, company.email, company.phone]) assert.ok(text(html).includes(value));
    assert.doesNotMatch(html, /<!--seo:|<div id="root"><\/div>|Lisätään myöhemmin|To be added/);
  }
});

test('localized metadata is unique, complete, canonical and indexable in production', () => {
  const titles = new Set();
  for (const [language, html] of pages) {
    const seo = getSeo(language);
    const title = text(html.match(/<title>(.*?)<\/title>/s)[1]);
    assert.equal(title, seo.title); titles.add(title);
    assert.equal(meta(html, 'description').length, 1);
    assert.equal(meta(html, 'description')[0].content, seo.description);
    assert.deepEqual(tags(html, 'link').filter(x => x.rel === 'canonical'), [{rel:'canonical',href:canonicalUrl(language)}]);
    for (const key of ['og:title','og:description','og:url','og:type','og:site_name','og:locale','og:locale:alternate','og:image','og:image:width','og:image:height','og:image:alt','twitter:card','twitter:title','twitter:description','twitter:image','twitter:image:alt']) {
      assert.equal(meta(html,key).length,1,`${language}: ${key}`);
      assert.ok(meta(html,key)[0].content);
    }
    assert.equal(meta(html,'og:url')[0].content,canonicalUrl(language));
    assert.equal(meta(html,'og:locale')[0].content,site.locales[language]);
    assert.equal(meta(html,'og:image')[0].content,seo.image);
    assert.match(meta(html,'robots')[0].content,/^index, follow/);
    assert.doesNotMatch(html, /name="keywords"/);
  }
  assert.equal(titles.size,site.languages.length);
});

test('language links and hreflang are reciprocal and self-referencing', () => {
  for (const [language, html] of pages) {
    const alternate = tags(html,'link').filter(x=>x.rel==='alternate');
    assert.equal(alternate.length,site.languages.length+1);
    for (const lang of site.languages) {
      assert.ok(alternate.some(x=>x.hreflang===lang && x.href===canonicalUrl(lang)));
      assert.ok(tags(html,'a').some(x=>x.hreflang===lang && x.href===site.paths[lang]));
    }
    assert.ok(alternate.some(x=>x.hreflang==='x-default'&&x.href===canonicalUrl('fi')));
    assert.ok(tags(html,'a').some(x=>x['aria-current']==='page'&&x.hreflang===language));
  }
});

test('JSON-LD has consistent entities and verified visible service/contact details', () => {
  for (const [language, html] of pages) {
    const matches=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
    assert.equal(matches.length,1);
    const data=JSON.parse(matches[0][1]), graph=data['@graph'];
    assert.equal(data['@context'],'https://schema.org');
    assert.equal(new Set(graph.map(x=>x['@id'])).size,graph.length);
    const org=graph.find(x=>x['@type']==='Organization'), person=graph.find(x=>x['@type']==='Person');
    assert.equal(org.name,company.name); assert.equal(org.identifier.value,company.businessId); assert.equal(org.email,company.email);
    assert.equal(org.founder['@id'],person['@id']); assert.equal(person.name,company.person); assert.deepEqual(person.sameAs,[company.linkedinUrl]);
    const services=graph.filter(x=>x['@type']==='Service');
    assert.equal(services.length,content[language].expertise.items.length);
    for (const [i, service] of services.entries()) {
      assert.equal(service.name,content[language].expertise.items[i].title);
      assert.equal(service.provider['@id'],org['@id']);
      assert.ok(html.includes(`id="${new URL(service.url).hash.slice(1)}"`));
    }
    const ids=new Set(graph.map(x=>x['@id']));
    const references=JSON.stringify(graph).matchAll(/"@id":"([^"]+)"/g);
    for (const [,id] of references) assert.ok(ids.has(id),`Unresolved entity ${id}`);
    assert.doesNotMatch(matches[0][1],/aggregateRating|reviewRating|streetAddress|placeholder/i);
  }
});

test('sitemap contains exactly the canonical indexable route set without fabricated lastmod', async () => {
  const xml=await readFile('dist/sitemap.xml','utf8');
  assert.match(xml,/^<\?xml version="1.0" encoding="UTF-8"\?>/);
  assert.match(xml,/<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.match(xml,/<\/urlset>\s*$/);
  const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);
  assert.deepEqual(urls,site.languages.map(canonicalUrl));
  assert.equal(new Set(urls).size,urls.length);
  assert.doesNotMatch(xml,/<lastmod>|<priority>|<changefreq>/);
  for(const url of urls) assert.equal((await fetch(new URL(new URL(url).pathname,origin))).status,200);
});

test('robots and preview protections do not block public content or change training permissions', async () => {
  const robots=await readFile('dist/robots.txt','utf8');
  assert.match(robots,/User-agent: \*\nAllow: \//);
  assert.ok(robots.includes(`Sitemap: ${site.origin}/sitemap.xml`));
  assert.doesNotMatch(robots,/Disallow:|GPTBot|Google-Extended/);
  const headers=await readFile('dist/_headers','utf8');
  assert.match(headers,/https:\/\/qaavio.pages.dev\/\*\s+X-Robots-Tag: noindex/);
  assert.match(headers,/https:\/\/:version.qaavio.pages.dev\/\*\s+X-Robots-Tag: noindex/);
  assert.doesNotMatch(headers,/^\/\*\s+X-Robots-Tag: noindex/m);
});

test('initial links, images and scripts resolve; fragments exist in the target page', async () => {
  for(const [language,html] of pages) {
    for (const item of [...tags(html,'a'),...tags(html,'img'),...tags(html,'script'),...tags(html,'link')]) {
      const raw=item.src??item.href;
      if(!raw||/^(mailto:|tel:)/.test(raw)) continue;
      const url=new URL(raw,canonicalUrl(language));
      if(url.origin!==site.origin) continue;
      const response=await fetch(new URL(`${url.pathname}${url.search}`,origin));
      assert.equal(response.status,200,raw);
      if(url.hash) assert.ok((await response.text()).includes(`id="${url.hash.slice(1)}"`),raw);
    }
    for(const image of tags(html,'img')) assert.ok('alt' in image && Number(image.width)>0 && Number(image.height)>0);
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
    assert.equal(new Set(ids).size,ids.length);
    assert.match(html,/<a class="skip-link" href="#main">/);
  }
});

test('share images have real PNG dimensions; approved logo is a vector asset', async () => {
  for(const language of site.languages) {
    const image=await readFile(`dist${site.sharingImages[language]}`);
    assert.equal(image.readUInt32BE(16),1200); assert.equal(image.readUInt32BE(20),630);
  }
  const logo=await readFile(`dist${site.wordmark}`,'utf8');
  assert.doesNotMatch(logo,/<image|data:image/); assert.ok(logo.includes('#7C5CFF')&&logo.includes('#F5F7FB'));
});

test('HTTP smoke: public routes 200, unknown routes 404, query strings survive normalization', async () => {
  for(const lang of site.languages) {
    const response=await fetch(`${origin}${site.paths[lang]}`);
    assert.equal(response.status,200); assert.match(response.headers.get('content-type'),/text\/html/);
    assert.equal(response.headers.get('x-robots-tag'),'noindex');
  }
  for(const path of ['/en/missing/','/missing/','/missing.js','/_headers']) {
    const response=await fetch(`${origin}${path}`); assert.equal(response.status,404,path);
    assert.match(await response.text(),/noindex, follow/);
  }
  for(const [path,target] of [['/en?ref=test','/en/?ref=test'],['/index.html?x=1','/?x=1'],['/en/index.html','/en/']]) {
    const response=await fetch(`${origin}${path}`,{redirect:'manual'});
    assert.equal(response.status,308); assert.equal(response.headers.get('location'),target);
    assert.equal((await fetch(new URL(target,origin))).status,200);
  }
  for(const [path,type] of [['/sitemap.xml','application/xml'],['/robots.txt','text/plain'],[site.favicon,'image/svg+xml']]) {
    const response=await fetch(`${origin}${path}`); assert.equal(response.status,200); assert.ok(response.headers.get('content-type').includes(type));
  }
});

test('bundle budgets catch significant regressions without score-based flakiness', async () => {
  const budgets={'.js':100*1024,'.css':6*1024};
  for(const [extension,budget] of Object.entries(budgets)) {
    let total=0;
    for(const file of await readdir('dist/assets')) if(file.endsWith(extension)) total+=gzipSync(await readFile(`dist/assets/${file}`)).length;
    assert.ok(total>0&&total<=budget,`${extension}: gzip ${total}, budget ${budget}`);
  }
  assert.ok((await stat('dist/images/hero-pier.webp')).size<100*1024);
});

test('Cloudflare preview builds are noindex while main remains indexable', () => {
  assert.equal(isPreviewBuild({CF_PAGES:'1',CF_PAGES_BRANCH:'main'}),false);
  assert.equal(isPreviewBuild({CF_PAGES:'1',CF_PAGES_BRANCH:'codex/seo'}),true);
  assert.equal(isPreviewBuild({CF_PAGES:'1'}),true);
  assert.equal(isPreviewBuild({}),false);
  for (const html of pages.values()) {
    const preview=preventIndexing(html);
    assert.equal(meta(preview,'robots')[0].content,'noindex, follow');
    assert.equal(tags(preview,'link').filter(x=>x.rel==='canonical').length,1);
    assert.ok(preview.includes('<h1'));
  }
});

test('development SPA fallback localizes HTML language and metadata from the original URL', async () => {
  const template=await readFile('index.html','utf8');
  for(const language of site.languages) {
    const html=await vite.transformIndexHtml('/index.html',template,`${site.paths[language]}?ref=test`);
    assert.match(html,new RegExp(`<html lang="${language}">`));
    assert.equal(meta(html,'description')[0].content,getSeo(language).description);
    assert.equal(meta(html,'og:url')[0].content,canonicalUrl(language));
  }
});
