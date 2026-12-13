// Kesim stilleri kataloğu (/stiller/ ve /en/styles/). Genel bilgidir: salonun bu kesimleri yaptığına dair söz,
// stil başına fiyat ya da süre içermez. Hizmet adı ve fiyatı site.ts'den gelir (service: Türkçe hizmet adı).
// Uzunluk çubukları 0–5: 0 tıraşlı, 1 makineyle çok kısa, 5 uzun. Tazeleme aralıkları ipuçları yazısıyla (sac-kesimi-ne-siklikla) uyumludur.
// Fotoğraf: src/assets/img/stiller/<slug>.jpg eklenirse kartta görünür; photo alanına lisans ve kaynak yazılır.

export type StyleKind = 'sac' | 'sakal';
export type CutStyle = {
  slug: string; // sayfa içi bağlantı (#slug), iki dilde aynı
  kind: StyleKind;
  name: string;
  aka?: string; // bilinen diğer adı
  desc: string;
  bars: [number, number, number]; // saç: üst, yanlar, ense · sakal: yanak, çene, bıyık
  refresh: string; // genel tazeleme aralığı
  product: string; // günlük şekillendirme
  ask: string; // kuaföre nasıl tarif edilir
  service: string; // site.ts services içindeki Türkçe hizmet adı
  photo?: { credit: string; url: string; license: string };
};

export const barLabels = {
  tr: { sac: ['Üst', 'Yanlar', 'Ense'], sakal: ['Yanak', 'Çene', 'Bıyık'] },
  en: { sac: ['Top', 'Sides', 'Nape'], sakal: ['Cheeks', 'Chin', 'Moustache'] },
} as const;

export const styles: CutStyle[] = [
  {
    slug: 'fade', kind: 'sac', name: 'Fade', aka: 'Sıfırdan geçişli kesim',
    desc: 'Yanlar ve ense en altta sıfıra yakın başlar, yukarı çıktıkça uzar. Üst kısa ya da orta bırakılır. Geçiş alçak, orta ya da yüksekten başlayabilir.',
    bars: [2, 1, 1], refresh: '2–3 hafta', product: 'Az ya da hiç',
    ask: 'Geçişin nereden başlayacağını (alçak, orta, yüksek) ve üstün ne kadar kalacağını söyleyin.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'taper', kind: 'sac', name: 'Taper', aka: 'Yumuşak geçiş',
    desc: 'Fade\'e göre daha sakin bir geçiştir: saç yalnız favori ve ense çizgisinde kısalır, yanlar biraz daha uzun kalır. İş ortamında da derli toplu durur.',
    bars: [2, 2, 1], refresh: '3–4 hafta', product: 'Hafif krem ya da hiç',
    ask: 'Yanların makasla mı makineyle mi alınacağını ve ensenin düz mü yuvarlak mı bitirileceğini söyleyin.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'yandan-ayrik', kind: 'sac', name: 'Yandan ayrık klasik', aka: 'Side part',
    desc: 'Üst orta uzunlukta bırakılıp bir yandan çizgiyle ayrılır, yanlar kısa ve düzgündür. Zamansız, resmî ortamlara uygun bir kesimdir.',
    bars: [3, 2, 2], refresh: '3–4 hafta', product: 'Hafif krem ya da pomat',
    ask: 'Ayrımın hangi tarafta olacağını ve çizginin belirgin mi doğal mı duracağını söyleyin.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'crew-cut', kind: 'sac', name: 'Crew cut', aka: 'Kısa klasik',
    desc: 'Her yer kısadır; üstün ön kısmı arkaya göre biraz daha uzun bırakılır. Bakımı kolay, sabah şekillendirme gerektirmeyen bir kesimdir.',
    bars: [2, 1, 1], refresh: '2–3 hafta', product: 'Gerekmez',
    ask: 'Yanlar için makine numarasını ve önde ne kadar uzunluk kalacağını söyleyin.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'makine', kind: 'sac', name: 'Makine (tek boy)', aka: 'Buzz cut',
    desc: 'Saçın tamamı makineyle aynı ya da çok yakın boyda alınır. En sade ve en kolay bakımlı kesimdir; baş şeklini ön plana çıkarır.',
    bars: [1, 1, 1], refresh: '2–3 hafta', product: 'Gerekmez',
    ask: 'Kaç numara istediğinizi söyleyin. Emin değilseniz uzundan başlamak daha güvenlidir.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'french-crop', kind: 'sac', name: 'French crop', aka: 'Kısa kakül',
    desc: 'Üst kısa ya da orta bırakılıp öne taranır, alında düz ya da dokulu kısa bir kakül oluşur. Yanlar genellikle kısa ya da geçişlidir.',
    bars: [3, 1, 1], refresh: '3–4 hafta', product: 'Mat wax ya da hiç',
    ask: 'Kakülün düz mü dokulu mu olacağını ve yanlarda geçiş isteyip istemediğinizi söyleyin.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'quiff', kind: 'sac', name: 'Quiff', aka: 'Önde hacimli',
    desc: 'Üstün ön kısmı uzun bırakılır ve yukarı, hafif geriye kaldırılır; yanlar kısadır. Yüzü uzun göstermek isteyenler için hacim önde toplanır.',
    bars: [4, 2, 2], refresh: '3–4 hafta', product: 'Fön ve orta tutuşlu ürün',
    ask: 'Önde ne kadar uzunluk kalacağını ve saçı her sabah fönleyip fönlemeyeceğinizi söyleyin.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'undercut', kind: 'sac', name: 'Undercut', aka: 'Keskin geçişli uzun üst',
    desc: 'Yanlar ve ense tek boy kısa alınır, üst belirgin şekilde uzun kalır. İkisi arasında geçiş yoktur; fark bilerek keskin bırakılır.',
    bars: [4, 1, 1], refresh: 'Yanlar için 2–3 hafta', product: 'Orta ya da güçlü tutuşlu ürün',
    ask: 'Yanların kaç numara olacağını ve üstü geriye mi yana mı taradığınızı söyleyin.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'geriye-tarali', kind: 'sac', name: 'Geriye taralı', aka: 'Slick back',
    desc: 'Üst uzun bırakılıp geriye taranır; yanlar orta ya da kısa olabilir. Islak ve parlak ya da doğal ve mat şekillendirilebilir.',
    bars: [5, 3, 3], refresh: '4–6 hafta', product: 'Pomat ya da krem',
    ask: 'Görünümün parlak mı mat mı olacağını ve yanların ne kadar kısa olacağını söyleyin.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'kirli-sakal', kind: 'sakal', name: 'Kirli sakal', aka: 'Stubble',
    desc: 'Birkaç milimetre boyunda, her yerde eşit bir sakaldır. Boyun ve yanak çizgisi temiz tutulduğunda bakımlı, bırakıldığında dağınık görünür.',
    bars: [1, 1, 1], refresh: '1–2 hafta', product: 'Hafif nemlendirici',
    ask: 'Sakal makinesinde kaç milimetre istediğinizi ve boyun çizgisinin nereden alınacağını söyleyin.',
    service: 'Sakal Tıraşı',
  },
  {
    slug: 'kisa-kose-sakal', kind: 'sakal', name: 'Kısa köşeli sakal', aka: 'Short boxed beard',
    desc: 'Kısa ya da orta boyda, yanak ve boyun çizgileri belirgin bir sakaldır. Çene hattını keskin ve derli toplu gösterir.',
    bars: [2, 3, 2], refresh: '1–2 hafta', product: 'Sakal yağı',
    ask: 'Çenenin yanaklardan ne kadar uzun kalacağını ve yanak çizgisinin yüksek mi doğal mı olacağını söyleyin.',
    service: 'Sakal Tıraşı',
  },
  {
    slug: 'cember-sakal', kind: 'sakal', name: 'Çember sakal', aka: 'Goatee',
    desc: 'Yanaklar tıraşlı, sakal yalnız çene ve bıyıkta bırakılır. Yüzün alt kısmına odak verir; şeklin simetrik kalması önemlidir.',
    bars: [0, 3, 3], refresh: '1–2 hafta', product: 'Sakal yağı',
    ask: 'Bıyığın çeneye bağlı mı ayrı mı olacağını ve çemberin genişliğini söyleyin.',
    service: 'Sakal Tıraşı',
  },
  {
    slug: 'dolgun-sakal', kind: 'sakal', name: 'Dolgun sakal', aka: 'Full beard',
    desc: 'Uzun ve dolgun bırakılan, yanaktan çeneye kesintisiz bir sakaldır. Şeklini koruması için düzenli düzeltme ve bakım ister.',
    bars: [4, 5, 4], refresh: '3–4 hafta', product: 'Sakal yağı ya da balsam',
    ask: 'Ne kadar uzunluk almak istediğinizi ve sakalın alt ucunun yuvarlak mı köşeli mi olacağını söyleyin.',
    service: 'Sakal Tıraşı',
  },
];

export const stylesEn: CutStyle[] = [
  {
    slug: 'fade', kind: 'sac', name: 'Fade', aka: 'Skin fade',
    desc: 'The sides and nape start close to the skin at the bottom and get longer as they go up. The top is left short or medium. The fade can start low, mid or high.',
    bars: [2, 1, 1], refresh: '2–3 weeks', product: 'Little or none',
    ask: 'Say where the fade should start (low, mid or high) and how much length to keep on top.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'taper', kind: 'sac', name: 'Taper', aka: 'Soft taper',
    desc: 'A calmer version of the fade: the hair is shortened only at the sideburns and neckline, and the sides stay a little longer. It looks neat at work too.',
    bars: [2, 2, 1], refresh: '3–4 weeks', product: 'Light cream or none',
    ask: 'Say whether the sides should be cut with scissors or clippers, and whether the neckline is squared or rounded.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'yandan-ayrik', kind: 'sac', name: 'Classic side part', aka: 'Side part',
    desc: 'The top is left at medium length and parted to one side, with short, tidy sides. A timeless cut that suits formal settings.',
    bars: [3, 2, 2], refresh: '3–4 weeks', product: 'Light cream or pomade',
    ask: 'Say which side the part goes on and whether the line should be sharp or natural.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'crew-cut', kind: 'sac', name: 'Crew cut', aka: 'Short classic',
    desc: 'Short all over, with the front of the top left slightly longer than the back. Easy to keep and needs no styling in the morning.',
    bars: [2, 1, 1], refresh: '2–3 weeks', product: 'Not needed',
    ask: 'Give the clipper guard number for the sides and how much length to keep at the front.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'makine', kind: 'sac', name: 'Buzz cut', aka: 'One length',
    desc: 'All the hair is clipped to the same or nearly the same length. The simplest cut to look after; it puts the shape of the head in focus.',
    bars: [1, 1, 1], refresh: '2–3 weeks', product: 'Not needed',
    ask: 'Give the guard number you want. If you are unsure, starting longer is safer.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'french-crop', kind: 'sac', name: 'French crop', aka: 'Short fringe',
    desc: 'The top is left short or medium and brushed forward, making a short straight or textured fringe. The sides are usually short or faded.',
    bars: [3, 1, 1], refresh: '3–4 weeks', product: 'Matte wax or none',
    ask: 'Say whether the fringe should be blunt or textured and whether you want a fade on the sides.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'quiff', kind: 'sac', name: 'Quiff', aka: 'Volume at the front',
    desc: 'The front of the top is left long and lifted up and slightly back, with short sides. The volume sits at the front, which makes the face look longer.',
    bars: [4, 2, 2], refresh: '3–4 weeks', product: 'Blow-dry and medium-hold product',
    ask: 'Say how much length to keep at the front and whether you will blow-dry it each morning.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'undercut', kind: 'sac', name: 'Undercut', aka: 'Disconnected long top',
    desc: 'The sides and nape are cut short at one length while the top stays clearly longer. There is no blend between them; the contrast is kept sharp on purpose.',
    bars: [4, 1, 1], refresh: '2–3 weeks for the sides', product: 'Medium or strong-hold product',
    ask: 'Give the guard number for the sides and say whether you comb the top back or to the side.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'geriye-tarali', kind: 'sac', name: 'Slick back', aka: 'Combed back',
    desc: 'The top is left long and combed back; the sides can be medium or short. It can be styled wet and shiny or natural and matte.',
    bars: [5, 3, 3], refresh: '4–6 weeks', product: 'Pomade or cream',
    ask: 'Say whether you want a shiny or matte finish and how short the sides should be.',
    service: 'Saç Kesimi',
  },
  {
    slug: 'kirli-sakal', kind: 'sakal', name: 'Stubble', aka: 'Short even beard',
    desc: 'A beard a few millimetres long, even all over. With a clean neck and cheek line it looks groomed; left alone it looks untidy.',
    bars: [1, 1, 1], refresh: '1–2 weeks', product: 'Light moisturiser',
    ask: 'Say how many millimetres you want and where the neckline should be.',
    service: 'Sakal Tıraşı',
  },
  {
    slug: 'kisa-kose-sakal', kind: 'sakal', name: 'Short boxed beard', aka: 'Short boxed',
    desc: 'A short to medium beard with clear cheek and neck lines. It makes the jawline look sharp and tidy.',
    bars: [2, 3, 2], refresh: '1–2 weeks', product: 'Beard oil',
    ask: 'Say how much longer the chin should be than the cheeks and whether the cheek line should be high or natural.',
    service: 'Sakal Tıraşı',
  },
  {
    slug: 'cember-sakal', kind: 'sakal', name: 'Goatee', aka: 'Circle beard',
    desc: 'The cheeks are shaved and the beard is kept only on the chin and moustache. It draws attention to the lower face; keeping it symmetrical matters.',
    bars: [0, 3, 3], refresh: '1–2 weeks', product: 'Beard oil',
    ask: 'Say whether the moustache joins the chin or stays separate, and how wide the circle should be.',
    service: 'Sakal Tıraşı',
  },
  {
    slug: 'dolgun-sakal', kind: 'sakal', name: 'Full beard', aka: 'Long beard',
    desc: 'A long, full beard that runs unbroken from cheeks to chin. It needs regular trims and care to keep its shape.',
    bars: [4, 5, 4], refresh: '3–4 weeks', product: 'Beard oil or balm',
    ask: 'Say how much length you want taken off and whether the bottom should be rounded or squared.',
    service: 'Sakal Tıraşı',
  },
];

// Türkçe ↔ İngilizce katalog sayfası (i18n.ts pagePairs'e eklenir).
export const stylePairs: [string, string][] = [['/stiller/', '/en/styles/']];
