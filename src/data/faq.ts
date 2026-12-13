// Sık sorulan sorular (Türkçe). Cevaplar yalnızca sitede zaten yazan bilgilerden (site.ts) üretilir.
// İşletmeye sorulup öğrenilince eklenebilecekler: randevusuz gelinebilir mi, ödeme yöntemleri (kart/nakit),
// otopark ve toplu taşıma, iptal/geç kalma, Instagram hesabı.
import { site, services, servicesEn, hours, pricesUpdated, phoneIntl } from './site';

const svc = (name: string) => services.find((s) => s.name === name);
const kid = svc('Çocuk Saç Kesimi');
const groom = svc('Damat Paketi');
const weekday = hours.find((h) => h.day === 1)!;
const sunday = hours.find((h) => h.day === 0)!;

// html: sayfada gösterilen (iç linkli); text: yapısal veri (FAQPage) için düz metin.
export type Faq = { id: string; q: string; text: string; html: string };

export const faqs = (base: string): Faq[] => {
  const svcUrl = `${base}/hizmetler/`;
  const list: Faq[] = [
    {
      id: 'randevu',
      q: 'Nasıl randevu alırım?',
      text: `Telefonla (${site.phoneDisplay}) arayabilir ya da WhatsApp'tan yazabilirsiniz. Hizmetler sayfasında bir hizmete dokunup gün ve saati seçerseniz WhatsApp mesajınız hazır gelir.`,
      html: `Telefonla (<a href="tel:${site.phone}">${site.phoneDisplay}</a>) arayabilir ya da WhatsApp'tan yazabilirsiniz. <a href="${svcUrl}">Hizmetler sayfasında</a> bir hizmete dokunup gün ve saati seçerseniz WhatsApp mesajınız hazır gelir.`,
    },
    {
      id: 'saatler',
      q: 'Çalışma saatleriniz nedir, Pazar açık mısınız?',
      text: `Pazartesi–Cumartesi ${weekday.open}–${weekday.close}, Pazar ${sunday.open}–${sunday.close} arası açığız.`,
      html: `Pazartesi–Cumartesi <b>${weekday.open}–${weekday.close}</b>, Pazar <b>${sunday.open}–${sunday.close}</b> arası açığız.`,
    },
    {
      id: 'kapali',
      q: 'Kapalıyken mesaj bırakabilir miyim?',
      text: "Evet. WhatsApp'tan mesaj bırakırsanız açılınca dönüş yaparız.",
      html: "Evet. WhatsApp'tan mesaj bırakırsanız açılınca dönüş yaparız.",
    },
    {
      id: 'fiyat',
      q: 'Fiyatlarınız ne kadar?',
      text: `Tüm hizmetlerin fiyat ve yaklaşık süreleri hizmetler sayfasında yazıyor (fiyatlar ${pricesUpdated.tr} itibarıyla). Güncel fiyat için bize yazabilirsiniz.`,
      html: `Tüm hizmetlerin fiyat ve yaklaşık süreleri <a href="${svcUrl}">hizmetler sayfasında</a> yazıyor (fiyatlar ${pricesUpdated.tr} itibarıyla). Güncel fiyat için bize yazabilirsiniz.`,
    },
  ];
  if (kid) list.push({
    id: 'cocuk',
    q: 'Çocuk saç kesimi yapıyor musunuz?',
    text: `Evet, ${kid.desc.toLocaleLowerCase('tr')} çocuklar için çocuk saç kesimi yapıyoruz.`,
    html: `Evet, ${kid.desc.toLocaleLowerCase('tr')} çocuklar için <a href="${svcUrl}">çocuk saç kesimi</a> yapıyoruz. Kesimin rahat geçmesi için <a href="${base}/ipuclari/cocuk-ilk-sac-kesimi/">çocuklar için ipuçlarına</a> göz atabilirsiniz.`,
  });
  if (groom) list.push({
    id: 'damat',
    q: 'Damat tıraşı ya da özel gün bakımı var mı?',
    text: `Evet, Damat Paketi var: ${groom.desc.toLocaleLowerCase('tr')}. Randevu için telefonla ya da WhatsApp'tan yazabilirsiniz.`,
    html: `Evet, <a href="${svcUrl}">Damat Paketi</a> var: ${groom.desc.toLocaleLowerCase('tr')}. Randevu için telefonla ya da WhatsApp'tan yazabilirsiniz. Hazırlık için <a href="${base}/ipuclari/damat-bakimi/">düğün öncesi bakım takvimine</a> bakabilirsiniz.`,
  });
  list.push({
    id: 'nerede',
    q: 'Salon nerede?',
    text: `${site.address.line1}, ${site.address.line2}. ${site.areas.slice(0, -1).join(', ')} ve ${site.areas.at(-1)}'den kolayca ulaşabilirsiniz.`,
    html: `${site.address.line1}, ${site.address.line2}. ${site.areas.slice(0, -1).join(', ')} ve ${site.areas.at(-1)}'den kolayca ulaşabilirsiniz. <a href="${base}/iletisim/#adres">Haritada görün ve yol tarifi alın.</a>`,
  });
  return list;
};

// İngilizce karşılıkları (/en/contact/ ve /en/services/). Türkçe sorularla aynı bilgiler, yeni bilgi eklenmez.
const svcEn = (name: string) => {
  const i = services.findIndex((s) => s.name === name);
  return i < 0 ? undefined : { ...services[i], en: servicesEn[i] };
};
export const faqsEn = (base: string): Faq[] => {
  const svcUrl = `${base}/en/services/`;
  const k = svcEn('Çocuk Saç Kesimi');
  const g = svcEn('Damat Paketi');
  const list: Faq[] = [
    {
      id: 'booking',
      q: 'How do I book?',
      text: `Call us (${phoneIntl}) or send a WhatsApp message. On the services page, tap a service and pick a day and time, and your WhatsApp message is ready to send.`,
      html: `Call us (<a href="tel:${site.phone}">${phoneIntl}</a>) or send a WhatsApp message. On the <a href="${svcUrl}">services page</a>, tap a service and pick a day and time, and your WhatsApp message is ready to send.`,
    },
    {
      id: 'hours',
      q: 'What are your opening hours? Are you open on Sundays?',
      text: `Monday to Saturday ${weekday.open}–${weekday.close}, Sunday ${sunday.open}–${sunday.close}.`,
      html: `Monday to Saturday <b>${weekday.open}–${weekday.close}</b>, Sunday <b>${sunday.open}–${sunday.close}</b>.`,
    },
    {
      id: 'closed',
      q: 'Can I leave a message when you are closed?',
      text: 'Yes. Leave a WhatsApp message and we will reply when we open.',
      html: 'Yes. Leave a WhatsApp message and we will reply when we open.',
    },
    {
      id: 'prices',
      q: 'How much do you charge?',
      text: `Prices and approximate times for every service are on the services page (prices as of ${pricesUpdated.en}). Message us for current prices.`,
      html: `Prices and approximate times for every service are on the <a href="${svcUrl}">services page</a> (prices as of ${pricesUpdated.en}). Message us for current prices.`,
    },
  ];
  if (k) list.push({
    id: 'kids',
    q: "Do you cut children's hair?",
    text: `Yes, we do kids' haircuts for children ${k.en.desc.toLowerCase()}.`,
    html: `Yes, we do <a href="${svcUrl}">kids' haircuts</a> for children ${k.en.desc.toLowerCase()}. See our <a href="${base}/en/tips/kids-first-haircut/">tips for a calm kids' haircut</a>.`,
  });
  if (g) list.push({
    id: 'groom',
    q: 'Do you offer grooming for a wedding or special day?',
    text: `Yes, there is a Groom package: ${g.en.desc.toLowerCase()}. Call or send a WhatsApp message to book.`,
    html: `Yes, there is a <a href="${svcUrl}">Groom package</a>: ${g.en.desc.toLowerCase()}. Call or send a WhatsApp message to book. To plan ahead, see the <a href="${base}/en/tips/groom-grooming-timeline/">wedding grooming timeline</a>.`,
  });
  list.push({
    id: 'where',
    q: 'Where is the shop?',
    text: `${site.address.line1}, ${site.address.line2}. Easy to reach from ${site.areas.join(', ')}.`,
    html: `${site.address.line1}, ${site.address.line2}. Easy to reach from ${site.areas.join(', ')}. <a href="${base}/en/contact/#address">See it on the map and get directions.</a>`,
  });
  return list;
};
