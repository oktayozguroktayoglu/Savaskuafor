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
