import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { webUrl } from './src/web-url.mjs';

const mode = process.env.NODE_ENV ?? 'development';
const env = loadEnv(mode, process.cwd(), '');

export default defineConfig({
  output: 'static',
  site: webUrl(env.SITE_URL)?.href,
  vite: { plugins: [tailwindcss()] },
});
