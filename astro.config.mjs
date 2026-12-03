import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://cryptomind.pages.dev',
  output: 'static',
  integrations: [sitemap()],
  build: { format: 'directory' }
});
