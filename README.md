# Erkek Kuaförü Savaş Yel — web sitesi

Astro ile yapılmış statik site, GitHub Pages'te yayınlanır.

## Komutlar
- `npm install` — bağımlılıkları kur
- `npm run dev` — yerel geliştirme (http://localhost:4321)
- `npm run build` — `dist/` klasörüne derle

## Nerede ne var
- `src/data/site.ts` — telefon, adres, saatler, **fiyatlar**, yorumlar (içerik değişiklikleri buradan)
- `src/components/` — sayfa bölümleri (Hero, Services, About, Gallery, Reviews, Contact)
- `src/assets/img/` — fotoğraflar. `hero.jpg`, `about.jpg` ve galeri için `g1.jpg`, `g2.jpg`… Galeri klasördeki `g*.jpg` dosyalarını otomatik alır. Astro bunları WebP'ye çevirip boyutlandırır.
- `astro.config.mjs` — `site` adresi (alan adı kesinleşince güncelle)

## Yayın
`main` dalına her push'ta `.github/workflows/deploy.yml` siteyi derleyip GitHub Pages'e yükler.
Repo ayarlarında **Settings → Pages → Source: GitHub Actions** seçilmeli.

## Sonradan eklenecek içerik
- **Kuruluş yılı:** `src/data/site.ts` → `since: '1998'` gibi. Girişte "...'den beri" ve usta fotoğrafında rozet çıkar.
- **Giriş videosu:** Videoyu `public/video/hero.mp4` olarak koyun (5–8 sn, sessiz, ~2 MB altı), `site.ts` → `heroVideo: 'video/hero.mp4'`.
- **Önce / sonra:** `src/assets/img/ba/1-once.jpg` + `1-sonra.jpg` (2, 3…). Dosyalar varsa bölüm kendiliğinden görünür.
- **Galeri:** `src/assets/img/` içine `g9.jpg`, `g10.jpg`… eklemek yeterli; kırpılmadan gösterilir.

## Yönetim kısayolları (`src/data/site.ts`)
- **Duyuru bandı:** `announcement: { tr: 'Bayramın 1. günü kapalıyız', en: '...', until: '2027-03-21' }` — tarih geçince kendiliğinden kalkar (yeniden derleme gerekir; her push derler).
- **Tıklama sayacı:** goatcounter.com'da ücretsiz hesap açın, `goatcounter: 'kodunuz'` yazın. Ara, WhatsApp, yol tarifi, rehber, paylaş ve hizmet tıklamaları ayrı ayrı sayılır.
- **İngilizce sayfa:** `/en/` — hizmet adları `servicesEn` listesinde; fiyat ve süreler Türkçe listeden gelir.

## Temalar
- **Uygulama** (varsayılan): randevu uygulamalarına benzeyen açık görünüm; üstte büyük dükkân fotoğrafı, puan ve "Şu an açık" etiketiyle bilgi kartı, hizmetler fiyatıyla tek satır ve yanında "Randevu al" (`src/styles/app.css`).
- **Gece vitrini**: lacivert, lamba sarısı, halı kırmızısı.
- **Noir** (airrived.ai esinli): siyah, beyaz, gri, mercan vurgu; Michroma başlıklar, ortalanmış bölümler, açılış ekranı.
- Önizleme: adresin sonuna `?tema=uygulama`, `?tema=gece` ya da `?tema=noir`. Önizlemede sol altta tema düğmesi çıkar.
- Varsayılanı değiştirmek: `src/data/site.ts` → `theme: 'gece'` (ya da `'noir'`, `'uygulama'`).

## 21st.dev'den uyarlanan bileşenler
- Galeri: [Hover Expand Gallery](https://21st.dev/r/kedhareswer/hover-expand-gallery) (kedhareswer) — React/Tailwind'den Astro + site CSS'ine çevrildi (`src/components/Gallery.astro`).
- Yorumlar: [Testimonials with Marquee](https://21st.dev/r/serafimcloud/testimonials-with-marquee) (serafimcloud) — Astro + CSS animasyonuna çevrildi (`src/components/Reviews.astro`).
