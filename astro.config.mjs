import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Replace site with the public URL of your deployed demo before publishing.
export default defineConfig({
  site: 'https://example.com',
  integrations: [sitemap()],
});
