// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Şimdilik GitHub Pages alt yolunda yayınlanıyor.
// Alan adı bağlanınca: site'ı 'https://ALANADI' yapın, base satırını silin, public/CNAME ekleyin.
export default defineConfig({
  site: 'https://oktayozguroktayoglu.github.io',
  base: '/Savaskuafor',
  integrations: [sitemap({ filter: (p) => !p.includes('404') && !p.includes('fiyat-listesi') })],
});
