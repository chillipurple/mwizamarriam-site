// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production origin. Canonical, social and sitemap URLs always use it, so nothing preview-specific leaks into metadata.
export default defineConfig({
  site: 'https://mwizamarriam.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [sitemap({ filter: (p) => !/\/404\/$/.test(p) })],
});
