// Rehbere kaydet: telefonun kişilerine eklenecek kartvizit (vCard 3.0)
import type { APIRoute } from 'astro';
import { site, hours } from '../data/site';

export const GET: APIRoute = ({ site: siteUrl }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const url = new URL(base + '/', siteUrl).toString();
  const esc = (s: string) => s.replace(/([,;\\])/g, '\\$1');
  const note = `Pzt-Cmt ${hours[0].open}-${hours[0].close}, Pazar ${hours[6].open}-${hours[6].close}. Randevu: telefon veya WhatsApp.`;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:;${esc(site.shortName)} Kuaför;;;`,
    `FN:${esc(site.name)}`,
    `ORG:${esc(site.name)}`,
    `TEL;TYPE=WORK,VOICE,CELL:${site.phone}`,
    `ADR;TYPE=WORK:;;${esc(site.address.street)};${esc(site.address.district)};${esc(site.address.city)};${site.address.postalCode};Türkiye`,
    `GEO:${site.geo.lat};${site.geo.lng}`,
    `URL:${url}`,
    `NOTE:${esc(note)}`,
    'END:VCARD',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
};
