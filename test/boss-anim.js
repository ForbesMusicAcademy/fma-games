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
/* what it shouts when you miss */
.ba-yell{opacity:0;transform-box:fill-box;transform-origin:center}
.ba.taunt .ba-yell{animation:ba-yell .72s .2s ease-out both}
@keyframes ba-yell{0%{opacity:0;transform:scale(.2)}18%{opacity:1;transform:scale(1.22) rotate(3deg)}28%{transform:translateX(-5px)}38%{transform:translateX(5px)}48%{transform:translateX(-3px)}58%{transform:none}82%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
/* it's a heavy wooden box: every thump of the speaker shoves it off the floor a touch, a knock tips it on to one corner and it thuds back down */
.ba.amp .ba-all{animation:ba-thump 1.6s infinite}
@keyframes ba-thump{0%,60%,100%{transform:none}7%{transform:translateY(-5px) scale(1.012,1.006);animation-timing-function:cubic-bezier(.6,0,.9,.6)}18%{transform:scale(1.02,.978)}30%{transform:scale(.996,1.006)}40%{transform:none}}
.ba.amp.rage .ba-all{animation-duration:.8s}
.ba.amp.hit .ba-hitg{transform-origin:calc(200px - var(--hd,1)*136px) 372px;animation:ba-tip .72s}
@keyframes ba-tip{0%{transform:rotate(var(--tilt,0deg))}15%{transform:translateX(calc(var(--hd,1)*-12px*var(--hs,1))) rotate(calc(var(--hd,1)*-7deg*var(--hs,1))) scale(.97,1.03);animation-timing-function:cubic-bezier(.6,0,.9,.6)}42%{transform:scale(1.045,.95);animation-timing-function:cubic-bezier(.1,.6,.4,1)}56%{transform:rotate(calc(var(--hd,1)*-2.4deg*var(--hs,1))) scale(.995,1.01);animation-timing-function:cubic-bezier(.6,0,.9,.6)}70%{transform:scale(1.02,.98)}84%{transform:none}100%{transform:rotate(var(--tilt,0deg))}}
.ba.amp.hit .ba-cone{animation:ba-burst .72s ease-out}
@keyframes ba-burst{10%{transform:scale(.8)}30%{transform:scale(1.2)}46%{transform:scale(.92)}62%{transform:scale(1.07)}80%{transform:scale(.98)}}
.ba.amp.dead .ba-hitg{animation:ba-keel 1.5s forwards;transform-origin:78px 372px}
@keyframes ba-keel{0%{transform:rotate(3deg)}8%{transform:translateX(-6px) rotate(0)}14%{transform:translateX(6px) rotate(2deg)}20%{transform:translateX(-5px)}28%{transform:none}46%{transform:rotate(-15deg)}56%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.6,0,.9,.6)}70%{transform:rotate(-1deg) scale(1.04,.95);animation-timing-function:ease-out}80%{transform:rotate(-6deg);animation-timing-function:ease-in}90%{transform:rotate(-3deg) scale(1.01,.99)}100%{transform:rotate(-4deg)}}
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
/* pieces knocked off (parts.fall): they fly up, drop, bounce and stay on the floor. .o1-.o4 is the piece in its old place, gone from that stage on */
.ba .ba-bit{opacity:0}
.ba.st1 .b1,.ba.st2 .b2,.ba.st3 .b3,.ba.dead .b4{opacity:1}
.ba.st1 .o1,.ba.st2 .o2,.ba.st3 .o3,.ba.dead .o4{opacity:0}
.ba.st1 .b1 .bx,.ba.st2 .b2 .bx,.ba.st3 .b3 .bx,.ba.dead .b4 .bx{animation:ba-bx .95s cubic-bezier(.2,.5,.5,1) var(--w,0s) both}
.ba.st1 .b1 .by,.ba.st2 .b2 .by,.ba.st3 .b3 .by,.ba.dead .b4 .by{animation:ba-by .95s var(--w,0s) both}
.ba.st1 .b1 .br,.ba.st2 .b2 .br,.ba.st3 .b3 .br,.ba.dead .b4 .br{animation:ba-br .95s cubic-bezier(.2,.5,.5,1) var(--w,0s) both}
@keyframes ba-bx{0%{transform:translateX(var(--x))}100%{transform:none}}
@keyframes ba-by{0%{transform:translateY(var(--y));animation-timing-function:cubic-bezier(.2,.6,.5,1)}20%{transform:translateY(calc(var(--y) - 34px));animation-timing-function:cubic-bezier(.5,0,.9,.6)}58%{transform:none;animation-timing-function:cubic-bezier(.2,.6,.5,1)}72%{transform:translateY(-24px);animation-timing-function:cubic-bezier(.5,0,.8,.5)}85%{transform:none;animation-timing-function:ease-out}92%{transform:translateY(-6px);animation-timing-function:ease-in}100%{transform:none}}
@keyframes ba-br{0%{transform:rotate(var(--r))}85%{transform:rotate(6deg)}100%{transform:none}}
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
  // a piece knocked off at damage stage n (4 = defeated): it flies from x0,y0 and lands at x1,y1. The drawing is centred on 0,0 and shown as it lies on the floor
  const fall = (n, x0, y0, x1, y1, spin, art, wait) => `<g class="ba-bit b${n}" transform="translate(${x1} ${y1})" style="--x:${x0 - x1}px;--y:${y0 - y1}px;--r:${-spin}deg${wait ? `;--w:${wait}s` : ""}"><g class="bx"><g class="by"><g class="br">${art}</g></g></g></g>`;
  /* the face, shared so all the bosses are clearly one gang: a big white eye in the shadow of its brow, a heavy brow that is thick at the
     nose end, and a dark red mouth. o: px,py = where it looks, lid = how far the eyelid comes down (0..1), tilt = the lid's slope, skin = the lid's colour or class */
  const MAW = "#4a1622", TONGUE = "#D9607F";
  const f1 = v => (+v).toFixed(1);
  const lidPath = (x, y, r, lid, tilt) => { const a = Math.asin(Math.max(-.98, Math.min(.98, 1 - 2 * lid))), t = tilt * Math.PI / 180, p = q => `${f1(x + r * Math.cos(q))} ${f1(y - r * Math.sin(q))}`;
    return `M${p(Math.PI - a - t)} A${r} ${r} 0 ${a < 0 ? 1 : 0} 1 ${p(a - t)}Z`; };
  const eye = (side, x, y, r, o) => { o = Object.assign({ px: 0, py: .12, white: "#fff", p: .4 }, o); const X = f1(x + o.px * r), Y = f1(y + o.py * r), k = r * o.p, w = f1(Math.max(4.5, r * .17));
    return `<g class="ba-eye ${side}"><circle cx="${x}" cy="${y}" r="${r}" fill="${o.white}" ${stroke} stroke-width="${w}"/><path d="${lidPath(x, y, r - 2.5, (o.lid || .06) + .15, (o.tilt || 0))}" fill="${INK}" opacity=".14"/>` +
      `<g class="ba-look"><g class="ba-pup ${side}"><circle cx="${X}" cy="${Y}" r="${f1(k)}" fill="${INK}"/><circle cx="${f1(X - k * .34)}" cy="${f1(Y - k * .38)}" r="${f1(k * .3)}" fill="#fff"/></g></g>` +
      (side === "r" ? `<path class="d3 ba-spiral" d="M${x} ${y} m0 0 a${f1(r * .11)} ${f1(r * .11)} 0 1 1 ${f1(r * .22)} 0 a${f1(r * .25)} ${f1(r * .25)} 0 1 1 ${f1(-r * .5)} 0 a${f1(r * .39)} ${f1(r * .39)} 0 1 1 ${f1(r * .78)} 0 a${f1(r * .53)} ${f1(r * .53)} 0 1 1 ${f1(-r * 1.06)} 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` : "") +
      (o.lid ? `<path class="ba-lid${o.skinCls ? " " + o.skinCls : ""}" d="${lidPath(x, y, r, o.lid, o.tilt || 0)}"${o.skin ? ` fill="${o.skin}"` : ""} ${stroke} stroke-width="${f1(w * .85)}"/>` : "") + "</g>"; };
  // crossed-out eyes for the end (goes in a .dd)
  const xEye = (x, y, r) => `<path d="M${f1(x - r * .5)} ${f1(y - r * .5)} l${r} ${r} m0 ${-r} l${-r} ${r}" fill="none" stroke="${INK}" stroke-width="${f1(r * .26)}" stroke-linecap="round"/>`;
  // from its outer end (x1,y1) to its heavy inner end (x2,y2)
  const brow = (x1, y1, x2, y2, w, fill) => { const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * w, ny = Math.cos(a) * w, q = (x, y, k) => `${f1(x + nx * k)} ${f1(y + ny * k)}`, s = x2 > x1 ? 1 : -1;
    return `<path d="M${q(x1, y1, -.3 * s)} Q${q((x1 + x2) / 2, (y1 + y2) / 2, -.75 * s)} ${q(x2, y2, -.5 * s)} L${q(x2, y2, .5 * s)} L${q(x1, y1, .25 * s)}Z" fill="${fill || INK}" stroke="${fill || INK}" stroke-width="6" stroke-linejoin="round"/>`; };
  const sweat = (x, y, d) => `<path class="ba-sweat" d="M${x} ${y} q12 22 0 34 q-12 -12 0 -34Z" fill="#8ECAE6" stroke="${INK}" stroke-width="3" style="animation-delay:${d || 0}s"/>`;
  const plaster = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-23" y="-9" width="46" height="18" rx="7" fill="#f2cf9a" ${stroke} stroke-width="4"/><rect x="-8" y="-9" width="16" height="18" fill="#dfae72"/><path d="M-3 -3 h.1 M3 3 h.1" stroke="${INK}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/></g>`;
  const word = (cls, x, y, rot, txt, size, fill) => `<g transform="translate(${x} ${y}) rotate(${rot})"><text class="${cls}" text-anchor="middle" font-family="Nunito,ui-rounded,system-ui,sans-serif" font-weight="900" font-size="${size}" fill="${fill || "#fff"}" stroke="${INK}" stroke-width="${f1(size / 4.5)}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`;
  // a pipe or bar: outline, colour, a shadow down one side and a shine down the other (sx,sy = which side is dark)
  const tube = (d, col, w, sx, sy) => { sx = sx === undefined ? w * .16 : sx; sy = sy === undefined ? w * .16 : sy; return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="${f1(w * .36)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${f1(sx * 1.5)} ${f1(sy * 1.5)})"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="${f1(w * .2)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${f1(-sx)} ${f1(-sy)})"/>`; };
  /* the golden boss is recoloured, not tinted: every colour is swapped for a gold of the same lightness (blues go paler, pinks towards bronze) so
     the light, the shadow and the separate parts all still read. Ink, white, mouths, sweat and shadows stay as they are. */
  const RAMP = [[0, 96, 54, 6], [.27, 158, 98, 10], [.4, 222, 150, 16], [.53, 255, 192, 38], [.7, 255, 217, 92], [1, 255, 247, 214]];
  const KEEP = { "#4a1622": 1, "#d9607f": 1, "#8ecae6": 1, "#ffffff": 1, "#000000": 1, "#c0392b": 1, "#e8622e": 1, "#e25b4a": 1, "#e0473a": 1 };
  const gildHex = h => { let x = h.slice(1).toLowerCase(); if(x.length === 3) x = x.replace(/./g, "$&$&"); if(KEEP["#" + x]) return h;
    const [r, g, b] = [0, 2, 4].map(i => parseInt(x.substr(i, 2), 16)), l = (Math.max(r, g, b) + Math.min(r, g, b)) / 510; if(l < .17) return h;
    const v = Math.max(0, Math.min(1, l + (b > r + 20 ? .12 : r > g + 60 && b > 70 ? -.12 : g > r + 20 ? .06 : 0))); let i = 1; while(RAMP[i][0] < v) i++;
    const A = RAMP[i - 1], B = RAMP[i], t = (v - A[0]) / (B[0] - A[0]); return "#" + [1, 2, 3].map(j => Math.round(A[j] + (B[j] - A[j]) * t).toString(16).padStart(2, "0")).join(""); };
  const gild = m => m.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, gildHex).replace('<g class="ba-fx">', `<g class="ba-glints">${[[62, 92, 1.7, 0], [338, 138, 1.3, .9], [96, 300, 1.2, 1.7], [300, 312, 1.6, 2.3]].map(([x, y, k, d]) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="ba-glint" d="M0 -13 L2.6 -2.6 L13 0 L2.6 2.6 L0 13 L-2.6 2.6 L-13 0 L-2.6 -2.6Z" fill="#fff" stroke="#8a5a08" stroke-width="1.6" stroke-linejoin="round" style="animation-delay:${d}s"/></g>`).join("")}</g><g class="ba-fx">`);
  const SVG = `<svg class="ba amp" viewBox="0 0 400 400" xmlns="${NS}" aria-hidden="true">
  <ellipse cx="200" cy="380" rx="130" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all">
    <path d="M96 356 h38 l-5 21 h-28Z M266 356 h38 l-5 21 h-28Z" fill="#2a2a29" ${stroke} stroke-width="7"/>
    <g class="ba-handle"><path d="M158 50 Q160 25 182 25 H218 Q240 25 242 50" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M158 50 Q160 25 182 25 H218 Q240 25 242 50" fill="none" stroke="#6b4a33" stroke-width="8" stroke-linecap="round"/></g>
    <g class="ba-horn l o2"><path d="M78 58 Q70 26 92 6 Q100 34 134 54Z" fill="${PINK}" ${stroke} stroke-width="8"/><path d="M89 48 Q84 32 91 20" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/></g>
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
    ${[100, 140, 180].map((x, i) => `<g class="k${i + 1}${i === 1 ? " o3" : ""}"><circle cx="${x}" cy="92" r="13" fill="#2f2f33" ${stroke} stroke-width="4"/><path d="M${x} 92 L${x + [-5, 0, 6][i]} ${92 - [7, 9, 7][i]}" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/></g>`).join("")}
    <!-- the volume goes one louder than ten -->
    <text x="209" y="98" text-anchor="middle" font-family="Nunito,ui-rounded,system-ui,sans-serif" font-weight="900" font-size="17" fill="${INK}">11</text>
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
      <path d="M150 334 Q200 304 250 334 Q200 341 150 334Z" fill="${TONGUE}"/>
      <path d="M113 288 Q200 253 287 288 L274 318 L246 291 L223 319 L200 289 L177 319 L154 291 L126 318Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M118 291 Q200 260 282 291" fill="none" stroke="#c9c3b4" stroke-width="4"/>
      <path class="d2" d="M177 283 L200 280 L200 289 L177 319 L163 301Z" fill="#4a1622"/>
      <path class="dd" d="M168 322 Q166 366 192 366 Q216 364 214 322Z" fill="${TONGUE}" ${stroke} stroke-width="5"/></g>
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
  ${word("ba-yell", 200, -6, -4, "BRAAANG!", 48, GOLD)}
  ${fall(2, 104, 34, 40, 372, -200, `<path d="M-30 10 Q-34 -20 -6 -34 Q2 -8 32 8Z" transform="rotate(-78) translate(4 6)" fill="${PINK}" ${stroke} stroke-width="8"/>`)}${fall(3, 140, 92, 352, 372, 420, `<circle r="13" fill="#2f2f33" ${stroke} stroke-width="4"/><path d="M0 0 L7 -6" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>`)}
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
      <!-- the black cable wound underneath, seen as the bright ones come off -->
      <g fill="none" stroke="#66646c" stroke-width="5" stroke-linecap="round"><path d="M104 176 Q124 122 180 112 M98 204 Q104 190 108 186 M118 180 Q140 140 172 130 M232 112 Q284 128 300 180 M240 130 Q270 144 282 172 M102 250 Q122 304 176 318 M120 252 Q138 286 170 300 M300 250 Q284 300 232 318 M282 254 Q268 286 236 300"/></g><path d="M302 180 Q318 270 236 316 Q200 330 160 318 Q270 300 302 180Z" fill="#000" opacity=".3"/>
      ${lead(ell(200, 215, 108, 50), PINK, "ba-loop a", "rotate(22 200 215)")}
      ${lead(ell(200, 215, 108, 50), SKY, "ba-loop b", "rotate(-38 200 215)")}
      ${lead(ell(200, 215, 108, 50), GOLD, "ba-loop c", "rotate(84 200 215)")}
      ${lead(ell(200, 215, 92, 40), "#4fb86a", "ba-loop d", "rotate(-4 200 215)")}
      <circle cx="200" cy="222" r="72" fill="#4a4550" ${stroke} stroke-width="6"/><path d="M256 180 A68 68 0 0 1 146 264 A76 76 0 0 0 256 180Z" fill="#000" opacity=".25"/><path d="M146 196 Q154 172 176 162" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="6" stroke-linecap="round"/>
      <g class="ba-eye l"><circle cx="172" cy="206" r="25" fill="#fff" ${stroke} stroke-width="5"/><g class="ba-pup l"><circle cx="178" cy="211" r="10.5" fill="${INK}"/><circle cx="174.5" cy="207" r="3.3" fill="#fff"/></g></g>
      <g class="ba-eye r"><circle cx="228" cy="206" r="25" fill="#fff" ${stroke} stroke-width="5"/><g class="ba-pup r"><circle cx="222" cy="211" r="10.5" fill="${INK}"/><circle cx="218.5" cy="207" r="3.3" fill="#fff"/></g>
        <path class="d3 ba-spiral" d="M228 206 m0 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -14 0 a11 11 0 1 1 22 0 a15 15 0 1 1 -30 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></g>
      <path class="ba-brow" d="M136 173 Q141 166 149 170 L193 186 Q198 195 188 198 L142 186 Q133 182 136 173Z M264 173 Q259 166 251 170 L207 186 Q202 195 212 198 L258 186 Q267 182 264 173Z" fill="${INK}" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>
      <g class="ba-maw"><path d="M160 260 Q200 236 240 260 Q242 286 222 288 Q200 291 178 288 Q158 286 160 260Z" fill="#4a1622" ${stroke} stroke-width="5"/><path d="M182 287 Q200 274 218 287 Q200 290 182 287Z" fill="${TONGUE}"/><path d="M163 261 Q200 240 237 261 L228 279 L213 263 L200 280 L187 263 L172 279Z" fill="#fff" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/></g>
      <g class="d3"><path class="ba-sweat" d="M276 170 Q286 188 276 198 Q266 188 276 170Z" fill="#8ECAE6" stroke="${INK}" stroke-width="3"/></g>
      <g class="d1">${plaster(148, 246, 62)}</g><g class="d2"><path d="M222 154 L234 164 L226 174 L240 182" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
      <circle class="ba-flash" cx="200" cy="215" r="118" fill="#fff"/>
    </g></g>
    ${lead("M136 300 C104 344 100 376 140 372 C178 368 170 336 162 320", PINK, "d1 ba-loose")}
    ${lead("M262 304 C298 342 306 376 268 374 C232 372 238 340 244 324", SKY, "d2 ba-loose")}
    ${lead("M308 236 C356 252 368 296 336 310 C308 322 302 288 310 270", GOLD, "d3 ba-loose")}
    <g class="d3 ba-loose"><path d="M310 270 l-13 -16 M310 270 l-2 -20 M310 270 l10 -17 M310 270 l-20 -7" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M310 270 l-13 -16 M310 270 l-2 -20 M310 270 l10 -17 M310 270 l-20 -7" stroke="#E58A4B" stroke-width="4.5" stroke-linecap="round"/></g>${sp("d3", 300, 246, .3)}
    <g class="dd">
      ${[[332, 158, 46], [324, 128, 36], [316, 98, 26]].map(([y, a, b], i) => `<g class="tc" style="--w:${(.5 + i * .16).toFixed(2)}s">${lead(ell(200, y, a, b), PINK)}</g>`).join("")}
      <g class="tc" style="--w:.98s"><g transform="translate(352 344) rotate(70)">${plug()}</g></g>
      <g class="tc" style="--w:1.12s"><g transform="rotate(16 84 330)"><rect x="66" y="288" width="34" height="86" rx="9" fill="${GOLD}" ${stroke} stroke-width="6"/><path d="M90 293 V369" stroke="#000" stroke-opacity=".2" stroke-width="7"/><path d="M74 299 V332" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/></g></g>
      <g class="tc" style="--w:.9s"><circle cx="168" cy="304" r="27" fill="#fff" ${stroke} stroke-width="6"/><circle cx="234" cy="302" r="30" fill="#fff" ${stroke} stroke-width="6"/>${xEye(168, 304, 28)}${xEye(234, 302, 32)}<path d="M178 346 q8 -8 16 0 t16 0 t16 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>
    </g>
  </g></g>
  ${word("ba-yell", 214, 12, 5, "CRACK!", 48, "#fff")}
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
.ba.cables.taunt .ba-hitg{animation:ba-lash 1s}
@keyframes ba-lash{0%,100%{transform:rotate(var(--tilt,0deg))}12%{transform:scale(1.07,.9)}28%{transform:translateY(-12px) rotate(9deg) scale(.96,1.06)}36%{transform:translateY(-12px) rotate(10deg) scale(.96,1.06);animation-timing-function:cubic-bezier(.6,0,.3,1)}48%{transform:translate(-14px,3px) rotate(-10deg) scale(1.06,.94)}62%{transform:translateX(-8px) rotate(-6deg)}80%{transform:rotate(3deg) scale(.985,1.015)}92%{transform:rotate(-1deg)}}
.ba.cables.taunt .ba-sway{animation:ba-crack 1s}.ba.cables.taunt .r .ba-sway{animation-delay:.05s}.ba.cables.taunt .l .ba-sway{animation-delay:.1s}
@keyframes ba-crack{0%{transform:none}28%{transform:rotate(24deg)}36%{transform:rotate(27deg);animation-timing-function:cubic-bezier(.7,0,.3,1)}48%{transform:rotate(-40deg)}58%{transform:rotate(-18deg)}68%{transform:rotate(-28deg)}80%{transform:rotate(8deg)}92%{transform:rotate(-4deg)}100%{transform:none}}
.ba.cables.hit .ba-sway{animation:ba-swhip .78s ease-out}
@keyframes ba-swhip{16%{transform:rotate(calc(var(--hd,1) * 26deg * var(--hs,1)))}36%{transform:rotate(calc(var(--hd,1) * -19deg))}56%{transform:rotate(calc(var(--hd,1) * 11deg))}76%{transform:rotate(calc(var(--hd,1) * -5deg))}90%{transform:rotate(calc(var(--hd,1) * 2deg))}}
.ba.cables.hit .ba-loose{animation:ba-dangle .78s ease-out}.ba.cables .ba-loose{transform-box:fill-box;transform-origin:50% 0}
@keyframes ba-dangle{20%{transform:rotate(calc(var(--hd,1) * -16deg))}42%{transform:rotate(calc(var(--hd,1) * 11deg))}64%{transform:rotate(calc(var(--hd,1) * -6deg))}84%{transform:rotate(calc(var(--hd,1) * 2deg))}}
/* beaten: it spins itself up tight and unwinds, and the lead drops into a neat coil, loop by loop, then the tie snaps on */
.ba.cables.dead .ba-knot{animation:ba-unwind .62s both;transform-box:view-box;transform-origin:200px 230px}
@keyframes ba-unwind{0%{transform:none;opacity:1}30%{transform:rotate(-24deg) scale(1.05);animation-timing-function:cubic-bezier(.6,0,.8,.5)}85%{opacity:1}100%{transform:translateY(80px) rotate(330deg) scale(.5,.3);opacity:0}}
.ba.cables.dead .dd{transition:none}
.ba.cables.dead .tc{animation:ba-coil .5s both;animation-delay:var(--w)}
@keyframes ba-coil{0%{opacity:0;transform:translateY(-190px) rotate(-8deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}20%{opacity:1}54%{transform:none;animation-timing-function:ease-out}72%{transform:translateY(-14px) rotate(2deg);animation-timing-function:ease-in}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.ba.cables.dead .ba-knot{opacity:0}}
.ba.cables .tc{transform-box:fill-box;transform-origin:center}
.ba.cables .ba-spark{animation-delay:var(--d,0s)}
.ba.cables.taunt .ba-spark{animation-duration:.5s}
.ba.cables .ba-knot{transition:opacity .5s}
.ba.cables.dead .ba-loose{opacity:0}
.ba.cables.dead{--tilt:0deg}
.ba.cables.dead .ba-hitg{animation:none;transform:none}
`;
  const TIMES = { amp: { hit: 740 }, cables: { hit: 800, taunt: 1080 } };                                        // how long a boss's own hit and taunt last, in ms, if not the usual
  const KINDS = { amp: () => SVG, cables: () => CABLES };
  const NAMES = { amp: "The Amp", cables: "The Tangle" };
  const WORDS = ["POW", "BAM", "WHAM", "ZAP", "BOOM", "THWACK"];
  window.BossArt = function(el, opt){
    injectCss();
    opt = opt || {};
    const kind = KINDS[opt.kind] ? opt.kind : "amp";
    if(opt.gold) el.classList.add("ba-gold"); else el.classList.remove("ba-gold");
    const art = KINDS[kind]().replace(/<!--[^]*?-->/g, "").replace(/\s*\n\s*/g, " ").replace(/> </g, "><"); el.innerHTML = opt.gold ? gild(art) : art;
    const MS = TIMES[kind] || {};
    const svg = el.querySelector("svg"), fx = svg.querySelector(".ba-fx");
    // the pieces that end up on the floor are only put in when they're needed, so the little pictures on the menus stay light
    const bits = [...svg.querySelectorAll(".ba-bit")]; bits.forEach(b => b.remove());
    const drop = st => bits.forEach(b => { if(!b.parentNode && /b(\d)/.exec(b.getAttribute("class"))[1] <= st) svg.insertBefore(b, fx); });
    let stage = 0, dead = false, combo = 0, comboAt = 0, dir = 1, hueDeg = opt.hue || 0;
    const wrapFilter = () => { el.style.filter = opt.gold ? "" : (hueDeg ? "hue-rotate(" + hueDeg + "deg) " : "") + (dead && kind === "amp" ? "grayscale(.9) brightness(.85)" : ""); };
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
        drop(st);
      },
      hit(n){
        if(dead) return;
        const now = performance.now();
        combo = now - comboAt < 2500 ? combo + (n || 1) : (n || 1); comboAt = now;
        dir = -dir;
        svg.style.setProperty("--hd", dir);
        svg.style.setProperty("--hs", Math.min(2.4, (1 + 0.22 * (combo - 1) + 0.1 * ((n || 1) - 1)) * [1, 1.12, 1.28, 1.45][stage]).toFixed(2));      // the more beaten up it is, the harder it takes it
        flick("hit", MS.hit || 580);
        // a classroom full of hits would bury the boss in bursts: at most two at a time, kept smaller
        const bursts = (n || 1) >= 3 ? 2 : 1;
        for(let i = 0; i < bursts; i++) setTimeout(() => { if(fx.children.length < 3) pow(0.55 + Math.min(0.3, combo * 0.04)); }, i * 110);
      },
      taunt(){ if(!dead) flick("taunt", MS.taunt || 920); },
      rage(on){ if(!dead) svg.classList.toggle("rage", on !== false); },      // the boss's second phase (half its health gone)
      die(){
        if(dead) return;
        dead = true; stage = 3;
        svg.classList.add("st1", "st2", "st3", "dead"); drop(4); wrapFilter();
      },
      reset(){
        dead = false; stage = 0; combo = 0; bits.forEach(b => b.remove());
        svg.classList.remove("st1", "st2", "st3", "dead", "hit", "taunt", "rage"); wrapFilter();
      }
    };
  };
  Object.defineProperty(window.BossArt, "kinds", { get: () => Object.keys(KINDS).map(k => [k, NAMES[k]]) });
  /* More bosses live in their own files (boss-art-*.js, loaded after this one) and add themselves here:
       BossArt.register("metronome", { name: "Tick-Tock", svg: () => `<svg class="ba metronome" ...>`, css: `...`, ms: { hit: 760 } });
     BossArt.parts has the shared drawing pieces (eyes, brows, pipes, things that fall off).
     The SVG follows the same rules as the two above: a 400x400 viewBox, an outer <g class="ba-hitg"><g class="ba-all">,
     the shared classes (.ba-eye/.ba-pup/.ba-brow/.ba-flash/.d1/.d2/.d3/.dd), and a <g class="ba-fx"> last. The classes set on
     the <svg>: st1 st2 st3 (damage, cumulative), hit, taunt (the boss's own attack when a player misses), rage (half its
     health gone, stays on) and dead. */
  window.BossArt.register = (kind, def) => {
    KINDS[kind] = def.svg; NAMES[kind] = def.name || kind; if(def.ms) TIMES[kind] = def.ms;
    if(def.css){ const s = document.createElement("style"); s.textContent = def.css; document.head.appendChild(s); }
  };
  window.BossArt.parts = { INK, MAW, TONGUE, stroke, eye, xEye, brow, sweat, plaster, word, tube, fall, sp, starP, f1 };      // drawing pieces for those files
  window.BossArt.name = kind => NAMES[kind] || NAMES.amp;
  // the rare golden boss (a surprise, worth more picks): the colours come from gild() above; this is just its twinkle
  { const s = document.createElement("style"); s.textContent = `.ba-glint{opacity:0;transform-box:fill-box;transform-origin:center;animation:ba-glint 3.2s ease-in-out infinite}@keyframes ba-glint{0%,62%,100%{opacity:0;transform:scale(.2) rotate(-20deg)}72%{opacity:1;transform:scale(1.15) rotate(0)}84%{opacity:1;transform:scale(.8) rotate(10deg)}}.ba.dead .ba-glints{opacity:0}@media (prefers-reduced-motion:reduce){.ba .ba-glint{opacity:1}}`; document.head.appendChild(s); }
})();
