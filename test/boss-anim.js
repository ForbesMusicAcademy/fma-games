/* The animated bosses, shared by the home Boss Battle and the classroom screen. Plain SVG + CSS, no files.
   const boss = BossArt(containerElement, { kind: "amp", hue: 0 });
   kind: "amp"     a grumpy amp monster (the default)
         "cables"  a tangled knot of guitar leads; beating it shakes loops loose, and defeated it ends up neatly coiled
   BossArt.kinds lists them with their names.
   boss.setDamage(0..1)  how beaten up it looks (cracks at 25%, a horn snaps at 50%, tilt and dizzy at 75%)
   boss.hit(n)           reacts to n hits (knock-back, flash, POW burst; streaks of hits hit harder)
   boss.taunt()          smirks and bobs (a player missed)
   boss.die()            defeated
   Keep a copy in each folder that uses it (Home Practice and the classroom's iPad control page). */
(function(){
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#23231F", PINK = "#D4668C", GOLD = "#FFB805";
  const css = `
.ba{width:100%;height:100%;display:block;overflow:visible}
.ba-hitg{transform-box:view-box;transform-origin:200px 364px;transform:rotate(var(--tilt,0deg));transition:transform .5s}
.ba-all{transform-box:view-box;transform-origin:200px 364px;animation:ba-idle 3.2s ease-in-out infinite}
.ba.st3 .ba-all{animation-duration:1.1s}
@keyframes ba-idle{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,.978)}}
.ba.st1{--tilt:0deg}.ba.st3{--tilt:3deg}.ba.dead{--tilt:-11deg}
.ba.hit .ba-hitg{animation:ba-hit .56s cubic-bezier(.25,.6,.35,1)}
@keyframes ba-hit{
 0%{transform:rotate(var(--tilt,0deg))}
 14%{transform:translate(calc(var(--hd,1) * -24px * var(--hs,1)),5px) rotate(calc(var(--tilt,0deg) + var(--hd,1) * -6deg * var(--hs,1))) scale(.9,1.09)}
 38%{transform:translate(calc(var(--hd,1) * 11px * var(--hs,1)),0) rotate(calc(var(--tilt,0deg) + var(--hd,1) * 3.4deg)) scale(1.07,.93)}
 62%{transform:translate(calc(var(--hd,1) * -4px),0) rotate(calc(var(--tilt,0deg) + var(--hd,1) * -1.4deg)) scale(.985,1.015)}
 82%{transform:rotate(calc(var(--tilt,0deg) + var(--hd,1) * .6deg)) scale(1.008,.992)}
 100%{transform:rotate(var(--tilt,0deg))}}
.ba>ellipse:first-child{transform-box:fill-box;transform-origin:center}
.ba.taunt>ellipse:first-child{animation:ba-sh .9s}
@keyframes ba-sh{12%,46%,58%,88%{transform:scale(1.05)}28%{transform:scale(.84);opacity:.1}72%{transform:scale(.9);opacity:.13}}
.ba.taunt .ba-hitg{animation:ba-taunt .9s ease-in-out}
@keyframes ba-taunt{0%,100%{transform:rotate(var(--tilt,0deg))}
 12%{transform:rotate(var(--tilt,0deg)) scale(1.06,.91)}
 28%{transform:translateY(-22px) rotate(calc(var(--tilt,0deg) - 4deg)) scale(.97,1.04)}
 44%{transform:rotate(var(--tilt,0deg)) scale(1.06,.92)}
 56%{transform:rotate(var(--tilt,0deg)) scale(1.03,.96)}
 72%{transform:translateY(-15px) rotate(calc(var(--tilt,0deg) + 4deg)) scale(.98,1.03)}
 87%{transform:rotate(var(--tilt,0deg)) scale(1.05,.94)}}
.ba.dead .ba-hitg{animation:ba-fall 1s cubic-bezier(.3,0,.4,1) forwards}
@keyframes ba-fall{0%{transform:rotate(0)}14%{transform:scale(1.05,.93)}36%{transform:translateY(-18px) rotate(5deg)}64%{transform:translateY(12px) rotate(-14deg) scale(1.04,.95);animation-timing-function:ease-out}80%{transform:translateY(5px) rotate(-9deg)}100%{transform:translateY(12px) rotate(-11deg)}}
.ba.dead .ba-all{animation:none}
/* eyes */
.ba-eye,.ba-pup,.ba-brow{transform-box:fill-box;transform-origin:center;transition:transform .16s cubic-bezier(.3,1.6,.5,1)}
.ba-eye{animation:ba-blink 5s infinite}
.ba-eye.r{animation-delay:.05s}
@keyframes ba-blink{0%,95.4%,100%{transform:scaleY(1)}97%,97.8%{transform:scaleY(.08)}}
.ba.hit .ba-pup{transform:scale(.5)}
.ba.hit .ba-brow{transform:translateY(9px)}
.ba.taunt .ba-brow{transform:translateY(-5px)}
.ba.st2 .ba-pup.l{transform:translate(-5px,2px)}
/* the Amp: the speaker cone thumps under the cloth, and it roars when you miss */
.ba-cone,.ba-maw{transform-box:fill-box;transform-origin:center}
.ba-maw{transform-origin:50% 0}
.ba-cone{animation:ba-cone 1.6s ease-in-out infinite}
@keyframes ba-cone{0%,60%,100%{transform:none}12%{transform:scale(1.06)}26%{transform:scale(.985)}}
.ba.rage .ba-cone{animation-duration:.8s}
.ba.taunt .ba-cone{animation-duration:.18s}
.ba.taunt .ba-maw{animation:ba-maw .9s ease-in-out}
@keyframes ba-maw{12%{transform:scaleY(.8)}26%,34%{transform:scale(1.03,1.16)}50%{transform:scaleY(.85)}68%,76%{transform:scale(1.03,1.14)}}
.ba.hit .ba-maw{animation:ba-ouch .56s}
@keyframes ba-ouch{16%,40%{transform:scale(.86,.74)}}
.ba-handle{transform-box:view-box;transform-origin:200px 50px}
.ba.hit .ba-handle{animation:ba-hdl .56s}
@keyframes ba-hdl{20%{transform:scaleY(.6)}50%{transform:scaleY(1.2)}75%{transform:scaleY(.95)}}
.ba.dead .ba-cone,.ba.dead .ba-maw{animation:none}
.ba-led{animation:ba-led 1.6s ease-in-out infinite}
@keyframes ba-led{0%,100%{opacity:1}50%{opacity:.45}}
.ba.st3 .ba-led{fill:#C0392B;animation-duration:.35s}
/* damage appears by stage (the stage classes are cumulative: st1, st1 st2, st1 st2 st3) */
.ba .d1,.ba .d2,.ba .d3,.ba .dd{opacity:0;transition:opacity .4s}
.ba.st1 .d1,.ba.st2 .d2,.ba.st3 .d3,.ba.dead .dd{opacity:1}
.ba.dead .ba-pup,.ba.dead .ba-spiral{opacity:0}
.ba.st3 .ba-pup.r{opacity:0}
.ba-horn{transition:transform .6s}
.ba.st3 .ba-horn.r{transform-box:view-box;transform-origin:300px 56px;transform:rotate(24deg)}
.ba.st2 .ba-horn.l{animation:ba-horn .9s ease-in forwards}
@keyframes ba-horn{0%{transform:none;opacity:1}100%{transform:translate(-70px,280px) rotate(-130deg);opacity:0}}
.ba.st3 .k2{animation:ba-knob 1s ease-in forwards}
@keyframes ba-knob{0%{transform:none;opacity:1}100%{transform:translate(10px,300px);opacity:0}}
.ba-spark{opacity:0;animation:ba-spark 2.4s infinite}
.ba.st3 .ba-spark{animation-duration:.9s}
@keyframes ba-spark{0%,70%,100%{opacity:0;transform:scale(.2)}78%{opacity:1;transform:scale(1.1)}90%{opacity:.8;transform:scale(.7)}}
.ba-smoke{opacity:0;transform-box:fill-box;transform-origin:center;animation:ba-smoke 2.4s ease-out infinite}
@keyframes ba-smoke{0%{opacity:.0;transform:translateY(0) scale(.5)}20%{opacity:.7}100%{opacity:0;transform:translateY(-90px) scale(1.7)}}
.ba-sweat{animation:ba-sweat 1.4s ease-in infinite}
@keyframes ba-sweat{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(46px);opacity:0}}
.ba-flash{opacity:0}
.ba.hit .ba-flash{animation:ba-flash .3s ease-out}
@keyframes ba-flash{0%{opacity:.75}100%{opacity:0}}
.ba-pow{transform-box:fill-box;transform-origin:center;animation:ba-pow .8s ease-out forwards;pointer-events:none}
@keyframes ba-pow{0%{opacity:0;transform:scale(.3) rotate(-8deg)}18%{opacity:1;transform:scale(1.15) rotate(3deg)}60%{opacity:1;transform:scale(1) rotate(0)}100%{opacity:0;transform:translateY(-26px) scale(1)}}
@media (prefers-reduced-motion:reduce){.ba *{animation:none!important;transition:none!important}.ba-pow{animation:none!important;opacity:0}}
`;
  function injectCss(){
    if(document.getElementById("ba-css")) return;
    const s = document.createElement("style"); s.id = "ba-css"; s.textContent = css + cableCss; document.head.appendChild(s);
  }
  const burstPath = (cx, cy, r1, r2, n) => {
    let d = ""; for(let i = 0; i < n * 2; i++){ const a = Math.PI * i / n, r = i % 2 ? r2 : r1; d += (i ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1); }
    return d + "Z";
  };
  const starP = "M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5Z";
  // (the spark's own animation sets transform, so its position goes on a wrapper)
  const sp = (x, y, delay) => `<g class="d1"><g transform="translate(${x} ${y})"><path class="ba-spark" d="${starP}" fill="${GOLD}" style="animation-delay:${delay}s"/></g></g>`;
  const stroke = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
  const SVG = `<svg class="ba" viewBox="0 0 400 400" xmlns="${NS}" aria-hidden="true">
  <ellipse cx="200" cy="380" rx="130" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all">
    <path d="M96 356 h38 l-5 21 h-28Z M266 356 h38 l-5 21 h-28Z" fill="#2a2a29" ${stroke} stroke-width="7"/>
    <g class="ba-handle"><path d="M158 50 Q160 25 182 25 H218 Q240 25 242 50" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M158 50 Q160 25 182 25 H218 Q240 25 242 50" fill="none" stroke="#6b4a33" stroke-width="8" stroke-linecap="round"/></g>
    <g class="ba-horn l"><path d="M78 58 Q70 26 92 6 Q100 34 134 54Z" fill="${PINK}" ${stroke} stroke-width="8"/><path d="M89 48 Q84 32 91 20" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/></g>
    <g class="ba-horn r"><path d="M322 58 Q330 26 308 6 Q300 34 266 54Z" fill="${PINK}" ${stroke} stroke-width="8"/><path d="M311 48 Q315 34 309 22" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/></g>
    <path class="d2" d="M80 56 L88 40 L97 47 L106 38 L124 54" fill="${PINK}" ${stroke} stroke-width="7"/>
    <defs><pattern id="ba-tolex" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M2 4 l3 1 M9 2 l2 2 M6 10 l3 -1 M12 9 l1 3 M1 12 l2 1" stroke="#fff" stroke-opacity=".1" stroke-width="1.6" stroke-linecap="round"/></pattern>
      <pattern id="ba-cloth" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0 L10 10 M10 0 L0 10" stroke="#3b342a" stroke-opacity=".42" stroke-width="1.5"/><path d="M0 5 H10" stroke="#e9d5a4" stroke-opacity=".17" stroke-width="1.4"/></pattern>
      <clipPath id="ba-box"><rect x="50" y="48" width="300" height="316" rx="34"/></clipPath><clipPath id="ba-grille"><rect x="70" y="130" width="260" height="214" rx="22"/></clipPath></defs>
    <rect x="50" y="48" width="300" height="316" rx="34" fill="#4a4a50"/>
    <g clip-path="url(#ba-box)"><rect x="50" y="48" width="300" height="316" fill="url(#ba-tolex)"/><path d="M326 40 Q334 200 322 334 Q200 356 44 346 V372 H360 V40Z" fill="#000" opacity=".22"/><path d="M60 122 V84 Q60 58 86 57 H200" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="5" stroke-linecap="round"/></g>
    <rect x="50" y="48" width="300" height="316" rx="34" fill="none" ${stroke} stroke-width="10"/>
    ${[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(c => `<g transform="translate(${c[0] > 0 ? 50 : 350} ${c[1] > 0 ? 48 : 364}) scale(${c[0]} ${c[1]})"><path d="M0 44 V34 Q0 0 34 0 H44 Q44 13 31 16 Q17 18 16 31 Q13 44 0 44Z" fill="#cfd4d8" ${stroke} stroke-width="6"/><circle cx="17" cy="17" r="3.6" fill="${INK}"/></g>`).join("")}
    <rect x="72" y="70" width="256" height="44" rx="12" fill="#e9c065" ${stroke} stroke-width="5"/><path d="M80 78 H318" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/><path d="M75 104 H325 V106 Q324 111 316 111 H84 Q76 111 75 106Z" fill="#000" opacity=".13"/>
    ${[100, 140, 180].map((x, i) => `<g class="k${i + 1}"><circle cx="${x}" cy="92" r="13" fill="#2f2f33" ${stroke} stroke-width="4"/><path d="M${x} 92 L${x + [-5, 0, 6][i]} ${92 - [7, 9, 7][i]}" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/></g>`).join("")}
    <rect class="ba-led" x="228" y="83" width="78" height="18" rx="9" fill="${PINK}" ${stroke} stroke-width="4"/><path d="M237 88 H262" stroke="#fff" stroke-opacity=".6" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="70" y="130" width="260" height="214" rx="22" fill="#94866a"/>
    <g clip-path="url(#ba-grille)"><circle class="ba-cone" cx="200" cy="240" r="98" fill="#5d5343" opacity=".5"/><circle class="ba-cone" cx="200" cy="240" r="98" fill="none" stroke="#4b4235" stroke-opacity=".55" stroke-width="7"/><rect x="70" y="130" width="260" height="214" fill="url(#ba-cloth)"/><path d="M70 130 H330 V146 Q200 138 84 148 V344 H70Z" fill="#000" opacity=".24"/></g>
    <rect x="70" y="130" width="260" height="214" rx="22" fill="none" stroke="${INK}" stroke-width="13"/><rect x="70" y="130" width="260" height="214" rx="22" fill="none" stroke="${GOLD}" stroke-width="4"/>
    <g class="d2"><path d="M262 312 L280 298 L290 308 L312 300 L306 318 L318 332 L292 330 L278 338 L274 322Z" fill="${INK}"/><circle cx="291" cy="317" r="9" fill="#5a5a5c" stroke="#8c8c90" stroke-width="2.5"/></g>
    ${[["l", 140, 150], ["r", 260, 250]].map(([c, x, px]) => `<g class="ba-eye ${c}"><circle cx="${x}" cy="206" r="37" fill="#fff" ${stroke} stroke-width="6"/><path d="M${x - 33} 200 A34 34 0 0 1 ${x + 33} 200 Q${x} 184 ${x - 33} 200Z" fill="${INK}" opacity=".13"/><g class="ba-pup ${c}"><circle cx="${px}" cy="212" r="15" fill="${INK}"/><circle cx="${px - 5}" cy="206" r="4.6" fill="#fff"/></g>${c === "r" ? `
      <path class="d3 ba-spiral" d="M260 206 m0 0 a4 4 0 1 1 8 0 a9 9 0 1 1 -18 0 a14 14 0 1 1 28 0 a19 19 0 1 1 -38 0 a24 24 0 1 1 48 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` : ""}</g>`).join("")}
    <path class="dd" d="M118 184 L162 228 M162 184 L118 228 M238 184 L282 228 M282 184 L238 228" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path class="ba-brow" d="M90 158 Q96 150 106 154 L178 180 Q184 192 172 196 L98 176 Q86 170 90 158Z M310 158 Q304 150 294 154 L222 180 Q216 192 228 196 L302 176 Q314 170 310 158Z" fill="${INK}"/>
    <g class="ba-maw"><path d="M108 286 Q200 248 292 286 Q296 332 262 336 Q200 344 138 336 Q104 332 108 286Z" fill="#4a1622" ${stroke} stroke-width="7"/>
      <path d="M150 334 Q200 304 250 334 Q200 341 150 334Z" fill="${PINK}"/>
      <path d="M113 288 Q200 253 287 288 L274 318 L246 291 L223 319 L200 289 L177 319 L154 291 L126 318Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M118 291 Q200 260 282 291" fill="none" stroke="#c9c3b4" stroke-width="4"/>
      <path class="d2" d="M177 283 L200 280 L200 289 L177 319 L163 301Z" fill="#4a1622"/>
      <path class="dd" d="M168 322 Q166 366 192 366 Q216 364 214 322Z" fill="${PINK}" ${stroke} stroke-width="5"/></g>
    <path class="d1" d="M146 138 L168 156 L152 172" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="d1" transform="rotate(-16 96 252)"><rect x="76" y="243" width="42" height="17" rx="6" fill="#f2cf9a" ${stroke} stroke-width="4"/><rect x="90" y="243" width="14" height="17" fill="#dfae72"/></g>
    <path class="d2" d="M352 170 L330 182 L342 200 L322 214" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="d3" d="M52 300 L78 312 L70 330 L100 340" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="d3"><path class="ba-sweat" d="M322 142 Q334 164 322 176 Q310 164 322 142Z" fill="#8ECAE6" stroke="${INK}" stroke-width="3"/></g>
    ${sp(158, 168, 0)}${sp(286, 172, 1.1)}${sp(120, 330, .5)}
    <g class="d2"><circle class="ba-smoke" cx="190" cy="40" r="18" fill="#bbb"/><circle class="ba-smoke" cx="215" cy="46" r="14" fill="#ccc" style="animation-delay:1.2s"/></g>
    <g class="d3"><circle class="ba-smoke" cx="170" cy="46" r="16" fill="#aaa" style="animation-delay:.6s"/></g>
    <g class="dd"><circle class="ba-smoke" cx="240" cy="44" r="20" fill="#999" style="animation-delay:.3s"/><circle class="ba-smoke" cx="150" cy="44" r="20" fill="#999" style="animation-delay:.9s"/></g>
    <rect class="ba-flash" x="50" y="48" width="300" height="316" rx="34" fill="#fff"/>
  </g></g>
  <g class="ba-fx"></g>
</svg>`;
  /* ---- the cable knot ---- */
  const SKY = "#4A9CC2";
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy}`;
  // a lead: a thick ink outline with the coloured cable on top
  // (in shadow along its lower edge, with a shine running along the top)
  const lead = (d, col, cls, tf) => `<g${cls ? ` class="${cls}"` : ""}${tf ? ` transform="${tf}"` : ""}><path d="${d}" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.6 5)"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="46 12 14 58" transform="translate(-1 -4)"/></g>`;
  // a jack plug with two little eyes, drawn pointing up from 0,0 (where its lead joins)
  const plug = () => `<rect x="-12" y="-46" width="24" height="44" rx="6" fill="${GOLD}" ${stroke} stroke-width="6"/><path d="M8 -41 V-8" stroke="#000" stroke-opacity=".18" stroke-width="4"/><path d="M-7.5 -40 V-34" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/><path d="M-11 -9 H11 M-11 -14 H11" stroke="#b87f00" stroke-width="2"/>
      <rect x="-15" y="-54" width="30" height="11" rx="4" fill="${INK}"/>
      <rect x="-5.5" y="-84" width="11" height="32" rx="3" fill="#d9dde0" ${stroke} stroke-width="5"/>
      <circle cy="-88" r="7" fill="#d9dde0" ${stroke} stroke-width="5"/>
      <circle cx="-5" cy="-24" r="5" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="5" cy="-24" r="5" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="-4" cy="-23" r="2.2" fill="${INK}"/><circle cx="6" cy="-23" r="2.2" fill="${INK}"/>
      <g transform="translate(0 -100)"><path class="ba-spark" d="${starP}" fill="${GOLD}"/></g>`;
  // a lead's tail out of the knot, ending in a plug; the whole thing pivots at the knot (for drooping)
  const tail = (cls, x0, y0, d, col, px, py, ang, delay) => `<g class="ba-plug ${cls}" style="transform-box:view-box;transform-origin:${x0}px ${y0}px"><g class="ba-sway" style="transform-box:view-box;transform-origin:${x0}px ${y0}px;--d:${-delay}s">${lead(d, col)}` +
    `<g transform="translate(${px} ${py}) rotate(${ang})" style="--d:${delay}s">${plug()}</g></g></g>`;
  const CABLES = `<svg class="ba cables" viewBox="0 0 400 400" xmlns="${NS}" aria-hidden="true">
  <ellipse cx="200" cy="380" rx="130" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all">
    <g class="ba-knot"><g transform="translate(200 222) scale(1.1) translate(-200 -215)">
      ${tail("l", 108, 250, "M108 250 C70 240 52 210 58 176", SKY, 58, 176, -14, 0)}
      ${tail("r", 296, 160, "M296 160 C326 150 340 136 338 118", PINK, 338, 118, 24, .7)}
      ${tail("t", 200, 104, "M200 104 C200 80 182 66 160 66", GOLD, 160, 66, -70, 1.4)}
      <circle cx="200" cy="215" r="112" fill="#2f2f2d" ${stroke} stroke-width="10"/>
      ${lead(ell(200, 215, 108, 50), PINK, "ba-loop a", "rotate(22 200 215)")}
      ${lead(ell(200, 215, 108, 50), SKY, "ba-loop b", "rotate(-38 200 215)")}
      ${lead(ell(200, 215, 108, 50), GOLD, "ba-loop c", "rotate(84 200 215)")}
      ${lead(ell(200, 215, 92, 40), "#4fb86a", "ba-loop d", "rotate(-4 200 215)")}
      <circle cx="200" cy="222" r="72" fill="#4a4550" ${stroke} stroke-width="6"/><path d="M256 180 A68 68 0 0 1 146 264 A76 76 0 0 0 256 180Z" fill="#000" opacity=".25"/><path d="M146 196 Q154 172 176 162" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="6" stroke-linecap="round"/>
      <g class="ba-eye l"><circle cx="172" cy="206" r="25" fill="#fff" ${stroke} stroke-width="5"/><g class="ba-pup l"><circle cx="178" cy="211" r="10.5" fill="${INK}"/><circle cx="174.5" cy="207" r="3.3" fill="#fff"/></g></g>
      <g class="ba-eye r"><circle cx="228" cy="206" r="25" fill="#fff" ${stroke} stroke-width="5"/><g class="ba-pup r"><circle cx="222" cy="211" r="10.5" fill="${INK}"/><circle cx="218.5" cy="207" r="3.3" fill="#fff"/></g>
        <path class="d3 ba-spiral" d="M228 206 m0 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -14 0 a11 11 0 1 1 22 0 a15 15 0 1 1 -30 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></g>
      <path class="ba-brow" d="M136 173 Q141 166 149 170 L193 186 Q198 195 188 198 L142 186 Q133 182 136 173Z M264 173 Q259 166 251 170 L207 186 Q202 195 212 198 L258 186 Q267 182 264 173Z" fill="${INK}" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>
      <g class="ba-maw"><path d="M160 260 Q200 236 240 260 Q242 286 222 288 Q200 291 178 288 Q158 286 160 260Z" fill="#4a1622" ${stroke} stroke-width="5"/><path d="M182 287 Q200 274 218 287 Q200 290 182 287Z" fill="${PINK}"/><path d="M163 261 Q200 240 237 261 L228 279 L213 263 L200 280 L187 263 L172 279Z" fill="#fff" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/></g>
      <g class="d3"><path class="ba-sweat" d="M276 170 Q286 188 276 198 Q266 188 276 170Z" fill="#8ECAE6" stroke="${INK}" stroke-width="3"/></g>
      <circle class="ba-flash" cx="200" cy="215" r="118" fill="#fff"/>
    </g></g>
    ${lead("M136 300 C104 344 100 376 140 372 C178 368 170 336 162 320", PINK, "d1 ba-loose")}
    ${lead("M262 304 C298 342 306 376 268 374 C232 372 238 340 244 324", SKY, "d2 ba-loose")}
    ${lead("M308 236 C356 252 368 296 336 310 C308 322 302 288 310 270", GOLD, "d3 ba-loose")}
    <g class="dd">
      ${lead(ell(200, 332, 158, 46), PINK)}${lead(ell(200, 324, 128, 36), PINK)}${lead(ell(200, 316, 98, 26), PINK)}
      <rect x="184" y="272" width="32" height="96" rx="8" fill="${GOLD}" ${stroke} stroke-width="5"/>
      <g transform="translate(352 344) rotate(70)">${plug()}</g>
      <g transform="translate(200 312)"><circle cx="-34" r="17" fill="#fff" ${stroke} stroke-width="4.5"/><circle cx="34" r="17" fill="#fff" ${stroke} stroke-width="4.5"/>
        <path d="M-43 -9 L-25 9 M-25 -9 L-43 9 M25 -9 L43 9 M43 -9 L25 9" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
    </g>
  </g></g>
  <g class="ba-fx"></g>
</svg>`;
  const cableCss = `
.ba.cables .ba-loop{transition:opacity .45s,transform .45s}
.ba.cables.st1 .ba-loop.a,.ba.cables.st2 .ba-loop.b,.ba.cables.st3 .ba-loop.d{opacity:0}
.ba.cables .ba-plug{transition:transform .7s cubic-bezier(.3,1.4,.5,1)}
.ba.cables.st2 .ba-plug.l{transform:rotate(-95deg)}
.ba.cables.st3 .ba-plug.t{transform:rotate(-55deg)}
.ba-sway{animation:ba-sway 2.6s ease-in-out var(--d,0s) infinite}
@keyframes ba-sway{0%,100%{transform:rotate(-3.5deg)}50%{transform:rotate(4.5deg)}}
.ba.cables.rage .ba-sway{animation-duration:1.2s}
.ba.cables.taunt .ba-sway{animation-duration:.34s}
.ba.cables.hit .ba-sway{animation:ba-swhip .56s ease-out}
@keyframes ba-swhip{25%{transform:rotate(calc(var(--hd,1) * 17deg))}55%{transform:rotate(calc(var(--hd,1) * -10deg))}80%{transform:rotate(calc(var(--hd,1) * 4deg))}}
.ba.cables .ba-spark{animation-delay:var(--d,0s)}
.ba.cables.taunt .ba-spark{animation-duration:.5s}
.ba.cables .ba-knot{transition:opacity .5s}
.ba.cables.dead .ba-knot,.ba.cables.dead .ba-loose{opacity:0}
.ba.cables.dead{--tilt:0deg}
.ba.cables.dead .ba-hitg{animation:none;transform:none}
`;
  const KINDS = { amp: () => SVG, cables: () => CABLES };
  const NAMES = { amp: "The Amp", cables: "The Tangle" };
  const WORDS = ["POW", "BAM", "WHAM", "ZAP", "BOOM", "THWACK"];
  window.BossArt = function(el, opt){
    injectCss();
    opt = opt || {};
    const kind = KINDS[opt.kind] ? opt.kind : "amp";
    if(opt.gold) el.classList.add("ba-gold"); else el.classList.remove("ba-gold");
    el.innerHTML = KINDS[kind]();
    const svg = el.querySelector("svg"), fx = svg.querySelector(".ba-fx");
    let stage = 0, dead = false, combo = 0, comboAt = 0, dir = 1, hueDeg = opt.hue || 0;
    const wrapFilter = () => { el.style.filter = (hueDeg ? "hue-rotate(" + hueDeg + "deg) " : "") + (dead && kind === "amp" ? "grayscale(.9) brightness(.85)" : ""); };
    wrapFilter();
    const flick = (cls, ms) => { svg.classList.remove(cls); void svg.getBoundingClientRect(); svg.classList.add(cls); setTimeout(() => svg.classList.remove(cls), ms); };
    function pow(scale){
      const x = 100 + Math.random() * 200, y = 120 + Math.random() * 180, w = WORDS[Math.floor(Math.random() * WORDS.length)];
      const g = document.createElementNS(NS, "g"); g.setAttribute("class", "ba-pow");
      g.innerHTML = `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${scale})"><path d="${burstPath(0, 0, 58, 30, 9)}" fill="${GOLD}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
        `<text y="11" text-anchor="middle" font-family="Nunito,ui-rounded,system-ui,sans-serif" font-weight="900" font-size="30" fill="#fff" stroke="${INK}" stroke-width="7" paint-order="stroke">${w}!</text></g>`;
      fx.appendChild(g); setTimeout(() => g.remove(), 850);
    }
    return {
      setDamage(f){
        if(dead) return;
        f = Math.max(0, Math.min(1, f || 0));
        const st = f >= 0.75 ? 3 : f >= 0.5 ? 2 : f >= 0.25 ? 1 : 0;
        if(st === stage) return;
        stage = st;
        for(let i = 1; i <= 3; i++) svg.classList.toggle("st" + i, i <= st);
      },
      hit(n){
        if(dead) return;
        const now = performance.now();
        combo = now - comboAt < 2500 ? combo + (n || 1) : (n || 1); comboAt = now;
        dir = -dir;
        svg.style.setProperty("--hd", dir);
        svg.style.setProperty("--hs", Math.min(2.2, 1 + 0.22 * (combo - 1) + 0.1 * ((n || 1) - 1)).toFixed(2));
        flick("hit", 580);
        // a classroom full of hits would bury the boss in bursts: at most two at a time, kept smaller
        const bursts = (n || 1) >= 3 ? 2 : 1;
        for(let i = 0; i < bursts; i++) setTimeout(() => { if(fx.children.length < 3) pow(0.55 + Math.min(0.3, combo * 0.04)); }, i * 110);
      },
      taunt(){ if(!dead) flick("taunt", 920); },
      rage(on){ if(!dead) svg.classList.toggle("rage", on !== false); },      // the boss's second phase (half its health gone)
      die(){
        if(dead) return;
        dead = true; stage = 3;
        svg.classList.add("st1", "st2", "st3", "dead"); wrapFilter();
      },
      reset(){
        dead = false; stage = 0; combo = 0;
        svg.classList.remove("st1", "st2", "st3", "dead", "hit", "taunt", "rage"); wrapFilter();
      }
    };
  };
  Object.defineProperty(window.BossArt, "kinds", { get: () => Object.keys(KINDS).map(k => [k, NAMES[k]]) });
  /* More bosses live in their own files (boss-art-*.js, loaded after this one) and add themselves here:
       BossArt.register("metronome", { name: "Tick-Tock", svg: () => `<svg class="ba metronome" ...>`, css: `...` });
     The SVG follows the same rules as the two above: a 400x400 viewBox, an outer <g class="ba-hitg"><g class="ba-all">,
     the shared classes (.ba-eye/.ba-pup/.ba-brow/.ba-flash/.d1/.d2/.d3/.dd), and a <g class="ba-fx"> last. The classes set on
     the <svg>: st1 st2 st3 (damage, cumulative), hit, taunt (the boss's own attack when a player misses), rage (half its
     health gone, stays on) and dead. */
  window.BossArt.register = (kind, def) => {
    KINDS[kind] = def.svg; NAMES[kind] = def.name || kind;
    if(def.css){ const s = document.createElement("style"); s.textContent = def.css; document.head.appendChild(s); }
  };
  window.BossArt.name = kind => NAMES[kind] || NAMES.amp;
  // the rare golden boss (a surprise, worth more picks): a warm gold sheen over the whole boss
  { const s = document.createElement("style"); s.textContent = `.ba-gold .ba{filter:sepia(.55) saturate(2.2) hue-rotate(-12deg) brightness(1.08) drop-shadow(0 0 14px rgba(255,200,40,.85))}`; document.head.appendChild(s); }
})();
