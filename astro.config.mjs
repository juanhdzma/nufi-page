import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { SITE_DOMAIN } from './src/data/site.ts';

export default defineConfig({
  site: `https://${SITE_DOMAIN}`,
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
