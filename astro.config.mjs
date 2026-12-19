// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://educacion-del-siglo-2caq.vercel.app',
  // Precarga los capítulos al pasar/tocar un enlace: la navegación se siente instantánea
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  vite: { plugins: [tailwindcss()] },
});
