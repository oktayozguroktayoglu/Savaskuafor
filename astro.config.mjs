// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { pagePairs } from './src/data/i18n.ts';

// Şimdilik GitHub Pages alt yolunda yayınlanıyor.
// Alan adı bağlanınca: site'ı 'https://ALANADI' yapın, base satırını silin, public/CNAME ekleyin.
const site = 'https://oktayozguroktayoglu.github.io';
const base = '/Savaskuafor';

// Site haritasında her Türkçe/İngilizce sayfa çiftine dil bağlantısı (hreflang) eklenir.
const full = (/** @type {string} */ p) => site + base + p;
/** @param {import('@astrojs/sitemap').SitemapItem} item */
const withLangs = (item) => {
  const pair = pagePairs.find(([tr, en]) => item.url === full(tr) || item.url === full(en));
  if (pair) item.links = [{ lang: 'tr', url: full(pair[0]) }, { lang: 'en', url: full(pair[1]) }, { lang: 'x-default', url: full(pair[0]) }];
  return item;
};

export default defineConfig({
  site,
  base,
  integrations: [sitemap({ filter: (p) => !p.includes('404') && !p.includes('fiyat-listesi'), serialize: withLangs })],
});
