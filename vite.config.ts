import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, type HtmlTagDescriptor } from 'vite';
import { site } from './src/site.config.ts';

import { pages } from './src/page-metadata.ts';

const localPath = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const meta = (property: string, content: string): HtmlTagDescriptor => ({
  tag: 'meta', attrs: { property, content }, injectTo: 'head',
});

export default defineConfig({
  base: '/',
  build: { rollupOptions: { input: Object.values(pages).map(({ file }) => localPath(file)) } },
  plugins: [{
    name: 'product-metadata',
    buildStart() {
      const { icon, favicon, social, hero, recording, translation, demo } = site.media;
      const demoAssets = Object.values(demo ?? {}).flatMap(({ src, poster }) => [src, poster]);
      for (const path of [icon, favicon, social?.src, hero?.src, recording?.src, translation.src, ...demoAssets]) {
        if (path?.startsWith('/') && !existsSync(localPath(`public${path}`))) {
          this.error(`Configured media is missing: ${path}`);
        }
      }
    },
    transformIndexHtml(_html, context) {
      const page = Object.entries(pages).find(([, entry]) => localPath(entry.file) === context.filename);
      if (!page) return [];
      const [path, { title, description }] = page;
      const url = new URL(path, site.url).href;
      const image = site.media.social;
      const imageURL = image && new URL(image.src, site.url).href;
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: site.name,
        url,
        description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: `macOS ${site.minimumMacOS} or later`,
        ...(imageURL ? { image: imageURL } : {}),
        publisher: { '@type': 'Organization', name: site.developer.name, url: site.developer.url },
      };
      return [
        { tag: 'title', children: title, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'description', content: description }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', href: site.media.favicon }, injectTo: 'head' },
        meta('og:type', 'website'), meta('og:site_name', site.name),
        meta('og:title', title), meta('og:description', description), meta('og:url', url),
        { tag: 'meta', attrs: { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' }, injectTo: 'head' },
        ...(path === '/' ? [{
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(schema).replaceAll('<', '\\u003c'),
          injectTo: 'head' as const,
        }] : []),
        ...(image ? [
          meta('og:image', new URL(image.src, site.url).href),
          meta('og:image:width', String(image.width)), meta('og:image:height', String(image.height)),
          meta('og:image:alt', image.alt),
        ] : []),
      ];
    },
  }],
});
