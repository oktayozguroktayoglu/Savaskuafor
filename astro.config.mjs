// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adı kesinleşince burayı güncelleyin (public/CNAME dosyasıyla birlikte).
export default defineConfig({
  site: 'https://savasyelkuafor.com',
  integrations: [sitemap()],
});
