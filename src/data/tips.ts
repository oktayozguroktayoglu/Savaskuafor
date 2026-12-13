// Bakım ipuçları (/ipuclari/ ve /en/tips/). Genel bakım bilgisidir; işletme hakkında yeni bilgi içermez,
// salon adına söz ya da öneri koymaz. Hizmet adı, süre ve fiyat site.ts'den gelir (service alanı Türkçe hizmet adıdır).
// Yeni yazı: iki dilde aynı sırayla ekleyin; slug'lar tipPairs ile dil bağlantılarına ve site haritasına girer.

export type TipSection = { h: string; p?: string[]; list?: string[] };
export type Tip = {
  slug: string;
  title: string; // sayfa başlığı (h1) ve kart başlığı
  seoTitle: string; // <title>, en fazla ~60 karakter
  description: string; // meta açıklama, en fazla ~155 karakter
  lead: string;
  minutes: number; // okuma süresi
  service?: string; // ilgili hizmet (site.ts services içindeki Türkçe ad)
  reminder?: 'sac' | 'sakal'; // yazı sonunda takvim hatırlatıcısı (Reminder.astro)
  seeAlso?: { label: string; path: string }; // yazının altında site içi bağlantı (path base'siz)
  sections: TipSection[];
};

export const tipsPublished = '2026-12-13';

export const tips: Tip[] = [
  {
    slug: 'sakal-bakimi',
    reminder: 'sakal',
    title: 'Evde sakal bakımı: günlük rutin',
    seoTitle: 'Evde Sakal Bakımı: Günlük Rutin ve İpuçları',
    description: 'Sakal nasıl yıkanır, nasıl nemlendirilir, şekli nasıl korunur? Evde uygulanabilecek kısa sakal bakımı rutini ve berbere gitme zamanı.',
    lead: 'Düzgün bir sakal, berberde atılan birkaç dakikalık temel adımın evde sürdürülmesiyle uzun süre formunu korur.',
    minutes: 3,
    service: 'Sakal Tıraşı',
    sections: [
      {
        h: 'Yıkama',
        p: [
          'Sakal, altındaki ciltle birlikte yağ ve kir tutar. Ilık suyla ve sakala uygun, yumuşak bir şampuanla haftada birkaç kez yıkamak çoğu kişi için yeterlidir.',
          'Her gün sert sabunla yıkamak hem kılı hem cildi kurutabilir. Yıkadıktan sonra havluyla bastırarak kurulayın, sert ovalamayın.',
        ],
      },
      {
        h: 'Nemlendirme',
        p: [
          'Sakal yağı ya da balsam, kılı yumuşatır ve altındaki cildin kurumasını azaltır. Birkaç damlayı avuçta ısıtıp hem kıla hem köklere, cilde yedirin.',
          'Uzamaya yeni başlayan sakallarda görülen kaşıntı çoğu zaman kurulukla ilgilidir. Tahriş ya da kızarıklık geçmiyorsa bir dermatoloğa danışmak en doğrusudur.',
        ],
      },
      {
        h: 'Tarama ve şekil',
        list: [
          'Geniş dişli bir tarakla kılın çıktığı yönde, aşağı doğru tarayın.',
          'Boyun çizgisini çok yüksek almayın; çene altının biraz gerisi genellikle doğal durur.',
          'Yanak çizgisini kendiniz düzeltecekseniz azar azar alın. Fazla alınan bölümün geri gelmesi haftalar sürer.',
          'Bıyığın dudak üstüne sarkan kısmını küçük bir makasla kısaltmak yeme içmeyi kolaylaştırır.',
        ],
      },
      {
        h: 'Berbere ne zaman?',
        p: [
          'Kontürler belirsizleşip sakal yanlardan dağılmaya başladığında profesyonel bir düzeltme zamanı gelmiştir. Çoğu kişi için bu, sakal uzunluğuna göre bir ile üç hafta arasıdır.',
        ],
      },
    ],
  },
  {
    slug: 'yuz-sekline-gore-sac-kesimi',
    seeAlso: { label: 'Kesim stillerine göz atın →', path: '/stiller/' },
    title: 'Yüz şekline göre erkek saç kesimi',
    seoTitle: 'Yüz Şekline Göre Erkek Saç Kesimi Nasıl Seçilir?',
    description: 'Yuvarlak, kare, uzun ya da oval yüz: yüz şeklinizi nasıl anlarsınız ve hangi kesimler dengeli durur? Kuaföre giderken işe yarayan kısa rehber.',
    lead: 'Aynı kesim iki farklı yüzde bambaşka durabilir. Yüz şeklinizi bilmek, kuaförle ne istediğinizi konuşmayı kolaylaştırır.',
    minutes: 4,
    service: 'Saç Kesimi',
    sections: [
      {
        h: 'Yüz şeklinizi bulun',
        p: [
          'Saçınızı geriye toplayıp aynaya düz bakın. Alın, elmacık kemikleri ve çene hattının genişliğini; sonra alından çeneye yüzün uzunluğunu karşılaştırın. Hangi bölüm en genişse ve yüz ne kadar uzunsa şekli büyük ölçüde o belirler.',
        ],
      },
      {
        h: 'Şekle göre genel öneriler',
        list: [
          'Oval yüz: oranlar dengeli olduğu için kısa, orta ve uzun kesimlerin çoğu yakışır.',
          'Yuvarlak yüz: üstte biraz hacim, yanlarda daha kısa kesim yüzü uzun gösterir. Yanlarda hacimli kesimler yüzü daha da yuvarlak gösterebilir.',
          'Kare yüz: belirgin çene hattı güçlü durur; üstte doku bırakılmış kesimler sert hatları yumuşatır.',
          'Uzun yüz: üstte çok yüksek kesimler yüzü daha da uzatır. Yanları biraz dolgun bırakmak ve alnı hafif kapatmak dengeler.',
          'Kalp ya da üçgen yüz: alın genişse üstte orta uzunluk, alt yüzü dolduran hafif bir sakal oranı dengeleyebilir.',
        ],
      },
      {
        h: 'Saç yapısı da önemli',
        p: [
          'Kalın, ince, düz ya da dalgalı saç aynı kesimi farklı gösterir. Örneğin ince saçta çok uzun bırakılan üst kısım çabuk yatabilir; dalgalı saçta kısa yanlar dalgayı öne çıkarır.',
        ],
      },
      {
        h: 'Kuaföre giderken',
        list: [
          'Beğendiğiniz kesimin bir iki fotoğrafını yanınızda götürün.',
          'Saçınızı her sabah ne kadar süre şekillendirmek istediğinizi söyleyin.',
          'İşinizde ya da günlük hayatınızda uymanız gereken bir görünüm varsa baştan belirtin.',
        ],
      },
    ],
  },
  {
    slug: 'sac-kesimi-ne-siklikla',
    reminder: 'sac',
    title: 'Saç kesimi ne sıklıkla yaptırılmalı?',
    seoTitle: 'Erkek Saç Kesimi Ne Sıklıkla Yaptırılmalı?',
    description: 'Kısa, orta ve uzun erkek saçında kesim aralığı ne olmalı? Sakal düzeltme sıklığı ve kesimler arasında formu korumanın yolları.',
    lead: 'Kesimin ne kadar süre düzgün duracağı saçın boyuna ve kesimin şekline bağlıdır. Genel aralıkları bilmek randevunuzu planlamayı kolaylaştırır.',
    minutes: 3,
    service: 'Saç Kesimi',
    sections: [
      {
        h: 'Saç boyuna göre genel aralıklar',
        list: [
          'Çok kısa kesimler ve yanları sıfıra inen geçişli kesimler: 2–3 hafta.',
          'Kısa klasik kesimler: 3–4 hafta.',
          'Orta uzunlukta saçlar: 4–6 hafta.',
          'Uzun saçlar: uçları düzgün tutmak için 6–8 hafta.',
        ],
        p: ['Saç ayda ortalama bir santimetre kadar uzar, bu yüzden kısa kesimlerde birkaç milimetrelik fark bile görünüşü değiştirir.'],
      },
      {
        h: 'Önce nereler dağılır?',
        p: [
          'Kısa kesimlerde ilk olarak ense ve kulak çevresi uzar. Bu bölgeler belirsizleştiğinde kesimin geri kalanı hâlâ iyi dursa bile görünüm dağınıklaşır.',
        ],
      },
      {
        h: 'Sakal',
        p: [
          'Kısa sakallar ve keskin kontürler genellikle 1–2 haftada bir düzeltme ister. Uzun sakallarda bu aralık 3–4 haftaya kadar çıkabilir.',
        ],
      },
      {
        h: 'Formu korumak için',
        list: [
          'Bir sonraki randevuyu, bu kesimden çıkarken planlamak arayı unutmanızı önler.',
          'Önemli bir gün varsa kesimi bir iki gün öncesine alın; yeni kesilmiş saç birkaç günde oturur.',
          'Saçınıza uygun bir şekillendirici, kesimin uzadıkça daha uzun süre derli toplu durmasına yardım eder.',
        ],
      },
    ],
  },
  {
    slug: 'cocuk-ilk-sac-kesimi',
    title: 'Çocuğunuzun kuaför deneyimi için ipuçları',
    seoTitle: 'Çocuğun İlk Saç Kesimi: Kolay Geçmesi İçin İpuçları',
    description: 'Çocuğunuzun saç kesimi ağlamadan, sakin geçsin diye: doğru saat, önceden hazırlık, koltukta oyalanma ve kısa, basit kesim önerileri.',
    lead: 'Pek çok çocuk için kuaför koltuğu yeni ve biraz ürkütücü bir yer. Biraz hazırlıkla kesim hem çocuk hem siz için rahat geçer.',
    minutes: 3,
    service: 'Çocuk Saç Kesimi',
    sections: [
      {
        h: 'Doğru zamanı seçin',
        p: [
          'Çocuğun uykulu ya da aç olduğu saatlerden kaçının. Gün içinde dinç olduğu bir saat, kesimin kısa ve sorunsuz geçmesini sağlar.',
        ],
      },
      {
        h: 'Önceden konuşun',
        list: [
          'Kuaförde ne olacağını basit sözlerle anlatın: makasın sesi, tarak, saçın biraz ıslatılması.',
          'İlk kez gidiyorsa önce sizin ya da bir kardeşin saç kesimini izlemesi işe yarar.',
          'Kesimi ödül ya da ceza gibi değil, sıradan bir iş gibi anlatın.',
        ],
      },
      {
        h: 'Koltukta',
        list: [
          'Sevdiği küçük bir oyuncak ya da kitap elini meşgul eder.',
          'Ayna karşısında yanında durup konuşmak çoğu çocuğu sakinleştirir.',
          'Kısa ve bakımı kolay bir kesim seçin; ilk deneyimde süre ne kadar kısa olursa o kadar iyi.',
        ],
      },
      {
        h: 'Sonrasında',
        p: [
          'Kesim bittiğinde çocuğu aynada yeni hâline baktırıp övün. İyi geçen bir ilk deneyim, sonraki kesimleri de kolaylaştırır.',
        ],
      },
    ],
  },
  {
    slug: 'damat-bakimi',
    title: 'Düğün öncesi damat bakımı takvimi',
    seoTitle: 'Düğün Öncesi Damat Bakımı: Saç, Sakal ve Cilt Takvimi',
    description: 'Düğünden haftalar önce saç kesimi, sakal ve cilt bakımı için ne zaman ne yapılmalı? Damatlar için adım adım bakım takvimi.',
    lead: 'Düğün günü iyi görünmenin sırrı son güne bırakmamak. Saç, sakal ve cilt için birkaç hafta önceden başlayan bir plan işi kolaylaştırır.',
    minutes: 3,
    service: 'Damat Paketi',
    sections: [
      {
        h: '6–8 hafta önce',
        list: [
          'Düğünde nasıl bir saç istediğinize karar verin ve bir deneme kesimi yaptırın.',
          'Sakal bırakmayı düşünüyorsanız şimdiden uzatmaya başlayın; dolgun bir sakal birkaç hafta ister.',
        ],
      },
      {
        h: '3–4 hafta önce',
        list: [
          'Deneme kesiminden memnunsanız aynı kesimi tekrarlatın; değilse küçük değişiklikleri şimdi yapın.',
          'Cilt bakımına düzenli başlayın: temizlik ve nemlendirme yeterlidir.',
        ],
      },
      {
        h: 'Son hafta',
        list: [
          'Son saç kesimini düğünden birkaç gün önceye planlayın; yeni kesilmiş saç birkaç günde oturur.',
          'Bu hafta yeni bir cilt ürünü ya da yoğun bir bakım denemeyin; tahriş olursa geçmesine zaman kalmayabilir.',
          'Bol su için ve uykunuzu düzenleyin; fotoğraflarda cilde yansır.',
        ],
      },
      {
        h: 'Düğün günü',
        list: [
          'Sakal kontürü ve saç şekillendirmesi için zamanı önceden ayırın; acele en büyük düşmandır.',
          'Gün boyu için küçük bir tarak ve şekillendirici yanınızda bulunsun.',
        ],
      },
    ],
  },
];

export const tipsEn: Tip[] = [
  {
    slug: 'beard-care',
    reminder: 'sakal',
    title: 'Beard care at home: a daily routine',
    seoTitle: 'Beard Care at Home: A Simple Daily Routine',
    description: 'How to wash, moisturise and keep the shape of your beard at home, and when it is time to see the barber again.',
    lead: 'A neat beard keeps its shape for longer when a few basic steps are kept up at home between visits.',
    minutes: 3,
    service: 'Sakal Tıraşı',
    sections: [
      {
        h: 'Washing',
        p: [
          'A beard holds oil and dirt, and so does the skin under it. For most people, washing it a few times a week with lukewarm water and a mild beard shampoo is enough.',
          'Washing with harsh soap every day can dry out both the hair and the skin. Pat it dry with a towel rather than rubbing hard.',
        ],
      },
      {
        h: 'Moisturising',
        p: [
          'Beard oil or balm softens the hair and helps keep the skin underneath from drying out. Warm a few drops in your palm and work them into the hair, the roots and the skin.',
          'The itch of a new beard is often down to dryness. If irritation or redness does not settle, it is best to see a dermatologist.',
        ],
      },
      {
        h: 'Combing and shape',
        list: [
          'Comb downwards, in the direction the hair grows, with a wide-tooth comb.',
          'Do not set the neckline too high; just behind the jaw usually looks natural.',
          'If you tidy the cheek line yourself, take a little at a time. An over-trimmed patch takes weeks to grow back.',
          'Trimming the part of the moustache that falls over the lip with small scissors makes eating and drinking easier.',
        ],
      },
      {
        h: 'When to see the barber',
        p: [
          'When the lines blur and the beard starts to spread at the sides, it is time for a professional tidy-up. For most people that is every one to three weeks, depending on length.',
        ],
      },
    ],
  },
  {
    slug: 'haircut-for-face-shape',
    seeAlso: { label: 'Browse haircut styles →', path: '/en/styles/' },
    title: "Men's haircuts for your face shape",
    seoTitle: "How to Choose a Men's Haircut for Your Face Shape",
    description: 'Round, square, long or oval: how to tell your face shape and which cuts look balanced. A short guide to take to the barber.',
    lead: 'The same cut can look very different on two faces. Knowing your face shape makes it easier to tell the barber what you want.',
    minutes: 4,
    service: 'Saç Kesimi',
    sections: [
      {
        h: 'Find your face shape',
        p: [
          'Pull your hair back and look straight into a mirror. Compare the width of your forehead, cheekbones and jaw, then the length of your face from forehead to chin. The widest part and the overall length largely decide the shape.',
        ],
      },
      {
        h: 'General ideas by shape',
        list: [
          'Oval: the proportions are balanced, so most short, medium and long cuts suit it.',
          'Round: some height on top and shorter sides make the face look longer. Full sides can make it look rounder.',
          'Square: a strong jaw looks good; leaving texture on top softens hard lines.',
          'Long: very tall cuts on top make the face look longer. Slightly fuller sides and a little hair over the forehead balance it.',
          'Heart or triangle: with a wide forehead, medium length on top and a light beard that fills the lower face can balance the proportions.',
        ],
      },
      {
        h: 'Hair type matters too',
        p: [
          'Thick, fine, straight or wavy hair makes the same cut look different. Fine hair left very long on top can fall flat quickly; on wavy hair, short sides bring the waves forward.',
        ],
      },
      {
        h: 'At the barber',
        list: [
          'Bring one or two photos of a cut you like.',
          'Say how much time you want to spend styling your hair each morning.',
          'Mention any look you need to keep for work or daily life up front.',
        ],
      },
    ],
  },
  {
    slug: 'how-often-haircut',
    reminder: 'sac',
    title: 'How often should you get a haircut?',
    seoTitle: "How Often Should Men Get a Haircut?",
    description: "How often to cut short, medium and long men's hair, how often to tidy a beard, and how to keep a cut looking sharp between visits.",
    lead: 'How long a cut stays neat depends on the length of your hair and the shape of the cut. Knowing the usual gaps makes booking easier.',
    minutes: 3,
    service: 'Saç Kesimi',
    sections: [
      {
        h: 'Typical gaps by length',
        list: [
          'Very short cuts and skin fades: 2–3 weeks.',
          'Short classic cuts: 3–4 weeks.',
          'Medium-length hair: 4–6 weeks.',
          'Long hair: 6–8 weeks to keep the ends tidy.',
        ],
        p: ['Hair grows about a centimetre a month, so on short cuts even a few millimetres change the look.'],
      },
      {
        h: 'What grows out first?',
        p: [
          'On short cuts, the nape and the area around the ears grow out first. When those lose their shape, the whole cut looks untidy even if the rest still holds.',
        ],
      },
      {
        h: 'Beards',
        p: [
          'Short beards and sharp lines usually need a tidy every 1–2 weeks. Longer beards can go 3–4 weeks.',
        ],
      },
      {
        h: 'Keeping the shape',
        list: [
          'Planning your next visit as you leave this one stops the gap from stretching.',
          'For an important day, get the cut a day or two before; a fresh cut settles in a few days.',
          'A styling product that suits your hair helps the cut stay neat for longer as it grows.',
        ],
      },
    ],
  },
  {
    slug: 'kids-first-haircut',
    title: "Tips for your child's haircut",
    seoTitle: "A Child's First Haircut: Tips for a Calm Visit",
    description: "Help your child's haircut go calmly: the right time of day, talking it through beforehand, keeping busy in the chair and choosing a short, simple cut.",
    lead: 'For many children the barber chair is new and a little scary. With some preparation the cut goes smoothly for both of you.',
    minutes: 3,
    service: 'Çocuk Saç Kesimi',
    sections: [
      {
        h: 'Pick the right time',
        p: [
          'Avoid times when your child is sleepy or hungry. A time of day when they are fresh keeps the cut short and easy.',
        ],
      },
      {
        h: 'Talk it through',
        list: [
          'Explain what will happen in simple words: the sound of the scissors, the comb, the hair getting a little wet.',
          'If it is their first time, watching your haircut or a sibling’s first helps.',
          'Present the haircut as an ordinary thing, not a reward or a punishment.',
        ],
      },
      {
        h: 'In the chair',
        list: [
          'A small favourite toy or book keeps their hands busy.',
          'Standing next to them by the mirror and chatting calms most children.',
          'Choose a short, easy cut; the shorter the first visit, the better.',
        ],
      },
      {
        h: 'Afterwards',
        p: [
          'When the cut is done, let them look at their new look in the mirror and praise them. A good first visit makes the next ones easier.',
        ],
      },
    ],
  },
  {
    slug: 'groom-grooming-timeline',
    title: 'Wedding grooming timeline for the groom',
    seoTitle: 'Wedding Grooming for the Groom: Hair, Beard and Skin',
    description: 'When to plan the haircut, beard and skin care before your wedding: a step-by-step grooming timeline for grooms.',
    lead: 'The secret to looking good on the day is not leaving it to the last day. A plan that starts a few weeks ahead makes it easy.',
    minutes: 3,
    service: 'Damat Paketi',
    sections: [
      {
        h: '6–8 weeks before',
        list: [
          'Decide how you want your hair on the day and get a trial cut.',
          'If you plan to wear a beard, start growing it now; a full beard takes a few weeks.',
        ],
      },
      {
        h: '3–4 weeks before',
        list: [
          'If you liked the trial, repeat the same cut; if not, make small changes now.',
          'Start a regular skin routine: cleansing and moisturising are enough.',
        ],
      },
      {
        h: 'The last week',
        list: [
          'Plan the final haircut a few days before the wedding; a fresh cut settles in a few days.',
          'Do not try a new skin product or an intensive treatment this week; if it irritates, there may be no time for it to calm down.',
          'Drink plenty of water and keep regular sleep; it shows on your skin in photos.',
        ],
      },
      {
        h: 'On the day',
        list: [
          'Set aside time for the beard line-up and styling; rushing is the biggest enemy.',
          'Keep a small comb and some styling product with you for the day.',
        ],
      },
    ],
  },
];

// Türkçe ↔ İngilizce yazı yolları (aynı sıra). i18n.ts pagePairs'e eklenir.
export const tipPairs: [string, string][] = [
  ['/ipuclari/', '/en/tips/'],
  ...tips.map((t, i): [string, string] => [`/ipuclari/${t.slug}/`, `/en/tips/${tipsEn[i].slug}/`]),
];
