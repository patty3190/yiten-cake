{
const LINE_URL = 'https://line.me/R/ti/p/@hhr1639h';

/* ---------- 文字（中文 / English） ---------- */
const T = {
  zh: {
    navDesign:'設計蛋糕', navGallery:'作品集', lineAsk:'LINE 詢價',
    heroKicker:'客製蛋糕圖文選單', heroTitle:'設計我的蛋糕',
    heroLead:'從送給誰開始，挑喜歡的造型、口味和配色，搭出屬於這一天的慶祝蛋糕。',
    heroBtn:'從慶祝對象開始', heroBtn2:'看看作品', heroCap:'憶點甜實拍作品・皇冠羽毛蛋糕', cap0:'皇冠羽毛蛋糕',
    s1:'這顆蛋糕送給誰？', s2:'你想做哪種造型？',
    s2note:'也可以選手繪、混搭，或附上參考圖。照片是實拍作品，照片造型的插畫為示意；實際款式會在詢價時確認。',
    s3:'想吃哪一口？', fillTitle:'戚風夾層', fillHint:'任選兩種',
    fillNote1:'水果依當季供應搭配，指定其他水果請先詢問。', fillNote2:'千層與巴斯克口味可以在 LINE 詢問。',
    s4:'幾個人一起吃？', s4note:'人數為切分參考，尺寸依蛋糕體和造型確認。',
    s5:'給蛋糕一點個性', s5sub:'想讓壽星打開盒子時，有什麼感覺？',
    colorLeave:'交給菲菲搭配', colorOr:'或自己指定顏色', colorPh:'例如 奶油白＋淡紫',
    dietTitle:'飲食需求', dietSub:'可先選擇需求，實際可製作的品項與使用食材請於詢價時確認。',
    allerTitle:'需要避開的食材 / 過敏原', allerSub:'可複選；水果或其他食材請寫明名稱。',
    allerDetail:'過敏食材詳情（選填）', allerPh:'例如：奇異果、芒果、杏仁',
    allerNote:'此處先收集需求；實際食材、是否能避免交叉接觸，請在訂購前與菲菲確認。',
    ingTitle:'了解憶點甜的常用食材', ingBody:'（待補：請在這裡寫上常用食材，例如使用的奶油、糖的種類、麵粉等。）',
    galKicker:'作品集', galSub:'每一顆都是為某個人、某一天做的。點照片可以放大看。',
    sendTitle:'把你的搭配傳給菲菲',
    sendLead:'點選喜歡的搭配，填寫取貨資訊，再複製整理好的需求傳到官方 LINE。有參考圖或需要避開的食材，也請一起告訴我。',
    sendNote:'採預約客製，檔期與報價由官方 LINE 回覆確認。',
    fDate:'預計取貨日', fBudget:'預算（元）', fBudgetPh:'可留空', fPick:'取貨方式', mine:'我的蛋糕搭配',
    copy:'複製詢價格式', openLine:'開啟官方 LINE', footLine:'官方 LINE',
    copied:'已複製！打開 LINE 貼上傳給菲菲就可以囉 ♡', copyFail:'無法自動複製，請長按上方文字手動複製。',
    max2:'夾層最多選兩種喔', pickPh:'請選擇',
    sum:['送給誰','想要的造型','蛋糕體','戚風夾層（選兩種）','飲食需求','過敏 / 需避開的食材','人數或尺寸','想要的配色','預計取貨日','預算','取貨方式'],
    hello:'你好，我想詢問客製蛋糕：', sep:'、', leave:'交給菲菲搭配', yuan:' 元'
  },
  en: {
    navDesign:'Design', navGallery:'Gallery', lineAsk:'Ask on LINE',
    heroKicker:'Custom cake menu', heroTitle:'Design my cake',
    heroLead:'Start with who it\'s for, then pick the style, flavour and colours to build a cake made for this very day.',
    heroBtn:'Start with who it\'s for', heroBtn2:'See our cakes', heroCap:'Made by Yi Dian Tian · Crown & feather cake', cap0:'Crown and feather cake',
    s1:'Who is this cake for?', s2:'Which style would you like?',
    s2note:'You can also choose hand-drawn, a mix, or send a reference picture. Photos are real cakes; the photo-cake drawing is only an illustration. Final details are confirmed when you ask for a quote.',
    s3:'What flavour?', fillTitle:'Chiffon fillings', fillHint:'Pick any two',
    fillNote1:'Fruit follows the season. Please ask first if you\'d like a specific fruit.', fillNote2:'Ask us on LINE about mille-crêpe and Basque flavours.',
    s4:'How many people?', s4note:'Servings are a guide; the size is confirmed based on the cake and design.',
    s5:'Give it some personality', s5sub:'How should the birthday star feel when they open the box?',
    colorLeave:'Let Fifi choose', colorOr:'or name your own colours', colorPh:'e.g. cream white + lilac',
    dietTitle:'Dietary needs', dietSub:'Choose what applies; what we can make and the ingredients used are confirmed with your quote.',
    allerTitle:'Ingredients to avoid / allergens', allerSub:'Choose any; please name specific fruits or other ingredients.',
    allerDetail:'Allergy details (optional)', allerPh:'e.g. kiwi, mango, almond',
    allerNote:'This only collects your needs. Please confirm ingredients and cross-contact with Fifi before ordering.',
    ingTitle:'Ingredients we usually use', ingBody:'(To fill in: list your usual ingredients here, e.g. butter, type of sweetener, flour.)',
    galKicker:'Gallery', galSub:'Each one was made for someone, for one special day. Tap a photo to see it larger.',
    sendTitle:'Send your choices to Fifi',
    sendLead:'Pick what you like, add your pickup details, then copy the ready-made message and send it on our official LINE. Let us know about reference pictures or anything to avoid.',
    sendNote:'Made to order by reservation. Availability and price are confirmed on LINE.',
    fDate:'Pickup date', fBudget:'Budget (NT$)', fBudgetPh:'Optional', fPick:'Pickup method', mine:'My cake',
    copy:'Copy inquiry', openLine:'Open official LINE', footLine:'Official LINE',
    copied:'Copied! Paste it in LINE and send it to Fifi ♡', copyFail:'Couldn\'t copy automatically. Please select the text above and copy it.',
    max2:'You can pick up to two fillings', pickPh:'Please choose',
    sum:['For','Style','Cake base','Chiffon fillings (pick two)','Dietary needs','Allergies / avoid','Servings or size','Colours','Pickup date','Budget','Pickup method'],
    hello:'Hi! I\'d like to ask about a custom cake:', sep:', ', leave:'Let Fifi choose', yuan:' NT$'
  }
};

/* ---------- 選項資料 ---------- */
const photoCakeSVG = `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" class="wiggle"><rect width="200" height="200" fill="#f7ebe6"/><ellipse cx="100" cy="168" rx="80" ry="10" fill="#e8d6cf"/><rect x="34" y="100" width="132" height="64" rx="16" fill="#ddd2ee" stroke="#3a2a2e" stroke-width="3"/><ellipse cx="100" cy="102" rx="66" ry="18" fill="#ece4f6" stroke="#3a2a2e" stroke-width="3"/><g fill="#fff"><circle cx="60" cy="138" r="4"/><circle cx="80" cy="140" r="4"/><circle cx="100" cy="141" r="4"/><circle cx="120" cy="140" r="4"/><circle cx="140" cy="138" r="4"/></g><line x1="100" y1="96" x2="100" y2="80" stroke="#3a2a2e" stroke-width="3"/><rect x="78" y="36" width="44" height="46" rx="5" fill="#fff" stroke="#3a2a2e" stroke-width="3"/><circle cx="100" cy="52" r="7" fill="#f1a98c"/><path d="M86 74c2-10 26-10 28 0z" fill="#b8a6dc"/></svg>`;
const colorCake = (top, body, dot1, dot2) => `<svg viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" class="wiggle"><rect width="200" height="170" fill="#fff"/><ellipse cx="100" cy="140" rx="88" ry="12" fill="#eadbd4"/><rect x="28" y="62" width="144" height="74" rx="16" fill="${body}" stroke="#3a2a2e" stroke-width="3"/><ellipse cx="100" cy="64" rx="72" ry="22" fill="${top}" stroke="#3a2a2e" stroke-width="3"/>${[78,100,122].map(x=>`<circle cx="${x}" cy="62" r="6" fill="${dot1}" stroke="#3a2a2e" stroke-width="2"/>`).join('')}${[56,78,100,122,144].map(x=>`<circle cx="${x}" cy="106" r="4.5" fill="${dot2}"/>`).join('')}</svg>`;

const OPTS = {
  who: [
    {id:'baby', orn:'Little one', zh:['寶寶初見','彌月・周歲・抓周'], en:['Hello, baby','Full-month · 1st birthday']},
    {id:'kids', orn:'Party', zh:['小小派對','小朋友生日'], en:['Little party','Kids\' birthdays']},
    {id:'love', orn:'For you', zh:['專屬慶生','朋友・另一半'], en:['Just for you','Friends · partner']},
    {id:'elder', orn:'Blessings', zh:['福壽時光','長輩祝壽'], en:['Golden years','Elders\' birthdays']}
  ],
  shape: [
    {id:'fruit', img:'images/gallery/cake-1780.jpg', zh:['水果花圈','當季水果圍一圈'], en:['Fruit wreath','A ring of seasonal fruit']},
    {id:'photo', svg:photoCakeSVG, zh:['照片造型','把相片放上蛋糕'], en:['Photo cake','Your photo on top']},
    {id:'3d', img:'images/gallery/cake-1781.jpg', zh:['立體造型','用公仔或翻糖點綴'], en:['3D design','Figures or fondant']}
  ],
  shapeExtra: [
    {id:'hand', zh:['手繪'], en:['Hand-drawn']},
    {id:'mix',  zh:['混搭'], en:['Mix & match']},
    {id:'ref',  zh:['我有參考圖'], en:['I have a reference picture']}
  ],
  base: [
    {id:'chiffon', zh:['戚風'], en:['Chiffon']},
    {id:'crepe',   zh:['千層'], en:['Mille-crêpe']},
    {id:'basque',  zh:['巴斯克'], en:['Basque cheesecake']},
    {id:'rec',     zh:['想聽推薦'], en:['Recommend one']}
  ],
  filling: [
    {id:'fruit', zh:['水果'], en:['Fruit']},
    {id:'pudding', zh:['布丁'], en:['Pudding']},
    {id:'taro', zh:['芋頭'], en:['Taro']},
    {id:'caramel', zh:['焦糖脆片'], en:['Caramel crunch']},
    {id:'oreo', zh:['Oreo'], en:['Oreo']}
  ],
  size: [
    {id:'4',  zh:['4 吋','約 2–3 人'], en:['4 inch','2–3 people']},
    {id:'6',  zh:['6 吋','約 4–6 人'], en:['6 inch','4–6 people']},
    {id:'8',  zh:['8 吋','約 6–10 人'], en:['8 inch','6–10 people']},
    {id:'10', zh:['10 吋','約 10–12 人'], en:['10 inch','10–12 people']},
    {id:'12', zh:['12 吋','約 12–18 人'], en:['12 inch','12–18 people']},
    {id:'other', zh:['其他尺寸','可以詢問'], en:['Other size','Just ask']}
  ],
  color: [
    {id:'sweet', svg:colorCake('#fde08c','#f4a7b1','#f4a7b1','#fde08c'), dots:['#f4a7b1','#fde08c'], zh:['甜甜可愛','蜜桃粉＋奶油黃'], en:['Sweet & cute','Peach pink + butter yellow']},
    {id:'fresh', svg:colorCake('#eee0c8','#a7c2a3','#a7c2a3','#eee0c8'), dots:['#a7c2a3','#eee0c8'], zh:['清新自然','鼠尾草綠＋米白'], en:['Fresh & natural','Sage green + ivory']},
    {id:'party', svg:colorCake('#9ccdf0','#f4c25a','#f4c25a','#9ccdf0'), dots:['#f4c25a','#9ccdf0'], zh:['熱鬧派對','亮黃＋天空藍'], en:['Party time','Sunny yellow + sky blue']}
  ],
  diet: [
    {id:'ovo', zh:['蛋奶素'], en:['Lacto-ovo vegetarian']},
    {id:'lacto', zh:['奶素'], en:['Lacto vegetarian']},
    {id:'vegan', zh:['純素'], en:['Vegan']}
  ],
  allergen: [
    {id:'nuts', zh:['堅果'], en:['Tree nuts']},
    {id:'peanut', zh:['花生'], en:['Peanuts']},
    {id:'dairy', zh:['奶類'], en:['Dairy']},
    {id:'egg', zh:['蛋'], en:['Egg']},
    {id:'gluten', zh:['含麩質穀物'], en:['Gluten']},
    {id:'soy', zh:['大豆'], en:['Soy']},
    {id:'sesame', zh:['芝麻'], en:['Sesame']},
    {id:'fruit', zh:['水果'], en:['Fruit']},
    {id:'other', zh:['其他'], en:['Other']}
  ],
  pick: [
    {id:'self', zh:['自取'], en:['Pick up in person']},
    {id:'deliver', zh:['外送 / 宅配（請在 LINE 詢問）'], en:['Delivery (please ask on LINE)']}
  ]
};

/* 作品集：換照片只要改這裡（檔案放 images/gallery/） */
const GALLERY = [
  {src:'cake-1786.jpg', zh:'怪獸主題周歲蛋糕', en:'Monster-themed first birthday'},
  {src:'cake-1781.jpg', zh:'麻將「發」立體造型', en:'3D mahjong "Fortune" cake'},
  {src:'cake-1779.jpg', zh:'愛心羽毛緞帶蛋糕', en:'Feather heart & ribbon'},
  {src:'cake-1772.jpg', zh:'角色派對生日蛋糕', en:'Character party cake'},
  {src:'cake-1780.jpg', zh:'水果花圈蛋糕', en:'Fruit wreath cake'},
  {src:'cake-1784.jpg', zh:'手繪小狗復古擠花', en:'Hand-drawn pup, vintage piping'},
  {src:'cake-1787.jpg', zh:'賽車主題蛋糕', en:'Race car cake'},
  {src:'cake-1785.jpg', zh:'翻糖公仔蛋糕', en:'Fondant figure cake'},
  {src:'cake-1778.jpg', zh:'聖誕花圈蛋糕', en:'Christmas wreath cake'},
  {src:'cake-1783.jpg', zh:'紫芋藍莓手寫蛋糕', en:'Lilac & blueberry lettering'},
  {src:'cake-1782.jpg', zh:'Have a good day 水果蛋糕', en:'"Have a good day" fruit cake'}
];

/* ---------- 狀態 ---------- */
let lang = 'zh';
try { lang = localStorage.getItem('ydt-lang') || 'zh'; } catch(e) {}
const state = { who:[], shape:[], shapeExtra:[], base:[], filling:[], size:[], color:[], diet:[], allergen:[], colorLeave:false };
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function renderGroups(){
  document.querySelectorAll('[data-group]').forEach(box => {
    const g = box.dataset.group, list = OPTS[g];
    box.innerHTML = list.map(o => {
      const [t, s] = o[lang], on = state[g].includes(o.id);
      if (g === 'who') return `<button type="button" class="opt who" data-id="${o.id}" aria-pressed="${on}"><em aria-hidden="true">${o.orn}</em><b>${esc(t)}</b><span>${esc(s)}</span></button>`;
      if (g === 'shape') return `<button type="button" class="opt card" data-id="${o.id}" aria-pressed="${on}"><div class="pic">${o.img ? `<img src="${o.img}" alt="" loading="lazy">` : o.svg}</div><b>${esc(t)}</b><span>${esc(s)}</span></button>`;
      if (g === 'color') return `<button type="button" class="opt card" data-id="${o.id}" aria-pressed="${on}"><div class="pic">${o.svg}</div><b>${esc(t)}</b><div class="dots">${o.dots.map(c=>`<i style="background:${c}"></i>`).join('')}</div><span>${esc(s)}</span></button>`;
      if (g === 'size') return `<button type="button" class="opt size" data-id="${o.id}" aria-pressed="${on}"><b>${esc(t)}</b><span>${esc(s)}</span></button>`;
      return `<button type="button" class="chip" data-id="${o.id}" aria-pressed="${on}">${esc(t)}</button>`;
    }).join('');
  });
  updateFillLock();
  $('#fPick').innerHTML = `<option value="">${esc(T[lang].pickPh)}</option>` + OPTS.pick.map(o => `<option value="${o.id}">${esc(o[lang][0])}</option>`).join('');
  $('#fPick').value = pickVal;
}
let pickVal = '';

function updateFillLock(){
  const full = state.filling.length >= 2;
  document.querySelectorAll('[data-group=filling] .chip').forEach(c => { c.disabled = full && c.getAttribute('aria-pressed') !== 'true'; });
  const chiffon = state.base.includes('chiffon') || state.base.length === 0;
  $('#fillPanel').classList.toggle('off', !chiffon);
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
    if (arr.length >= max) { toast(T[lang].max2); return; }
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
const label = (g, ids) => ids.map(id => { const v = OPTS[g].find(o => o.id === id)[lang]; return v.length > 1 ? (lang === 'zh' ? `${v[0]}（${v[1]}）` : `${v[0]} (${v[1]})`) : v[0]; }).join(T[lang].sep);
const name = (g, ids) => ids.map(id => OPTS[g].find(o => o.id === id)[lang][0]).join(T[lang].sep);

function buildSummary(flash){
  const t = T[lang], L = t.sum;
  const shape = [name('shape', state.shape), name('shapeExtra', state.shapeExtra)].filter(Boolean).join(t.sep);
  const colors = [state.colorLeave ? t.leave : label('color', state.color), $('#colorCustom').value.trim()].filter(Boolean).join(t.sep);
  const allergy = [name('allergen', state.allergen), $('#allerDetail').value.trim()].filter(Boolean).join(t.sep);
  const budget = $('#fBudget').value.trim();
  const rows = [
    [L[0], label('who', state.who)],
    [L[1], shape],
    [L[2], name('base', state.base)],
    [L[3], state.base.length && !state.base.includes('chiffon') ? '' : name('filling', state.filling)],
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
  try { await navigator.clipboard.writeText(text); toast(T[lang].copied); }
  catch (e) {
    const s = $('#summary'); s.removeAttribute('readonly'); s.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    s.setAttribute('readonly', ''); toast(ok ? T[lang].copied : T[lang].copyFail);
  }
});

let tt;
function toast(msg){ const el = $('#toast'); el.textContent = msg; clearTimeout(tt); tt = setTimeout(() => el.textContent = '', 3500); }

/* ---------- 語言切換 ---------- */
function applyLang(){
  const t = T[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (v != null) el.textContent = v; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t[el.dataset.i18nPh]);
  document.querySelectorAll('[data-i18n-alt]').forEach(el => el.alt = t[el.dataset.i18nAlt]);
  $('#langBtn').textContent = lang === 'zh' ? 'EN' : '中文';
  document.title = lang === 'zh' ? '憶點甜 Low-sugar desserts shop｜設計我的蛋糕' : 'Yi Dian Tian · Low-sugar desserts shop | Design my cake';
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
  $('#track').innerHTML = GALLERY.map((g, i) => `<button type="button" class="tile" data-i="${i}"><img src="images/gallery/${esc(g.src)}" alt="${esc(g[lang])}" loading="lazy"><span>${esc(g[lang])}</span></button>`).join('');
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
  $('#lbImg').src = 'images/gallery/' + g.src; $('#lbImg').alt = g[lang]; $('#lbCap').textContent = g[lang];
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
applyLang();
}
