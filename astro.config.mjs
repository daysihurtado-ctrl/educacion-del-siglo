// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://educacion-del-siglo-2caq.vercel.app',
  vite: { plugins: [tailwindcss()] },
});
