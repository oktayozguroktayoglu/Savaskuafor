// Sık sorulan sorular (Türkçe). Cevaplar yalnızca sitede zaten yazan bilgilerden (site.ts) üretilir.
// İşletmeye sorulup öğrenilince eklenebilecekler: randevusuz gelinebilir mi, ödeme yöntemleri (kart/nakit),
// otopark ve toplu taşıma, iptal/geç kalma, Instagram hesabı.
import { site, services, hours, pricesUpdated } from './site';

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
    html: `Evet, ${kid.desc.toLocaleLowerCase('tr')} çocuklar için <a href="${svcUrl}">çocuk saç kesimi</a> yapıyoruz.`,
  });
  if (groom) list.push({
    id: 'damat',
    q: 'Damat tıraşı ya da özel gün bakımı var mı?',
    text: `Evet, Damat Paketi var: ${groom.desc.toLocaleLowerCase('tr')}. Randevu için telefonla ya da WhatsApp'tan yazabilirsiniz.`,
    html: `Evet, <a href="${svcUrl}">Damat Paketi</a> var: ${groom.desc.toLocaleLowerCase('tr')}. Randevu için telefonla ya da WhatsApp'tan yazabilirsiniz.`,
  });
  list.push({
    id: 'nerede',
    q: 'Salon nerede?',
    text: `${site.address.line1}, ${site.address.line2}. ${site.areas.slice(0, -1).join(', ')} ve ${site.areas.at(-1)}'den kolayca ulaşabilirsiniz.`,
    html: `${site.address.line1}, ${site.address.line2}. ${site.areas.slice(0, -1).join(', ')} ve ${site.areas.at(-1)}'den kolayca ulaşabilirsiniz. <a href="${base}/iletisim/#adres">Haritada görün ve yol tarifi alın.</a>`,
  });
  return list;
};
