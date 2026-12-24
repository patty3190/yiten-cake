/* 「這顆蛋糕送給誰？」四張卡片的小場景插畫。
   以選項代號對應（baby / kids / love / elder），後台新增的其他代號會用 love 的場景。
   動畫都寫在 styles.css 的「step 1」區塊；選到卡片時蠟燭會點亮，並放出該主題的彩花。 */
const whoScene = (() => {
  const f = n => +n.toFixed(1);
  /* 圓柱蛋糕：cx 中心、y 頂面高度、rx 半徑、h 高度 */
  const tier = (cx, y, rx, h, body, top, ry = rx * .17) =>
    `<path d="M${cx - rx} ${y}v${h}a${rx} ${f(ry)} 0 0 0 ${rx * 2} 0v${-h}z" fill="${body}"/><path d="M${cx - rx} ${y}v${h}a${rx} ${f(ry)} 0 0 0 ${rx * 2} 0v${-h}z" fill="url(#ws-shade)"/><ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${f(ry)}" fill="${top}"/>`;
  /* 沿著蛋糕前緣擠一圈奶油 */
  const piping = (cx, y, rx, n, r, color, ry = rx * .17) => Array.from({length:n}, (_, i) => {
    const t = Math.PI * (1 - i / (n - 1)), x = f(cx + rx * Math.cos(t)), yy = f(y + ry * Math.sin(t));
    return `<circle cx="${x}" cy="${yy}" r="${r}" fill="${color}"/><circle cx="${f(x - r * .3)}" cy="${f(yy - r * .35)}" r="${f(r * .35)}" fill="#fff" opacity=".75"/>`;
  }).join('');
  /* 往下流的淋面 */
  const drip = (cx, y, rx, lens, color, ry = rx * .17) => {
    const n = lens.length, p = i => { const t = Math.PI * (1 - i / n); return [f(cx + rx * Math.cos(t)), f(y + ry * Math.sin(t))]; };
    let d = `M${p(0)}`;
    lens.forEach((l, i) => { const [x1, y1] = p(i), [x2, y2] = p(i + 1), r = f((x2 - x1) / 2); d += `L${x1} ${f(y1 + l)}A${r} ${r} 0 0 0 ${x2} ${f(y2 + l)}L${x2} ${y2}`; });
    return `<path d="${d}A${rx} ${f(ry)} 0 0 0 ${cx - rx} ${y}z" fill="${color}"/>`;
  };
  const candle = (x, y, h, color, i = 0) =>
    `<g><rect x="${x - 2.5}" y="${y - h}" width="5" height="${h}" rx="1.5" fill="${color}"/><path d="M${x - 2.5} ${y - h * .35}l5 -4M${x - 2.5} ${y - h * .7}l5 -4" stroke="#fff" stroke-width="1.6" opacity=".8"/><path d="M${x} ${y - h}v-4" stroke="#6b5459" stroke-width="1.2" stroke-linecap="round"/><g class="ws-lit" style="--d:${i * 110}ms"><circle cx="${x}" cy="${y - h - 9}" r="17" fill="url(#ws-glow)"/><path class="ws-flame" style="animation-delay:${-i * 230}ms" d="M${x} ${y - h - 18}c5 6 5.5 8 5.5 11a5.5 5.5 0 0 1-11 0c0-3 1-5 5.5-11z" fill="#ffb13d"/><path d="M${x} ${y - h - 11}c2.4 3 2.6 4 2.6 5.4a2.6 2.6 0 0 1-5.2 0c0-1.4.4-2.6 2.6-5.4z" fill="#fff3c4"/></g></g>`;
  const stand = (c, d) =>
    `<ellipse cx="160" cy="203" rx="52" ry="6" fill="${d}" opacity=".28"/><path d="M152 182h16c-1 9 3 14 15 18a23 4 0 0 1-46 0c12-4 16-9 15-18z" fill="${d}"/><path d="M84 178a76 11 0 0 0 152 0v4a76 11 0 0 1-152 0z" fill="${d}"/><ellipse cx="160" cy="178" rx="76" ry="11" fill="${c}"/>`;
  const cloud = (x, y, s, o = 1) => `<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" d="M12 30a13 13 0 0 1 1-26 18 18 0 0 1 33-3 14 14 0 0 1 21 10 10 10 0 0 1-1 19z" fill="#fff"/>`;
  const star = (x, y, r, c) => `<path d="M${Array.from({length:10}, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r; return `${f(x + q * Math.cos(a))} ${f(y + q * Math.sin(a))}`; }).join('L')}z" fill="${c}" stroke="${c}" stroke-width="${f(r * .3)}" stroke-linejoin="round"/>`;
  const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14-1-10-11-4.5-11-1.5-11 0-8.5 0-7c0-1.5 1.5-4 4.5-4C10-11 14-1 0 9z" fill="${c}"/>`;
  const blossom = (x, y, r, c) => `<g>${[0, 72, 144, 216, 288].map(a => `<circle cx="${f(x + r * .62 * Math.sin(a * Math.PI / 180))}" cy="${f(y - r * .62 * Math.cos(a * Math.PI / 180))}" r="${f(r * .5)}" fill="${c}"/>`).join('')}<circle cx="${x}" cy="${y}" r="${f(r * .28)}" fill="#f6c453"/></g>`;
  const rose = (x, y, r, a, b) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><path d="M${x - r * .75} ${y + r * .1}a${r * .75} ${r * .7} 0 0 0 ${r * 1.5} 0M${x - r * .5} ${y - r * .15}a${r * .5} ${r * .5} 0 0 1 ${r} 0a${r * .4} ${r * .4} 0 0 1-${r * .75} .2" fill="none" stroke="${b}" stroke-width="${f(r * .2)}" stroke-linecap="round"/>`;
  /* 掛在上緣、會擺動的東西 */
  const hang = (x, len, inner, i, c = '#fff') => `<g class="ws-swing" style="transform-origin:${x}px 0;animation-delay:${-i * .9}s"><path d="M${x} -6V${len}" stroke="${c}" stroke-width="1.4"/>${inner}</g>`;
  /* 選到時放出的彩花：從 (x,y) 飛到 (dx,dy) */
  const burst = (list, draw) => `<g class="ws-burst">${list.map(([x, y, dx, dy, r = 0], i) => `<g class="ws-bit" style="--dx:${dx}px;--dy:${dy}px;--r:${r}deg;--d:${i * 45}ms">${draw(x, y, i)}</g>`).join('')}</g>`;
  const fall = (xs, draw) => `<g>${xs.map((x, i) => `<g class="ws-fall" style="animation-delay:${-i * 2.3}s;animation-duration:${8 + i % 3 * 1.5}s">${draw(x, i)}</g>`).join('')}</g>`;
  const table = c => `<path d="M0 194Q160 180 320 194V232H0z" fill="${c}"/>`;

  const scenes = {
    baby: () => `
      <rect width="320" height="230" fill="url(#ws-baby)"/>
      <g class="ws-far"><circle cx="160" cy="112" r="84" fill="#fff" opacity=".3"/><circle cx="160" cy="112" r="60" fill="#fff" opacity=".3"/>
        ${[[118, 26], [28, 104], [292, 118], [206, 34], [98, 74], [222, 88]].map(([x, y], i) => `<circle class="ws-twinkle" style="animation-delay:${-i * .7}s" cx="${x}" cy="${y}" r="2.4" fill="#fff"/>`).join('')}</g>
      <g class="ws-mid">
        ${hang(48, 48, star(48, 58, 11, '#ffd978'), 0)}
        ${hang(84, 22, star(84, 30, 8, '#ffc2c9'), 1)}
        ${hang(262, 34, `<path d="M268 34a24 24 0 1 0 17 38 20 20 0 0 1-17-38z" fill="#ffe08f"/><path d="M258 60q3 3 6 0" fill="none" stroke="#c98f2f" stroke-width="1.8" stroke-linecap="round"/><circle cx="256" cy="67" r="3" fill="#ffb7a8" opacity=".8"/>`, 2)}
        <g class="ws-drift">${cloud(18, 128, .95, .95)}</g><g class="ws-drift b">${cloud(242, 134, .85, .95)}</g></g>
      ${table('#fffaf6')}
      <g class="ws-near">${stand('#ffffff', '#c3cde6')}
        ${tier(160, 128, 56, 46, '#fdf3e6', '#fffaf1')}
        ${drip(160, 128, 56, [9, 16, 8, 18, 11, 15, 7, 14], '#b9cdf0')}<ellipse cx="160" cy="128" rx="56" ry="9.5" fill="#cbdaf5"/>
        ${piping(160, 174, 56, 13, 5.5, '#fff')}
        ${candle(196, 129, 26, '#f3a6b4')}
        <g class="ws-bear"><ellipse cx="150" cy="117" rx="17" ry="15" fill="#c99a6f"/><ellipse cx="150" cy="120" rx="10" ry="10" fill="#f0d8bb"/>
          <ellipse cx="137" cy="129" rx="7" ry="5.5" fill="#b98659"/><ellipse cx="163" cy="129" rx="7" ry="5.5" fill="#b98659"/>
          <g class="ws-arm"><ellipse cx="134" cy="112" rx="5" ry="9" transform="rotate(28 134 112)" fill="#b98659"/></g><g class="ws-arm r"><ellipse cx="166" cy="112" rx="5" ry="9" transform="rotate(-28 166 112)" fill="#b98659"/></g>
          <g class="ws-head"><circle cx="134" cy="75" r="8" fill="#c99a6f"/><circle cx="134" cy="75" r="4" fill="#f3b9ae"/><circle cx="166" cy="75" r="8" fill="#c99a6f"/><circle cx="166" cy="75" r="4" fill="#f3b9ae"/>
            <ellipse cx="150" cy="89" rx="22" ry="19" fill="#d3a67c"/><ellipse cx="150" cy="96" rx="10" ry="7.5" fill="#f7e5cf"/><ellipse cx="150" cy="92.5" rx="3.4" ry="2.4" fill="#5b3a2c"/><path d="M146 98q4 3.5 8 0" fill="none" stroke="#5b3a2c" stroke-width="1.6" stroke-linecap="round"/>
            <g class="ws-eyes" fill="#4a2f25"><circle cx="141" cy="87" r="2.5"/><circle cx="159" cy="87" r="2.5"/></g><circle cx="135" cy="94" r="3.6" fill="#f2a291" opacity=".7"/><circle cx="165" cy="94" r="3.6" fill="#f2a291" opacity=".7"/></g></g></g>
      ${burst([[160, 90, -92, -46, 90], [160, 90, -58, -74, -60], [160, 90, 4, -80, 80], [160, 90, 60, -70, 120], [160, 90, 104, -30, -90], [160, 90, -112, 14, 60], [160, 90, 112, 26, 90]], (x, y, i) => star(x, y, 6 + i % 3 * 2, ['#ffd978', '#fff', '#ffb9c4'][i % 3]))}`,

    kids: () => `
      <rect width="320" height="230" fill="url(#ws-kids)"/>
      <g class="ws-far"><g class="ws-rays" style="transform-origin:160px 118px" fill="#fff" opacity=".3">${Array.from({length:12}, (_, i) => `<path transform="rotate(${i * 30} 160 118)" d="M160 118L138 -110H182z"/>`).join('')}</g></g>
      <g class="ws-mid">
        <g class="ws-flags"><path d="M-6 8Q80 46 160 22T326 10" fill="none" stroke="#b86a4b" stroke-width="1.6"/>${[[14, 15, 10], [46, 25, 9], [80, 30, 3], [114, 30, -6], [148, 25, -9], [182, 18, -9], [216, 13, -6], [250, 10, -2], [284, 9, 0]].map(([x, y, a], i) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-11 0H11L0 21z" fill="${['#f28b82', '#fff', '#7cc4c0', '#f7b84b', '#c79be0'][i % 5]}"/>`).join('')}</g>
        ${[[44, 92, '#f2857c', 0], [76, 72, '#74c1bd', 1], [276, 86, '#b98fdc', 2], [247, 108, '#f5ae3d', 3]].map(([x, y, c, i]) => `<g class="ws-up" style="--d:${i * 70}ms"><g class="ws-bob" style="animation-delay:${-i * 1.1}s"><path d="M${x} ${y + 22}q${i % 2 ? 7 : -7} 26 ${i < 2 ? 5 : -5} 80" fill="none" stroke="#b98a6a" stroke-width="1.2"/><ellipse cx="${x}" cy="${y}" rx="17" ry="21" fill="${c}"/><path d="M${x} ${y + 20}l-4 6h8z" fill="${c}"/><ellipse cx="${x - 6}" cy="${y - 8}" rx="3.6" ry="6" transform="rotate(24 ${x - 6} ${y - 8})" fill="#fff" opacity=".6"/></g></g>`).join('')}</g>
      ${table('#fffaf2')}
      <g class="ws-near">${stand('#ffffff', '#e3bd9b')}
        <g class="ws-hop">${tier(160, 138, 58, 36, '#ffd5cf', '#ffe6e0')}
        ${[[112, 160], [126, 167], [140, 163], [153, 171], [168, 164], [182, 170], [195, 162], [208, 158]].map(([x, y], i) => `<rect x="${x - 3.5}" y="${y - 1.5}" width="7" height="3" rx="1.5" transform="rotate(${i * 47} ${x} ${y})" fill="${['#f7b84b', '#74c1bd', '#fff', '#b98fdc'][i % 4]}"/>`).join('')}
        ${drip(160, 138, 58, [6, 12, 7, 14, 8, 13, 6, 11], '#fff')}<ellipse cx="160" cy="138" rx="58" ry="9.9" fill="#fff"/>
        ${tier(160, 102, 38, 34, '#a9dcd6', '#c4ebe6')}
        ${drip(160, 102, 38, [8, 14, 7, 16, 9, 13], '#f28b82')}<ellipse cx="160" cy="102" rx="38" ry="6.5" fill="#f7a29a"/>
        ${piping(160, 137, 38, 11, 4.2, '#ffe08f')}${piping(160, 174, 58, 13, 5.5, '#ffe08f')}
        ${candle(141, 102, 25, '#f7b84b', 0)}${candle(160, 104, 30, '#b98fdc', 1)}${candle(179, 102, 25, '#5fb5b0', 2)}</g></g>
      ${burst([[160, 84, -120, -30, 220], [160, 84, -86, -64, -180], [160, 84, -46, -72, 260], [160, 84, -14, -80, 140], [160, 84, 24, -78, -220], [160, 84, 58, -66, 180], [160, 84, 92, -52, -260], [160, 84, 124, -20, 200], [160, 84, -104, 28, 160], [160, 84, 108, 34, -160]], (x, y, i) => i % 3 ? `<rect x="${x - 5}" y="${y - 3}" width="10" height="6" rx="1.5" fill="${['#f28b82', '#74c1bd', '#f7b84b', '#b98fdc'][i % 4]}"/>` : `<circle cx="${x}" cy="${y}" r="4.5" fill="${['#f7b84b', '#f28b82', '#74c1bd', '#b98fdc'][i % 4]}"/>`)}`,

    love: () => `
      <rect width="320" height="230" fill="url(#ws-love)"/>
      <g class="ws-far"><g class="ws-beat" style="transform-origin:160px 104px">${heart(160, 112, 9.6, 'rgba(255,255,255,.28)')}${heart(160, 110, 7.2, 'rgba(255,255,255,.34)')}</g></g>
      ${fall([34, 92, 214, 288, 252], (x, i) => `<path d="M${x} -14c8 1 10 8 4 14-7-2-9-8-4-14z" fill="${['#e88ba3', '#fff', '#d9688a'][i % 3]}" opacity=".85"/>`)}
      ${table('#fff8f8')}
      <g class="ws-mid">
        <ellipse cx="55" cy="203" rx="33" ry="5" fill="#b5506f" opacity=".2"/>
        <rect x="28" y="164" width="54" height="38" rx="4" fill="#d9688a"/><rect x="49" y="164" width="12" height="38" fill="#ffe3b3"/>
        <g class="ws-lid"><rect x="24" y="153" width="62" height="14" rx="4" fill="#c44f75"/><rect x="49" y="153" width="12" height="14" fill="#ffedcb"/><path d="M55 153c-6-15-23-15-22-6 1 6 13 7 22 6zM55 153c6-15 23-15 22-6-1 6-13 7-22 6z" fill="#ffe3b3" stroke="#eabf7e" stroke-width="1.3"/><circle cx="55" cy="152" r="4.5" fill="#eabf7e"/></g>
        ${[[256, 'l'], [282, 'r']].map(([x, k]) => `<ellipse cx="${x}" cy="203" rx="12" ry="3" fill="#b5506f" opacity=".2"/><g class="ws-glass ${k}" style="transform-origin:${x}px 202px"><path d="M${x} 172v28M${x - 9} 202h18" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M${x - 9} 128h18l-1 32a8 13 0 0 1-16 0z" fill="#fff" opacity=".65"/><path d="M${x - 8.4} 143h16.8l-.6 17a7.5 12 0 0 1-15.6 0z" fill="#ffd18f"/>${[0, 1, 2].map(i => `<circle class="ws-fizz" style="animation-delay:${-i * .6}s" cx="${x - 3 + i * 3}" cy="164" r="1.5" fill="#fff"/>`).join('')}</g>`).join('')}</g>
      <g class="ws-near">${stand('#ffffff', '#dfa3b4')}
        ${tier(160, 124, 54, 50, '#fff3f1', '#fffaf8')}
        ${[-40, -13.5, 13.5, 40].map(x => `<path d="M${160 + x - 13} ${f(131 + 5 * (1 - Math.abs(x) / 54))}q13 17 26 0" fill="none" stroke="#e88ba3" stroke-width="4" stroke-linecap="round"/>`).join('')}
        ${[-27, 0, 27].map(x => heart(160 + x, 159, .62, '#d9688a')).join('')}
        ${piping(160, 174, 54, 13, 5.5, '#f7bccb')}
        <path d="M160 116V88" stroke="#c9a05a" stroke-width="2.4"/><g class="ws-beat fast" style="transform-origin:160px 78px">${heart(160, 80, 1.75, '#c44f75')}<ellipse cx="151" cy="69" rx="3" ry="4.5" transform="rotate(35 151 69)" fill="#fff" opacity=".55"/></g>
        ${candle(128, 122, 24, '#e9a2b6', 0)}${candle(192, 122, 24, '#e9a2b6', 1)}
        <path d="M138 126q-8-9-14-3 5 7 14 3zM182 126q8-9 14-3-5 7-14 3z" fill="#93b08a"/>
        ${rose(144, 119, 9, '#f2a0b4', '#d9688a')}${rose(176, 119, 9, '#f2a0b4', '#d9688a')}${rose(160, 121, 11, '#d9688a', '#a83a60')}</g>
      ${burst([[55, 150, -22, -84, -14], [55, 150, 12, -112, 12], [55, 150, 44, -78, 20], [55, 150, 2, -56, -8], [269, 128, -26, -66, -16], [269, 128, 14, -88, 14], [160, 78, -34, -56, -20], [160, 78, 36, -54, 20]], (x, y, i) => heart(x, y, .75 + i % 3 * .3, ['#c44f75', '#fff', '#ee7f9d'][i % 3]))}`,

    elder: () => `
      <rect width="320" height="230" fill="url(#ws-elder)"/>
      <g class="ws-far"><g class="ws-rays" style="transform-origin:160px 100px" stroke="#e2b658" stroke-width="2" stroke-linecap="round" opacity=".75">${Array.from({length:36}, (_, i) => `<path transform="rotate(${i * 10} 160 100)" d="M160 ${i % 2 ? 14 : 19}v${i % 2 ? -9 : -4}"/>`).join('')}</g>
        <circle cx="160" cy="100" r="75" fill="#fff6dc"/><circle cx="160" cy="100" r="68" fill="none" stroke="#e2b658" stroke-width="1.3"/></g>
      ${fall([88, 226, 128, 296], (x, i) => `<ellipse cx="${x}" cy="-12" rx="4.5" ry="3" transform="rotate(${i * 40} ${x} -12)" fill="${i % 2 ? '#fff' : '#f0a0a5'}"/>`)}
      <g class="ws-mid">
        ${[[44, 34, 0], [276, 24, 1]].map(([x, l, i]) => hang(x, l, `<rect x="${x - 9}" y="${l}" width="18" height="5" rx="2" fill="#d9a441"/><ellipse class="ws-lamp" cx="${x}" cy="${l + 22}" rx="23" ry="18" fill="#d8504d"/><path d="M${x} ${l + 4}v36M${x - 11} ${l + 6}q-7 16 0 32M${x + 11} ${l + 6}q7 16 0 32" fill="none" stroke="#f0857b" stroke-width="1.5"/><rect x="${x - 9}" y="${l + 39}" width="18" height="5" rx="2" fill="#d9a441"/><path d="M${x} ${l + 44}v18M${x - 4} ${l + 44}v14M${x + 4} ${l + 44}v14" stroke="#d9a441" stroke-width="1.7" stroke-linecap="round"/>`, i * 1.5, '#b98a3a')).join('')}
        <g class="ws-drift" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"><path d="M14 164h56M28 153h24a8 8 0 1 0-8-8"/><path d="M66 175H36"/></g>
        <g class="ws-drift b" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"><path d="M306 158h-56M294 147h-24a8 8 0 1 1 8-8"/><path d="M256 169h30"/></g></g>
      ${table('#fdfaf0')}
      <g class="ws-near">${stand('#ffffff', '#b9c6a2')}
        ${tier(160, 126, 56, 48, '#e8736b', '#f6d7c4')}
        ${piping(160, 127, 56, 13, 5, '#fff3dc')}${piping(160, 174, 56, 13, 5.5, '#fff3dc')}
        <circle cx="160" cy="157" r="15.5" fill="#f3cf7a"/><circle cx="160" cy="157" r="13" fill="none" stroke="#c4473f" stroke-width="1"/><text x="160" y="164.5" text-anchor="middle" font-family="'LXGW WenKai TC','Noto Serif TC',serif" font-weight="700" font-size="20" fill="#b43a35">壽</text>
        ${blossom(122, 152, 7, '#ffe1dc')}${blossom(198, 152, 7, '#ffe1dc')}
        ${candle(117, 124, 24, '#d8504d', 0)}${candle(203, 124, 24, '#d8504d', 1)}
        <g class="ws-hop">${[[141, 112, 1], [179, 112, 1], [160, 92, 1.08]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 14q-15 2-19-8 12-4 19 8zM2 14q15 2 19-8-12-4-19 8z" fill="#7fa574"/><path d="M0-20C5-13 18-10 18 2 18 12 9 16 0 16S-18 12-18 2C-18-10-5-13 0-20z" fill="url(#ws-peach)"/><path d="M1-17Q-7-2 0 13" fill="none" stroke="#dd6f7d" stroke-width="1.5" stroke-linecap="round" opacity=".7"/><ellipse cx="-9" cy="-1" rx="3" ry="5.5" transform="rotate(24)" fill="#fff" opacity=".55"/></g>`).join('')}</g></g>
      ${burst([[160, 90, -112, -20, 120], [160, 90, -84, -60, -90], [160, 90, -40, -80, 150], [160, 90, 8, -82, -120], [160, 90, 52, -74, 100], [160, 90, 90, -48, -140], [160, 90, 114, -6, 90]], (x, y, i) => blossom(x, y, 8 + i % 3 * 2, ['#f0989f', '#fff', '#f3cf7a'][i % 3]))}`
  };

  /* 四張圖共用的漸層，只需要放一份 */
  const lin = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    ${lin('ws-baby', '#b7c8ee', '#f8dfe0')}${lin('ws-kids', '#ffd08a', '#ffeccb')}${lin('ws-love', '#eda3b6', '#fbdfe3')}${lin('ws-elder', '#b5cfae', '#eaf0d6')}
    <linearGradient id="ws-shade"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#7a3048" stop-opacity=".2"/></linearGradient>
    <linearGradient id="ws-peach" x1=".5" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#ee7788"/><stop offset=".55" stop-color="#f9b4ae"/><stop offset="1" stop-color="#fde3cd"/></linearGradient>
    <radialGradient id="ws-glow"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient></defs></svg>`;
  document.body.insertAdjacentHTML('afterbegin', defs);

  const pick = id => Object.hasOwn(scenes, id) ? id : 'love';
  return { key: pick, svg: id => `<svg viewBox="0 0 320 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${scenes[pick(id)]()}</svg>` };
})();
