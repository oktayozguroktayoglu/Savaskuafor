// Sitedeki tüm işletme bilgileri burada. Fiyat, saat, telefon değişince sadece bu dosyayı düzenleyin.

export const site = {
  name: 'Erkek Kuaförü Savaş Yel',
  shortName: 'Savaş Yel',
  phone: '+905321131298',
  phoneDisplay: '0532 113 12 98',
  whatsapp: '905321131298',
  whatsappText: 'Merhaba Savaş Bey, randevu almak istiyorum.\nGün/saat: \nHizmet: ',
  address: {
    street: 'Merdivenköy Mah., Dolmabahçe Sokağı, Birlik Apt. No:7',
    line1: 'Merdivenköy Mah., Dolmabahçe Sokağı',
    line2: 'Birlik Apt. No:7, 34734 Kadıköy / İstanbul',
    district: 'Kadıköy',
    city: 'İstanbul',
    postalCode: '34734',
  },
  geo: { lat: 40.9819469, lng: 29.0723851 },
  googleMapsUrl: 'https://maps.google.com/?cid=15688444772463406154',
  rating: { value: '4,6', count: 31 },
  // Savaş Bey'in mesleğe/dükkâna başladığı yıl. Öğrenilince yazın (örn. 1998); boşken rozet gizlenir.
  since: '',
  // Giriş arka plan videosu: public/video/ klasörüne koyup adını yazın (örn. 'video/hero.mp4'). Boşken fotoğraf görünür.
  heroVideo: '',
  // Varsayılan tema: 'uygulama' (açık, randevu uygulaması görünümü), 'gece' (lacivert, lamba sarısı)
  // veya 'noir' (siyah, beyaz, mercan; airrived.ai esinli).
  // Önizleme: adresin sonuna ?tema=uygulama, ?tema=gece veya ?tema=noir eklenir.
  theme: 'uygulama' as 'uygulama' | 'gece' | 'noir',
  // Duyuru bandı: metin yazılınca sitenin en üstünde görünür. 'until' tarihinden sonra kendiliğinden kalkar (YYYY-AA-GG).
  // Örn: { tr: 'Bayramın 1. günü kapalıyız', en: 'Closed on the first day of Eid', until: '2027-03-21' }
  announcement: { tr: '', en: '', until: '' },
  // Tıklama sayacı (GoatCounter, ücretsiz, çerezsiz): goatcounter.com'da hesap açıp kodu yazın (örn. 'savasyel'). Boşken kapalı.
  goatcounter: '',
  areas: ['Merdivenköy', 'Göztepe', 'Erenköy', 'Kozyatağı', 'Bostancı', 'Kadıköy'],
};

export const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappText)}`;
export const waLinkEn = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello, I would like to book an appointment.\nDay/time: \nService: ')}`;
export const appleMapsUrl = `https://maps.apple.com/?daddr=${site.geo.lat},${site.geo.lng}&q=${encodeURIComponent(site.name)}`;
export const googleDirUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
export const yandexDirUrl = `https://yandex.com.tr/maps/?rtext=~${site.geo.lat},${site.geo.lng}&rtt=auto`;
// Belirli bir hizmet için hazır mesajlı WhatsApp linki
export const waFor = (service: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Merhaba Savaş Bey, ${service} için randevu almak istiyorum.\nGün/saat: `)}`;
// İngilizce sayfalar için aynı hazır mesaj
export const waForEn = (service: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello, I'd like to book: ${service}.\nDay/time: `)}`;
// İngilizce sayfalarda uluslararası biçimde telefon (+90 532 ...)
export const phoneIntl = '+90 ' + site.phoneDisplay.replace(/^0/, '');
export const telLink = `tel:${site.phone}`;

// day: 0 = Pazar, 1 = Pazartesi ... (JS getDay ile aynı)
export const hours = [
  { day: 1, label: 'Pazartesi', schema: 'Monday', open: '09:00', close: '20:00' },
  { day: 2, label: 'Salı', schema: 'Tuesday', open: '09:00', close: '20:00' },
  { day: 3, label: 'Çarşamba', schema: 'Wednesday', open: '09:00', close: '20:00' },
  { day: 4, label: 'Perşembe', schema: 'Thursday', open: '09:00', close: '20:00' },
  { day: 5, label: 'Cuma', schema: 'Friday', open: '09:00', close: '20:00' },
  { day: 6, label: 'Cumartesi', schema: 'Saturday', open: '09:00', close: '20:00' },
  { day: 0, label: 'Pazar', schema: 'Sunday', open: '12:00', close: '17:00' },
];

// Fiyat listesinin geçerlilik tarihi (fiyat listesinde ve fiyat kartında görünür). Fiyatlar her güncellendiğinde değiştirin.
export const pricesUpdated = { tr: 'Aralık 2026', en: 'December 2026' };

// FİYATLAR VE SÜRELER GEÇİCİDİR — Savaş Bey onaylayınca güncellenecek.
// featured: true olan hizmet koyu kartla "En çok tercih edilen" olarak öne çıkar.
// İngilizce sayfa için hizmet adları (fiyat ve süre aşağıdaki listeden gelir, aynı sırada).
// includes: hizmet kartında ✓ ile gösterilen "neler dahil" kalemleri (yalnız desc'te zaten yazanlar). Yoksa desc görünür.
export const servicesEn: { name: string; desc: string; includes?: string[] }[] = [
  { name: 'Haircut', desc: 'Wash and styling included', includes: ['Wash', 'Styling'] },
  { name: 'Beard trim', desc: 'Straight-razor line-up, hot towel', includes: ['Straight-razor line-up', 'Hot towel'] },
  { name: 'Full grooming', desc: 'Haircut + beard + wash', includes: ['Haircut', 'Beard', 'Wash'] },
  { name: "Kids' haircut", desc: 'Under 12' },
  { name: 'Wash & blow-dry', desc: 'With styling products', includes: ['Styling products'] },
  { name: 'Facial care', desc: 'Cleansing and mask', includes: ['Cleansing', 'Mask'] },
  { name: 'Brow & ear wax', desc: 'Quick tidy-up' },
  { name: 'Groom package', desc: 'Special-day grooming, by appointment' },
];

export const services: { name: string; desc: string; includes?: string[]; time: string; price: string; featured?: boolean }[] = [
  { name: 'Saç Kesimi', desc: 'Yıkama ve şekillendirme dahil', includes: ['Yıkama', 'Şekillendirme'], time: '30 dk', price: '600 ₺' },
  { name: 'Sakal Tıraşı', desc: 'Ustura ile kontür, sıcak havlu', includes: ['Ustura ile kontür', 'Sıcak havlu'], time: '20 dk', price: '350 ₺' },
  { name: 'Komple Bakım', desc: 'Saç + sakal + yıkama', includes: ['Saç kesimi', 'Sakal', 'Yıkama'], time: '50 dk', price: '850 ₺', featured: true },
  { name: 'Çocuk Saç Kesimi', desc: '12 yaş altı', time: '20 dk', price: '450 ₺' },
  { name: 'Saç Yıkama & Fön', desc: 'Şekillendirme ürünleriyle', includes: ['Şekillendirme ürünleri'], time: '15 dk', price: '200 ₺' },
  { name: 'Cilt Bakımı', desc: 'Temizlik ve maske', includes: ['Temizlik', 'Maske'], time: '25 dk', price: '400 ₺' },
  { name: 'Kaş & Kulak Ağda', desc: 'Hızlı bakım', time: '10 dk', price: '150 ₺' },
  { name: 'Damat Paketi', desc: 'Özel gün bakımı, randevu ile', time: '90 dk', price: '2.000 ₺' },
];

// Google yorumlarından. Nihat U.'nun yorumu Google'daki Türkçe aslıyla değiştirilecek.
export const reviews = [
  {
    text: 'Kuaför konusunda çok seçiciyimdir. İstanbul\'da yaşamama rağmen yıllarca İzmir\'deki kuaförüme gidip geldim, ta ki Savaş Bey\'le tanışana kadar. Gerçekten profesyonel ve çok yetenekli.',
    author: 'Nihat U.',
  },
  {
    text: 'Uygun fiyata harika bir saç kesimi. Kuaför çok profesyonel, işini severek yaptığı ve kaliteli hizmetle gurur duyduğu belli. Kesinlikle tavsiye ederim.',
    author: 'Michael F.',
  },
  { text: 'Çok iyi bir kuaför. Hizmet de kalite de güzel. Tavsiye ederim.', author: 'Mehmet P.' },
];

// Önce / sonra karşılaştırması. Görselleri src/assets/img/ba/ klasörüne koyun:
// ba/1-once.jpg + ba/1-sonra.jpg, ba/2-once.jpg + ba/2-sonra.jpg ... Klasör boşken bölüm görünmez.

// Galeri fotoğraflarının açıklamaları (ekran okuyucular ve Google Görseller için). Sıra: g1, g2, ...
export const galleryAlts = [
  'Akşam ışıklı tabelasıyla Erkek Kuaförü Savaş Yel dükkânı',
  'Salonda aydınlatmalı ayna, lavabo ve kuaför koltuğu',
  'Saç kesimi sırasında müşterinin arkadan görünümü',
  'Salon içi: kuaför koltukları, aynalar ve ekipman',
  'Aydınlatmalı ayna ve bakım ürünleri',
  'Saç kesimi sonrası arkadan görünüm',
  'Akşam dükkân önü: kırmızı halı ve bekleme koltukları',
  'Gündüz Erkek Kuaförü Savaş Yel tabelası ve vitrin',
];

// İngilizce sayfalar için aynı açıklamalar (aynı sıra)
export const galleryAltsEn = [
  'Erkek Kuaförü Savaş Yel shop with its lit sign in the evening',
  'Inside the shop: lit mirror, basin and barber chair',
  'Back view of a customer during a haircut',
  'Inside the shop: barber chairs, mirrors and equipment',
  'Lit mirror and grooming products',
  'Back view after a haircut',
  'Shop front in the evening: red carpet and waiting chairs',
  'Erkek Kuaförü Savaş Yel sign and shop window by day',
];

// Galeri paneli başlıkları (21st "Hover Expand Gallery" düzeni için kısa etiket + üst bilgi). Sıra: g1, g2, ...
export const galleryLabels = [
  { title: 'Akşam vitrini', meta: 'Dükkân' },
  { title: 'Ayna ve tezgâh', meta: 'Salon' },
  { title: 'Kesim anı', meta: 'İş' },
  { title: 'Salonun içi', meta: 'Salon' },
  { title: 'Bakım köşesi', meta: 'Salon' },
  { title: 'Kesim sonrası', meta: 'İş' },
  { title: 'Kapı önü', meta: 'Dükkân' },
  { title: 'Gündüz tabela', meta: 'Dükkân' },
];

export const galleryLabelsEn = [
  { title: 'Evening window', meta: 'Shop' },
  { title: 'Mirror and station', meta: 'Inside' },
  { title: 'Mid-cut', meta: 'Work' },
  { title: 'Inside the shop', meta: 'Inside' },
  { title: 'Grooming corner', meta: 'Inside' },
  { title: 'After the cut', meta: 'Work' },
  { title: 'At the door', meta: 'Shop' },
  { title: 'Sign by day', meta: 'Shop' },
];
