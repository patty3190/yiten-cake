/* 貼紙牆的插畫、集點卡，和作品集上方的蛋糕小火車；樣式在 sticker.css。
   火車上的蛋糕來自作品集裡有填「去背照片」的項目，由 app.js 傳進來。 */
const deco = (() => {
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 每一步右上角的貼紙 ---------- */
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


/* ---------- 集點卡：選完一步就蓋一個小蛋糕 ---------- */
const card = document.getElementById('stampCard');
card.querySelector('.dotsx').innerHTML = steps.map((_, i) => `<i><svg viewBox="0 0 40 40"><path d="M8 20h24v12H8z" fill="#ff9db3"/><path d="M8 20h24v4q-4 5-8 0-4 5-8 0-4 5-8 0z" fill="#fffdf8"/><path d="M18.5 11h3v9h-3z" fill="#e2476b"/><path d="M20 4q4 4 0 7-4-3 0-7z" fill="#ffb03a"/></svg><em>${i + 1}</em></i>`).join('');
function count(){
  const on = steps.map(s => !!s.querySelector('[aria-pressed=true]'));
  card.querySelectorAll('.dotsx i').forEach((d, i) => d.classList.toggle('on', on[i]));
  card.querySelector('.cnt').textContent = `${on.filter(Boolean).length} / ${steps.length}`;
}
document.addEventListener('click', () => setTimeout(count));
count();

/* ---------- 蛋糕小火車 ---------- */
const SPEED = 95;           // 每秒前進幾像素
const train = document.getElementById('train'), run = train.querySelector('.tr-run');
const wheel = (x, y, r) => `<g class="wh" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#4a2430"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="#ffe08a"/><path d="M${x - r * .6} ${y}h${r * 1.2}M${x} ${y - r * .6}v${r * 1.2}" stroke="#4a2430" stroke-width="3"/></g>`;
const engine = `<div class="car eng"><i class="puff"></i><i class="puff"></i><i class="puff"></i><svg viewBox="0 0 260 210"><path d="M46 60h22v56H46z" fill="#4a2430"/><path d="M38 46h38l-6 18H44z" fill="#ffe08a"/><path d="M30 100h140v62H30q-14-6-14-31t14-31z" fill="#e8455f"/><path d="M30 100h140v16H22q3-12 8-16z" fill="#f8788c"/><path d="M150 50h84v112h-84z" fill="#c92c48"/><path d="M140 36h104v18H140z" fill="#ffe08a"/><path d="M166 68h52v40h-52z" fill="#d9f4ff"/><circle cx="183" cy="92" r="4" fill="#4a2430"/><circle cx="203" cy="92" r="4" fill="#4a2430"/><path d="M188 98q5 5 10 0" fill="none" stroke="#4a2430" stroke-width="3" stroke-linecap="round"/><path d="M92 86q14-22 30 0v14H92z" fill="#ffe08a"/><path d="M12 162h232v12H12z" fill="#4a2430"/>${wheel(56, 180, 24)}${wheel(118, 180, 24)}${wheel(204, 180, 24)}</svg></div>`;
const carSVG = i => `<svg viewBox="0 0 260 90" aria-hidden="true"><path d="M8 4h244l-12 48H20z" fill="${['#ffffff', '#ffe08a', '#ff9db3', '#b4ebc8', '#d8c7ff'][i % 5]}"/><path d="M8 4h244l-4 14H12z" fill="#4a2430" opacity=".14"/><path d="M-10 50h280v9H-10z" fill="#4a2430"/>${wheel(66, 64, 20)}${wheel(194, 64, 20)}</svg>`;
let open = () => {};
/* 兩列一樣的火車接在一起跑，才會一直有車經過；第二列不給鍵盤和報讀 */
function render(list, onOpen){
  open = onOpen; train.hidden = !list.length;
  const one = copy => `<div class="tr-one"${copy ? ' aria-hidden="true"' : ''}>${engine}${list.map((c, i) => `<button type="button" class="car" style="--i:${i}" data-i="${c.i}" aria-label="${esc(c.name)}"${copy ? ' tabindex="-1"' : ''}><img src="${esc(c.src)}" alt="" draggable="false">${carSVG(i)}</button>`).join('')}</div>`;
  run.innerHTML = list.length ? one(false) + one(true) : '';
  pace();
}
function pace(){ if (run.scrollWidth) run.style.animationDuration = run.scrollWidth / 2 / SPEED + 's'; }
addEventListener('resize', pace);
run.addEventListener('click', e => { const b = e.target.closest('button.car'); if (b) open(+b.dataset.i); });
new IntersectionObserver(([e]) => train.classList.toggle('live', e.isIntersecting)).observe(train);
return {render, count};
})();
