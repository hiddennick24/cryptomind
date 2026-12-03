import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Docelowy adres serwisu. Przy przejściu na własną domenę zmień tylko tę wartość
// (canonical, sitemap i robots.txt są z niej generowane).
const SITE_URL = 'https://pozawykresem.hiddennick24.workers.dev';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
  build: { format: 'directory' }
});
