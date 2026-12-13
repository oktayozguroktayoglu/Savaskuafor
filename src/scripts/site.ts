// ——— Tema: önizleme düğmesi ve noir açılış ekranı ———
document.querySelectorAll<HTMLButtonElement>('[data-set-theme]').forEach((b) => {
  b.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === b.dataset.setTheme));
  b.addEventListener('click', () => {
    const t = b.dataset.setTheme!;
    document.documentElement.dataset.theme = t;
    try { sessionStorage.setItem('sy:tema', t); } catch {}
    document.querySelectorAll<HTMLButtonElement>('[data-set-theme]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'noir' ? '#000000' : t === 'uygulama' ? '#ffffff' : '#0f1420');
  });
});
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('preloading')) return;
  const num = document.querySelector<HTMLElement>('.pl-num');
  const bar = document.querySelector<HTMLElement>('.pl-bar i');
  const fast = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = fast ? 200 : 1500;
  const t0 = performance.now();
  const tick = (t: number) => {
    const p = Math.min(1, (t - t0) / dur);
    if (num) num.textContent = Math.round(p * 100) + '%';
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (p < 1) requestAnimationFrame(tick);
    else {
      root.classList.add('loaded');
      setTimeout(() => root.classList.remove('preloading', 'loaded'), 700);
      try { sessionStorage.setItem('sy:loaded', '1'); } catch {}
    }
  };
  requestAnimationFrame(tick);
})();

// Sitedeki tüm etkileşimler. Hareket azaltma tercih edilmişse animasyonlar atlanır.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ——— Menü arka planı ———
const header = document.querySelector('header');
const onScroll = () => header?.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ——— Bölüm rayı + aktif bölüm vurgusu (masaüstü menüde de) ———
// Bağlantının bölümü (data-section) bu sayfada varsa izlenir. Ana sayfada "Hizmetler" ayrı sayfaya gitse de
// #hizmetler bölümüne gelince vurgulanır. Bulunulan sayfanın bağlantısı (aria-current="page") sabit kalır.
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.rail a[data-section], .desk-nav a[data-section]')]
  .filter((a) => a.getAttribute('aria-current') !== 'page' && document.getElementById(a.dataset.section!));
const sections = [...new Set(navLinks.map((a) => a.dataset.section!))].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
const railTrack = document.querySelector<HTMLElement>('.rail-track');
let activeId = '';
const setActive = (id: string) => {
  if (id === activeId) return;
  activeId = id;
  for (const a of navLinks) {
    const on = a.dataset.section === id;
    a.classList.toggle('active', on);
    on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
    if (on && railTrack && a.closest('.rail')) {
      railTrack.scrollTo({ left: a.offsetLeft - (railTrack.clientWidth - a.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
};
const spy = () => {
  const line = innerHeight * 0.35;
  let cur = '';
  for (const sec of sections) if (sec.getBoundingClientRect().top <= line) cur = sec.id;
  setActive(cur);
};
let spyTick = false;
addEventListener('scroll', () => { if (!spyTick) { spyTick = true; requestAnimationFrame(() => { spyTick = false; spy(); }); } }, { passive: true });
spy();

const pageLink = document.querySelector<HTMLAnchorElement>('.rail a[aria-current="page"]');
if (pageLink && railTrack) railTrack.scrollLeft = pageLink.offsetLeft - (railTrack.clientWidth - pageLink.offsetWidth) / 2;

// ——— Ray okları: kaydırılabilecek yön varsa ok görünür ———
const rail = document.querySelector<HTMLElement>('.rail');
if (rail && railTrack) {
  const upd = () => {
    const max = railTrack.scrollWidth - railTrack.clientWidth;
    rail.classList.toggle('can-l', railTrack.scrollLeft > 4);
    rail.classList.toggle('can-r', railTrack.scrollLeft < max - 4);
  };
  railTrack.addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
  const by = (d: number) => railTrack.scrollBy({ left: d * railTrack.clientWidth * 0.6, behavior: reduce ? 'auto' : 'smooth' });
  rail.querySelector('.rail-arrow.l')?.addEventListener('click', () => by(-1));
  rail.querySelector('.rail-arrow.r')?.addEventListener('click', () => by(1));
}

// ——— Sırayla belirme ———
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ——— Sayaç ———
const countIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    countIO.unobserve(e.target);
    const el = e.target as HTMLElement;
    const to = parseFloat(el.dataset.count || '0');
    const dec = (el.dataset.count || '').includes('.') ? 1 : 0;
    const fmt = (v: number) => { const x = v.toFixed(dec); return document.documentElement.lang === 'en' ? x : x.replace('.', ','); };
    if (reduce) { el.textContent = fmt(to); continue; }
    // Ekran okuyucu yükselen ara sayıları değil, gerçek sayıyı okusun
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = fmt(to);
    el.setAttribute('aria-hidden', 'true');
    el.after(sr);
    el.textContent = fmt(0);
    let t0 = 0;
    const dur = 1400;
    const step = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach((el) => countIO.observe(el));

// ——— Bugünün satırı + Şu an açık / kapalı ———
const nowIst = () => {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value || '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, min: +get('hour') * 60 + +get('minute') };
};
const toMin = (s: string) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const EN = document.documentElement.lang === 'en';
const dayNames = EN
  ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  : ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const T = EN
  ? { openNow: 'Open now', closesIn: (m: number) => `closes in ${m} min`, closesAt: (c: string) => `closes at ${c}`,
      closedNow: 'Closed now', opensToday: (o: string) => `opens today at ${o}`, opensOn: (d: string, o: string) => `opens ${d} at ${o}`, tomorrow: 'tomorrow' }
  : { openNow: 'Şu an açık', closesIn: (m: number) => `${m} dk sonra kapanıyor`, closesAt: (c: string) => `${c}'de kapanıyor`,
      closedNow: 'Şu an kapalı', opensToday: (o: string) => `bugün ${o}'da açılıyor`, opensOn: (d: string, o: string) => `${d} ${o}'da açılıyor`, tomorrow: 'yarın' };

function updateOpen() {
  const { day, min } = nowIst();
  document.querySelector(`#hours tr[data-d="${day}"]`)?.classList.add('today');
  let anyOpen: boolean | null = null;
  document.querySelectorAll<HTMLElement>('.open-badge').forEach((b) => {
    const hrs: { d: number; o: string; c: string }[] = JSON.parse(b.dataset.hours || '[]');
    const today = hrs.find((h) => h.d === day);
    let open = false, text = '';
    if (today && min >= toMin(today.o) && min < toMin(today.c)) {
      open = true;
      const left = toMin(today.c) - min;
      text = `${T.openNow} · ${left <= 60 ? T.closesIn(left) : T.closesAt(today.c)}`;
    } else if (today && min < toMin(today.o)) {
      text = `${T.closedNow} · ${T.opensToday(today.o)}`;
    } else {
      for (let i = 1; i <= 7; i++) {
        const n = hrs.find((h) => h.d === (day + i) % 7);
        if (n) { text = `${T.closedNow} · ${T.opensOn(i === 1 ? T.tomorrow : dayNames[n.d], n.o)}`; break; }
      }
    }
    anyOpen = open;
    b.classList.toggle('is-open', open);
    b.querySelector('.ob-text')!.textContent = text;
    b.hidden = false;
  });
  // Kapalıyken: WhatsApp butonları "Mesaj bırakın", telefon butonlarında "kapalı" işareti
  const closed = anyOpen === false;
  document.body.classList.toggle('is-closed', closed);
  document.querySelectorAll<HTMLElement>('[data-cta="wa"] .lbl[data-closed]').forEach((l) => {
    l.textContent = (closed ? l.dataset.closed : l.dataset.open) || l.textContent;
  });
  document.querySelectorAll<HTMLElement>('.closed-note').forEach((n) => { n.hidden = !closed; });
}

// ——— Girişte bugünün saati (JS yoksa haftalık saatler kalır) ———
const hmHours = document.querySelector<HTMLElement>('.hm-hours');
const hmOther = document.querySelector<HTMLElement>('.hm-other');
const hmOrig = [hmHours, hmOther].map((el) => el?.querySelector('a')?.innerHTML || '');
let hmDay = -1;
function updateTodayHours() {
  if (!hmHours) return;
  const { day } = nowIst();
  if (day === hmDay) return;
  hmDay = day;
  const hrs: { d: number; o: string; c: string }[] = JSON.parse(hmHours.dataset.hours || '[]');
  const today = hrs.find((h) => h.d === day);
  const short = (t: string) => (t.endsWith(':00') ? t.slice(0, 2) : t);
  const val = today ? `${short(today.o)}–${short(today.c)}` : (EN ? 'Closed' : 'Kapalı');
  const a = hmHours.querySelector('a')!;
  a.querySelector('b')!.textContent = val;
  a.querySelector('.hm-lbl')!.textContent = `${EN ? 'Today' : 'Bugün'} · ${dayNames[day]}`;
  // Diğer kutu bugünle aynı saati gösteriyorsa (ör. Pazar), haftanın diğer saatlerini göstersin
  const oa = hmOther?.querySelector('a');
  if (oa) {
    oa.innerHTML = hmOrig[1];
    if (oa.querySelector('b')?.textContent === val) oa.innerHTML = hmOrig[0];
  }
}

updateOpen();
updateTodayHours();
setInterval(() => { updateOpen(); updateTodayHours(); }, 60_000);

// ——— Makas çizgisi: kaydırdıkça keser ———
const lines = [...document.querySelectorAll<HTMLElement>('.scissor-line')];
if (lines.length) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    for (const l of lines) {
      const r = l.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) continue;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      l.style.setProperty('--p', String(reduce ? 1 : p));
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

// ——— Galeri büyütme ———
const lb = document.querySelector<HTMLDialogElement>('.lightbox');
const items = [...document.querySelectorAll<HTMLButtonElement>('.m-item')];
if (lb && items.length) {
  const img = lb.querySelector('img')!;
  const count = lb.querySelector('.lb-count')!;
  let idx = 0;
  const show = (i: number) => {
    idx = (i + items.length) % items.length;
    img.src = items[idx].dataset.full!;
    img.alt = items[idx].querySelector('img')!.alt;
    count.textContent = `${idx + 1} / ${items.length}`;
  };
  items.forEach((b, i) => b.addEventListener('click', () => {
    // Akordeon galeride: kapalı panele ilk dokunuş paneli açar, açık panele dokunuş tam ekranı açar.
    if (b.classList.contains('hx-btn')) {
      const was = b.dataset.was ?? b.getAttribute('aria-expanded');
      delete b.dataset.was;
      if (was !== 'true') return;
    }
    show(i); lb.showModal();
  }));
  lb.querySelector('.lb-close')!.addEventListener('click', () => lb.close());
  lb.querySelector('.lb-prev')!.addEventListener('click', () => show(idx - 1));
  lb.querySelector('.lb-next')!.addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  let x0: number | null = null;
  lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

// ——— Önce / sonra kaydırıcısı ———
document.querySelectorAll<HTMLElement>('.ba-item').forEach((el) => {
  const r = el.querySelector('input')!;
  r.addEventListener('input', () => el.style.setProperty('--pos', r.value + '%'));
});

// ——— Sabit butonlar: sayfadaki butonlar görünmüyorsa alta yerleşir ———
const ctaGroups = [...document.querySelectorAll('.hero-actions')];
if (ctaGroups.length) {
  const visible = new Set<Element>();
  const ctaIO = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
    document.body.classList.toggle('cta-dock', visible.size === 0);
  }, { threshold: 0 });
  ctaGroups.forEach((g) => ctaIO.observe(g));
} else document.body.classList.add('cta-dock');

// ——— WhatsApp dürtmesi: 12 sn sonra bir kez ———
const nudge = document.querySelector<HTMLElement>('.wa-nudge');
let seen = false;
try { seen = sessionStorage.getItem('waNudge') === '1'; } catch {}
if (nudge && !seen) {
  const fire = () => {
    if (!document.body.classList.contains('cta-dock')) { setTimeout(fire, 2000); return; }
    document.body.classList.add('nudge');
    try { sessionStorage.setItem('waNudge', '1'); } catch {}
    setTimeout(() => document.body.classList.remove('nudge'), 7000);
  };
  setTimeout(fire, 12_000);
  nudge.querySelector('button')?.addEventListener('click', () => document.body.classList.remove('nudge'));
}

// ——— Duyuru bandını kapat ———
const ann = document.querySelector<HTMLElement>('.announce');
if (ann) {
  const key = 'ann:' + (ann.textContent || '').trim().slice(0, 40);
  try { if (sessionStorage.getItem(key)) ann.remove(); } catch {}
  ann.querySelector('.announce-x')?.addEventListener('click', () => {
    ann.remove();
    try { sessionStorage.setItem(key, '1'); } catch {}
  });
}

// ——— Harita: dokununca yüklenir ———
document.querySelectorAll<HTMLElement>('.map-ph').forEach((ph) => {
  ph.querySelector('.map-load')?.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.className = 'map';
    f.title = ph.dataset.title || '';
    f.src = ph.dataset.src || '';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.setAttribute('allowfullscreen', '');
    ph.replaceWith(f);
    track('harita-yukle');
  });
});

// ——— Yol tarifi: iPhone/iPad'de Apple Haritalar ———
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if (isApple) document.querySelectorAll<HTMLAnchorElement>('a[data-dir][data-apple]').forEach((a) => { a.href = a.dataset.apple!; });

// ——— Paylaş ———
const toast = document.querySelector<HTMLElement>('.toast');
const showToast = (msg: string) => {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
};
document.querySelectorAll<HTMLButtonElement>('.share-btn').forEach((b) => b.addEventListener('click', async () => {
  const url = location.origin + (document.body.dataset.base || '') + (EN ? '/en/' : '/');
  const data = { title: document.title, text: document.body.dataset.shareText || '', url };
  try {
    if (navigator.share) { await navigator.share(data); return; }
  } catch { return; }
  try { await navigator.clipboard.writeText(url); showToast(document.body.dataset.copied || ''); } catch {}
}));

// ——— Tıklama sayacı (GoatCounter açıksa) ———
function track(name: string) {
  const gc = (window as any).goatcounter;
  if (gc && typeof gc.count === 'function') gc.count({ path: 'tik-' + name, title: name, event: true });
}
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track], a.price');
  if (!el) return;
  track(el.dataset.track || 'hizmet-' + (el.querySelector('h3')?.firstChild?.textContent || '').trim().toLowerCase().replace(/\s+/g, '-'));
});

// ——— Ana ekrana ekle: service worker ———
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  addEventListener('load', () => {
    navigator.serviceWorker.register((document.body.dataset.base || '') + '/sw.js').catch(() => {});
  });
}

// ——— Giriş fotoğraf gösterisi ———
const slides = [...document.querySelectorAll<HTMLElement>('.hero-bg .slide')];
if (slides.length > 1) {
  const cap = document.querySelector('.slide-cap');
  const num = document.querySelector('.slide-num b');
  let cur = 0, timer = 0;
  // Gizli fotoğraflar sayfa yüklenince (ya da ilk geçişte) yüklenir; ilk fotoğrafı yavaşlatmasınlar diye.
  const loadLater = () => {
    for (const img of document.querySelectorAll<HTMLImageElement>('.hero-bg img[data-src]')) {
      if (img.dataset.srcset) img.srcset = img.dataset.srcset;
      img.src = img.dataset.src!;
      img.removeAttribute('data-src');
    }
  };
  if (document.readyState === 'complete') loadLater(); else addEventListener('load', loadLater, { once: true });
  const go = (i: number) => {
    loadLater();
    slides[cur].classList.remove('active');
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add('active');
    if (cap) cap.textContent = slides[cur].dataset.cap || '';
    if (num) num.textContent = String(cur + 1);
  };
  const auto = () => { clearInterval(timer); if (!reduce) timer = window.setInterval(() => go(cur + 1), 6500); };
  document.querySelector('.slide-prev')?.addEventListener('click', () => { go(cur - 1); auto(); });
  document.querySelector('.slide-next')?.addEventListener('click', () => { go(cur + 1); auto(); });
  document.addEventListener('visibilitychange', () => { document.hidden ? clearInterval(timer) : auto(); });
  auto();
}

// ——— "Yine aynısı mı?": son seçilen hizmeti bu cihazda hatırla ———
const AGAIN_KEY = 'sy:lastService';
document.querySelectorAll<HTMLAnchorElement>('a.price').forEach((a) => a.addEventListener('click', () => {
  const name = (a.querySelector('h3')?.firstChild?.textContent || '').trim();
  try { localStorage.setItem(AGAIN_KEY, JSON.stringify({ name, href: a.href, lang: document.documentElement.lang, at: Date.now() })); } catch {}
}));
const again = document.querySelector<HTMLElement>('.again');
if (again) {
  let last: { name: string; href: string; lang: string; at: number } | null = null;
  try { last = JSON.parse(localStorage.getItem(AGAIN_KEY) || 'null'); } catch {}
  const fresh = last && last.lang === document.documentElement.lang && Date.now() - last.at < 1000 * 60 * 60 * 24 * 180;
  if (last && fresh) {
    const link = again.querySelector('a')!;
    link.href = last.href;
    link.target = '_blank';
    link.rel = 'noopener';
    again.querySelector('.again-name')!.textContent = last.name + (document.documentElement.lang === 'en' ? '' : ' için randevu');
    again.hidden = false;
    again.querySelector('button')?.addEventListener('click', () => {
      again.hidden = true;
      try { localStorage.removeItem(AGAIN_KEY); } catch {}
    });
  }
}

// ——— Galeri akordeonu (21st "Hover Expand Gallery" uyarlaması) ———
const hxItems = [...document.querySelectorAll<HTMLElement>('.hx-item')];
if (hxItems.length) {
  const openHx = (i: number) => hxItems.forEach((li, k) => {
    const on = k === i;
    li.classList.toggle('is-active', on);
    li.querySelector('.hx-btn')?.setAttribute('aria-expanded', String(on));
  });
  hxItems.forEach((li, i) => {
    const btn = li.querySelector<HTMLButtonElement>('.hx-btn')!;
    btn.addEventListener('pointerdown', () => { btn.dataset.was = btn.getAttribute('aria-expanded') || 'false'; });
    btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') openHx(i); });
    btn.addEventListener('focus', () => openHx(i));
    btn.addEventListener('click', () => openHx(i));
  });
}

// ——— Randevu: hizmete dokununca gün/saat seç, WhatsApp mesajı dolu gelsin ———
// Günler ve saatler İstanbul saatine ve çalışma saatlerine göre üretilir; geçmiş ya da kapanışa sığmayan saat önerilmez.
const bk = document.querySelector<HTMLDialogElement>('dialog.bk');
if (bk && typeof bk.showModal === 'function') {
  const hrs: { d: number; o: string; c: string }[] = JSON.parse(bk.dataset.hours || '[]');
  const dayBox = bk.querySelector<HTMLElement>('.bk-days .bk-chips')!;
  const timeBox = bk.querySelector<HTMLElement>('.bk-times .bk-chips')!;
  const svcEl = bk.querySelector<HTMLElement>('.bk-svc')!;
  const preview = bk.querySelector<HTMLElement>('.bk-preview')!;
  const go = bk.querySelector<HTMLAnchorElement>('.bk-go')!;
  const skip = bk.querySelector<HTMLAnchorElement>('.bk-skip')!;
  const loc = EN ? 'en-GB' : 'tr-TR';
  const W = EN
    ? { today: 'Today', tomorrow: 'Tomorrow', any: 'Any time', anyMsg: 'any time', pick: 'Pick a time, or send with the day only.' }
    : { today: 'Bugün', tomorrow: 'Yarın', any: 'Fark etmez', anyMsg: 'saat fark etmez', pick: 'Bir saat seçin ya da sadece günle gönderin.' };
  const pad = (n: number) => String(n).padStart(2, '0');
  const hm = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  let baseText = '', baseUrl = '', dur = 30;
  let days: { label: string; short: string; full: string; slots: string[] }[] = [];
  let selDay = 0, selTime = '';

  const build = () => {
    const ist = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number);
    const { min: nowMin } = nowIst();
    days = [];
    for (let i = 0; days.length < 7 && i < 14; i++) {
      const dt = new Date(Date.UTC(ist[0], ist[1] - 1, ist[2] + i));
      const h = hrs.find((x) => x.d === dt.getUTCDay());
      if (!h) continue;
      const from = i === 0 ? Math.max(toMin(h.o), Math.ceil((nowMin + 30) / 30) * 30) : toMin(h.o);
      const slots: string[] = [];
      for (let m = from; m + dur <= toMin(h.c); m += 30) slots.push(hm(m));
      if (!slots.length) continue;
      const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, { timeZone: 'UTC', ...o }).format(dt);
      const full = EN ? `${f({ weekday: 'long' })} ${f({ day: 'numeric', month: 'long' })}` : `${f({ day: 'numeric', month: 'long' })} ${f({ weekday: 'long' })}`;
      days.push({ label: i === 0 ? W.today : i === 1 ? W.tomorrow : f({ weekday: 'short' }), short: f({ day: 'numeric', month: 'short' }), full, slots });
    }
  };
  const chip = (name: string, value: string, html: string, checked: boolean) =>
    `<label class="bk-chip"><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}><span>${html}</span></label>`;
  const renderTimes = () => {
    const d = days[selDay];
    timeBox.innerHTML = (d ? d.slots : []).map((s) => chip('bk-t', s, s, s === selTime)).join('') + chip('bk-t', 'any', W.any, selTime === 'any');
  };
  const update = () => {
    const d = days[selDay];
    let when = '';
    if (d) when = d.full + (selTime === 'any' ? `, ${W.anyMsg}` : selTime ? `, ${selTime}` : '');
    const text = baseText + when;
    go.href = `${baseUrl}?text=${encodeURIComponent(text)}`;
    preview.textContent = d ? (EN ? 'Day/time: ' : 'Gün/saat: ') + when + (selTime ? '' : ` · ${W.pick}`) : '';
  };
  dayBox.addEventListener('change', (e) => {
    selDay = +(e.target as HTMLInputElement).value;
    if (selTime && selTime !== 'any' && !days[selDay]?.slots.includes(selTime)) selTime = '';
    renderTimes(); update();
  });
  timeBox.addEventListener('change', (e) => { selTime = (e.target as HTMLInputElement).value; update(); });

  document.querySelectorAll<HTMLAnchorElement>('a.price[data-book]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    const u = new URL(a.href);
    baseUrl = u.origin + u.pathname;
    baseText = u.searchParams.get('text') || '';
    dur = +(a.dataset.dur || 30) || 30;
    build();
    if (!days.length) return; // hiçbir gün uygun değilse eski davranış: doğrudan WhatsApp
    e.preventDefault();
    selDay = 0; selTime = '';
    svcEl.textContent = a.dataset.book || '';
    skip.href = a.href;
    dayBox.innerHTML = days.map((d, i) => chip('bk-d', String(i), `<b>${d.label}</b><small>${d.short}</small>`, i === 0)).join('');
    renderTimes(); update();
    bk.showModal();
  }));
  bk.querySelector('.bk-x')!.addEventListener('click', () => bk.close());
  bk.addEventListener('click', (e) => { if (e.target === bk) bk.close(); });
  [go, skip].forEach((l) => l.addEventListener('click', () => setTimeout(() => bk.close(), 50)));
}

// ——— Görünüm: yazı boyutu ve yüksek kontrast (tercih bu cihazda, localStorage) ———
(() => {
  const root = document.documentElement;
  const btn = document.querySelector<HTMLButtonElement>('.a11y-btn');
  const panel = document.getElementById('a11y-panel');
  if (!btn || !panel) return;
  const sizeBtns = [...panel.querySelectorAll<HTMLButtonElement>('[data-fs]')];
  const hcBtn = panel.querySelector<HTMLButtonElement>('[data-hc]');
  const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };
  const sync = () => {
    const fs = root.classList.contains('fs-2') ? '2' : root.classList.contains('fs-1') ? '1' : '0';
    sizeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fs === fs)));
    hcBtn?.setAttribute('aria-pressed', String(root.classList.contains('hc')));
    btn.classList.toggle('on', fs !== '0' || root.classList.contains('hc'));
  };
  sync();
  const open = (v: boolean, focusBtn = false) => {
    // Dar ekranda panel ekrana sabitlenir; düğmenin hemen altında açılır.
    panel.style.top = v && matchMedia('(max-width: 860px)').matches ? `${Math.round(btn.getBoundingClientRect().bottom + 8)}px` : '';
    panel.hidden = !v;
    btn.setAttribute('aria-expanded', String(v));
    if (v) (sizeBtns.find((b) => b.getAttribute('aria-pressed') === 'true') ?? sizeBtns[0])?.focus();
    else if (focusBtn) btn.focus();
  };
  btn.addEventListener('click', () => open(panel.hidden));
  sizeBtns.forEach((b) => b.addEventListener('click', () => {
    root.classList.remove('fs-1', 'fs-2');
    if (b.dataset.fs !== '0') root.classList.add('fs-' + b.dataset.fs);
    save('sy:fs', b.dataset.fs!);
    sync();
  }));
  hcBtn?.addEventListener('click', () => {
    const on = !root.classList.contains('hc');
    root.classList.toggle('hc', on);
    save('sy:hc', on ? '1' : '0');
    sync();
  });
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); open(false, true); } });
  btn.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) open(false, true); });
  document.addEventListener('click', (e) => {
    if (!panel.hidden && !(e.target as Element).closest('.a11y')) open(false);
  });
  // Klavyeyle panelden çıkınca kapanır
  panel.addEventListener('focusout', (e) => {
    const to = e.relatedTarget as Node | null;
    if (to && !panel.contains(to) && to !== btn) open(false);
  });
})();

// ——— Takvim hatırlatıcısı: .ics dosyası ve Google Takvim bağlantısı (sunucu yok) ———
document.querySelectorAll<HTMLElement>('[data-remind]').forEach((box) => {
  const en = box.dataset.lang === 'en';
  const title = box.dataset.title || '';
  const details = box.dataset.details || '';
  const location = box.dataset.location || '';
  const dateOut = box.querySelector<HTMLElement>('[data-remind-date]');
  const gLink = box.querySelector<HTMLAnchorElement>('[data-remind-g]');
  const radios = [...box.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const ymd = (d: Date) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const target = () => {
    const w = Number(radios.find((r) => r.checked)?.value || 4);
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + w * 7);
    return d;
  };
  const update = () => {
    const d = target();
    const next = new Date(d); next.setDate(d.getDate() + 1);
    if (dateOut) dateOut.textContent = d.toLocaleDateString(en ? 'en-GB' : 'tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    if (gLink) {
      const q = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${ymd(d)}/${ymd(next)}`, details, location });
      gLink.href = `https://calendar.google.com/calendar/render?${q.toString()}`;
    }
  };
  radios.forEach((r) => r.addEventListener('change', update));
  update();
  box.hidden = false;
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  // 75 bayttan uzun satırlar katlanır (RFC 5545); çok baytlı harfler bölünmesin diye karakter karakter sayılır.
  const fold = (line: string) => {
    const enc = new TextEncoder();
    const out: string[] = []; let cur = ''; let bytes = 0;
    for (const ch of line) {
      const b = enc.encode(ch).length;
      if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
      cur += ch; bytes += b;
    }
    out.push(cur);
    return out.join('\r\n ');
  };
  box.querySelector('[data-remind-ics]')?.addEventListener('click', () => {
    const d = target();
    const next = new Date(d); next.setDate(d.getDate() + 1);
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Savas Yel//Hatirlatici//TR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@savasyel`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(d)}`,
      `DTEND;VALUE=DATE:${ymd(next)}`,
      `SUMMARY:${esc(title)}`,
      `DESCRIPTION:${esc(details)}`,
      `LOCATION:${esc(location)}`,
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, 'TRIGGER:PT10H', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ];
    const blob = new Blob([lines.map(fold).join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = en ? 'savas-yel-reminder.ics' : 'savas-yel-hatirlatma.ics';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
});

// ——— Kesim stilleri süzgeci ———
(() => {
  const bar = document.querySelector<HTMLElement>('[data-st-filter]');
  if (!bar) return;
  const cards = [...document.querySelectorAll<HTMLElement>('.st-card')];
  const btns = [...bar.querySelectorAll<HTMLButtonElement>('[data-f]')];
  bar.hidden = false;
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.f!;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach((c) => { c.hidden = f !== 'all' && c.dataset.kind !== f; });
  }));
})();
