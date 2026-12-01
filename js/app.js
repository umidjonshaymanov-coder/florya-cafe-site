{
'use strict';
const T = window.FLORYA_T, CATS = window.FLORYA_CATS, ITEMS = window.FLORYA_ITEMS, SUBS = window.FLORYA_SUBS, INFO = window.FLORYA_INFO;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
};
const BY_ID = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const CAT_BY_ID = Object.fromEntries(CATS.map(c => [c.id, c]));
const LANGS = ['uz', 'ru', 'en'];

let lang = LANGS.includes(store.get('florya-lang')) ? store.get('florya-lang') : 'uz';
let cart = (store.get('florya-cart', []) || []).filter(l => BY_ID[l.id] && l.qty > 0);
let tableNo = '';
try { const q = new URLSearchParams(location.search).get('table'); if (q && /^\d{1,3}$/.test(q)) tableNo = q; } catch (e) { }
if (!tableNo) tableNo = store.get('florya-table', '') || '';
let currentView = 'home';

const t = (k, v) => { let s = (T[lang] && T[lang][k]) ?? T.uz[k] ?? k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
const nm = it => it[lang];
const alt = it => lang === 'ru' ? it.en : it.ru;
const tr = o => o ? (o[lang] || o.uz) : '';
const money = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ' + t('cur');
const opts = it => Array.isArray(it.p) ? it.p : [[null, it.p]];
const priceOf = (it, o) => { const f = opts(it).find(x => x[0] === o); return f ? f[1] : opts(it)[0][1]; };
const optLabel = o => o ? t('opt.' + o) : '';
const icon = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const img = (name, sizes, cls = '', eager = false) =>
  `<img class="${cls}" src="img/menu/${name}-sm.webp" srcset="img/menu/${name}-sm.webp 480w, img/menu/${name}.webp 960w" sizes="${sizes}" width="480" height="360" ${eager ? '' : 'loading="lazy"'} decoding="async" alt="">`;

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- i18n ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.title = t('meta.title');
  const md = $('meta[name=description]'); if (md) md.setAttribute('content', t('meta.desc'));
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => el.setAttribute('placeholder', t(el.dataset.i18nPh)));
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  $$('[data-addr]').forEach(el => { el.textContent = INFO.address[lang]; });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('.lang-cur').textContent = lang.toUpperCase();
  $$('.cart-btn').forEach(b => b.setAttribute('aria-label', t('nav.cart')));
  renderHome();
  renderMenus();
  renderCart();
  renderTableHead();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; store.set('florya-lang', lang); closeLangMenu(); applyLang(); }));
const langBtn = $('.lang-btn'), langMenu = $('.lang-menu');
function closeLangMenu() { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); }
langBtn.addEventListener('click', e => { e.stopPropagation(); const open = langMenu.hidden; langMenu.hidden = !open; langBtn.setAttribute('aria-expanded', String(open)); if (open) langMenu.querySelector('[aria-pressed=true]')?.focus(); });
document.addEventListener('click', e => { if (!e.target.closest('.lang-dd')) closeLangMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !langMenu.hidden) { closeLangMenu(); langBtn.focus(); } });

/* ---------- home ---------- */
function countIn(cat) { return ITEMS.filter(i => i.cat === cat).length; }
/* pill order + colours follow the reference design */
const PILL_ORDER = ['nonushta', 'salat', 'burger', 'ichimlik', 'shorva', 'issiq', 'desert', 'baliq', 'garnir', 'steyk', 'kolbaska', 'gazak', 'non', 'qahva', 'choy'];
const PILL_COLOR = { nonushta: '#d9a63a', salat: '#45a85a', burger: '#ec8a2c', ichimlik: '#9a5be0', shorva: '#3d86e6', issiq: '#e0483f', desert: '#e45d9b', baliq: '#1fb6cc', garnir: '#d4a23a', steyk: '#b9573a', kolbaska: '#cf6a32', gazak: '#7a9e3c', non: '#c4954a', qahva: '#8e5b3a', choy: '#5f9a46' };
const SHORT = {
  nonushta: ['Nonushtalar', 'Завтраки', 'Breakfast'], salat: ['Salatlar', 'Салаты', 'Salads'], burger: ['Burgerlar', 'Бургеры', 'Burgers'],
  ichimlik: ['Ichimliklar', 'Напитки', 'Drinks'], shorva: ['Sho‘rvalar', 'Супы', 'Soups'], issiq: ['Issiq taomlar', 'Горячие блюда', 'Hot dishes'],
  desert: ['Shirinliklar', 'Десерты', 'Desserts'], baliq: ['Baliq taomlari', 'Рыба', 'Fish'], garnir: ['Garnirlar', 'Гарниры', 'Sides'],
  steyk: ['Steyklar', 'Стейки', 'Steaks'], kolbaska: ['Kolbaskalar', 'Колбаски', 'Sausages'], gazak: ['Gazaklar', 'Закуски', 'Starters'],
  non: ['Non va pide', 'Хлеб и пиде', 'Bread & pide'], qahva: ['Qahva', 'Кофе', 'Coffee'], choy: ['Choy', 'Чай', 'Tea']
};
const short = id => SHORT[id][LANGS.indexOf(lang)];
const cardLabel = id => id === 'desert' ? CAT_BY_ID.desert[lang] : short(id);
let homeCat = 'all';

function renderPills() {
  const pill = (id, label, ic, col) => `<button type="button" class="hpill${id === 'all' ? ' hp-all' : ''}" data-hcat="${id}" aria-pressed="${homeCat === id}" style="--c:${col}">${icon(ic)}<span>${esc(label)}</span></button>`;
  $('#cat-pills').innerHTML = pill('all', t('menu.all'), 'grid', '#8a5a2e') + PILL_ORDER.map(id => pill(id, short(id), CAT_BY_ID[id].icon, PILL_COLOR[id])).join('');
}
function renderCatRow() {
  let html;
  if (homeCat === 'all') {
    html = CATS.filter(c => c.img).map(c => `
      <a class="fc" href="#menu-${c.id}">
        <span class="fc-img">${img(c.img, '170px')}</span>
        <span class="fc-t">${esc(cardLabel(c.id))}</span>
      </a>`).join('');
  } else {
    const c = CAT_BY_ID[homeCat];
    html = ITEMS.filter(i => i.cat === homeCat).map(it => {
      const p = opts(it)[0][1], more = opts(it).length > 1;
      return `<button type="button" class="fc" data-item="${it.id}">
        ${it.img ? `<span class="fc-img">${img(it.img, '170px')}</span>` : `<span class="fc-ico" style="--c:${PILL_COLOR[homeCat]}">${icon(c.icon)}</span>`}
        <span class="fc-t">${esc(nm(it))}</span>
        <span class="fc-p">${more ? esc(t('feat.from', { p: money(p) })) : money(p)}</span>
      </button>`;
    }).join('') + `<a class="fc fc-all" href="#menu-${homeCat}"><span class="fc-ico">${icon('arrow')}</span><span class="fc-t">${esc(t('cats.all'))}</span><span class="fc-p">${esc(t('cats.count', { n: countIn(homeCat) }))}</span></a>`;
  }
  const row = $('#cats-row');
  row.classList.remove('swap'); void row.offsetWidth; row.classList.add('swap');
  row.innerHTML = html; row.scrollLeft = 0;
  hookImages(row);
}
$('#cat-pills').addEventListener('click', e => {
  const b = e.target.closest('[data-hcat]'); if (!b) return;
  homeCat = b.dataset.hcat;
  $$('#cat-pills [data-hcat]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  renderCatRow();
});

/* header dropdown with categories */
function renderDdCats() {
  $('#dd-cats').innerHTML = `<a href="#menu" class="dd-all">${icon('cutlery')}<span>${esc(t('cats.all'))}</span></a>` +
    CATS.map(c => `<a href="#menu-${c.id}" style="--c:${PILL_COLOR[c.id]}">${icon(c.icon)}<span>${esc(c[lang])}</span></a>`).join('');
}

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* hero — the Florya café scene supplied by the owner */
function buildHero() {
  $('#hero-media').innerHTML = '<div class="hs on scene"><img src="img/scene.webp" width="1600" height="413" alt="" fetchpriority="high" decoding="async"></div>';
}
function heroCap() { }
function heroPlay() { }

/* "Chef tavsiyasi" auto carousel — real dishes, exact prices */
const CHEF = ['sach-kavurma', 'steak-platter', 'dorado', 'salmon-steak', 'cheeseburger', 'florya-breakfast', 'chuy-salad', 'cheesecake',
  'english-breakfast', 'sea-bass', 'sausage-platter', 'khachapuri-adjar', 'burrata', 'cheesecake-dubai', 'loin-cream', 'caesar']
  .map(id => BY_ID[id]).filter(it => it && it.img && typeof it.p === 'number');
let chefIdx = 0, chefTimer = null, chefPaused = false;
function renderChef() {
  $('#chef-slides').innerHTML = CHEF.map((it, i) => `
    <article class="cs${i === chefIdx ? ' on' : ''}" aria-hidden="${i !== chefIdx}" aria-roledescription="slide" aria-label="${i + 1} / ${CHEF.length}">
      <div class="cs-copy">
        <p class="cs-label">${icon('chef')}${esc(t('feat.label'))}</p>
        <h3>${esc(nm(it))}</h3>
        <p class="cs-price">${money(it.p)}</p>
        <button type="button" class="btn btn-gold" data-item="${it.id}" ${i !== chefIdx ? 'tabindex="-1"' : ''}>${esc(t('feat.more'))}${icon('arrow', 'arr')}</button>
      </div>
      <div class="cs-img">${img(it.img, '(max-width:600px) 60vw, 420px', '', i < 2)}</div>
    </article>`).join('');
  $('#chef-dots').innerHTML = CHEF.map((_, i) => `<span class="${i === chefIdx ? 'on' : ''}"></span>`).join('');
}
function chefGo(i, dir = 1) {
  const n = CHEF.length; const prev = chefIdx; chefIdx = (i + n) % n; if (prev === chefIdx) return;
  const slides = $$('#chef .cs');
  slides.forEach((s, k) => {
    s.classList.remove('on', 'out', 'back');
    if (dir < 0) s.classList.add('back');
    if (k === prev) s.classList.add('out');
    const on = k === chefIdx; if (on) s.classList.add('on');
    s.setAttribute('aria-hidden', String(!on));
    const b = s.querySelector('button'); if (on) b.removeAttribute('tabindex'); else b.setAttribute('tabindex', '-1');
  });
  $$('#chef-dots span').forEach((d, k) => d.classList.toggle('on', k === chefIdx));
  const nx = slides[(chefIdx + 1) % n]; if (nx) { const im = nx.querySelector('img'); if (im) im.loading = 'eager'; }
}
function chefPlay() { clearInterval(chefTimer); if (!REDUCED) chefTimer = setInterval(() => { if (!chefPaused && !document.hidden && currentView === 'home') chefGo(chefIdx + 1); }, 3600); }
(() => {
  const el = $('#chef');
  $('.chef-prev').addEventListener('click', () => { chefGo(chefIdx - 1, -1); chefPlay(); });
  $('.chef-next').addEventListener('click', () => { chefGo(chefIdx + 1, 1); chefPlay(); });
  el.addEventListener('mouseenter', () => { chefPaused = true; });
  el.addEventListener('mouseleave', () => { chefPaused = false; });
  el.addEventListener('focusin', () => { chefPaused = true; });
  el.addEventListener('focusout', () => { chefPaused = false; });
  let x0 = null, y0 = null;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; chefPaused = true; }, { passive: true });
  el.addEventListener('touchend', e => {
    chefPaused = false; if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { chefGo(chefIdx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); chefPlay(); }
  }, { passive: true });
})();

function renderHome() {
  renderPills();
  renderCatRow();
  renderDdCats();
  renderChef();
  heroCap();
  const why = [['calendar', 'why.since', 'why.since2'], ['clock', 'why.open', 'why.open2'], ['cloche', 'why.wide', 'why.wide2'], ['leaf', 'why.quality', 'why.quality2'], ['people', 'why.cozy', 'why.cozy2']];
  $('#why-list').innerHTML = why.map(([ic, a, b], i) => `<li style="--d:${i * 0.08}s">${icon(ic)}<b>${esc(t(a))}</b><span>${esc(t(b))}</span></li>`).join('');
  renderGallery();
  hookImages(document);
}

/* ---------- product card / row ---------- */
function pricesHTML(it) {
  const o = opts(it);
  if (o.length === 1) return `<span class="price">${money(o[0][1])}${it.portion ? `<small>${esc(tr(it.portion))}</small>` : ''}</span>`;
  return `<span class="prices">${o.map(([k, v]) => `<span class="pr price"><small>${esc(optLabel(k))}</small>${money(v)}</span>`).join('')}</span>`;
}
function card(it, showCat) {
  return `<article class="card">
    <button type="button" class="card-img" data-item="${it.id}" aria-label="${esc(t('menu.view'))}: ${esc(nm(it))}">${img(it.img, '(max-width:600px) 50vw, (max-width:1100px) 33vw, 280px', 'fade')}</button>
    <div class="card-b">
      ${showCat ? `<span class="card-cat">${esc(CAT_BY_ID[it.cat][lang])}</span>` : ''}
      <button type="button" class="card-n" data-item="${it.id}">${esc(nm(it))}</button>
      <span class="card-alt">${esc(alt(it))}</span>
      ${it.note ? `<span class="card-note">${esc(tr(it.note))}</span>` : ''}
      <div class="card-f">${pricesHTML(it)}
        <button type="button" class="add" data-add="${it.id}" aria-label="${esc(t('menu.add'))}: ${esc(nm(it))}">${icon('plus')}<span>${esc(t('menu.add'))}</span></button>
      </div>
    </div>
  </article>`;
}
function row(it) {
  return `<div class="row">
    <button type="button" class="row-n" data-item="${it.id}"><b>${esc(nm(it))}</b><span>${esc(alt(it))}${it.portion ? ' · ' + esc(tr(it.portion)) : ''}</span></button>
    ${pricesHTML(it)}
    <button type="button" class="add" data-add="${it.id}" aria-label="${esc(t('menu.add'))}: ${esc(nm(it))}">${icon('plus')}<span>${esc(t('menu.add'))}</span></button>
  </div>`;
}

/* ---------- menu views ---------- */
const menus = {
  menu: { body: '#menu-body', pills: '#menu-pills', search: '#menu-search', cat: 'all', q: '' },
  table: { body: '#table-body', pills: '#table-pills', search: '#table-search', cat: 'all', q: '' }
};
const norm = s => String(s).toLowerCase().replace(/[‘’ʻʼ'`´"“”«»]/g, '').replace(/ё/g, 'е').trim();
function renderMenus() { for (const k in menus) renderMenu(k); }
function renderMenu(k) {
  const m = menus[k];
  $(m.pills).innerHTML = [`<button type="button" role="tab" class="pill all" data-cat="all" aria-selected="${m.cat === 'all'}">${icon('menu')}${esc(t('menu.all'))}</button>`]
    .concat(CATS.map(c => `<button type="button" role="tab" class="pill" style="--h:${c.hue}" data-cat="${c.id}" aria-selected="${m.cat === c.id}">${icon(c.icon)}${esc(c[lang])}</button>`)).join('');
  const q = norm(m.q);
  const list = ITEMS.filter(i => (m.cat === 'all' || i.cat === m.cat) && (!q || [i.uz, i.ru, i.en].some(s => norm(s).includes(q))));
  let html = '';
  if (q) html += `<p class="found">${esc(t('menu.found', { n: list.length }))}</p>`;
  if (!list.length) html += `<div class="empty">${icon('search')}<p>${esc(t('menu.none'))}</p></div>`;
  for (const c of CATS) {
    const its = list.filter(i => i.cat === c.id);
    if (!its.length) continue;
    const withImg = its.filter(i => i.img), noImg = its.filter(i => !i.img);
    let rows = '', lastSub = null;
    for (const it of noImg) {
      if (it.sub && it.sub !== lastSub) { rows += `<h3 class="sub-h">${esc(tr(SUBS[it.sub]))}</h3>`; lastSub = it.sub; }
      rows += row(it);
    }
    html += `<section class="msec" id="${k}-sec-${c.id}" aria-labelledby="${k}-h-${c.id}">
      <div class="msec-h"><h2 id="${k}-h-${c.id}">${esc(c[lang])}</h2><span class="n">${esc(t('cats.count', { n: its.length }))}</span>${c.note ? `<span class="msec-note">${esc(tr(c.note))}</span>` : ''}</div>
      ${withImg.length ? `<div class="grid">${withImg.map(i => card(i, false)).join('')}</div>` : ''}
      ${noImg.length ? `<div class="rows" ${withImg.length ? 'style="margin-top:20px"' : ''}>${rows}</div>` : ''}
    </section>`;
  }
  $(m.body).innerHTML = html;
  hookImages($(m.body));
}
for (const k in menus) {
  const m = menus[k];
  $(m.pills).addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    m.cat = b.dataset.cat; renderMenu(k);
    const tools = $(k === 'menu' ? '#menu-tools' : '#table-tools');
    const top = tools.getBoundingClientRect().top + scrollY - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'));
    if (scrollY > top) scrollTo({ top, behavior: 'smooth' });
    const pb = $(`[data-cat="${m.cat}"]`, $(m.pills)); pb && pb.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
  let deb;
  $(m.search).addEventListener('input', e => { clearTimeout(deb); deb = setTimeout(() => { m.q = e.target.value; renderMenu(k); }, 120); });
}

/* image fade-in */
function hookImages(root) {
  $$('img.fade', root).forEach(im => { if (im.complete && im.naturalWidth) im.classList.add('ok'); else im.addEventListener('load', () => im.classList.add('ok'), { once: true }); im.addEventListener('error', () => im.classList.add('ok'), { once: true }); });
}

/* ---------- gallery ---------- */
const GAL_FOOD = ['dorado', 'steak-platter', 'english-breakfast', 'khachapuri-adjar', 'burrata', 'sausage-platter', 'cheesecake-mango', 'sach-kavurma',
  'salmon-steak', 'chef-salad', 'shakshuka', 'loin-cream', 'chocolate-fondant', 'kharcho', 'cheeseburger', 'tomato-mozzarella'];
let galTab = 'food', lbList = [], lbIdx = 0;
function galItems() {
  if (galTab === 'food') return GAL_FOOD.map(id => ({ src: `img/menu/${id}.webp`, thumb: `img/menu/${id}-sm.webp`, w: 480, h: 360, cap: nm(BY_ID[id]) }));
  return Array.from({ length: 20 }, (_, i) => { const n = String(i + 1).padStart(2, '0'); return { src: `img/pages/menu-${n}.webp`, thumb: `img/pages/menu-${n}.webp`, w: 900, h: 1230, cap: t('gal.page', { n: i + 1 }) }; });
}
function renderGallery() {
  const list = galItems();
  $('#gallery-grid').innerHTML = list.map((g, i) => `<button type="button" class="g-item" data-gi="${i}" aria-label="${esc(g.cap)}"><img src="${g.thumb}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async" alt="${esc(g.cap)}"><span class="g-cap">${esc(g.cap)}</span></button>`).join('');
  $$('[data-gal]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.gal === galTab)));
}
$$('[data-gal]').forEach(b => b.addEventListener('click', () => { galTab = b.dataset.gal; renderGallery(); }));
$('#gallery-grid').addEventListener('click', e => { const b = e.target.closest('[data-gi]'); if (b) openLightbox(galItems(), +b.dataset.gi, b); });
function openLightbox(list, i, opener) { lbList = list; lbIdx = i; showLb(); openLayer('#lightbox', opener); }
function showLb() { const g = lbList[lbIdx]; const im = $('#lb-img'); im.src = g.src; im.alt = g.cap; $('#lb-cap').textContent = g.cap; }
function lbStep(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); }
$('.lb-prev').addEventListener('click', () => lbStep(-1));
$('.lb-next').addEventListener('click', () => lbStep(1));

/* ---------- layers (modal / sheet / lightbox / drawer) ---------- */
const layers = [];
function openLayer(sel, opener) {
  const el = $(sel); el.hidden = false; layers.push({ el, opener: opener || document.activeElement });
  document.body.style.overflow = 'hidden';
  const f = el.querySelector('input:not([type=hidden]),select,textarea,button:not(.modal-x):not([data-close])') || el.querySelector('button');
  setTimeout(() => f && f.focus({ preventScroll: true }), 30);
  updateCartbar();
}
function closeLayer() {
  const l = layers.pop(); if (!l) return; l.el.hidden = true;
  if (l.el.id === 'drawer') $('.burger').setAttribute('aria-expanded', 'false');
  if (!layers.length) document.body.style.overflow = '';
  if (l.opener && l.opener.focus) l.opener.focus({ preventScroll: true });
  updateCartbar();
}
function closeAll() { while (layers.length) closeLayer(); }
document.addEventListener('click', e => {
  if (e.target.closest('[data-close],[data-close-drawer]')) { closeLayer(); return; }
  const top = layers[layers.length - 1];
  if (top && e.target === top.el) closeLayer();
});
document.addEventListener('keydown', e => {
  const top = layers[layers.length - 1];
  if (e.key === 'Escape' && top) { closeLayer(); return; }
  if (top && top.el.id === 'lightbox') { if (e.key === 'ArrowLeft') lbStep(-1); if (e.key === 'ArrowRight') lbStep(1); }
  if (top && e.key === 'Tab') {
    const f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', top.el).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});
function modal(html, wide) {
  const p = $('#modal .modal-panel'); p.classList.toggle('wide', !!wide);
  $('#modal-content').innerHTML = html;
  if ($('#modal').hidden) openLayer('#modal');
  else { const f = $('#modal-content input, #modal-content button'); f && f.focus(); }
  hookImages($('#modal-content'));
}

/* drawer */
$('.burger').addEventListener('click', e => { e.currentTarget.setAttribute('aria-expanded', 'true'); openLayer('#drawer', e.currentTarget); });
$('#drawer').addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) closeAll(); });

/* ---------- product modal ---------- */
function productModal(id) {
  const it = BY_ID[id]; if (!it) return;
  const o = opts(it), c = CAT_BY_ID[it.cat];
  const others = LANGS.filter(l => l !== lang).map(l => it[l]).filter(s => s !== nm(it));
  modal(`<div class="pm">
    <div class="pm-img">${it.img ? `<img src="img/menu/${it.img}.webp" width="960" height="720" alt="${esc(nm(it))}">` : `<div class="pm-noimg" title="${esc(t('menu.nophoto'))}">${icon(c.icon)}</div>`}</div>
    <div class="pm-b">
      <span class="card-cat">${esc(c[lang])}${it.sub ? ' · ' + esc(tr(SUBS[it.sub])) : ''}</span>
      <h2 id="modal-title">${esc(nm(it))}</h2>
      ${others.length ? `<p class="pm-alt">${others.map(esc).join(' · ')}</p>` : ''}
      ${it.portion ? `<p class="card-note">${esc(tr(it.portion))}</p>` : ''}
      ${it.note ? `<p class="card-note">${esc(tr(it.note))}</p>` : ''}
      ${o.length > 1 ? `<div class="pm-opts" role="radiogroup" aria-label="${esc(t('qty'))}">${o.map(([k, v], i) => `<label class="opt"><span class="l"><input type="radio" name="pm-opt" value="${k}" ${i === 0 ? 'checked' : ''}>${esc(optLabel(k))}</span><span class="price">${money(v)}</span></label>`).join('')}</div>`
      : `<p class="pm-price">${money(o[0][1])}</p>`}
      ${c.note ? `<p class="pm-alt">${esc(tr(c.note))}</p>` : ''}
      <div class="pm-act">
        <div class="qty lg"><button type="button" data-pq="-1" aria-label="${esc(t('qty.minus'))}">${icon('minus')}</button><output id="pm-q">${it.min || 1}</output><button type="button" data-pq="1" aria-label="${esc(t('qty.plus'))}">${icon('plus')}</button></div>
        <button type="button" class="btn btn-green" id="pm-add">${icon('bag')}${esc(t('menu.add'))}</button>
      </div>
    </div>
  </div>`, true);
  const q = $('#pm-q');
  $$('[data-pq]', $('#modal-content')).forEach(b => b.addEventListener('click', () => { q.value = q.textContent = String(Math.max(it.min || 1, Math.min(99, +q.textContent + +b.dataset.pq))); }));
  $('#pm-add').addEventListener('click', () => {
    const sel = $('input[name=pm-opt]:checked', $('#modal-content'));
    addToCart(id, sel ? sel.value : null, +q.textContent); closeLayer();
  });
}

/* ---------- cart ---------- */
const keyOf = (id, o) => id + '|' + (o || '');
function saveCart() { store.set('florya-cart', cart); }
function addToCart(id, o, n = 1) {
  const it = BY_ID[id]; if (o === undefined || o === 'null') o = opts(it)[0][0];
  const k = keyOf(id, o); const l = cart.find(x => x.k === k);
  if (l) l.qty = Math.min(99, l.qty + n); else cart.push({ k, id, o, qty: Math.max(it.min || 1, n) });
  saveCart(); renderCart(); toast(t('menu.added') + ': ' + nm(it) + (o ? ' (' + optLabel(o) + ')' : ''));
  const cc = $('.cart-count'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
}
const cartTotal = () => cart.reduce((s, l) => s + priceOf(BY_ID[l.id], l.o) * l.qty, 0);
const cartCount = () => cart.reduce((s, l) => s + l.qty, 0);
function renderCart() {
  const n = cartCount();
  $$('.cart-count').forEach(c => { c.hidden = !n; c.textContent = n; });
  const body = $('#cart-body'), foot = $('#cart-foot');
  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty">${icon('bag')}<p>${esc(t('cart.empty'))}</p><a class="btn btn-green" href="${currentView === 'table' ? '#table' : '#menu'}" data-close>${esc(t('cart.browse'))}</a></div>`;
    foot.innerHTML = '';
  } else {
    body.innerHTML = cart.map(l => {
      const it = BY_ID[l.id];
      return `<div class="ci">
        <div class="ci-img">${it.img ? `<img src="img/menu/${it.img}-sm.webp" width="64" height="48" alt="" loading="lazy">` : icon(CAT_BY_ID[it.cat].icon)}</div>
        <div><div class="ci-n">${esc(nm(it))}</div>${l.o ? `<div class="ci-o">${esc(optLabel(l.o))}</div>` : ''}<div class="ci-p">${money(priceOf(it, l.o) * l.qty)}</div></div>
        <div class="ci-r"><div class="qty"><button type="button" data-cq="-1" data-k="${esc(l.k)}" aria-label="${esc(t('qty.minus'))}">${icon(l.qty <= (it.min || 1) ? 'x' : 'minus')}</button><output>${l.qty}</output><button type="button" data-cq="1" data-k="${esc(l.k)}" aria-label="${esc(t('qty.plus'))}">${icon('plus')}</button></div></div>
      </div>`;
    }).join('');
    foot.innerHTML = `<div class="total"><span>${esc(t('cart.total'))} · ${esc(t('cart.items', { n }))}</span><b>${money(cartTotal())}</b></div>
      <button type="button" class="btn btn-gold wide" id="checkout">${esc(currentView === 'table' ? t('cart.tableSend') : t('cart.checkout'))}${icon('arrow', 'arr')}</button>
      <button type="button" class="txt-btn" id="cart-clear">${esc(t('cart.clear'))}</button>`;
  }
  updateCartbar();
}
$('#cart').addEventListener('click', e => {
  const b = e.target.closest('[data-cq]');
  if (b) {
    const l = cart.find(x => x.k === b.dataset.k); if (!l) return;
    const min = BY_ID[l.id].min || 1;
    l.qty += +b.dataset.cq;
    if (l.qty < min) cart = cart.filter(x => x !== l);
    saveCart(); renderCart(); return;
  }
  if (e.target.closest('#cart-clear')) { cart = []; saveCart(); renderCart(); return; }
  if (e.target.closest('#checkout')) { closeLayer(); currentView === 'table' ? tableCheckout() : serviceModal('order'); }
});
function updateCartbar() {
  const bar = $('#cartbar'); const n = cartCount();
  const show = n > 0 && !layers.length && (currentView !== 'home' || innerWidth < 1021);
  bar.hidden = !show;
  if (show) { $('#cartbar-n').textContent = n; $('#cartbar-t').textContent = t('cart.title') + ' · ' + money(cartTotal()); }
}
addEventListener('resize', updateCartbar, { passive: true });

/* ---------- forms ---------- */
const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
function fld(name, label, type = 'text', opt = {}) {
  const req = opt.req !== false;
  const lab = `<span>${esc(label)}${req ? '' : ` <small>(${esc(t('f.optional'))})</small>`}</span>`;
  let input;
  if (type === 'textarea') input = `<textarea name="${name}" rows="3" maxlength="600"></textarea>`;
  else if (type === 'select') input = `<select name="${name}" ${req ? 'required' : ''}>${opt.options.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select>`;
  else input = `<input type="${type}" name="${name}" ${req ? 'required' : ''} ${opt.attrs || ''}>`;
  return `<label class="field ${opt.full ? 'full' : ''}" data-f="${name}">${lab}${input}<span class="err" aria-live="polite"></span></label>`;
}
const phoneF = () => fld('phone', t('f.phone'), 'tel', { attrs: 'inputmode="tel" autocomplete="tel" placeholder="+998 __ ___ __ __" maxlength="20"' });
const nameF = () => fld('name', t('f.name'), 'text', { attrs: 'autocomplete="name" maxlength="60"' });
const dateF = () => fld('date', t('f.date'), 'date', { attrs: `min="${today()}"` });
const timeF = () => fld('time', t('f.time'), 'time', {});
const guestsF = () => fld('guests', t('f.guests'), 'number', { attrs: 'min="1" max="300" inputmode="numeric" value="2"' });
const demoBox = () => `<div class="demo"><b>${esc(t('demo.badge'))}</b><span>${esc(t('demo.note'))}</span></div>`;

function validate(form) {
  let ok = true, first = null;
  $$('.field', form).forEach(f => {
    const el = f.querySelector('input,select,textarea'); if (!el || f.hidden) return;
    let msg = '';
    const v = el.value.trim();
    if (el.required && !v) msg = t('f.required');
    else if (el.type === 'tel' && v && v.replace(/\D/g, '').length < 9) msg = t('f.badphone');
    else if (el.type === 'date' && v && v < today()) msg = t('f.past');
    else if (el.type === 'number' && v && (+v < +(el.min || 1) || +v > +(el.max || 999))) msg = t('f.required');
    f.classList.toggle('bad', !!msg); f.querySelector('.err').textContent = msg;
    if (msg) { ok = false; first = first || el; }
  });
  if (first) first.focus();
  return ok;
}
const val = (form, n) => { const el = form.elements[n]; return el ? String(el.value).trim() : ''; };

function resultModal(title, text, extraTop = '') {
  const sms = 'sms:' + INFO.tel + '?body=' + encodeURIComponent(text);
  modal(`<div class="m-head"><h2 id="modal-title">${esc(t('res.title'))}</h2><p>${esc(title)}</p></div>
    <div class="m-body result">
      ${extraTop}
      ${demoBox()}
      <p>${esc(t('res.body'))}</p>
      <p><a class="big-phone" href="tel:${INFO.tel}">${INFO.phone}</a></p>
      <pre id="res-text">${esc(text)}</pre>
      <div class="btns">
        <a class="btn btn-green" href="tel:${INFO.tel}">${icon('phone')}${esc(t('res.call'))}</a>
        <a class="btn btn-gold" href="${esc(sms)}">${icon('sms')}${esc(t('res.sms'))}</a>
        <button type="button" class="btn btn-line" id="res-copy">${icon('copy')}${esc(t('res.copy'))}</button>
      </div>
    </div>`);
  $('#res-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text); toast(t('res.copied')); }
    catch (e) { const r = document.createRange(); r.selectNodeContents($('#res-text')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast(t('res.copyFail')); }
  });
}
function orderLines() {
  return cart.map(l => { const it = BY_ID[l.id]; return `• ${nm(it)}${l.o ? ' (' + optLabel(l.o) + ')' : ''} × ${l.qty} = ${money(priceOf(it, l.o) * l.qty)}`; });
}
function summaryHTML() {
  return `<div class="sumbox">${cart.map(l => { const it = BY_ID[l.id]; return `<div class="sumrow"><span>${esc(nm(it))}${l.o ? ' · ' + esc(optLabel(l.o)) : ''} × ${l.qty}</span><span>${money(priceOf(it, l.o) * l.qty)}</span></div>`; }).join('')}
    <div class="sumrow t"><span>${esc(t('cart.total'))}</span><span>${money(cartTotal())}</span></div></div>`;
}

function serviceModal(kind) {
  if (kind === 'book') {
    modal(`<div class="m-head"><h2 id="modal-title">${esc(t('book.title'))}</h2></div>
      <div class="m-body">${demoBox()}
        <form class="form" novalidate id="f-book">${nameF()}${phoneF()}${dateF()}${timeF()}${guestsF()}${fld('notes', t('f.notes'), 'textarea', { req: false, full: true })}
          <button class="btn btn-green full" type="submit">${icon('calendar')}${esc(t('book.submit'))}</button></form></div>`);
    $('#f-book').addEventListener('submit', e => {
      e.preventDefault(); const f = e.target; if (!validate(f)) return;
      const txt = [`FLORYA — ${t('msg.book')}`, `${t('f.name')}: ${val(f, 'name')}`, `${t('f.phone')}: ${val(f, 'phone')}`, `${t('f.date')}: ${val(f, 'date')}`, `${t('f.time')}: ${val(f, 'time')}`, `${t('f.guests')}: ${val(f, 'guests')}`]
        .concat(val(f, 'notes') ? [`${t('f.notes')}: ${val(f, 'notes')}`] : []).join('\n');
      resultModal(t('msg.book'), txt);
    });
  } else if (kind === 'order') {
    if (!cart.length) {
      modal(`<div class="m-head"><h2 id="modal-title">${esc(t('order.title'))}</h2></div><div class="m-body">${demoBox()}<div class="cart-empty">${icon('bag')}<p>${esc(t('order.emptyCart'))}</p><a class="btn btn-green" href="#menu" data-close>${esc(t('cart.browse'))}</a></div></div>`);
      return;
    }
    modal(`<div class="m-head"><h2 id="modal-title">${esc(t('order.title'))}</h2></div>
      <div class="m-body">${demoBox()}
        <form class="form" novalidate id="f-order">
          <div class="full"><p class="field" style="margin-bottom:6px">${esc(t('order.summary'))}</p>${summaryHTML()}</div>
          <div class="field full"><span>${esc(t('order.mode'))}</span><div class="seg">
            <label><input type="radio" name="mode" value="delivery" checked><span>${icon('scooter')}${esc(t('order.delivery'))}</span></label>
            <label><input type="radio" name="mode" value="pickup"><span>${icon('bag')}${esc(t('order.pickup'))}</span></label></div></div>
          ${nameF()}${phoneF()}${fld('address', t('f.address'), 'text', { full: true, attrs: 'autocomplete="street-address" maxlength="160"' })}
          <p class="full card-note" id="deliv-note">${esc(t('order.deliveryNote'))}</p>
          ${fld('notes', t('f.notes'), 'textarea', { req: false, full: true })}
          <button class="btn btn-green full" type="submit">${icon('bag')}${esc(t('order.submit'))}</button></form></div>`, true);
    const f = $('#f-order');
    const sync = () => { const d = f.elements.mode.value === 'delivery'; const a = $('[data-f=address]', f); a.hidden = !d; a.querySelector('input').required = d; $('#deliv-note').hidden = !d; };
    f.addEventListener('change', sync); sync();
    f.addEventListener('submit', e => {
      e.preventDefault(); if (!validate(f)) return;
      const d = f.elements.mode.value === 'delivery';
      const txt = [`FLORYA — ${t('msg.order')}`, `${t('order.mode')}: ${d ? t('order.delivery') : t('order.pickup')}`, `${t('f.name')}: ${val(f, 'name')}`, `${t('f.phone')}: ${val(f, 'phone')}`]
        .concat(d ? [`${t('f.address')}: ${val(f, 'address')}`] : []).concat([''], orderLines(), [`${t('cart.total')}: ${money(cartTotal())}`])
        .concat(val(f, 'notes') ? ['', `${t('f.notes')}: ${val(f, 'notes')}`] : []).join('\n');
      resultModal(t('msg.order'), txt);
    });
  } else if (kind === 'table') {
    modal(`<div class="m-head"><h2 id="modal-title">${esc(t('table.title'))}</h2><p>${esc(t('table.intro'))}</p></div>
      <div class="m-body">${demoBox()}
        <form class="form" novalidate id="f-table">${fld('table', t('table.num'), 'number', { full: true, attrs: `min="1" max="999" inputmode="numeric" value="${esc(tableNo)}"` })}
        <button class="btn btn-green full" type="submit">${icon('qr')}${esc(t('table.open'))}</button></form></div>`);
    $('#f-table').addEventListener('submit', e => {
      e.preventDefault(); const f = e.target; if (!validate(f)) return;
      setTable(val(f, 'table')); closeAll(); location.hash = 'table';
    });
  } else if (kind === 'event') {
    const types = [['birthday', t('event.birthday')], ['family', t('event.family')], ['business', t('event.business')], ['private', t('event.private')]];
    modal(`<div class="m-head"><h2 id="modal-title">${esc(t('event.title'))}</h2><p>${esc(t('event.intro'))}</p></div>
      <div class="m-body">${demoBox()}
        <form class="form" novalidate id="f-event">${nameF()}${phoneF()}${dateF()}${timeF()}${guestsF()}${fld('type', t('f.type'), 'select', { options: types })}
          ${fld('requests', t('f.requests'), 'textarea', { req: false, full: true })}
          <button class="btn btn-green full" type="submit">${icon('cheers')}${esc(t('event.submit'))}</button></form></div>`, true);
    $('#f-event').addEventListener('submit', e => {
      e.preventDefault(); const f = e.target; if (!validate(f)) return;
      const ty = types.find(x => x[0] === val(f, 'type'));
      const txt = [`FLORYA — ${t('msg.event')}`, `${t('f.type')}: ${ty ? ty[1] : ''}`, `${t('f.name')}: ${val(f, 'name')}`, `${t('f.phone')}: ${val(f, 'phone')}`, `${t('f.date')}: ${val(f, 'date')}`, `${t('f.time')}: ${val(f, 'time')}`, `${t('f.guests')}: ${val(f, 'guests')}`]
        .concat(val(f, 'requests') ? [`${t('f.requests')}: ${val(f, 'requests')}`] : []).join('\n');
      resultModal(t('msg.event'), txt);
    });
  }
}

/* ---------- table ordering ---------- */
function setTable(n) { tableNo = String(n || '').replace(/\D/g, '').slice(0, 3); store.set('florya-table', tableNo); renderTableHead(); }
function renderTableHead() {
  const inp = $('#table-num'); if (document.activeElement !== inp) inp.value = tableNo;
  $('#table-headline').textContent = tableNo ? t('table.title') + ' · ' + t('table.headline', { n: tableNo }) : t('table.title');
}
$('#table-num').addEventListener('input', e => setTable(e.target.value));
$('#waiter-btn').addEventListener('click', () => {
  modal(`<div class="m-head"><h2 id="modal-title">${esc(t('table.waiter'))}</h2>${tableNo ? `<p>${esc(t('table.headline', { n: tableNo }))}</p>` : ''}</div><div class="m-body">${demoBox()}<p>${esc(t('table.waiterMsg'))}</p></div>`);
});
function tableCheckout() {
  if (!tableNo) { location.hash = 'table'; const i = $('#table-num'); i.focus(); toast(t('table.setNum')); return; }
  const txt = [`FLORYA — ${t('msg.table')}`, t('table.headline', { n: tableNo }), ''].concat(orderLines(), [`${t('cart.total')}: ${money(cartTotal())}`]).join('\n');
  modal(`<div class="m-head"><h2 id="modal-title">${esc(t('table.summary', { n: tableNo }))}</h2></div>
    <div class="m-body result">${demoBox()}${summaryHTML()}<p>${esc(t('table.resultBody'))}</p>
      <div class="btns"><button type="button" class="btn btn-gold" id="tb-waiter">${icon('bell')}${esc(t('table.waiter'))}</button><button type="button" class="btn btn-line" data-close>${esc(t('res.close'))}</button></div>
      <pre hidden>${esc(txt)}</pre></div>`);
  $('#tb-waiter').addEventListener('click', () => $('#waiter-btn').click());
}

/* ---------- global clicks ---------- */
document.addEventListener('click', e => {
  const s = e.target.closest('[data-service]'); if (s) { serviceModal(s.dataset.service); return; }
  const a = e.target.closest('[data-add]');
  if (a) { const it = BY_ID[a.dataset.add]; if (opts(it).length > 1) productModal(it.id); else { addToCart(it.id, null); a.classList.add('added'); setTimeout(() => a.classList.remove('added'), 700); } return; }
  const v = e.target.closest('[data-item]'); if (v) { productModal(v.dataset.item); return; }
  const c = e.target.closest('[data-open-cart]'); if (c) { renderCart(); openLayer('#cart', c); }
});

/* categories carousel buttons */
const crow = $('#cats-row');
$('.cats-prev').addEventListener('click', () => crow.scrollBy({ left: -crow.clientWidth * 0.8 }));
$('.cats-next').addEventListener('click', () => crow.scrollBy({ left: crow.clientWidth * 0.8 }));
crow.addEventListener('keydown', e => { if (e.key === 'ArrowRight') crow.scrollBy({ left: 200 }); if (e.key === 'ArrowLeft') crow.scrollBy({ left: -200 }); });

/* ---------- router ---------- */
const HOME_SECTIONS = ['home', 'about', 'gallery', 'services', 'contact'];
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  let view = 'home', target = null;
  if (h === 'menu' || h.startsWith('menu-')) {
    view = 'menu'; const c = h.slice(5);
    if (c && CAT_BY_ID[c]) { menus.menu.cat = c; menus.menu.q = ''; $('#menu-search').value = ''; renderMenu('menu'); }
  } else if (h === 'table') view = 'table';
  else if (HOME_SECTIONS.includes(h)) target = h;
  const changed = view !== currentView;
  currentView = view;
  $$('.view').forEach(v => { v.hidden = v.dataset.view !== view; });
  setNav(view === 'menu' ? 'menu' : view === 'home' ? (target || 'home') : '');
  renderCart();
  if (view === 'home') {
    if (target && target !== 'home') { const el = document.getElementById(target); el && requestAnimationFrame(() => el.scrollIntoView({ behavior: changed ? 'auto' : 'smooth' })); }
    else if (changed || target === 'home') scrollTo({ top: 0, behavior: changed ? 'auto' : 'smooth' });
    observeReveal();
  } else {
    scrollTo({ top: 0, behavior: 'auto' });
    if (view === 'table' && !tableNo) setTimeout(() => $('#table-num').focus(), 50);
  }
}
function setNav(id) { $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === id)); }
addEventListener('hashchange', route);

/* scroll spy on home */
const spy = new IntersectionObserver(es => {
  if (currentView !== 'home') return;
  es.forEach(e => { if (e.isIntersecting) setNav(e.target.id); });
}, { rootMargin: '-45% 0px -50% 0px' });
HOME_SECTIONS.forEach(id => { const el = document.getElementById(id); el && spy.observe(el); });

/* reveal */
const revealObs = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
function observeReveal() { $$('.reveal:not(.in)').forEach(el => revealObs ? revealObs.observe(el) : el.classList.add('in')); }

/* header shadow */
const hdr = $('.hdr');
addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 8), { passive: true });

/* header search -> menu search */
$('[data-search]').addEventListener('click', () => setTimeout(() => $('#menu-search').focus({ preventScroll: true }), 60));

/* init */
buildHero();
$('#maps-link').href = INFO.maps;
$('#year').textContent = new Date().getFullYear();
applyLang();
route();
observeReveal();
heroPlay();
chefPlay();
requestAnimationFrame(() => document.body.classList.add('ready'));
}
