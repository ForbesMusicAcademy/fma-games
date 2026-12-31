/* Feedback: a microphone monster on a mic stand. The steel mesh ball is its head, the gold clip holds it by the handle (with a singer's strip of tape
   on it), the stand's tripod is its legs, in rubber boots, and a curly pink lead is its tail with a plug on the end.
   Head on a long pole: everything happens at the top, late, and takes a while to stop. Idle: croons, swaying from the hub while its head tips the other
   way and little sound rings pulse out. Taunt: leans right back, then SKREEE! Hit: the stand whips over and springs back and forth.
   Damage: the mesh dents and gets a plaster (25%), a leg slips and it leans (50%), a hole in the mesh with a spring poking out (75%).
   Defeated: the stand skids away and it topples like a tree, clonk, on to its side. Loaded after boss-anim.js; registers itself. */
(function(){
  if(!window.BossArt || !BossArt.parts) return;
  const { INK, MAW, TONGUE, stroke: S, eye, xEye, brow, sweat, plaster, word, tube, fall, sp, starP, f1 } = BossArt.parts;
  const PINK = "#D4668C", PINKL = "#F0A3BD", GOLD = "#FFB805", GOLDD = "#C98A12", STEEL = "#CDD3D8", STEELD = "#8E979F", STEELL = "#F1F4F6", GREY = "#3f3f44";
  const HX = 200, HY = 108, HR = 90;
  // the mesh: two sets of curved wires crossing on the slant, the way a real grille is woven
  const wires = a => { let m = ""; for(let d = -72; d <= 72; d += 18){ const w = Math.sqrt(HR * HR - d * d) - 5; m += `M${f1(-w)} ${d} Q0 ${f1(d + 14)} ${f1(w)} ${d}`; } return `<path d="${m}" transform="translate(${HX} ${HY}) rotate(${a})"/>`; };
  const grille = `<circle cx="${HX}" cy="${HY}" r="${HR}" fill="${STEEL}"/><g fill="none" stroke="${STEELD}" stroke-width="2.6">${wires(38)}${wires(-52)}</g>
      <path d="M262 46 A88 88 0 0 1 146 180 A108 108 0 0 0 262 46Z" fill="#23303a" opacity=".24"/>
      <path d="M134 82 Q142 52 172 38 Q184 34 186 42 Q186 50 174 56 Q156 66 150 88 Q144 98 137 94 Q132 90 134 82Z" fill="#fff" opacity=".9"/>
      <circle cx="${HX}" cy="${HY}" r="${HR}" fill="none" ${S} stroke-width="10"/>`;
  const HANDLE = "M146 206 H254 L238 286 Q200 298 162 286Z";
  const jag = (r, n) => { let d = ""; for(let i = 0; i < n * 2; i++){ const a = Math.PI * i / n, rr = i % 2 ? r - 18 : r; d += (i ? "L" : "M") + f1(HX + rr * Math.cos(a)) + " " + f1(HY + rr * Math.sin(a)); } return d + "Z"; };
  const jagP = (cls, r, n, c) => `<g class="mc-jag ${cls}"><path d="${jag(r, n)}" fill="none" stroke="${INK}" stroke-width="16" stroke-linejoin="round"/><path d="${jag(r, n)}" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/></g>`;
  const coil = (x0, y0, x1, y1, loops, r) => { let d = ""; const N = 90; for(let i = 0; i <= N; i++){ const u = i / N, a = u * loops * 2 * Math.PI; d += (i ? "L" : "M") + f1(x0 + (x1 - x0) * u + r * Math.sin(a)) + " " + f1(y0 + (y1 - y0) * u - r * Math.cos(a) + r); } return d; };
  const lead = (d, w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 9}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${PINK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${PINKL}" stroke-width="${f1(w * .28)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1.5 -2)"/>`;
  const plug = `<rect x="-15" y="-44" width="30" height="46" rx="7" fill="${STEEL}" ${S} stroke-width="7"/><path d="M5 -40 H11 V-2 H5Z" fill="#000" opacity=".2"/><rect x="-16" y="-14" width="32" height="11" rx="4" fill="${GOLD}" ${S} stroke-width="4.5"/><path d="M-7 -56 V-46 M0 -58 V-46 M7 -56 V-46" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-7 -56 V-48 M0 -58 V-48 M7 -56 V-48" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/><path d="M-8 -36 V-22" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`;
  const boot = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-34 12 Q-36 -14 -10 -18 L8 -28 L24 -14 Q28 0 26 12Z" fill="${PINK}" ${S} stroke-width="7"/><path d="M-30 5 H22 V9 H-31Z" fill="#000" opacity=".2"/><path d="M-22 -3 Q-18 -10 -8 -11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>`;
  const svg = () => `<svg class="ba mic" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse class="mc-sh" cx="200" cy="380" rx="138" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all">
   <g class="mc-live">
    <!-- the lead: out of the back of the handle, along the floor, and up to a plug that wags -->
    ${lead(coil(252, 300, 306, 340, 3, 13), 8)}<g class="mc-tail"><g class="mc-tailhit">${lead("M306 362 Q350 384 366 340 Q374 312 366 288", 9)}<g transform="translate(366 286) rotate(-6)">${plug}</g></g></g>
    <!-- the stand -->
    ${tube("M200 316 V354", STEEL, 13, 2, 0)}${boot(200, 362, 1)}
    ${tube("M200 316 Q132 312 84 352", STEEL, 14)}${boot(72, 364, 1)}
    <g class="mc-legR">${tube("M200 316 Q268 312 316 352", STEEL, 14)}${boot(328, 364, -1)}</g>
    <g class="mc-lean"><g class="mc-whip"><g class="mc-wob">
      ${tube("M200 270 V314", STEEL, 13, 2, 0)}
      <g class="mc-neck"><g class="mc-nod">
      <g class="mc-blast">${jagP("a", 128, 16, GOLD)}${jagP("b", 158, 20, PINK)}</g>
      <g class="mc-rings" fill="none" stroke-linecap="round" stroke-width="9"><path class="mc-ring" d="M88 70 Q70 108 88 146"/><path class="mc-ring" d="M66 54 Q42 108 66 162" style="animation-delay:.35s"/><path class="mc-ring" d="M312 70 Q330 108 312 146"/><path class="mc-ring" d="M334 54 Q358 108 334 162" style="animation-delay:.35s"/></g>
      <!-- the handle in its clip -->
      <path d="${HANDLE}" fill="${GREY}" ${S} stroke-width="9"/><path d="M222 210 H250 L235 283 Q222 287 210 288 Q222 250 222 210Z" fill="#000" opacity=".3"/><path d="M160 222 L170 272" stroke="#fff" stroke-opacity=".45" stroke-width="7" stroke-linecap="round"/>
      <path d="M154 226 L247 220 L243 244 L159 249Z" fill="#FBF3E2" ${S} stroke-width="5"/><text x="201" y="241" text-anchor="middle" transform="rotate(-3 201 238)" font-family="Nunito,ui-rounded,system-ui,sans-serif" font-weight="900" font-size="18" letter-spacing="1" fill="${INK}">MINE!</text>
      <path d="M148 256 Q142 284 172 288 H228 Q258 284 252 256" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M148 256 Q142 284 172 288 H228 Q258 284 252 256" fill="none" stroke="${GOLD}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M174 293 H228 Q246 291 254 276" fill="none" stroke="${GOLDD}" stroke-width="5" stroke-linecap="round"/><path d="M147 258 Q144 272 152 280" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="4" stroke-linecap="round"/>
      <path d="M134 184 H266 Q276 184 276 194 V204 Q276 216 264 216 H136 Q124 216 124 204 V194 Q124 184 134 184Z" fill="${STEEL}" ${S} stroke-width="9"/><path d="M129 206 H271 Q270 211 262 211 H138 Q130 211 129 206Z" fill="#000" opacity=".25"/>
      ${grille}
      <!-- damage to the mesh -->
      <g class="d1"><path d="M268 122 Q256 130 262 146 Q268 156 280 152" fill="#000" fill-opacity=".2" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${plaster(170, 42, -24)}</g>
      <path class="d2" d="M118 78 L134 74 L130 62 L144 58" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="d3" transform="translate(30 0)"><path d="M182 20 L196 34 L208 22 L216 38 L234 32 L228 50 L238 60 L218 62 L206 74 L198 60 L178 62 L186 46 L172 36Z" fill="${INK}"/><g transform="translate(206 48) rotate(8) scale(.8)"><g class="mc-spring"><path d="M0 0 l-12 -7 l24 -10 l-24 -10 l24 -10 l-24 -10 l24 -10 l-12 -6" fill="none" stroke="${INK}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 l-12 -7 l24 -10 l-24 -10 l24 -10 l-24 -10 l24 -10 l-12 -6" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>
      <!-- the face -->
      <g class="mc-eyes">${eye("l", 164, 94, 33, { px: .16, py: .16, lid: .1, tilt: -16, skin: STEEL })}${eye("r", 238, 92, 36, { px: -.18, py: .16, lid: .1, tilt: 16, skin: STEEL })}</g>
      <g class="dd"><circle cx="164" cy="94" r="29" fill="#fff"/><circle cx="238" cy="92" r="31" fill="#fff"/>${xEye(164, 94, 34)}${xEye(238, 92, 36)}</g>
      <g class="mc-squeeze"><circle cx="164" cy="94" r="35" fill="${STEEL}"/><circle cx="238" cy="92" r="38" fill="${STEEL}"/><path d="M142 78 L180 96 L144 114 M262 74 L222 94 L260 114" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="mc-bl"><g class="ba-brow">${brow(120, 50, 192, 78, 21)}</g></g><g class="mc-br"><g class="ba-brow">${brow(284, 46, 210, 78, 22)}</g></g>
      <g class="mc-mouth"><path d="M132 134 Q200 118 268 134 Q262 186 200 190 Q138 186 132 134Z" fill="${MAW}" ${S} stroke-width="7"/><path d="M164 180 Q200 154 238 180 Q222 187 200 187 Q180 187 164 180Z" fill="${TONGUE}"/><path d="M137 136 Q200 121 263 136 L254 156 L236 140 L218 158 L200 139 L182 158 L164 140 L146 156Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path class="d2" d="M182 136 L200 134 L200 139 L182 160 L170 146Z" fill="${MAW}"/><path class="dd" d="M206 172 Q206 214 224 212 Q242 208 232 166Z" fill="${TONGUE}" ${S} stroke-width="5.5"/></g>
      <g class="d1">${sweat(298, 118)}</g>${sp("d3", 120, 60, 0)}${sp("d3", 290, 70, .8)}
      <g class="mc-steamg"><circle class="mc-steam" cx="112" cy="34" r="13" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle class="mc-steam" cx="288" cy="30" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5" style="animation-delay:.6s"/></g>
      <g class="ba-flash"><circle cx="${HX}" cy="${HY}" r="${HR + 4}" fill="#fff"/><path d="${HANDLE}" fill="#fff"/></g>
      </g></g>
    </g></g></g>
    <!-- the hub, over the end of the pole -->
    <circle cx="200" cy="316" r="21" fill="${GOLD}" ${S} stroke-width="7"/><path d="M213 305 A17 17 0 0 1 189 329 A21 21 0 0 0 213 305Z" fill="${GOLDD}"/><circle cx="193" cy="309" r="5" fill="#fff"/>
   </g>
   <g class="dd"><g class="mc-orbit">${[[36, 176], [84, 158], [130, 180]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(1.5)" d="${starP}" fill="${GOLD}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}</g></g>
   ${word("mc-skree", 200, 6, -4, "SKREEE!", 50, GOLD)}
  </g></g>
  <g class="ba-fx"></g>
</svg>`;
  const V = "transform-box:view-box;transform-origin";
  const css = `
.ba.mic .ba-all{animation:none}
/* crooning: it sways from the hub, and the head tips back the other way a beat later */
.ba.mic .mc-lean,.ba.mic .mc-whip,.ba.mic .mc-wob{${V}:200px 316px}
.ba.mic .mc-neck,.ba.mic .mc-nod{${V}:200px 270px}
.ba.mic .mc-wob{animation:mc-wob 3s ease-in-out infinite}
@keyframes mc-wob{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
.ba.mic .mc-nod{animation:mc-nod 3s ease-in-out -.35s infinite}
@keyframes mc-nod{0%,100%{transform:rotate(5deg)}25%{transform:translateY(3px)}50%{transform:rotate(-5deg)}75%{transform:translateY(3px)}}
.ba.mic.rage .mc-wob,.ba.mic.rage .mc-nod{animation-duration:1.3s}
.ba.mic.st3 .mc-wob{animation:mc-dizzy 2.6s ease-in-out infinite}
@keyframes mc-dizzy{0%,100%{transform:rotate(-7deg)}22%{transform:rotate(4deg)}34%{transform:rotate(0)}58%{transform:rotate(9deg)}80%{transform:rotate(-2deg)}}
.ba.mic .mc-lean{transition:transform .7s cubic-bezier(.3,1.7,.5,1)}
.ba.mic.st2 .mc-lean{transform:rotate(8deg)}.ba.mic.st3 .mc-lean{transform:rotate(12deg)}
.ba.mic .mc-ring{stroke:#8ECAE6;transform-box:fill-box;transform-origin:center;opacity:0;animation:mc-ring 1.5s ease-out infinite}
.ba.mic.rage .mc-ring{stroke:#E25B4A;animation-duration:.8s}
@keyframes mc-ring{0%{opacity:0;transform:scale(.7)}25%{opacity:1}70%,100%{opacity:0;transform:scale(1.15)}}
.ba.mic .mc-tail,.ba.mic .mc-tailhit{${V}:310px 366px}.ba.mic .mc-tail{animation:mc-tail 1.5s ease-in-out infinite}
@keyframes mc-tail{0%,100%{transform:rotate(4deg)}50%{transform:rotate(-13deg)}}.ba.mic.rage .mc-tail{animation-duration:.55s}
/* hit: the boots hold, the pole whips over and springs back and forth, the head flopping behind it */
.ba.mic.hit .ba-hitg{animation:mc-shove .8s ease-out}
@keyframes mc-shove{0%{transform:rotate(var(--tilt,0deg))}14%{transform:translateX(calc(var(--hd,1)*-10px*var(--hs,1)))}40%{transform:translateX(calc(var(--hd,1)*4px))}70%,100%{transform:rotate(var(--tilt,0deg))}}
.ba.mic.hit .mc-whip{animation:mc-whip 1.1s}
@keyframes mc-whip{0%{transform:none;animation-timing-function:cubic-bezier(.1,.7,.4,1)}14%{transform:rotate(calc(var(--hd,1)*-17deg*var(--hs,1)));animation-timing-function:ease-in-out}34%{transform:rotate(calc(var(--hd,1)*11deg*var(--hs,1)));animation-timing-function:ease-in-out}53%{transform:rotate(calc(var(--hd,1)*-7deg));animation-timing-function:ease-in-out}70%{transform:rotate(calc(var(--hd,1)*4deg));animation-timing-function:ease-in-out}86%{transform:rotate(calc(var(--hd,1)*-1.6deg));animation-timing-function:ease-in-out}100%{transform:none}}
.ba.mic.hit .mc-neck{animation:mc-flop 1.1s ease-in-out}
@keyframes mc-flop{8%{transform:rotate(calc(var(--hd,1)*12deg))}24%{transform:rotate(calc(var(--hd,1)*-15deg))}44%{transform:rotate(calc(var(--hd,1)*11deg))}62%{transform:rotate(calc(var(--hd,1)*-6deg))}80%{transform:rotate(calc(var(--hd,1)*3deg))}}
.ba.mic.hit .mc-tailhit{animation:mc-tailhit .8s ease-out}@keyframes mc-tailhit{16%{transform:rotate(24deg)}38%{transform:rotate(-16deg)}60%{transform:rotate(8deg)}80%{transform:rotate(-3deg)}}
/* the taunt: right back, hold, then the whole head arrives at once (the boots stay where they are) */
.ba.mic.taunt .ba-hitg,.ba.mic.taunt>ellipse:first-child{animation:none}
.ba.mic .mc-squeeze,.ba.mic .mc-skree,.ba.mic .mc-jag{opacity:0}
.ba.mic.taunt .mc-whip{animation:mc-scream 1.15s}
@keyframes mc-scream{0%{transform:none}22%{transform:rotate(15deg)}32%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.7,0,.3,1)}43%{transform:rotate(-13deg)}78%{transform:rotate(-10deg)}92%{transform:rotate(2deg)}100%{transform:none}}
.ba.mic.taunt .mc-neck{animation:mc-yell 1.15s}
@keyframes mc-yell{0%{transform:none}22%{transform:rotate(9deg) scale(.95)}32%{transform:rotate(11deg) scale(.94);animation-timing-function:cubic-bezier(.7,0,.3,1)}43%{transform:rotate(-3deg) scale(1.15)}47%{transform:translateX(-3px) scale(1.13)}51%{transform:translateX(3px) scale(1.15)}55%{transform:translateX(-3px) scale(1.13)}59%{transform:translateX(3px) scale(1.15)}63%{transform:translateX(-3px) scale(1.13)}67%{transform:translateX(3px) scale(1.14)}78%{transform:scale(1.1)}92%{transform:scale(.98)}100%{transform:none}}
.ba.mic .mc-mouth{${V}:200px 134px}
.ba.mic.taunt .mc-mouth{animation:mc-shout 1.15s}@keyframes mc-shout{0%{transform:none}22%,33%{transform:scale(.7,.5)}43%,76%{transform:scale(1.08,1.3)}92%,100%{transform:none}}
.ba.mic.taunt .mc-squeeze{animation:mc-on 1.15s steps(1)}@keyframes mc-on{0%{opacity:0}37%{opacity:1}80%{opacity:0}}
.ba.mic.taunt .mc-ring{opacity:0;animation:none}
.ba.mic .mc-jag{${V}:${HX}px ${HY}px}.ba.mic.taunt .mc-jag{animation:mc-jag .5s .46s ease-out both}.ba.mic.taunt .mc-jag.b{animation-delay:.58s}
@keyframes mc-jag{0%{opacity:0;transform:scale(.6)}20%{opacity:1}100%{opacity:0;transform:scale(1.25) rotate(8deg)}}
.ba.mic .mc-skree{transform-box:fill-box;transform-origin:center}.ba.mic.taunt .mc-skree{animation:mc-word .68s .44s ease-out both}
@keyframes mc-word{0%{opacity:0;transform:scale(.2)}18%{opacity:1;transform:scale(1.2)}30%{transform:translateX(-5px)}40%{transform:translateX(5px)}50%{transform:translateX(-4px)}60%{transform:none}84%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
.ba.mic .mc-bl,.ba.mic .mc-br{transition:transform .4s}.ba.mic .mc-bl{${V}:192px 78px}.ba.mic .mc-br{${V}:210px 78px}
.ba.mic.rage .mc-bl{transform:translateY(5px) rotate(5deg)}.ba.mic.rage .mc-br{transform:translateY(5px) rotate(-5deg)}.ba.mic.st3 .mc-br{transform:translateY(-10px) rotate(20deg)}
.ba.mic.dead .mc-bl{transform:translateY(-14px) rotate(-30deg)}.ba.mic.dead .mc-br{transform:translateY(-14px) rotate(30deg)}
.ba.mic .mc-steam{opacity:0;transform-box:fill-box;transform-origin:center}.ba.mic.rage .mc-steam{animation:mc-steam 1.3s ease-out infinite}
@keyframes mc-steam{0%{opacity:0;transform:scale(.4)}25%{opacity:.95}100%{opacity:0;transform:translateY(-44px) scale(1.5)}}
.ba.mic .mc-legR{${V}:200px 316px}
.ba.mic.st2 .mc-legR{transform:translate(8px,1px) rotate(-5deg);animation:mc-legslip .9s}
@keyframes mc-legslip{0%{transform:none}14%{transform:rotate(-9deg)}28%{transform:rotate(3deg)}42%{transform:rotate(-8deg)}56%{transform:rotate(1deg)}100%{transform:translate(8px,1px) rotate(-5deg)}}
.ba.mic .mc-spring{animation:mc-boing .8s ease-in-out infinite alternate}@keyframes mc-boing{0%{transform:rotate(-12deg)}100%{transform:rotate(12deg) scaleY(1.14)}}
/* beaten: it reels one way, then goes over the other while the stand skids out from under it; two bounces */
.ba.mic.dead{--tilt:0deg}.ba.mic.dead .ba-hitg{animation:none;transform:none}
.ba.mic.dead .mc-wob,.ba.mic.dead .mc-nod,.ba.mic.dead .mc-tail{animation:none}.ba.mic.dead .mc-steamg,.ba.mic.dead .mc-rings{opacity:0}
.ba.mic.dead .mc-lean{transform:rotate(-80deg);transition:none;animation:mc-timber 1.7s both}
@keyframes mc-timber{0%{transform:rotate(12deg)}20%{transform:rotate(21deg)}34%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.7,0,.95,.5)}62%{transform:rotate(-80deg);animation-timing-function:cubic-bezier(.1,.6,.4,1)}73%{transform:rotate(-66deg);animation-timing-function:cubic-bezier(.6,0,.9,.5)}84%{transform:rotate(-80deg);animation-timing-function:ease-out}90%{transform:rotate(-76deg);animation-timing-function:ease-in}96%,100%{transform:rotate(-80deg)}}
.ba.mic .mc-live{${V}:200px 372px}
.ba.mic.dead .mc-live{transform:translateX(66px);animation:mc-skid 1.7s both}
@keyframes mc-skid{0%,36%{transform:none;animation-timing-function:cubic-bezier(.5,0,.8,.6)}62%{transform:translateX(50px) rotate(4deg);animation-timing-function:ease-out}80%{transform:translateX(66px)}100%{transform:translateX(66px)}}
.ba.mic .mc-orbit{animation:mc-bob 1.5s ease-in-out infinite alternate}@keyframes mc-bob{0%{transform:translate(-9px,3px)}100%{transform:translate(9px,-3px)}}
.ba.mic.dead .dd{transition-delay:.3s}
.ba.mic .mc-orbit path{opacity:0}.ba.mic.dead .mc-orbit path{opacity:1;transition:opacity .2s 1.3s}
`;
  BossArt.register("mic", { name: "Feedback", svg, css, ms: { hit: 1120, taunt: 1170 } });
})();
