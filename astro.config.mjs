import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nufi.com.co',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
