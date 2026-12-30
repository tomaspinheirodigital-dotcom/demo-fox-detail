import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const cliente = JSON.parse(
  readFileSync(new URL('./src/data/cliente.json', import.meta.url), 'utf8')
);

export default defineConfig({
  site: cliente.siteUrl,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
