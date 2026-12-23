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

/* ---------- 首頁照片輪播：先放預設照片，之後隨機換作品集的照片 ---------- */
const HERO_MS = 5000;
const heroPics = [...document.querySelectorAll('.hero-photo img')];
let heroNow = null, heroBag = [], heroTimer = 0, heroSeen = true, heroBusy = false;
function heroLabel(){
  const cap = tx('heroCap');
  if (!cap) return;
  const pic = heroPics.find(p => p.classList.contains('on'));
  // 說明文字沿用「憶點甜實拍作品・」這段開頭，後面換成蛋糕名稱
  const lead = (cap.match(/^.*?\s*[・·]\s*/) || [''])[0];
  $('#heroCap').textContent = heroNow ? lead + ttl(heroNow) : cap;
  pic.alt = heroNow ? ttl(heroNow) : tx('cap0');
}
function heroStart(){
  if (!heroNow && SITE.heroImage && !heroPics[0].src.endsWith(imgPath(SITE.heroImage)) && heroPics[0].classList.contains('on')) heroPics[0].src = imgPath(SITE.heroImage);
  heroQueue();
}
function heroQueue(){
  clearTimeout(heroTimer);
  if (reduce || heroBusy || !heroSeen || document.hidden || GALLERY.length < 2) return;
  heroTimer = setTimeout(heroNext, HERO_MS);
}
async function heroNext(){
  const showing = heroNow ? heroNow.image : SITE.heroImage;
  if (!heroBag.length) heroBag = GALLERY.filter(g => g.image && g.image !== showing).map(g => [Math.random(), g]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const next = heroBag.pop();
  if (!next) return;
  const from = heroPics.find(p => p.classList.contains('on')), to = heroPics.find(p => p !== from);
  heroBusy = true;
  try {
    to.src = imgPath(next.image);
    await to.decode();
    heroNow = next;
    to.classList.add('on'); to.removeAttribute('aria-hidden');
    from.classList.remove('on'); from.setAttribute('aria-hidden', 'true'); from.alt = '';
    $('#heroCap').classList.add('swap');
    setTimeout(() => { heroLabel(); $('#heroCap').classList.remove('swap'); }, 500);
  } catch (e) { /* 這張載入失敗就跳過，等下一張 */ }
  heroBusy = false;
  heroQueue();
}
document.addEventListener('visibilitychange', heroQueue);

/* ---------- 大標題：拆成一個一個字 ---------- */
function heroTitle(){
  const h = $('#heroTitle'), text = tx('heroTitle') || h.textContent;
  if (h.dataset.text === text) return;
  h.dataset.text = text;
  let i = 0;
  const chars = w => [...w].map(c => `<span class="c" style="--i:${i++}">${esc(c)}</span>`).join('');
  h.innerHTML = `<span class="sr">${esc(text)}</span><span aria-hidden="true">${text.split(/\s+/).map(w => /^[\x21-\x7e]+$/.test(w) ? `<span class="w">${chars(w)}</span>` : chars(w)).join(' ')}</span>`;
}

/* ---------- 跟著選項變化的小蛋糕 ---------- */
const INK = 'stroke="#3a2a2e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const FILL_COLORS = {fruit:'#e2474f', pudding:'#f6cf5b', taro:'#b79bd6', caramel:'#c98a3b', oreo:'#4a4040'};
const CAKE_SIZE = {4:.7, 6:.8, 8:.9, 10:1, 12:1.1};
const TOPPER = {
  baby:`<circle cx="132" cy="44" r="13" fill="#fde08c" ${INK}/><path d="M132 57v36" ${INK}/><path d="M127 43h.1M137 43h.1M128 49q4 4 8 0" fill="none" ${INK}/>`,
  kids:`<path d="M132 60q-6 16 0 34" fill="none" ${INK}/><ellipse cx="132" cy="42" rx="14" ry="17" fill="#9ccdf0" ${INK}/><path d="M126 35q2-5 6-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  love:`<path d="M132 58v36" ${INK}/><path d="M132 60c-26-16-16-34-6-32q5 1 6 7q1-6 6-7c10-2 20 16-6 32z" fill="#e2566f" ${INK}/>`,
  elder:`<path d="M132 60v34" ${INK}/><path d="M132 26c18 8 20 34 0 36c-20-2-18-28 0-36z" fill="#f7a9a0" ${INK}/><path d="M132 34q-5 12 0 24" fill="none" ${INK}/>`
};
const FIGURE = {
  photo:`<path d="M72 74v18" ${INK}/><rect x="54" y="38" width="36" height="38" rx="4" fill="#fff" ${INK}/><circle cx="72" cy="52" r="6" fill="#f1a98c"/><path d="M61 70c2-12 20-12 22 0z" fill="#b8a6dc"/>`,
  '3d':`<circle cx="60" cy="54" r="6" fill="#d9a873" ${INK}/><circle cx="82" cy="54" r="6" fill="#d9a873" ${INK}/><ellipse cx="71" cy="86" rx="14" ry="13" fill="#d9a873" ${INK}/><circle cx="71" cy="64" r="15" fill="#d9a873" ${INK}/><path d="M66 62h.1M76 62h.1" ${INK}/><ellipse cx="71" cy="70" rx="5" ry="3.5" fill="#fff"/>`
};
const FRUIT_SPOTS = [[52,92],[146,92],[62,103],[138,103],[84,88],[116,88],[47,100],[153,100]];
const myCake = $('#myCake');
myCake.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="176" rx="74" ry="12" fill="#eadbd4"/><g class="size"><g class="body">
<path d="M40 98v62q0 14 60 14t60-14V98z" data-c="side" ${INK}/>
<path data-c="top" d="M40 98v18q6 12 12 0q4-6 8 4q5 12 11 0L100 98l29 22q6 12 11 0q4-10 8-4q6 12 12 0V98z"/>
<ellipse cx="100" cy="98" rx="60" ry="16" data-c="top" ${INK}/>
<path d="M100 157l-28 15q28 4 56 0z" fill="#eadbd4"/>
<path data-c="sponge" d="M100 98L72 112v60l28-15zM100 98l28 14v60l-28-15z" ${INK}/>
<g class="lines"></g><g class="figure"></g><g class="topper"></g>
<g><rect x="96" y="62" width="8" height="32" rx="3" fill="#fff" ${INK}/><path class="flame" d="M100 42q9 10 0 17q-9-7 0-17z" fill="#f9b233"/></g>
<g class="fruits-on"></g></g></g></svg>`;
const setPart = (sel, html) => { const el = myCake.querySelector(sel); if (el.dataset.now !== html) { el.dataset.now = html; el.innerHTML = html; } };
function drawCake(wobble){
  const one = g => state[g][0], base = one('base'), color = one('color') && find('color', one('color'));
  const flavor = base === 'chiffon' && one('flavor') && find('flavor', one('flavor'));
  const paint = {
    side: base === 'basque' ? '#e8b56d' : color ? safeColor(color.main) : '#fff6ea',
    top: base === 'basque' ? '#8a5230' : color ? safeColor(color.second) : '#f8cdd4',
    sponge: base === 'basque' ? '#fbe6b0' : flavor ? safeColor(flavor.color) : '#f8e3b0'
  };
  myCake.querySelectorAll('[data-c]').forEach(el => { el.style.fill = paint[el.dataset.c]; });
  // 切面：千層畫很多層，巴斯克沒有夾層，其他畫兩層夾餡
  const cut = (y, c, w) => `<path d="M74 ${y + 13}L100 ${y}L126 ${y + 13}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const fills = !base || base === 'chiffon' ? state.filling.map(id => FILL_COLORS[id] || '#fffaf0') : [];
  setPart('.lines', base === 'basque' ? '' : base === 'crepe' ? [106,113,120,127,134,141,148].map(y => cut(y, '#d9a55c', 2)).join('') : cut(118, fills[0] || '#fffaf0', 7) + cut(138, fills[1] || fills[0] || '#fffaf0', 7));
  const drop = html => html ? `<g class="drop">${html}</g>` : '';
  setPart('.topper', drop(TOPPER[one('who')]));
  setPart('.figure', drop(FIGURE[one('shape')]));
  const picked = base === 'chiffon' && state.filling.includes('fruit') ? state.fruit.map(id => safeColor(find('fruit', id).color)) : [];
  const fruits = picked.length ? picked : one('shape') === 'fruit' ? ['#e2474f','#4f5fa8','#a7c46a','#f29b38'] : [];
  setPart('.fruits-on', fruits.length ? FRUIT_SPOTS.map(([x, y], i) => `<g class="drop" style="--i:${i}"><circle cx="${x}" cy="${y}" r="7.5" fill="${fruits[i % fruits.length]}" stroke="#3a2a2e" stroke-width="2.5"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2" fill="#fff" opacity=".8"/></g>`).join('') : '');
  myCake.style.setProperty('--s', CAKE_SIZE[one('size')] || .9);
  if (wobble) { myCake.classList.remove('wob'); void myCake.offsetWidth; myCake.classList.add('wob'); }
}
new IntersectionObserver(([en]) => { myCake.classList.toggle('show', en.isIntersecting); myCake.tabIndex = en.isIntersecting ? 0 : -1; }, {rootMargin:'-45% 0px -45% 0px'}).observe($('#design'));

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
  drawCake(flash);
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
  document.querySelectorAll('[data-i18n-label]').forEach(el => el.setAttribute('aria-label', tx(el.dataset.i18nLabel)));
  $('#langBtn').textContent = lang === 'zh' ? 'EN' : '中文';
  document.title = lang === 'zh' ? '憶點甜 Low-sugar desserts shop｜設計我的蛋糕' : 'Yi Dian Tian · Low-sugar desserts shop | Design my cake';
  $('#myCake').setAttribute('aria-label', tx('myCake') || $('#myCake').getAttribute('aria-label'));
  heroTitle(); heroLabel(); heroStart();
  renderGroups(); renderGallery(); buildSummary(false);
}
$('#langBtn').addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('ydt-lang', lang); } catch(e) {}
  document.body.classList.remove('lang-fade'); void document.body.offsetWidth; document.body.classList.add('lang-fade');
  applyLang();
});

/* ---------- 作品集：照片由右往左慢慢展示，點了會翻轉飛出來 ---------- */
const track = $('#track'), row = $('#row'), view = $('#cakeView');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover)').matches;   // 手機點過後 :hover 會殘留，不能當作滑鼠停留
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pad2 = n => String(n).padStart(2, '0');
const DRIFT = 38;           // 自動展示的速度（每秒幾像素）
const REST = 1500;          // 手動滑動後，停多久再繼續（毫秒）

const ratios = {};          // 每張照片的寬高比，載入後才知道
let pos = 0, pace = 0, lastT = 0, restUntil = 0, glide = null;
let hovering = false, touching = false, onScreen = false, paused = false, tabbing = false;

const tiles = i => [...row.querySelectorAll(`.tile[data-i="${i}"]`)];
const loopW = () => { const t = tiles(0); return t.length > 1 ? t[1].offsetLeft - t[0].offsetLeft : 0; };
const setPos = p => {
  const w = loopW();
  if (w) { while (p >= w * 2) { p -= w; if (glide) { glide.from -= w; glide.to -= w; } } while (p < w * .5) { p += w; if (glide) { glide.from += w; glide.to += w; } } }
  pos = p; track.scrollLeft = Math.floor(p);
  row.style.transform = `translate3d(${(Math.floor(p) - p).toFixed(3)}px,0,0)`;
};

/* 照片排三輪，才能無限循環；只有中間那輪給鍵盤和螢幕閱讀器使用 */
function renderGallery(){
  const first = !row.children.length;
  row.innerHTML = [0, 1, 2].map(k => GALLERY.map((g, i) => `<button type="button" class="tile" data-i="${i}"${k === 1 ? '' : ' tabindex="-1" aria-hidden="true"'}><span class="pic" style="--ar:${ratios[g.image] || .8}"><img src="${esc(imgPath(g.image))}" alt="" loading="lazy" draggable="false"></span><span class="cap">${esc(ttl(g))}</span></button>`).join('')).join('');
  if (!GALLERY.length) return;
  setPos(first ? loopW() : pos);
  if (view.open) fillView();
}
/* 照片載入後依原圖比例顯示，不裁切；同時修正位置，畫面不會跳 */
row.addEventListener('load', e => {
  const im = e.target, tile = im.closest('.tile'), g = tile && GALLERY[+tile.dataset.i];
  if (!g || !im.naturalWidth || ratios[g.image]) return;
  const mark = [...row.children].find(t => t.offsetLeft + t.offsetWidth > pos), before = mark ? mark.offsetLeft : 0;
  ratios[g.image] = im.naturalWidth / im.naturalHeight;
  tiles(tile.dataset.i).forEach(t => t.querySelector('.pic').style.setProperty('--ar', ratios[g.image]));
  const shift = mark ? mark.offsetLeft - before : 0;
  if (shift) { if (glide) { glide.from += shift; glide.to += shift; } if (drag) drag.left += shift; setPos(pos + shift); }
}, true);

const ease = t => 1 - Math.pow(1 - t, 3);
function frame(t){
  const dt = clamp((t - lastT) / 1000, 0, .05); lastT = t;
  if (onScreen && !view.open && GALLERY.length) {
    if (!drag && Math.abs(track.scrollLeft - Math.floor(pos)) > 1.5) {   // 使用者自己在滑
      pos = track.scrollLeft; glide = null; pace = 0; restUntil = t + REST;
    }
    if (glide) {
      const k = clamp((t - glide.t) / 650, 0, 1), g = glide;
      setPos(g.from + (g.to - g.from) * ease(k));
      if (k === 1) { glide = null; restUntil = t + REST; }
    } else if (!touching && !drag) {
      const go = !calm && !paused && !hovering && t > restUntil && !(tabbing && track.contains(document.activeElement));
      pace += ((go ? DRIFT : 0) - pace) * Math.min(1, dt * 4);
      if (pace > .5) setPos(pos + pace * dt);
    }
  }
  if (onScreen) requestAnimationFrame(frame);
}
new IntersectionObserver(es => {
  const on = es[es.length - 1].isIntersecting;
  if (on) track.classList.add('in');
  if (on && !onScreen) { onScreen = true; lastT = performance.now(); requestAnimationFrame(frame); }
  onScreen = on;
}, {threshold:.05}).observe(track);

function nudge(dir){
  const from = glide ? glide.to : pos, edge = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
  const xs = [...row.children].map(t => t.offsetLeft - edge);
  const to = dir > 0 ? xs.find(x => x > from + 4) : xs.filter(x => x < from - 4).pop();
  if (to == null) return;
  if (calm) return setPos(to);
  glide = {from:pos, to, t:performance.now()}; pace = 0;
}
$('#gPrev').addEventListener('click', () => nudge(-1));
$('#gNext').addEventListener('click', () => nudge(1));
$('#gPause').hidden = calm;
$('#gPause').addEventListener('click', e => { paused = !paused; restUntil = 0; e.currentTarget.setAttribute('aria-pressed', paused); });
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); nudge(e.key === 'ArrowRight' ? 1 : -1); }
});
/* 用 Tab 鍵逐張看的時候先停住 */
addEventListener('keydown', e => { if (e.key === 'Tab') tabbing = true; }, true);
addEventListener('pointerdown', () => { tabbing = false; }, true);
track.addEventListener('pointerenter', e => { if (canHover && e.pointerType === 'mouse') hovering = true; });
track.addEventListener('pointerleave', () => { hovering = false; });
track.addEventListener('touchstart', () => { touching = true; glide = null; pace = 0; }, {passive:true});
['touchend', 'touchcancel'].forEach(n => track.addEventListener(n, () => { touching = false; restUntil = performance.now() + REST; }, {passive:true}));

/* 滑鼠拖曳（手機用原生滑動） */
let drag = null, dragged = false;
track.addEventListener('pointerdown', e => {
  dragged = false;
  if (e.pointerType !== 'mouse' || e.button) return;
  glide = null; drag = {x:e.clientX, left:pos, last:e.clientX, t:e.timeStamp, v:0};
});
addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 6) { dragged = true; track.classList.add('drag'); }
  if (!dragged) return;
  drag.v = drag.v * .6 + (e.clientX - drag.last) / Math.max(1, e.timeStamp - drag.t) * 400;
  drag.last = e.clientX; drag.t = e.timeStamp;
  const want = drag.left - dx; setPos(want); drag.left += pos - want;
});
const endDrag = () => {
  if (!drag) return;
  const v = drag.v; drag = null; track.classList.remove('drag');
  if (dragged && !calm) glide = {from:pos, to:pos - clamp(v, -1800, 1800) * .25, t:performance.now()};
};
addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
track.addEventListener('click', e => {
  const tile = e.target.closest('.tile');
  if (dragged) { dragged = false; return; }
  if (tile) openView(+tile.dataset.i, tile);
});

/* ---------- 翻轉出來的大圖 ---------- */
const fly = $('#cvFly'), swing = $('#cvSwing'), card = $('#cvCard'), info = $('#cvInfo'), tag = $('#cvTag');
let cur = 0, home = null, closing = false, swapT, spinOn = false, spinT = 0;
const spin = {a:0, v:0, to:0, z:0, zv:0, held:false};

function fillView(){
  const g = GALLERY[cur]; if (!g) return;
  const im = $('#cvImg'), thumb = home.querySelector('img');
  const ratio = el => { if (el.naturalWidth) card.style.setProperty('--ar', el.naturalWidth / el.naturalHeight); };
  im.onload = () => ratio(im);
  if (im.getAttribute('src') !== imgPath(g.image)) im.src = imgPath(g.image);
  ratio(thumb);
  im.alt = ttl(g);
  $('#cvName').textContent = $('#cvBackName').textContent = ttl(g);
  $('#cvCount').textContent = `${pad2(cur + 1)} / ${pad2(GALLERY.length)}`;
  tag.textContent = pad2(cur + 1);
  $('#cvPrev').disabled = cur === 0; $('#cvNext').disabled = cur === GALLERY.length - 1;
}
function paint(){
  card.style.transform = `perspective(1400px) rotateY(${spin.a.toFixed(2)}deg)`;
  swing.style.transform = `rotate(${spin.z.toFixed(2)}deg)`;
  tag.style.transform = `rotate(${(8 - spin.z * 1.8 - spin.zv * .06).toFixed(2)}deg)`;
}
function spinWake(){
  if (calm) { spin.a = spin.to; spin.z = 0; paint(); return; }
  if (!spinOn) { spinOn = true; spinT = performance.now(); requestAnimationFrame(spinFrame); }
}
function spinFrame(t){
  const dt = clamp((t - spinT) / 1000, .001, .034); spinT = t;
  if (!spin.held) { spin.v += ((spin.to - spin.a) * 34 - spin.v * 8.4) * dt; spin.a += spin.v * dt; }
  spin.zv += (-spin.z * 60 - spin.zv * 3.4) * dt; spin.z += spin.zv * dt;
  paint();
  if (spin.held || Math.abs(spin.v) > .3 || Math.abs(spin.to - spin.a) > .1 || Math.abs(spin.zv) > .2 || Math.abs(spin.z) > .05) requestAnimationFrame(spinFrame);
  else spinOn = false;
}
/* 這張照片在展示列上的位置：取離畫面中央最近的那一份 */
function nearest(i){
  const mid = pos + track.clientWidth / 2;
  return tiles(i).sort((a, b) => Math.abs(a.offsetLeft + a.offsetWidth / 2 - mid) - Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid))[0];
}
const hideTile = i => row.querySelectorAll('.tile').forEach(t => t.classList.toggle('gone', +t.dataset.i === i));
/* 從展示列上那張照片的位置，算出大圖的起點 */
function fromTile(){
  const a = home.querySelector('.pic').getBoundingClientRect(), s = fly.getBoundingClientRect();
  return `translate(${a.left + a.width / 2 - s.left - s.width / 2}px,${a.top + a.height / 2 - s.top - s.height / 2}px) scale(${a.height / card.offsetHeight})`;
}
function openView(i, tile){
  if (view.open || !GALLERY[i]) return;
  cur = i; home = tile || nearest(i); closing = false; glide = null; pace = 0;
  fillView();
  view.classList.remove('closing');
  view.showModal();
  document.documentElement.style.overflow = 'hidden';
  $('#cvClose').focus({preventScroll:true});
  spin.a = 0; spin.v = 0; spin.to = calm ? 0 : 360; spin.z = 0; spin.zv = 70;
  fly.getAnimations().forEach(a => a.cancel());
  if (!calm) {
    const from = fromTile();
    fly.animate([{transform:from}, {transform:'none'}], {duration:850, easing:'cubic-bezier(.2,.85,.25,1)'});
    info.classList.add('off'); setTimeout(() => info.classList.remove('off'), 380);
  }
  hideTile(i);
  paint(); spinWake();
}
function closeView(){
  if (!view.open || closing) return;
  closing = true; clearTimeout(swapT);
  const done = () => {
    view.close(); view.classList.remove('closing'); info.classList.remove('off');
    document.documentElement.style.overflow = '';
    hideTile(-1);
    fly.getAnimations().forEach(a => a.cancel());
    hovering = canHover && track.matches(':hover'); restUntil = performance.now() + REST;
    (tiles(cur)[1] || home).focus({preventScroll:true});
  };
  home = nearest(cur);
  const l = home.offsetLeft - pos;
  if (l < 0 || l + home.offsetWidth > track.clientWidth) { setPos(home.offsetLeft - (track.clientWidth - home.offsetWidth) / 2); home = nearest(cur); }
  if (calm) return done();
  spin.to = Math.round(spin.a / 360) * 360 - 360;
  info.classList.add('off'); view.classList.add('closing');
  const a = fly.animate([{transform:'none', opacity:1}, {transform:fromTile(), opacity:1}], {duration:620, easing:'cubic-bezier(.5,0,.2,1)', fill:'forwards'});
  a.onfinish = done;
}
function stepView(dir){
  const n = cur + dir; if (closing || n < 0 || n >= GALLERY.length) return;
  cur = n; home = nearest(n); hideTile(n);
  clearTimeout(swapT);
  if (calm) { spin.a = spin.to = 0; fillView(); paint(); return; }
  info.classList.add('off');
  fly.getAnimations().forEach(a => a.cancel());
  spin.zv = dir * 90; spinWake();
  const off = -dir * (innerWidth * .6);
  fly.animate([{transform:'none', opacity:1}, {transform:`translateX(${off}px)`, opacity:0}], {duration:240, easing:'cubic-bezier(.5,0,.9,.5)', fill:'forwards'});
  swapT = setTimeout(() => {
    fly.getAnimations().forEach(a => a.cancel());
    fillView();
    spin.a = dir * 200; spin.v = 0; spin.to = 0; spin.z = -dir * 12; spin.zv = 0;
    paint(); spinWake();
    fly.animate([{transform:`translateX(${-off}px)`, opacity:0}, {transform:'none', opacity:1}], {duration:650, easing:'cubic-bezier(.2,.85,.25,1)'});
    info.classList.remove('off');
  }, 240);
}
$('#cvPrev').addEventListener('click', () => stepView(-1));
$('#cvNext').addEventListener('click', () => stepView(1));
$('#cvClose').addEventListener('click', closeView);
view.addEventListener('cancel', e => { e.preventDefault(); closeView(); });
view.addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.preventDefault(); closeView(); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepView(-1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); stepView(1); }
});

/* 拖曳轉動；輕點翻面 */
let grab = null;
card.addEventListener('pointerdown', e => {
  if (closing || e.button) return;
  grab = {x:e.clientX, x0:e.clientX, t:e.timeStamp, v:0};
  card.setPointerCapture(e.pointerId); spin.held = true; spin.v = 0; spinWake();
});
card.addEventListener('pointermove', e => {
  if (!grab) return;
  const dx = e.clientX - grab.x, dt = Math.max(1, e.timeStamp - grab.t);
  grab.v = grab.v * .6 + (dx * .6 / dt * 1000) * .4; grab.x = e.clientX; grab.t = e.timeStamp;
  spin.a += dx * .6; spin.zv -= dx * .5;
});
const letGo = e => {
  if (!grab) return;
  const tap = Math.abs(e.clientX - grab.x0) < 6 && e.type === 'pointerup';
  spin.held = false;
  if (tap) { spin.to = Math.round(spin.a / 180) * 180 + 180; spin.zv += 40; }
  else { spin.v = clamp(grab.v, -900, 900); spin.to = Math.round((spin.a + spin.v * .18) / 180) * 180; }
  grab = null; spinWake();
};
card.addEventListener('pointerup', letGo); card.addEventListener('pointercancel', letGo);
view.addEventListener('click', e => { if (e.target === view || e.target.classList.contains('cv-in') || e.target === $('#cvStage')) closeView(); });

/* ---------- 小動畫 ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

new IntersectionObserver(([en]) => { heroSeen = en.isIntersecting; heroQueue(); }).observe($('.hero-photo'));

// 每一步捲到時，選項一個一個彈出來
if (!reduce) {
  const stepIo = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    stepIo.unobserve(en.target);
    [...en.target.querySelectorAll('.opt, .chip')].filter(b => !b.closest('.fruit-box')).forEach((b, i) => b.animate(
      [{opacity:0, transform:'translateY(36px) scale(.86) rotate(-2deg)'}, {opacity:1, transform:'translateY(-5px) scale(1.02) rotate(.4deg)', offset:.7}, {opacity:1, transform:'none'}],
      {duration:620, delay:120 + i * 70, easing:'cubic-bezier(.2,.8,.3,1)', fill:'backwards'}));
  }), {threshold:.12});
  document.querySelectorAll('.step').forEach(el => stepIo.observe(el));
}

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
