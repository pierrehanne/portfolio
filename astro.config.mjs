import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pierrehanne.github.io',
  base: '/portfolio',
  outDir: './docs',
  build: { assets: '_astro' },
});
