// Sitedeki tüm etkileşimler. Hareket azaltma tercih edilmişse animasyonlar atlanır.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ——— Menü arka planı ———
const header = document.querySelector('header');
const onScroll = () => header?.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ——— Bölüm rayı + aktif bölüm vurgusu (masaüstü menüde de) ———
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.rail a, .desk-nav a')];
const sections = [...new Set(navLinks.map((a) => a.hash))].map((h) => document.querySelector<HTMLElement>(h)).filter(Boolean) as HTMLElement[];
const railTrack = document.querySelector<HTMLElement>('.rail-track');
let activeId = '';
const setActive = (id: string) => {
  if (id === activeId) return;
  activeId = id;
  for (const a of navLinks) {
    const on = a.hash === '#' + id;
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
    const fmt = (v: number) => v.toFixed(dec).replace('.', ',');
    if (reduce) { el.textContent = fmt(to); continue; }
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
const dayNames = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

function updateOpen() {
  const { day, min } = nowIst();
  document.querySelector(`#hours tr[data-d="${day}"]`)?.classList.add('today');
  document.querySelectorAll<HTMLElement>('.open-badge').forEach((b) => {
    const hrs: { d: number; o: string; c: string }[] = JSON.parse(b.dataset.hours || '[]');
    const today = hrs.find((h) => h.d === day);
    let open = false, text = '';
    if (today && min >= toMin(today.o) && min < toMin(today.c)) {
      open = true;
      const left = toMin(today.c) - min;
      text = left <= 60 ? `Şu an açık · ${left} dk sonra kapanıyor` : `Şu an açık · ${today.c}'de kapanıyor`;
    } else if (today && min < toMin(today.o)) {
      text = `Şu an kapalı · bugün ${today.o}'da açılıyor`;
    } else {
      for (let i = 1; i <= 7; i++) {
        const n = hrs.find((h) => h.d === (day + i) % 7);
        if (n) { text = `Şu an kapalı · ${i === 1 ? 'yarın' : dayNames[n.d]} ${n.o}'da açılıyor`; break; }
      }
    }
    b.classList.toggle('is-open', open);
    b.querySelector('.ob-text')!.textContent = text;
    b.hidden = false;
  });
}
updateOpen();
setInterval(updateOpen, 60_000);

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
  items.forEach((b, i) => b.addEventListener('click', () => { show(i); lb.showModal(); }));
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
