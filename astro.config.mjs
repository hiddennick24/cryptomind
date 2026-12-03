import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

// Docelowy adres serwisu. Przy przejściu na własną domenę zmień tylko tę wartość
// (canonical, sitemap i robots.txt są z niej generowane).
const SITE_URL = 'https://pozawykresem.hiddennick24.workers.dev';

// Daty publikacji/aktualizacji artykułów -> <lastmod> w sitemapie (Google szybciej widzi zmiany).
function articleDates() {
  const dir = './src/content/articles';
  const dates = {};
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    if (/^draft:\s*true/m.test(text)) continue;
    const pick = (key) => text.match(new RegExp(`^${key}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
    const date = pick('updatedAt') ?? pick('publishedAt');
    if (date) dates[`/artykuly/${file.replace(/\.md$/, '')}/`] = date;
  }
  return dates;
}
const dates = articleDates();

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
      serialize(item) {
        const date = dates[new URL(item.url).pathname];
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }),
  ],
  build: { format: 'directory' },
  // Astro 7 domyślnie usuwa spacje między elementami (np. „POZA <span>WYKRESEM</span>”) — zostajemy przy dotychczasowym zachowaniu.
  compressHTML: true
});
