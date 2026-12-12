{
/* 文字、選項、作品集都放在 content/ 資料夾（可用 Pages CMS 後台編輯） */
const photoCakeSVG = `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" class="wiggle"><rect width="200" height="200" fill="#f7ebe6"/><ellipse cx="100" cy="168" rx="80" ry="10" fill="#e8d6cf"/><rect x="34" y="100" width="132" height="64" rx="16" fill="#ddd2ee" stroke="#3a2a2e" stroke-width="3"/><ellipse cx="100" cy="102" rx="66" ry="18" fill="#ece4f6" stroke="#3a2a2e" stroke-width="3"/><g fill="#fff"><circle cx="60" cy="138" r="4"/><circle cx="80" cy="140" r="4"/><circle cx="100" cy="141" r="4"/><circle cx="120" cy="140" r="4"/><circle cx="140" cy="138" r="4"/></g><line x1="100" y1="96" x2="100" y2="80" stroke="#3a2a2e" stroke-width="3"/><rect x="78" y="36" width="44" height="46" rx="5" fill="#fff" stroke="#3a2a2e" stroke-width="3"/><circle cx="100" cy="52" r="7" fill="#f1a98c"/><path d="M86 74c2-10 26-10 28 0z" fill="#b8a6dc"/></svg>`;
const colorCake = (top, body) => `<svg viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" class="wiggle"><rect width="200" height="170" fill="#fff"/><ellipse cx="100" cy="140" rx="88" ry="12" fill="#eadbd4"/><rect x="28" y="62" width="144" height="74" rx="16" fill="${body}" stroke="#3a2a2e" stroke-width="3"/><ellipse cx="100" cy="64" rx="72" ry="22" fill="${top}" stroke="#3a2a2e" stroke-width="3"/>${[78,100,122].map(x=>`<circle cx="${x}" cy="62" r="6" fill="${body}" stroke="#3a2a2e" stroke-width="2"/>`).join('')}${[56,78,100,122,144].map(x=>`<circle cx="${x}" cy="106" r="4.5" fill="${top}"/>`).join('')}</svg>`;
const safeColor = c => /^(#[0-9a-f]{3,8}|[a-z]{3,20})$/i.test(String(c || '').trim()) ? String(c).trim() : '#eee';
const imgPath = p => String(p || '').replace(/^\/+/, '');

let SITE = {}, OPTS = {}, GALLERY = [];
const tx = k => { const v = SITE[k]; return v ? (v[lang] || v.zh || '') : ''; };
const ttl = o => (lang === 'en' && o.en) ? o.en : o.zh;
const sub = o => (lang === 'en' && o.enSub) ? o.enSub : (o.zhSub || '');

/* ---------- 狀態 ---------- */
let lang = 'zh';
try { lang = localStorage.getItem('ydt-lang') || 'zh'; } catch(e) {}
const state = { who:[], shape:[], shapeExtra:[], base:[], flavor:[], filling:[], fruit:[], size:[], color:[], diet:[], allergen:[], colorLeave:false };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function renderGroups(){
  document.querySelectorAll('[data-group]').forEach(box => {
    const g = box.dataset.group, sb = box.dataset.sub, list = (OPTS[g] || []).filter(o => !sb || (sb === 'season') === !!o.season);
    box.innerHTML = list.map(o => {
      const t = ttl(o), s = sub(o), id = esc(o.id), on = state[g].includes(o.id);
      if (g === 'who') return `<button type="button" class="opt who" data-id="${id}" aria-pressed="${on}"><em aria-hidden="true">${esc(o.orn || '')}</em><b>${esc(t)}</b><span>${esc(s)}</span></button>`;
      if (g === 'shape') return `<button type="button" class="opt card" data-id="${id}" aria-pressed="${on}"><div class="pic">${o.image ? `<img src="${esc(imgPath(o.image))}" alt="" loading="lazy">` : photoCakeSVG}</div><b>${esc(t)}</b><span>${esc(s)}</span></button>`;
      if (g === 'color') return `<button type="button" class="opt card" data-id="${id}" aria-pressed="${on}"><div class="pic">${colorCake(safeColor(o.second), safeColor(o.main))}</div><b>${esc(t)}</b><div class="dots">${[o.main, o.second].map(c=>`<i style="background:${safeColor(c)}"></i>`).join('')}</div><span>${esc(s)}</span></button>`;
      if (g === 'flavor') return `<button type="button" class="chip fruit" data-id="${id}" aria-pressed="${on}"><i style="--c:${safeColor(o.color)}"></i>${esc(t)}</button>`;
      if (g === 'fruit') { const tag = lang === 'en' ? o.enTag : o.zhTag; return `<button type="button" class="chip fruit" data-id="${id}" aria-pressed="${on}"><i style="--c:${safeColor(o.color)}"></i>${esc(t)}${tag ? `<small>${esc(tag)}</small>` : ''}</button>`; }
      if (g === 'size') return `<button type="button" class="opt size" data-id="${id}" aria-pressed="${on}"><b>${esc(t)}</b><span>${esc(s)}</span></button>`;
      return `<button type="button" class="chip" data-id="${id}" aria-pressed="${on}">${esc(t)}</button>`;
    }).join('');
  });
  updateFillLock();
  $('#fPick').innerHTML = `<option value="">${esc(tx('pickPh'))}</option>` + (OPTS.pick || []).map(o => `<option value="${esc(o.id)}">${esc(ttl(o))}</option>`).join('');
  $('#fPick').value = pickVal;
}
let pickVal = '';

function updateFillLock(){
  const full = state.filling.length >= 2;
  document.querySelectorAll('[data-group=filling] .chip').forEach(c => { c.disabled = full && c.getAttribute('aria-pressed') !== 'true'; });
  const chiffon = state.base.includes('chiffon') || state.base.length === 0;
  $('#fillPanel').classList.toggle('off', !chiffon);
  const isChiffon = state.base.includes('chiffon');
  $('#flavorBox').classList.toggle('open', isChiffon);
  $('#flavorBox').inert = !isChiffon;
  const showFruit = state.filling.includes('fruit') && state.base.includes('chiffon');
  $('#fruitBox').classList.toggle('open', showFruit);
  $('#fruitBox').inert = !showFruit;
  const notes = state.fruit.map(id => find('fruit', id)).map(o => lang === 'en' ? (o.enNote || o.zhNote) : o.zhNote).filter(Boolean);
  $('#fruitWarn').textContent = showFruit ? notes.join(' ') : '';
}

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-group] [data-id]');
  if (!btn) return;
  const box = btn.closest('[data-group]'), g = box.dataset.group, id = btn.dataset.id;
  const arr = state[g], i = arr.indexOf(id);
  if (box.dataset.type === 'single') { state[g] = i > -1 ? [] : [id]; }
  else if (i > -1) arr.splice(i, 1);
  else {
    const max = +box.dataset.max || 99;
    if (arr.length >= max) { toast(tx('max2')); return; }
    arr.push(id);
  }
  if (g === 'color' && state.color.length) { state.colorLeave = false; $('#colorLeave').setAttribute('aria-pressed', 'false'); }
  box.querySelectorAll('[data-id]').forEach(b => b.setAttribute('aria-pressed', state[g].includes(b.dataset.id)));
  updateFillLock();
  buildSummary(true);
  sparkle(btn);
});

$('#colorLeave').addEventListener('click', e => {
  state.colorLeave = !state.colorLeave;
  e.currentTarget.setAttribute('aria-pressed', state.colorLeave);
  if (state.colorLeave) { state.color = []; document.querySelectorAll('[data-group=color] [data-id]').forEach(b => b.setAttribute('aria-pressed', 'false')); }
  buildSummary(true);
});
['#colorCustom','#allerDetail','#fDate','#fBudget'].forEach(s => $(s).addEventListener('input', () => buildSummary(false)));
$('#fPick').addEventListener('change', e => { pickVal = e.target.value; buildSummary(true); });

/* ---------- 詢價格式 ---------- */
const find = (g, id) => (OPTS[g] || []).find(o => o.id === id) || {zh:id};
const label = (g, ids) => ids.map(id => { const o = find(g, id), t = ttl(o), su = sub(o); return su ? (lang === 'zh' ? `${t}（${su}）` : `${t} (${su})`) : t; }).join(tx('sep'));
const name = (g, ids) => ids.map(id => ttl(find(g, id))).join(tx('sep'));

function buildSummary(flash){
  const L = ['sumWho','sumShape','sumBase','sumFill','sumDiet','sumAller','sumSize','sumColor','sumDate','sumBudget','sumPick','sumFlavor'].map(tx), t = {sep:tx('sep'), leave:tx('leave'), yuan:tx('yuan'), hello:tx('hello')};
  const shape = [name('shape', state.shape), name('shapeExtra', state.shapeExtra)].filter(Boolean).join(t.sep);
  const colors = [state.colorLeave ? t.leave : label('color', state.color), $('#colorCustom').value.trim()].filter(Boolean).join(t.sep);
  const allergy = [name('allergen', state.allergen), $('#allerDetail').value.trim()].filter(Boolean).join(t.sep);
  const budget = $('#fBudget').value.trim();
  const rows = [
    [L[0], label('who', state.who)],
    [L[1], shape],
    [L[2], name('base', state.base)],
    ...(state.base.includes('chiffon') ? [[L[11], name('flavor', state.flavor)]] : []),
    [L[3], state.base.length && !state.base.includes('chiffon') ? '' : state.filling.map(id => { const n = name('filling', [id]); return id === 'fruit' && state.fruit.length && state.base.includes('chiffon') ? (lang === 'zh' ? `${n}（${name('fruit', state.fruit)}）` : `${n} (${name('fruit', state.fruit)})`) : n; }).join(tx('sep'))],
    [L[4], name('diet', state.diet)],
    [L[5], allergy],
    [L[6], label('size', state.size)],
    [L[7], colors],
    [L[8], $('#fDate').value],
    [L[9], budget ? budget + t.yuan : ''],
    [L[10], pickVal ? name('pick', [pickVal]) : '']
  ];
  const colon = lang === 'zh' ? '：' : ': ';
  $('#summary').value = t.hello + '\n' + rows.map(([k, v]) => k + colon + v).join('\n');
  if (flash) { const s = $('#summary'); s.classList.remove('flash'); void s.offsetWidth; s.classList.add('flash'); }
}

$('#copyBtn').addEventListener('click', async () => {
  const text = $('#summary').value;
  try { await navigator.clipboard.writeText(text); toast(tx('copied')); }
  catch (e) {
    const s = $('#summary'); s.removeAttribute('readonly'); s.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    s.setAttribute('readonly', ''); toast(ok ? tx('copied') : tx('copyFail'));
  }
});

let tt;
function toast(msg){ const el = $('#toast'); el.textContent = msg; clearTimeout(tt); tt = setTimeout(() => el.textContent = '', 3500); }

/* ---------- 語言切換 ---------- */
function applyLang(){
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = tx(el.dataset.i18n); if (v) el.textContent = v; });
  document.querySelectorAll('[data-lines]').forEach(el => { const v = tx(el.dataset.lines); if (v) el.innerHTML = v.split(/\s*[｜|]\s*/).filter(Boolean).map(x => `<span>${esc(x)}</span>`).join(''); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = tx(el.dataset.i18nPh));
  document.querySelectorAll('[data-i18n-alt]').forEach(el => el.alt = tx(el.dataset.i18nAlt));
  $('#langBtn').textContent = lang === 'zh' ? 'EN' : '中文';
  document.title = lang === 'zh' ? '憶點甜 Low-sugar desserts shop｜設計我的蛋糕' : 'Yi Dian Tian · Low-sugar desserts shop | Design my cake';
  if (SITE.heroImage) $('#heroImg').src = imgPath(SITE.heroImage);
  renderGroups(); renderGallery(); buildSummary(false);
}
$('#langBtn').addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('ydt-lang', lang); } catch(e) {}
  document.body.classList.remove('lang-fade'); void document.body.offsetWidth; document.body.classList.add('lang-fade');
  applyLang();
});

/* ---------- 作品集 ---------- */
function renderGallery(){
  $('#track').innerHTML = GALLERY.map((g, i) => `<button type="button" class="tile" data-i="${i}"><img src="${esc(imgPath(g.image))}" alt="${esc(ttl(g))}" loading="lazy"><span>${esc(ttl(g))}</span></button>`).join('');
}
const track = $('#track');
const step = () => (track.querySelector('.tile')?.offsetWidth || 280) + 18;
$('#gPrev').addEventListener('click', () => track.scrollBy({left:-step(), behavior:'smooth'}));
$('#gNext').addEventListener('click', () => track.scrollBy({left:step(), behavior:'smooth'}));
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); track.scrollBy({left:step(), behavior:'smooth'}); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); track.scrollBy({left:-step(), behavior:'smooth'}); }
});
track.addEventListener('click', e => {
  const tile = e.target.closest('.tile'); if (!tile) return;
  const g = GALLERY[+tile.dataset.i];
  $('#lbImg').src = imgPath(g.image); $('#lbImg').alt = ttl(g); $('#lbCap').textContent = ttl(g);
  $('#lightbox').hidden = false; $('#lbClose').focus();
});
const closeLb = () => { $('#lightbox').hidden = true; };
$('#lbClose').addEventListener('click', closeLb);
$('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

/* ---------- 小動畫 ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

if (!reduce) {
  const colors = ['#f4a7b1','#fde08c','#a7c2a3','#9ccdf0','#d9b8e8','#8e3b58'];
  $('.sprinkles').innerHTML = Array.from({length:22}, (_, i) => `<i style="left:${(i*4.7+Math.random()*4)%100}%;background:${colors[i%colors.length]};animation-duration:${9+Math.random()*9}s;animation-delay:-${Math.random()*15}s"></i>`).join('');
}
function sparkle(el){
  if (reduce) return;
  const r = el.getBoundingClientRect();
  for (let k = 0; k < 6; k++) {
    const s = document.createElement('i');
    const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 30;
    s.style.cssText = `position:fixed;z-index:60;left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;width:7px;height:7px;border-radius:50%;pointer-events:none;background:${['#8e3b58','#f4a7b1','#fde08c'][k%3]};transition:transform .6s cubic-bezier(.2,.8,.2,1),opacity .6s`;
    document.body.appendChild(s);
    requestAnimationFrame(() => { s.style.transform = `translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.3)`; s.style.opacity = '0'; });
    setTimeout(() => s.remove(), 650);
  }
}

$('#yr').textContent = new Date().getFullYear();
const load = f => fetch('content/' + f, {cache:'no-cache'}).then(r => { if (!r.ok) throw new Error(f); return r.json(); });
Promise.all([load('site.json'), load('options.json'), load('gallery.json')])
  .then(([a, b, c]) => { SITE = a || {}; OPTS = b || {}; GALLERY = Array.isArray(c) ? c : []; applyLang(); })
  .catch(err => { console.error('內容載入失敗', err); applyLang(); });
}
