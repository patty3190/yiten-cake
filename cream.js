/* 奶油海的插畫與「蛋糕浮上來」舞台，樣式在 cream.css。
   舞台上的蛋糕來自作品集裡有填「去背照片」的項目，由 app.js 傳進來。 */
const cream = (() => {
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOLD = 5200;          // 每顆蛋糕停留多久（毫秒），要和 cream.css 的 aFill 一樣長

/* ---------- 每一步右上角的小插畫 ---------- */
let n = 0;
const sticker = (body, vb = '0 0 120 120') => { const id = 'st' + n++; return `<svg class="stk" viewBox="${vb}" aria-hidden="true"><defs><g id="${id}">${body}</g></defs><use href="#${id}" class="edge"/><use href="#${id}"/></svg>`; };
const ART = [
  '<g class="mv lid"><path d="M18 40h84v18H18z" fill="#e2476b"/><path d="M60 40q-30-6-26-20 8-10 26 20 18-30 26-20 4 14-26 20z" fill="#ffd75e"/></g><path d="M24 58h72v44H24z" fill="#ff8aa3"/><path d="M53 58h14v44H53z" fill="#ffd75e"/><circle cx="42" cy="78" r="3.4" fill="#33223a"/><circle cx="78" cy="78" r="3.4" fill="#33223a"/>',
  '<g class="mv sway"><path d="M60 12 40 58h40z" fill="#fffdf8"/><path d="M46 44h28l6 14H40z" fill="#7cc4ec"/></g><path d="M22 74q0-16 38-16t38 16v18q0 12-38 12T22 92z" fill="#fff3d6"/><path d="M22 76q8 12 16 2 8 14 18 2 8 14 20 0 10 10 22-4V70q-6-12-38-12T22 72z" fill="#ff9db3"/><circle cx="48" cy="92" r="3" fill="#33223a"/><circle cx="72" cy="92" r="3" fill="#33223a"/><path d="M55 95q5 4 10 0" stroke="#33223a" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
  '<path d="M16 62h88q-2 40-44 40T16 62z" fill="#58b8e8"/><ellipse cx="60" cy="62" rx="44" ry="10" fill="#fff6e2"/><g class="mv stir"><path d="M74 10h8v28h-8z" fill="#9a6a48"/><path d="M78 36q-16 6-10 26h20q6-20-10-26z" fill="none" stroke="#8d93a6" stroke-width="4"/><path d="M78 36v26" stroke="#8d93a6" stroke-width="4"/></g><circle cx="46" cy="80" r="3.4" fill="#1f3a56"/><circle cx="70" cy="80" r="3.4" fill="#1f3a56"/><path d="M53 85q5 5 10 0" stroke="#1f3a56" stroke-width="2.8" fill="none" stroke-linecap="round"/>',
  '<path d="M12 84h96v16H12z" fill="#fffdf8"/><path d="M30 58h60v26H30z" fill="#ff9d7c"/><path d="M42 36h36v22H42z" fill="#ffe08a"/><path d="M30 58h60v8q-8 8-15 0-8 9-15 0-8 9-15 0-7 8-15 0z" fill="#fffdf8"/><g class="mv flame"><path d="M60 8q9 10 0 16-9-6 0-16z" fill="#ff7b4a"/></g><path d="M57 22h6v14h-6z" fill="#e2476b"/>',
  '<g class="mv sway"><path d="M36 16h48L64 84h-8z" fill="#c9b2ff"/><path d="M36 16h48l-4 14H40z" fill="#a387ee"/><path d="M55 82h10l3 12H52z" fill="#8d93a6"/></g><path d="M22 104q0-10 12-10 4-8 14-4 8-8 20 0 12-4 14 4 14 0 14 10z" fill="#ff9db3"/>',
  '<path d="M60 108V50" stroke="#4d8a57" stroke-width="7"/><g class="mv sway"><path d="M60 54Q30 44 34 14q30 4 26 40z" fill="#7cc98d"/><path d="M60 54q-2-34 28-38 4 30-28 38z" fill="#5fae6e"/></g><path d="M60 86q-22 0-24-18 20-2 24 18zm0 0q2-20 24-18-2 18-24 18z" fill="#8fd6a0"/>'
];
const steps = [...document.querySelectorAll('.step')];
steps.forEach((s, i) => { const d = document.createElement('div'); d.className = 'deco'; d.innerHTML = sticker(ART[i % ART.length]); s.prepend(d); });


/* ---------- 蛋糕從奶油海浮出來 ---------- */
const stage = document.getElementById('sea'), box = stage.querySelector('.sea-cake'), im = box.querySelector('img');
const title = document.getElementById('seaName'), menu = stage.querySelector('.sea-menu');
const wave = (cls, fill) => `<div class="wave ${cls}" aria-hidden="true"><svg viewBox="0 0 2400 200" preserveAspectRatio="none"><path fill="${fill}" d="M0 40${Array.from({length:12}, (_, i) => `q50 ${i % 2 ? 34 : -34} 100 0t100 0`).join('')}V200H0z"/></svg></div>`;
box.insertAdjacentHTML('beforebegin', wave('w1', '#ffdfe6'));
menu.insertAdjacentHTML('beforebegin', wave('w2', '#fff0ee') + wave('w3', '#fffaf3'));

let cakes = [], open = () => {}, k = 0, timer = 0, seen = false;
const btns = () => [...menu.children];
function rise(){
  const c = cakes[k]; if (!c) return;
  im.src = c.src; im.alt = title.textContent = c.name;
  box.classList.add('up'); stage.classList.remove('hit'); void stage.offsetWidth; stage.classList.add('hit');
  if (!still && seen && cakes.length > 1) { btns()[k].classList.add('run'); timer = setTimeout(() => show((k + 1) % cakes.length), HOLD); }
}
function show(i){
  clearTimeout(timer); k = i;
  btns().forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.remove('run'); b.setAttribute('aria-pressed', j === i); });
  if (still || !box.classList.contains('up')) return rise();
  box.classList.remove('up'); timer = setTimeout(rise, 620);
}
stage.addEventListener('click', e => {
  const b = e.target.closest('.sea-menu button');
  if (b) { show(+b.dataset.n); menu.scrollTo({left:b.offsetLeft - (menu.clientWidth - b.offsetWidth) / 2, behavior:still ? 'auto' : 'smooth'}); }
  else if (e.target.closest('#seaGo, .sea-cake') && cakes[k]) open(cakes[k].i);
});
new IntersectionObserver(([e]) => {
  const was = seen; seen = e.isIntersecting;
  stage.classList.toggle('live', seen);
  if (!cakes.length) return;
  if (seen && !was) show(k);
  if (!seen) clearTimeout(timer);
}, {threshold:.2}).observe(stage);

/* list：[{i:作品集第幾張, src, name}] */
function render(list, onOpen){
  const first = !cakes.length;
  cakes = list; open = onOpen; stage.hidden = !list.length;
  if (!list.length) return;
  k = Math.min(k, list.length - 1);
  menu.replaceChildren(...list.map((c, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.n = i;
    b.append(document.createElement('i'), c.name);
    return b;
  }));
  if (first) list.forEach(c => { new Image().src = c.src; });
  show(k);
}
return {render};
})();
