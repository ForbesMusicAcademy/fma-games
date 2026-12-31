/* Captain Fuzz: a pompous guitar fuzz pedal in a captain's cap. Knobs for eyebrows, a chrome footswitch nose, a big handlebar moustache, a monocle,
   gold epaulettes over the jack sockets, leads trailing to the floor and stubby boots.
   It's a die-cast metal box, so it never bends: it jolts, judders and drops on its boots, and everything soft on it (moustache, fringes, cap) catches up after.
   Idle: puffs itself up, twitches its moustache, the light pulses. Taunt: stamps its own boots and "BZZZT!". Rage: knobs up full, red light.
   Damage: a dent and scratches (25%), the monocle cracks, a knob pops off and the moustache droops (50%), the monocle and the other knob go and the
   battery hatch swings open (75%). Defeated: it powers down, sits on the floor with a clunk, the cap slides over one eye and the battery rolls out.
   Loaded after boss-anim.js; registers itself with BossArt.register. */
(function(){
  if(!window.BossArt || !BossArt.parts) return;
  const { INK, MAW, TONGUE, stroke: st, eye, xEye, sweat, word, tube, fall, sp, f1 } = BossArt.parts;
  const GOLD = "#FFB805", GOLDD = "#C98A12", PINK = "#D4668C", CREAM = "#FBF3E2", BLUE = "#4A9CC2", GREEN = "#46B567", GREEND = "#2C8449", GREENL = "#A2E8B2", CHROME = "#d9dde0", CHROMED = "#9aa3a8", GREY = "#3f3f44", WARM = "#75706a", MO = "#74452A", MOL = "#B07A4C", MOD = "#54301C";
  const FONT = `font-family="Nunito,ui-rounded,system-ui,sans-serif" font-weight="900"`;
  const screw = (x, y) => `<g transform="translate(${x} ${y})"><circle r="8" fill="${CHROME}" ${st} stroke-width="3.6"/><path d="M-4 0 H4 M0 -4 V4" stroke="${INK}" stroke-width="2.6"/></g>`;
  const dots = (x, y) => `<path d="${[-135, -90, -45, 0, 45, 90, 135].map(a => `M${f1(x + 38 * Math.sin(a * Math.PI / 180))} ${f1(y - 38 * Math.cos(a * Math.PI / 180))}h0`).join("")}" stroke="${CREAM}" stroke-width="6" stroke-linecap="round"/>`;
  // a chunky ribbed knob, seen from a little above so it has a side
  const knobArt = side => { let d = ""; for(let i = 0; i < 20; i++){ const a = i * Math.PI / 10, r = i % 2 ? 26 : 29; d += (i ? "L" : "M") + f1(r * Math.cos(a)) + " " + f1(r * Math.sin(a)); }
    return `<path d="${d}Z" transform="translate(0 6)" fill="${INK}" ${st} stroke-width="6"/><path d="${d}Z" fill="${GREY}" ${st} stroke-width="5"/><circle r="18" fill="${WARM}" ${st} stroke-width="3.6"/><path d="M14 -9 A17 17 0 0 1 -9 14 A21 21 0 0 0 14 -9Z" fill="#000" opacity=".25"/>
      <g class="cf-ptr ${side}"><circle r="26" fill="none"/><path d="M0 -4 V-23" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/></g><path d="M-14 -7 Q-11 -13 -5 -14" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".7"/>`; };
  const knob = (side, x, y, n) => `${dots(x, y)}<circle cx="${x}" cy="${y}" r="11" fill="${INK}"/><circle cx="${x}" cy="${y}" r="5" fill="${CHROME}"/><g class="o${n}"><g transform="translate(${x} ${y})"><g class="ba-brow cf-knob">${knobArt(side)}</g></g></g>`;
  // half of the moustache (the other is this one mirrored)
  const moHalf = `<g class="cf-droop"><g class="cf-mhit"><g class="cf-wig">
      <path d="M196 262 C216 238 258 242 280 262 C294 274 310 268 308 254 C306 242 290 242 290 252 C284 236 300 226 316 236 C336 250 326 288 294 292 C262 300 222 300 196 286Z" fill="${MO}" ${st} stroke-width="7"/>
      <path d="M200 284 C226 296 262 295 292 287 C308 283 318 272 319 260 C310 278 288 282 264 280 C240 280 216 278 200 272Z" fill="${MOD}" opacity=".7"/><path d="M212 262 Q232 250 254 256 M240 267 Q258 264 272 271" fill="none" stroke="${MOL}" stroke-width="5" stroke-linecap="round"/></g></g></g>`;
  // a gold epaulette with a fringe, hanging over the corner of the box
  const fringe = [["M-22 6V24M-11 6V27M0 6V24M11 6V27M22 6V24", INK, 13], ["M-22 6V24M0 6V24M22 6V24", GOLD, 7], ["M-11 6V27M11 6V27", GOLDD, 7]].map(([d, c, w]) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join("");
  const epaulette = `<g class="cf-fr">${fringe}</g><path d="M-34 6 Q-34 -16 0 -18 Q34 -16 34 6 Q0 14 -34 6Z" fill="${GOLD}" ${st} stroke-width="7"/><path d="M-22 -4 Q-14 -11 0 -11" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="4.5" stroke-linecap="round"/>`;
  const monocle = `<circle r="38" fill="none" stroke="${INK}" stroke-width="13"/><circle r="38" fill="none" stroke="${GOLD}" stroke-width="6"/>`;
  const battery = `<rect x="-21" y="-30" width="42" height="60" rx="6" fill="${GREY}" ${st} stroke-width="6"/><path d="M-18 -10 H18 V22 H-18Z" fill="${GOLD}"/><path d="M8 -27 H18 V27 H8Z" fill="#000" opacity=".2"/><rect x="-14" y="-39" width="11" height="10" rx="3" fill="${CHROME}" ${st} stroke-width="4"/><rect x="3" y="-39" width="11" height="10" rx="3" fill="${CHROME}" ${st} stroke-width="4"/><text y="13" text-anchor="middle" ${FONT} font-size="19" fill="${INK}">9V</text>`;
  const boot = (x, f) => `<g transform="translate(${x} 372) scale(${f} 1)"><rect x="-16" y="-44" width="34" height="34" fill="${GREY}" ${st} stroke-width="6"/><path d="M-36 2 Q-40 -26 -8 -27 H18 Q24 -26 24 -18 V2Z" fill="${GREY}" ${st} stroke-width="7"/><path d="M-38 0 H26" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-26 -12 Q-22 -19 -10 -19" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4.5" stroke-linecap="round"/><rect x="2" y="-26" width="13" height="11" rx="3" fill="${GOLD}" ${st} stroke-width="3.6"/></g>`;
  const wave = (cls, d) => `<g class="cf-wave ${cls}">${tube(d, GOLD, 7)}</g>`;
  const BOX = "M92 90 H308 Q338 90 338 120 V312 Q338 342 308 342 H92 Q62 342 62 312 V120 Q62 90 92 90Z", CAP = "M102 84 Q90 30 200 22 Q310 30 298 84Z";

  const svg = () => `<svg class="ba stompbox" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="200" cy="380" rx="138" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all">
    <g class="cf-leg l">${boot(136, 1)}</g><g class="cf-leg r">${boot(264, -1)}</g>
    <g class="cf-sit"><g class="cf-bod">
    <!-- leads out of the jack sockets, down to the floor -->
    <g class="cf-lead l">${tube("M26 196 C6 214 6 262 22 292 C36 320 24 340 40 356", PINK, 11)}</g><g class="cf-lead r">${tube("M374 196 C394 214 394 262 378 292 C364 320 376 340 360 356", BLUE, 11)}</g>
    ${[1, -1].map(f => `<g transform="translate(${f > 0 ? 0 : 400} 0) scale(${f} 1)"><rect x="14" y="180" width="26" height="28" rx="7" fill="${GOLD}" ${st} stroke-width="6"/><path d="M16 202 H38" stroke="#000" stroke-opacity=".2" stroke-width="6"/><rect x="38" y="172" width="30" height="44" rx="6" fill="${CHROME}" ${st} stroke-width="7"/><path d="M42 206 H64 V210 H42Z" fill="${CHROMED}"/><path d="M50 180 V204" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`).join("")}
    <!-- the casing: a lit top edge, the front, and a dark lip along the bottom -->
    <path d="${BOX}" fill="${GREEN}"/><path d="M322 94 Q334 102 334 120 V312 Q334 338 308 338 H92 Q72 338 68 322 Q190 330 300 306 Q326 220 322 94Z" fill="${GREEND}" opacity=".75"/>
    <path d="M80 214 V126 Q80 107 98 107" fill="none" stroke="${GREENL}" stroke-width="8" stroke-linecap="round"/><path d="M80 236 V248" stroke="${GREENL}" stroke-width="8" stroke-linecap="round"/>
    <path d="M180 112h0M216 176h0M184 186h0M92 262h0M308 250h0" stroke="${GREENL}" stroke-width="4" stroke-linecap="round"/>
    <path d="${BOX}" fill="none" ${st} stroke-width="10"/>
    <!-- battery hatch -->
    <g class="d3"><rect x="276" y="282" width="44" height="42" rx="5" fill="${INK}"/><path d="M290 296 Q296 312 288 330 M306 296 Q300 314 310 334" fill="none" stroke="#C0392B" stroke-width="4.5" stroke-linecap="round"/></g>
    ${screw(88, 318)}<g class="o3">${screw(312, 318)}</g>
    <rect x="112" y="306" width="176" height="28" rx="8" fill="${CREAM}" ${st} stroke-width="5.5"/><path d="M116 326 H284 Q284 331 280 331 H120 Q116 331 116 326Z" fill="#000" opacity=".13"/><text x="200" y="326" text-anchor="middle" ${FONT} font-size="17" letter-spacing=".6" fill="${INK}">CAPTAIN FUZZ</text>
    <path class="d1" d="M262 303 H291 V322 Q274 320 262 303Z" fill="#d9cfb8" ${st} stroke-width="4"/>
    <!-- the light -->
    <circle class="cf-glow" cx="200" cy="148" r="24" fill="${PINK}" opacity=".35"/><circle cx="200" cy="148" r="15" fill="${CHROME}" ${st} stroke-width="5"/><circle class="cf-led" cx="200" cy="148" r="9.5" fill="#F27BA0"/><circle cx="197" cy="145" r="3" fill="#fff"/>
    <!-- eyes, the monocle, and the knobs that are its brows -->
    ${eye("l", 136, 206, 34, { px: .18, py: .22, lid: .4, tilt: -9, skin: GREEN })}${eye("r", 264, 206, 34, { px: -.18, py: .22, lid: .3, tilt: 9, skin: GREEN })}
    <g class="dd"><circle cx="136" cy="206" r="30" fill="#fff"/><circle cx="264" cy="206" r="30" fill="#fff"/>${xEye(136, 206, 34)}${xEye(264, 206, 34)}</g>
    <g class="o3"><g class="cf-mono"><path d="M300 218 Q330 250 318 292" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M300 218 Q330 250 318 292" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/><g transform="translate(264 206)"><path d="M-22 -14 Q-16 -24 -6 -28 L-20 6 Q-26 -4 -22 -14Z" fill="#fff" opacity=".75"/>${monocle}<path class="d2" d="M34 -14 L12 -8 L18 4 L-2 12 L2 34 M12 -8 L0 -20" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>
    ${knob("l", 128, 146, 2)}${knob("r", 272, 146, 3)}
    <!-- the mouth, mostly behind the moustache -->
    <path class="cf-mouth" d="M182 299 Q200 293 218 299" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <g class="cf-shout"><path d="M160 280 H240 Q250 332 200 334 Q150 332 160 280Z" fill="${MAW}" ${st} stroke-width="7"/><path d="M174 325 Q200 304 226 325 Q214 331 200 331 Q186 331 174 325Z" fill="${TONGUE}"/><path d="M172 288 H228 V297 H172Z" fill="#fff" stroke="${INK}" stroke-width="3.6"/></g>
    <g class="dd"><path d="M176 304 Q200 290 224 304" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M200 300 Q198 326 211 326 Q226 325 221 302Z" fill="${TONGUE}" ${st} stroke-width="5"/></g>
    <!-- footswitch nose -->
    <path d="M164 256 L176 245 H224 L236 256 L224 267 H176Z" fill="${CHROMED}" ${st} stroke-width="6"/><g class="cf-switch"><path d="M178 226 Q178 213 200 213 Q222 213 222 226 V250 Q200 260 178 250Z" fill="${CHROME}" ${st} stroke-width="6.5"/><path d="M209 218 H219 V248 L209 251Z" fill="${CHROMED}"/><ellipse cx="200" cy="224" rx="18" ry="7" fill="#f4f6f7" ${st} stroke-width="4"/><path d="M187 236 V245" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
    ${moHalf}<g transform="matrix(-1 0 0 1 400 0)">${moHalf}</g>
    <!-- damage on the paint -->
    <g class="d1"><path d="M76 268 L96 252 M80 284 L108 262 M94 288 L106 278" stroke="${CHROME}" stroke-width="5" stroke-linecap="round"/><path d="M322 232 Q310 240 314 252 Q316 262 326 264" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
    <path class="d2" d="M66 148 L84 158 L76 172 L92 184" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="d3" d="M150 338 L158 326 L148 318 M334 268 L318 274 L324 284" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- epaulettes and the cap -->
    <g transform="translate(68 104) rotate(-24)"><g class="cf-ep">${epaulette}</g></g><g transform="translate(332 104) rotate(24)"><g class="cf-ep r">${epaulette}</g></g>
    <g class="cf-hat"><g class="cf-hathop"><g transform="rotate(-6 200 86)">
      <path d="${CAP}" fill="${CREAM}" ${st} stroke-width="9"/><path d="M262 34 Q302 48 294 80 H250 Q282 60 262 34Z" fill="#c9a877" opacity=".5"/><path d="M118 58 Q126 42 154 36" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
      <path d="M100 72 Q200 88 300 72 V96 Q200 112 100 96Z" fill="${GREY}" ${st} stroke-width="7"/><path d="M110 88 q10 -9 20 1 t20 1 t20 1 M230 91 q10 -9 20 -1 t20 -2 t20 -2" fill="none" stroke="${GOLD}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M92 98 Q200 140 308 98 Q318 112 298 118 Q200 146 102 118 Q82 112 92 98Z" fill="${INK}" ${st} stroke-width="5"/><path d="M116 113 Q150 122 186 124" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>
      <path d="M200 96 Q172 72 172 54 Q174 40 200 40 Q226 40 228 54 Q228 72 200 96Z" fill="${GOLD}" ${st} stroke-width="6"/><path d="M205 48 L190 68 H200 L195 84 L212 62 H202Z" fill="${INK}"/></g></g></g>
    <g class="d3">${sweat(330, 196)}</g><g class="d2">${sweat(72, 214, .5)}</g>
    ${sp("d2", 128, 146, 0)}${sp("d3", 272, 146, .6)}${sp("d3", 298, 300, 1.2)}
    <g class="cf-steam"><circle class="ba-smoke" cx="84" cy="80" r="15" fill="#efe9dc" stroke="${INK}" stroke-width="3.5"/><circle class="ba-smoke" cx="316" cy="80" r="15" fill="#efe9dc" stroke="${INK}" stroke-width="3.5" style="animation-delay:1s"/></g>
    <g class="dd"><circle class="ba-smoke" cx="128" cy="140" r="16" fill="#999" style="animation-delay:.4s"/><circle class="ba-smoke" cx="272" cy="140" r="16" fill="#aaa" style="animation-delay:1.2s"/></g>
    <g class="ba-flash"><path d="${BOX}" fill="#fff"/><path d="${CAP}" fill="#fff" transform="rotate(-6 200 86)"/></g>
    <g class="cf-waves">${wave("l", "M60 128 L42 122 L46 106 L26 100 L30 84 L10 78")}${wave("l b", "M44 164 L26 162 L26 148 L6 146 L6 132 L-12 130")}${wave("r", "M340 128 L358 122 L354 106 L374 100 L370 84 L390 78")}${wave("r b", "M356 164 L374 162 L374 148 L394 146 L394 132 L412 130")}${word("cf-word", 200, 4, -4, "BZZZT!", 48, GOLD)}</g>
    </g></g>
  </g></g>
  ${fall(2, 128, 146, 38, 366, -400, `<g transform="rotate(-24) scale(.86)">${knobArt("l")}</g>`)}
  ${fall(3, 272, 146, 362, 368, 420, `<g transform="rotate(30) scale(.86)">${knobArt("r")}</g>`)}
  ${fall(3, 264, 206, 326, 384, 300, `<g transform="scale(.8 .3)"><circle r="38" fill="#fff" opacity=".6"/>${monocle}</g>`, .1)}
  ${fall(4, 298, 300, 222, 378, -270, `<g transform="rotate(-82) scale(.86)">${battery}</g>`, .55)}
  <g class="ba-fx"></g>
</svg>`;

  const V = "transform-box:view-box;transform-origin";
  const css = `
.ba.stompbox .ba-all{animation:none}
/* puffing its chest out: up quickly, held, then let go. The boots never move */
.ba.stompbox .cf-bod{${V}:200px 342px;animation:cf-puff 3.4s ease-in-out infinite}
@keyframes cf-puff{0%,100%{transform:none}22%{transform:translateY(-6px) rotate(-1.2deg)}48%{transform:translateY(-6px) rotate(-1.2deg)}58%{transform:translateY(1px)}66%{transform:translateY(-1px)}}
.ba.stompbox.rage .cf-bod{animation:cf-hum .32s linear infinite}
@keyframes cf-hum{0%,100%{transform:translateX(-1.6px)}50%{transform:translateX(1.6px)}}
.ba.stompbox.st3 .cf-bod{animation:cf-sputter 1.9s infinite}
@keyframes cf-sputter{0%,46%,100%{transform:translateY(3px) rotate(1deg)}50%{transform:translate(-4px,1px) rotate(-1deg)}54%{transform:translate(4px,4px) rotate(2deg)}58%{transform:translate(-4px,1px)}62%{transform:translate(3px,4px) rotate(2deg)}68%{transform:translateY(8px) rotate(1deg)}}
.ba.stompbox .cf-led{transition:fill .3s}.ba.stompbox .cf-glow{transform-box:fill-box;transform-origin:center;animation:cf-glow 1.6s ease-in-out infinite}
@keyframes cf-glow{0%,100%{opacity:.5;transform:none}50%{opacity:.12;transform:scale(.7)}}
.ba.stompbox.rage .cf-led,.ba.stompbox.rage .cf-glow{fill:#E0473A}.ba.stompbox.rage .cf-glow{animation-duration:.45s}
.ba.stompbox.st3 .cf-led{animation:cf-flick 1.9s steps(1) infinite}@keyframes cf-flick{0%,100%{opacity:1}48%{opacity:.15}54%{opacity:1}58%{opacity:.15}66%{opacity:1}}
.ba.stompbox.dead .cf-led{fill:${WARM};animation:none}.ba.stompbox.dead .cf-glow{animation:none;opacity:0}
.ba.stompbox .cf-wig,.ba.stompbox .cf-mhit,.ba.stompbox .cf-droop{${V}:200px 270px}
.ba.stompbox .cf-wig{animation:cf-wig 3.4s ease-in-out infinite}
@keyframes cf-wig{0%,56%,100%{transform:none}26%{transform:rotate(4deg)}50%{transform:rotate(3deg)}62%{transform:rotate(-9deg)}68%{transform:rotate(5deg)}74%{transform:rotate(-7deg)}80%{transform:rotate(3deg)}88%{transform:rotate(-1deg)}}
.ba.stompbox.rage .cf-wig{animation-duration:1.4s}
.ba.stompbox .cf-droop{transition:transform .7s cubic-bezier(.3,1.5,.5,1)}.ba.stompbox.st2 .cf-droop{transform:rotate(14deg)}.ba.stompbox.st3 .cf-droop{transform:rotate(24deg)}.ba.stompbox.dead .cf-droop{transform:rotate(44deg)}
.ba.stompbox .cf-fr{transform-box:fill-box;transform-origin:50% 0;animation:cf-fr 3.4s ease-in-out infinite}
@keyframes cf-fr{0%,100%{transform:rotate(-3deg)}30%{transform:rotate(5deg)}60%{transform:rotate(-6deg)}75%{transform:rotate(3deg)}}
.ba.stompbox .cf-lead.l{${V}:26px 356px}.ba.stompbox .cf-lead.r{${V}:374px 356px}
/* hit: a hard, short jolt, dropped on its boots; the cap is knocked up and lands again; the moustache and fringes swing after it */
.ba.stompbox.hit .ba-hitg{animation:cf-jolt .85s}
@keyframes cf-jolt{0%{transform:rotate(var(--tilt,0deg))}8%{transform:translateX(calc(var(--hd,1)*-24px*var(--hs,1))) rotate(calc(var(--hd,1)*-5deg*var(--hs,1)))}18%{transform:translateX(calc(var(--hd,1)*-26px*var(--hs,1))) rotate(0)}26%{transform:translateX(calc(var(--hd,1)*-25px*var(--hs,1))) rotate(calc(var(--hd,1)*2deg))}34%{transform:translateX(calc(var(--hd,1)*-24px*var(--hs,1))) rotate(0)}48%{transform:translateX(calc(var(--hd,1)*-22px*var(--hs,1)));animation-timing-function:cubic-bezier(.5,0,.3,1)}76%{transform:translateX(calc(var(--hd,1)*2px))}100%{transform:rotate(var(--tilt,0deg))}}
.ba.stompbox .cf-sit{${V}:200px 360px}
.ba.stompbox.hit .cf-sit{animation:cf-buckle .5s}
@keyframes cf-buckle{16%{transform:translateY(calc(9px*var(--hs,1)))}40%{transform:translateY(-4px)}58%{transform:translateY(2px)}}
.ba.stompbox.hit .cf-hathop{animation:cf-hathop .75s}
.ba.stompbox .cf-hathop{${V}:200px 100px}
@keyframes cf-hathop{0%{transform:none;animation-timing-function:cubic-bezier(.1,.6,.4,1)}34%{transform:translate(calc(var(--hd,1)*12px),calc(-36px*var(--hs,1))) rotate(calc(var(--hd,1)*16deg));animation-timing-function:cubic-bezier(.6,0,.9,.6)}62%{transform:translateY(3px) rotate(calc(var(--hd,1)*-3deg));animation-timing-function:ease-out}76%{transform:translateY(-8px) rotate(calc(var(--hd,1)*3deg));animation-timing-function:ease-in}90%{transform:none}}
.ba.stompbox.hit .cf-mhit{animation:cf-mhit .8s ease-out}
@keyframes cf-mhit{14%{transform:rotate(-20deg)}30%{transform:rotate(17deg)}46%{transform:rotate(-11deg)}62%{transform:rotate(7deg)}80%{transform:rotate(-3deg)}}
.ba.stompbox .cf-ep{transform-origin:0 0}.ba.stompbox.hit .cf-ep{animation:cf-ephit .7s ease-out}
@keyframes cf-ephit{16%{transform:translateY(-9px) rotate(8deg)}36%{transform:rotate(-7deg)}56%{transform:rotate(4deg)}78%{transform:rotate(-2deg)}}
.ba.stompbox .cf-mono{${V}:300px 218px}.ba.stompbox.hit .cf-mono{animation:cf-mhit .8s .05s ease-out}
.ba.stompbox .cf-ptr{transform-box:fill-box;transform-origin:center;transition:transform .6s cubic-bezier(.3,1.7,.5,1)}
.ba.stompbox .cf-ptr.l{transform:rotate(-40deg)}.ba.stompbox .cf-ptr.r{transform:rotate(40deg)}.ba.stompbox.rage .cf-ptr{transform:rotate(135deg)}
.ba.stompbox.rage .cf-knob{transform:translateY(8px)}.ba.stompbox.hit .cf-knob{transform:translateY(9px)}.ba.stompbox.taunt .cf-knob{transform:translateY(-8px)}
/* cross: the sleepy eyelids swing down towards the nose */
.ba.stompbox .ba-lid{${V}:136px 206px;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}.ba.stompbox .r .ba-lid{transform-origin:264px 206px}
.ba.stompbox.rage .l .ba-lid{transform:rotate(30deg)}.ba.stompbox.rage .r .ba-lid{transform:rotate(-30deg)}.ba.stompbox.st3 .r .ba-lid{transform:none}
.ba.stompbox .cf-steam{opacity:0;transition:opacity .4s}.ba.stompbox.rage .cf-steam{opacity:1}
.ba.stompbox.dead .cf-steam,.ba.stompbox.dead .cf-mouth,.ba.stompbox .cf-shout,.ba.stompbox .cf-waves,.ba.stompbox.taunt .cf-mouth{opacity:0}
.ba.stompbox.taunt .cf-shout,.ba.stompbox.taunt .cf-waves{opacity:1}
/* the taunt: up, stamp, up, stamp; the switch clicks as each boot lands */
.ba.stompbox.taunt .ba-hitg{animation:cf-march 1s}
@keyframes cf-march{0%{transform:none}12%{transform:translateY(5px)}28%{transform:translateY(-15px) rotate(6deg);animation-timing-function:cubic-bezier(.6,0,.9,.6)}42%{transform:translateY(0)}47%{transform:translateY(-3px)}52%{transform:none}68%{transform:translateY(-15px) rotate(-6deg);animation-timing-function:cubic-bezier(.6,0,.9,.6)}82%{transform:none}88%{transform:translateY(-3px)}94%,100%{transform:none}}
.ba.stompbox.taunt .cf-sit{animation:cf-dip 1s}
@keyframes cf-dip{12%{transform:translateY(6px)}28%{transform:translateY(-3px)}42%{transform:translateY(10px)}52%{transform:none}68%{transform:translateY(-3px)}82%{transform:translateY(10px)}94%{transform:none}}
.ba.stompbox .cf-switch{transform-box:fill-box;transform-origin:50% 100%}.ba.stompbox.taunt .cf-switch{animation:cf-click 1s}
@keyframes cf-click{0%,38%{transform:none}43%,50%{transform:scaleY(.66)}58%,78%{transform:none}83%,90%{transform:scaleY(.66)}100%{transform:none}}
.ba.stompbox.taunt .cf-leg.l{animation:cf-stamp .42s .1s}.ba.stompbox.taunt .cf-leg.r{animation:cf-stamp .42s .5s}
@keyframes cf-stamp{0%,100%{transform:none}50%{transform:translateY(-15px);animation-timing-function:cubic-bezier(.6,0,.9,.6)}76%{transform:none}}
.ba.stompbox.taunt .cf-mhit{animation:cf-buzz .09s linear .4s 6 alternate}@keyframes cf-buzz{0%{transform:rotate(-5deg)}100%{transform:rotate(5deg)}}
.ba.stompbox .cf-wave{transform-box:fill-box;transform-origin:center;opacity:0}
.ba.stompbox.taunt .cf-wave.l{animation:cf-wavel .4s ease-out .4s 2 both}.ba.stompbox.taunt .cf-wave.r{animation:cf-waver .4s ease-out .4s 2 both}
@keyframes cf-wavel{0%{opacity:0;transform:scale(.4)}25%{opacity:1}100%{opacity:0;transform:translate(-22px,-12px) scale(1.15)}}
@keyframes cf-waver{0%{opacity:0;transform:scale(.4)}25%{opacity:1}100%{opacity:0;transform:translate(22px,-12px) scale(1.15)}}
.ba.stompbox .cf-word{transform-box:fill-box;transform-origin:center;opacity:0}.ba.stompbox.taunt .cf-word{animation:cf-word .66s ease-out .36s both}
@keyframes cf-word{0%{opacity:0;transform:scale(.2) rotate(-8deg)}18%{opacity:1;transform:scale(1.25) rotate(3deg)}26%{transform:translateX(-5px)}34%{transform:translateX(5px)}42%{transform:translateX(-4px)}50%{transform:translateX(3px)}58%{transform:none}85%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
.ba.stompbox .cf-hat{${V}:120px 100px;transition:transform .6s cubic-bezier(.3,1.6,.5,1)}
.ba.stompbox.st2 .cf-hat{transform:rotate(4deg)}.ba.stompbox.st3 .cf-hat{transform:rotate(8deg) translateY(3px)}
/* beaten: the hum dies, the boots shoot out, the box drops with a clunk, then the cap slides down over one eye */
.ba.stompbox.dead .cf-bod,.ba.stompbox.dead .cf-wig,.ba.stompbox.dead .cf-fr{animation:none}
.ba.stompbox.dead .ba-hitg{animation:cf-off 1.4s forwards}
@keyframes cf-off{0%{transform:none}10%{transform:translateX(-5px)}16%{transform:translateX(5px)}22%{transform:translateX(-4px)}28%{transform:translateX(3px)}34%,62%{transform:none}72%{transform:rotate(-7deg)}82%{transform:rotate(-4deg)}100%{transform:rotate(-5deg)}}
.ba.stompbox.dead .cf-sit{animation:cf-clunk .9s .36s both}
@keyframes cf-clunk{0%{transform:none;animation-timing-function:ease-out}24%{transform:translateY(-14px);animation-timing-function:cubic-bezier(.6,0,.9,.6)}52%{transform:translateY(30px);animation-timing-function:ease-out}66%{transform:translateY(22px);animation-timing-function:ease-in}80%,100%{transform:translateY(30px)}}
.ba.stompbox.dead .cf-leg{transition:transform .22s .72s ease-out}.ba.stompbox.dead .cf-leg.l{transform:translate(-44px,2px) rotate(16deg)}.ba.stompbox.dead .cf-leg.r{transform:translate(44px,2px) rotate(-16deg)}
.ba.stompbox .cf-leg{transform-box:fill-box;transform-origin:50% 100%}
.ba.stompbox.dead .cf-hat{transform:translate(-26px,20px) rotate(-22deg);transition:transform .7s 1s cubic-bezier(.6,0,.4,1.5)}
@media (prefers-reduced-motion:reduce){.ba.stompbox.dead .cf-sit{transform:translateY(30px)}}
`;
  BossArt.register("stompbox", { name: "Captain Fuzz", svg, css, ms: { hit: 870, taunt: 1040 } });
})();
