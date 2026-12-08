import { readFile, writeFile } from 'node:fs/promises';
import { pages, render, site } from '../node_modules/.cache/wmu-prerender/entry-server.js';

const dist = new URL('../dist/', import.meta.url);
const root = '<div id="root"></div>';
const escapeXml = (value) => value
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&apos;');

for (const [path, { file }] of Object.entries(pages)) {
  const destination = new URL(file, dist);
  const html = await readFile(destination, 'utf8');
  if (!html.includes(root)) throw new Error(`Missing render target in ${file}`);
  const markup = render(path);
  await writeFile(destination, html.replace(root, () => `<div id="root">${markup}</div>`));
}

const sitemap = Object.keys(pages).map((path) => `  <url><loc>${escapeXml(new URL(path, site.url).href)}</loc></url>`);
await writeFile(new URL('sitemap.xml', dist), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemap,
  '</urlset>',
  '',
].join('\n'));
await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', site.url).href}\n`);
