// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Troque pelo seu domínio quando tiver um (usado em SEO e links de compartilhamento).
  site: 'https://augusto-marim.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
