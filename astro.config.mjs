// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site is served by GitHub Pages at the custom domain in public/CNAME.
export default defineConfig({
  site: 'https://www.anothertechmeetup.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
