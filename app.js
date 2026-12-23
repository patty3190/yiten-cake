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
  document.querySelectorAll('[data-i18n-label]').forEach(el => el.setAttribute('aria-label', tx(el.dataset.i18nLabel)));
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

/* ---------- 作品集：照片掛在吊桿上，滑動時會晃，點了會翻轉飛出來 ---------- */
const track = $('#track'), view = $('#cakeView');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pad2 = n => String(n).padStart(2, '0');
const START = 3;            // 一開始停在第幾張（從 0 算）
const SIDE = 60;            // 兩側照片側身的角度

let rail = [];              // 每張照片的動畫狀態
let pitch = 160, cardW = 280, now = -1;
let lastX = 0, speed = 0, lastT = 0, running = false;

function renderGallery(){
  const x = track.scrollLeft, first = !rail.length;
  track.innerHTML = GALLERY.map((g, i) => `<div class="slot"><button type="button" class="tile" tabindex="-1" data-i="${i}" aria-label="${esc(ttl(g))}"><svg class="hook" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50 14L4 60M50 14L96 60" vector-effect="non-scaling-stroke"/></svg><i class="hook-ring"></i><span class="pic"><img src="${esc(imgPath(g.image))}" alt="" loading="lazy" draggable="false"></span></button></div>`).join('');
  rail = [...track.querySelectorAll('.tile')].map((el, i) => ({el, ang:0, swing:0, vel:0, hover:0, over:false, k:70 + (i * 37 % 40)}));
  now = -1;
  measure();
  if (first) track.scrollLeft = lastX = pitch * Math.min(START, Math.max(0, rail.length - 1));
  else track.scrollLeft = lastX = x;
  wake();
  if (view.open) fillView();
}
function measure(){
  const s = track.querySelector('.slot'); if (!s) return;
  pitch = s.getBoundingClientRect().width; cardW = rail[0].el.offsetWidth;
}
const focusIndex = () => clamp(Math.round(track.scrollLeft / pitch), 0, Math.max(0, rail.length - 1));
const goTo = (i, smooth = true) => track.scrollTo({left: clamp(i, 0, rail.length - 1) * pitch, behavior: smooth && !calm ? 'smooth' : 'instant'});

/* ---------- 吊桿 ---------- */
function wake(){ if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(frame); } }
function frame(t){
  const dt = clamp((t - lastT) / 1000, .001, .034); lastT = t;
  const x = track.scrollLeft, v = (x - lastX) / dt; lastX = x;
  speed += (v - speed) * Math.min(1, dt * 14);
  const f = x / pitch, push = calm ? 0 : clamp(-speed * .013, -20, 20);
  let busy = Math.abs(speed) > 2;
  rail.forEach((r, i) => {
    const d = i - f;
    if (!calm) {
      r.vel += ((push - r.swing) * r.k - r.vel * 4.2) * dt;
      r.swing += r.vel * dt;
      r.hover += ((r.over ? 1 : 0) - r.hover) * Math.min(1, dt * 10);
      if (Math.abs(r.vel) > .15 || Math.abs(r.swing) > .05 || Math.abs(r.hover - (r.over ? 1 : 0)) > .01) busy = true;
    }
    const c = clamp(d, -1, 1), turn = Math.sin(c * Math.PI / 2);
    r.ang = turn * SIDE * (1 - r.hover * .45);
    const far = Math.abs(d);
    r.el.style.transform = `translateX(${(c * cardW * .3).toFixed(1)}px) perspective(2000px) rotateZ(${r.swing.toFixed(2)}deg) rotateY(${r.ang.toFixed(2)}deg) skewX(${(-r.vel * .03).toFixed(2)}deg)`;
    r.el.parentNode.style.zIndex = 100 - Math.round(far * 2);
    r.el.style.setProperty('--sh', (clamp(far, 0, 1) * .28 * (1 - r.hover)).toFixed(2));
  });
  const n = focusIndex();
  if (n !== now && GALLERY[n]) {
    now = n;
    $('#gCount').textContent = `${pad2(n + 1)} / ${pad2(rail.length)}`;
    const b = $('#gName'); b.textContent = ttl(GALLERY[n]);
    b.classList.remove('swap'); void b.offsetWidth; b.classList.add('swap');
    $('#gPrev').disabled = n === 0; $('#gNext').disabled = n === rail.length - 1;
  }
  if (busy) requestAnimationFrame(frame); else running = false;
}
track.addEventListener('scroll', wake, {passive:true});
addEventListener('resize', () => { const i = Math.max(0, now); measure(); goTo(i, false); wake(); });

let aim = null, aimT;
function nudge(dir){
  aim = clamp((aim ?? focusIndex()) + dir, 0, rail.length - 1);
  clearTimeout(aimT); aimT = setTimeout(() => aim = null, 600);
  goTo(aim);
}
$('#gPrev').addEventListener('click', () => nudge(-1));
$('#gNext').addEventListener('click', () => nudge(1));
$('#gOpen').addEventListener('click', () => openView(focusIndex()));
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); nudge(e.key === 'ArrowRight' ? 1 : -1); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target === track) { e.preventDefault(); openView(focusIndex()); }
});
const setOver = (e, on) => {
  const tile = e.target.closest?.('.tile'); if (!tile || e.pointerType !== 'mouse' || tile.contains(e.relatedTarget)) return;
  const r = rail[+tile.dataset.i]; if (!r) return;
  r.over = on; if (on && !calm) r.vel += (e.movementX >= 0 ? -1 : 1) * 38;
  wake();
};
track.addEventListener('pointerover', e => setOver(e, true));
track.addEventListener('pointerout', e => setOver(e, false));

/* 滑鼠拖曳（手機用原生滑動） */
let drag = null, dragged = false, settle;
track.addEventListener('pointerdown', e => {
  dragged = false;
  if (e.pointerType !== 'mouse' || e.button) return;
  drag = {x:e.clientX, left:track.scrollLeft};
});
addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  if (!dragged && Math.abs(dx) > 6) { dragged = true; clearTimeout(settle); track.classList.add('drag'); }
  if (dragged) track.scrollTo({left:drag.left - dx, behavior:'instant'});
});
const endDrag = () => {
  if (!drag) return; drag = null;
  if (!dragged) return;
  goTo(Math.round((track.scrollLeft + speed * .22) / pitch));
  settle = setTimeout(() => track.classList.remove('drag'), 700);
};
addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
track.addEventListener('click', e => {
  const tile = e.target.closest('.tile');
  if (dragged) { dragged = false; return; }
  if (tile) openView(+tile.dataset.i);
});

/* 第一次看到作品集時，整排照片滑進來 */
if (!calm) new IntersectionObserver((es, o) => {
  if (!es[0].isIntersecting || !rail.length) return;
  o.disconnect();
  if (Math.abs(track.scrollLeft - START * pitch) > 2) return;
  rail.forEach((r, i) => { r.vel = -130 - (i * 53 % 60); });
  wake();
}, {threshold:.5}).observe(track);

/* ---------- 翻轉出來的大圖 ---------- */
const fly = $('#cvFly'), swing = $('#cvSwing'), card = $('#cvCard'), info = $('#cvInfo'), tag = $('#cvTag');
let cur = 0, closing = false, swapT, spinOn = false, spinT = 0;
const spin = {a:0, v:0, to:0, z:0, zv:0, held:false};

function fillView(){
  const g = GALLERY[cur]; if (!g) return;
  const im = $('#cvImg'), thumb = rail[cur].el.querySelector('img');
  const ratio = el => { if (el.naturalWidth) card.style.setProperty('--ar', el.naturalWidth / el.naturalHeight); };
  im.onload = () => ratio(im);
  if (im.getAttribute('src') !== imgPath(g.image)) im.src = imgPath(g.image);
  ratio(thumb);
  im.alt = ttl(g);
  $('#cvName').textContent = $('#cvBackName').textContent = ttl(g);
  $('#cvCount').textContent = `${pad2(cur + 1)} / ${pad2(rail.length)}`;
  tag.textContent = pad2(cur + 1);
  $('#cvPrev').disabled = cur === 0; $('#cvNext').disabled = cur === rail.length - 1;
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
/* 從吊桿上那張照片的位置，算出大圖的起點 */
function fromTile(){
  const a = rail[cur].el.querySelector('.pic').getBoundingClientRect();
  const s = fly.getBoundingClientRect(), h = card.offsetHeight;
  const cx = s.left + s.width / 2, cy = s.top + 58 + h / 2, k = rail[cur].el.querySelector('.pic').offsetHeight / h;
  return `translate(${a.left + a.width / 2 - cx}px,${a.top + a.height / 2 - cy - (1 - k) * 29}px) scale(${k})`;
}
function openView(i){
  if (view.open || !GALLERY[i]) return;
  cur = i; closing = false;
  fillView();
  view.classList.remove('closing');
  view.showModal();
  document.documentElement.style.overflow = 'hidden';
  $('#cvClose').focus({preventScroll:true});
  const r = rail[i];
  spin.a = calm ? 0 : r.ang; spin.v = 0; spin.to = calm ? 0 : 360; spin.z = r.swing; spin.zv = 70;
  fly.getAnimations().forEach(a => a.cancel());
  if (!calm) {
    const from = fromTile();
    fly.animate([{transform:from}, {transform:'none'}], {duration:850, easing:'cubic-bezier(.2,.85,.25,1)'});
    info.classList.add('off'); setTimeout(() => info.classList.remove('off'), 380);
  }
  r.el.classList.add('gone');
  paint(); spinWake();
  goTo(i);
}
function closeView(){
  if (!view.open || closing) return;
  closing = true; clearTimeout(swapT);
  const r = rail[cur];
  const done = () => {
    view.close(); view.classList.remove('closing'); info.classList.remove('off');
    document.documentElement.style.overflow = '';
    rail.forEach(x => x.el.classList.remove('gone'));
    fly.getAnimations().forEach(a => a.cancel());
    r.over = false; if (!calm) r.vel = 90;
    track.focus({preventScroll:true}); wake();
  };
  if (calm) return done();
  goTo(cur, false); wake();
  spin.to = Math.round(spin.a / 360) * 360 - 360;
  info.classList.add('off'); view.classList.add('closing');
  const a = fly.animate([{transform:'none', opacity:1}, {transform:fromTile(), opacity:1}], {duration:620, easing:'cubic-bezier(.5,0,.2,1)', fill:'forwards'});
  a.onfinish = done;
}
function stepView(dir){
  const n = cur + dir; if (closing || n < 0 || n >= rail.length) return;
  rail[cur].el.classList.remove('gone');
  cur = n;
  rail[cur].el.classList.add('gone');
  goTo(cur); clearTimeout(swapT);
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
