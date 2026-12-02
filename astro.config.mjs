import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Each guide's "Last reviewed" date, for <lastmod> in the sitemap.
const reviewed = Object.fromEntries(
  readdirSync('./src/content/scams')
    .filter((f) => f.endsWith('.md'))
    .map((f) => [f.replace(/\.md$/, ''), readFileSync(`./src/content/scams/${f}`, 'utf8').match(/^reviewed:\s*"?([0-9-]+)"?/m)?.[1]]),
);

export default defineConfig({
  site: 'https://scamproofmoney.com',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      // /search/ is a tool, not a page for search results.
      filter: (page) => !page.endsWith('/search/'),
      serialize(item) {
        const m = item.url.match(/\/scams\/([^/]+)\/$/);
        if (m && reviewed[m[1]]) item.lastmod = new Date(`${reviewed[m[1]]}T00:00:00Z`).toISOString();
        return item;
      },
    }),
  ],
});
