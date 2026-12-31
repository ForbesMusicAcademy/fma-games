/* Sour Note: a giant grumpy quaver (eighth note) made of lemon. The round note head is the body and face (with a lemon's pointy end and dimpled peel),
   the stem rises like a tall hat with the flag flapping on top, and it wears a sharp-sign sheriff badge, white gloves and pink sneakers.
   It's rubbery and full of juice: it squashes and stretches, the stem whips after it, and it's never quite on the beat.
   Idle: an off-pitch wobble, fist shaking, lips sucking on something sour. Taunt: a deep breath, then a raspberry (PBBBT!). Hit: squirts juice.
   Damage: it turns from lime to a flustered orange; a plaster (25%), the stem kinks and gets taped up (50%), its peel starts coming off (75%).
   Defeated: it wobbles, sags and melts into a puddle, with its badge rolling away. Loaded after boss-anim.js; registers itself. */
(function(){
  if(!window.BossArt || !BossArt.parts) return;
  const { INK, MAW, TONGUE, stroke: S, eye, xEye, brow, sweat, plaster, word, fall, sp, starP } = BossArt.parts;
  const GOLD = "#FFB805", GOLDD = "#C98A12", PINK = "#D4668C", PINKL = "#F0A3BD", JUICE = "#EDF08A";
  const FLAG = "M288 30 C318 58 382 78 384 148 C384 178 368 202 344 214 C358 182 354 154 332 136 C318 124 304 118 288 114 Z";
  // the note head, drawn level and centred on 0,0 (its group is turned -20 degrees)
  const BODY = "M-132 6 Q-146 -4 -134 -16 Q-122 -24 -116 -34 C-92 -78 -46 -92 2 -92 C72 -92 124 -52 124 2 C124 58 70 94 0 94 C-62 94 -108 66 -120 22 Q-124 12 -132 6Z";
  const at = `transform="translate(182 268) rotate(-20)"`;
  const sharp = `<g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M-5 -13 L-6 13 M6 -14 L5 12 M-13 -3 L13 -8 M-13 8 L13 3"/></g>`;
  const badge = `<circle r="25" fill="${GOLD}" ${S} stroke-width="7"/><path d="M15 -14 A20 20 0 0 1 -14 15 A25 25 0 0 0 15 -14Z" fill="${GOLDD}"/><path d="M-15 -6 A16 16 0 0 1 -5 -15" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><g transform="scale(.9)">${sharp}</g>`;
  const wah = (x, y, r, d) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="sn-wah" style="animation-delay:${d}s"><path d="M0 0 q7 -11 14 0 t14 0 t14 0 t14 0" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 0 q7 -11 14 0 t14 0 t14 0 t14 0" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/></g></g>`;
  const arm = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path class="sn-skinS" d="${d}" fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 4)"/>`;
  const glove = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-22 0 Q-23 -22 -2 -23 Q22 -22 22 -1 Q22 19 0 19 Q-21 19 -22 0Z" fill="#fff" ${S} stroke-width="6.5"/><path d="M2 15 Q20 13 19 -4 Q13 9 2 15Z" fill="#000" opacity=".14"/><path d="M4 -13 Q13 -11 15 -4 M2 -3 Q12 -1 13 6" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/><path d="M-20 -6 Q-28 -14 -20 -20 Q-12 -22 -8 -12" fill="#fff" ${S} stroke-width="5"/></g>`;
  const shoe = (x, f) => `<g transform="translate(${x} 370) scale(${f} 1)"><path d="M-46 2 Q-46 -22 -18 -26 L2 -34 H28 Q36 -20 34 2Z" fill="${PINK}" ${S} stroke-width="7"/><path d="M-46 -2 H34 V6 Q34 10 28 10 H-40 Q-46 10 -46 4Z" fill="#fff" ${S} stroke-width="6"/><path d="M-32 -10 Q-26 -17 -14 -19" fill="none" stroke="${PINKL}" stroke-width="5" stroke-linecap="round"/><path d="M-10 -26 L-4 -16 M2 -30 L8 -20" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></g>`;
  const drop = (x, y, i) => `<g transform="translate(${x} ${y})"><path class="sn-drop s${i}" d="M0 -11 Q10 4 0 9 Q-10 4 0 -11Z" fill="${JUICE}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/></g>`;
  const svg = () => `<svg class="ba sournote" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="190" cy="380" rx="130" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all">
   <g class="sn-live">${shoe(130, 1)}${shoe(232, -1)}<g class="sn-wob">
    <!-- the stem in two parts, bending at the joint, with the flag on top like a leaf in the wind -->
    <g class="sn-whip">
    <path class="sn-skin2" d="M268 150 H302 V290 H268Z" ${S} stroke-width="8"/><path d="M291 154 H298 V286 H291Z" fill="#000" opacity=".16"/>
    <g class="sn-upper">
      <g class="sn-droop"><g class="sn-flap">
        <path class="sn-skin" d="${FLAG}" ${S} stroke-width="9"/>
        <path d="M377 128 Q384 176 352 204 Q366 168 350 140 Q330 116 294 108 L294 98 Q350 108 377 128Z" fill="#000" opacity=".15"/>
        <path d="M302 60 C332 78 358 98 366 140" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".3"/><path d="M314 58 C332 70 348 82 358 100" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>
        <path class="ba-flash" d="${FLAG}" fill="#fff"/></g></g>
      <rect class="sn-skin2" x="268" y="18" width="34" height="152" rx="16" ${S} stroke-width="8"/><path d="M291 34 V158" stroke="#000" stroke-opacity=".16" stroke-width="8" stroke-linecap="round"/><path d="M278 34 V112" stroke="#fff" stroke-opacity=".65" stroke-width="6" stroke-linecap="round"/><rect class="ba-flash" x="268" y="18" width="34" height="152" rx="16" fill="#fff"/>
    </g>
    <g class="d2" transform="rotate(-14 285 156)"><path d="M260 142 H310 L306 150 L311 158 L307 168 H262 L265 158 L259 150Z" fill="#b9bec3" ${S} stroke-width="5"/><path d="M270 150 H296" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>
    </g>
    <!-- one hand on its hip -->
    ${arm("M276 292 L336 288 L300 330")}${glove(296, 332, 1)}
    <!-- the note head -->
    <g ${at}><path class="sn-skin" d="${BODY}" ${S} stroke-width="10"/>
      <path d="M119 -8 C123 54 70 89 0 89 C-52 89 -92 70 -109 40 C-40 78 82 62 119 -8Z" fill="#000" opacity=".15"/>
      <path d="M-98 -38 C-82 -66 -52 -78 -22 -80" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/><circle cx="4" cy="-79" r="6" fill="#fff" opacity=".8"/>
      <g fill="${INK}" opacity=".17"><circle cx="-104" cy="-2" r="3.6"/><circle cx="-94" cy="26" r="3"/><circle cx="-112" cy="-14" r="2.6"/><circle cx="60" cy="-70" r="3"/><circle cx="92" cy="-34" r="3.6"/><circle cx="104" cy="8" r="3"/><circle cx="78" cy="52" r="3.6"/><circle cx="40" cy="74" r="3"/><circle cx="-60" cy="64" r="3.6"/><circle cx="-20" cy="78" r="3"/><circle cx="82" cy="24" r="2.6"/></g></g>
    <g class="sn-whip"><g class="o4"><g transform="translate(288 192)">${badge}</g></g></g>
    <!-- damage: a plaster, a bruise, and the peel coming away -->
    <g class="d1">${plaster(96, 312, 34)}</g>
    <g class="d2"><ellipse cx="262" cy="292" rx="17" ry="12" fill="#7d4a8c" opacity=".45"/><path d="M254 288 l6 6 M264 285 l5 6" stroke="${INK}" stroke-width="3.4" stroke-linecap="round" opacity=".6"/></g>
    <g class="d3"><path d="M206 350 Q236 344 262 322 L272 334 Q246 358 214 366Z" fill="#FFF6D2" ${S} stroke-width="5"/><g class="sn-peel"><path d="M264 328 C292 326 304 344 292 356 C282 366 266 358 272 348 C278 342 286 348 282 352" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path class="sn-skinS" d="M264 328 C292 326 304 344 292 356 C282 366 266 358 272 348 C278 342 286 348 282 352" fill="none" stroke-width="10" stroke-linecap="round"/></g></g>
    <!-- the face -->
    ${eye("l", 130, 246, 33, { px: .24, py: .2, lid: .42, tilt: -22, skinCls: "sn-skin" })}${eye("r", 212, 228, 39, { px: -.22, py: .2, lid: .28, tilt: 26, skinCls: "sn-skin" })}
    <g class="dd"><circle cx="130" cy="246" r="29" fill="#fff"/><circle cx="212" cy="228" r="34" fill="#fff"/>${xEye(130, 246, 32)}${xEye(212, 228, 38)}</g>
    <g class="sn-bl"><g class="ba-brow">${brow(90, 214, 162, 226, 20)}</g></g><g class="sn-br"><g class="ba-brow">${brow(258, 172, 180, 210, 22)}</g></g>
    <path d="M94 282 q-8 7 -3 16 M262 252 q10 5 7 16" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" opacity=".5"/>
    <!-- lips round something very sour -->
    <g class="sn-pucker"><path d="M160 300 L148 292 M158 312 H144 M162 324 L150 332 M216 288 L226 278 M220 300 L234 296 M218 312 L230 318" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" opacity=".6"/>
      <path d="M190 284 Q204 278 210 292 Q222 304 208 316 Q198 334 184 324 Q166 326 168 308 Q164 292 178 290 Q184 284 190 284Z" fill="${PINK}" ${S} stroke-width="7"/><path d="M178 302 Q180 295 186 294" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".85"/><path d="M190 298 L191 303 M182 309 L186 308 M199 304 L195 306 M192 316 L191 311" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><ellipse cx="190.5" cy="307" rx="5.5" ry="4.5" fill="${MAW}"/></g>
    <!-- gritted teeth once it's cross -->
    <g class="sn-grit"><path d="M142 312 Q186 268 240 280 Q250 302 232 316 Q194 336 154 338 Q140 332 142 312Z" fill="${MAW}" ${S} stroke-width="7"/><path d="M149 313 Q190 276 235 287 Q240 300 227 310 Q192 328 156 331 Q148 326 149 313Z" fill="#fff"/><path d="M150 321 Q190 296 236 296 M168 298 L172 329 M187 288 L192 324 M206 284 L212 317" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
    <!-- the raspberry -->
    <g class="sn-rasp"><path d="M148 306 Q188 270 232 290 Q238 320 194 334 Q150 336 148 306Z" fill="${MAW}" ${S} stroke-width="7"/>
      <g class="sn-tongue"><path d="M166 310 Q160 370 192 372 Q222 368 214 300 Q190 296 166 310Z" fill="${TONGUE}" ${S} stroke-width="6.5"/><path d="M190 318 V352" stroke="${MAW}" stroke-width="4" stroke-linecap="round" opacity=".6"/><path d="M176 330 V350" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>
      ${wah(238, 300, -14, 0)}${wah(236, 326, 18, .1)}${wah(140, 322, 186, .05)}</g>
    <!-- the other arm, shaking a fist -->
    <g class="sn-arm"><g class="sn-fist">${arm("M76 290 Q36 294 32 246")}${glove(32, 236, -1)}</g></g>
    <g class="sn-steamg"><circle class="sn-steam" cx="92" cy="200" r="13" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle class="sn-steam" cx="250" cy="160" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5" style="animation-delay:.5s"/></g>
    <g class="d2">${sweat(62, 222)}</g><g class="d3">${sweat(262, 196, .6)}</g>${sp("d3", 150, 176, 0)}
    <g class="ba-flash"><path d="${BODY}" ${at} fill="#fff"/></g>
    <g class="sn-squirt">${drop(84, 220, 1)}${drop(150, 178, 2)}${drop(236, 190, 3)}${drop(268, 300, 4)}</g>
    ${word("sn-pb", 88, 160, -12, "PBBBT!", 42, JUICE)}
   </g></g>
   <!-- defeated: a puddle -->
   <g class="dd sn-puddle"><g class="sn-ooze">
     <path d="M286 316 Q318 240 350 234 Q378 232 384 266" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path class="sn-skinS" d="M286 316 Q318 240 350 234 Q378 232 384 266" fill="none" stroke-width="22" stroke-linecap="round"/>
     <path class="sn-skin" d="M372 262 C398 284 398 322 380 348 C374 326 364 314 352 308 C360 294 366 278 372 262Z" ${S} stroke-width="8"/>
     <path class="sn-skin" d="M18 366 C6 330 88 292 190 290 C294 288 366 316 366 350 C366 376 324 382 288 376 C266 390 236 390 222 378 C176 390 92 392 52 384 C32 380 22 376 18 366Z" ${S} stroke-width="10"/>
     <path d="M361 348 C362 372 324 377 286 371 C264 385 238 385 224 373 C178 385 92 387 54 379 C160 382 300 372 361 348Z" fill="#000" opacity=".15"/>
     <path d="M52 334 Q84 312 124 306" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".8"/>
     <circle cx="150" cy="322" r="26" fill="#fff" ${S} stroke-width="6"/><circle cx="238" cy="318" r="30" fill="#fff" ${S} stroke-width="6"/>${xEye(150, 322, 28)}${xEye(238, 318, 32)}
     <path d="M164 358 q9 -9 18 0 t18 0 t18 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M196 360 Q194 384 210 384 Q224 381 216 358Z" fill="${TONGUE}" ${S} stroke-width="5"/></g>
     <g class="sn-orbit">${[[146, 262], [246, 256], [196, 236]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(1.5)" d="${starP}" fill="${GOLD}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`).join("")}</g>
   </g>
  </g></g>
  ${fall(4, 286, 196, 326, 384, 540, `<g transform="scale(1 .5)">${badge}</g>`, .45)}
  <g class="ba-fx"></g>
</svg>`;
  const V = "transform-box:view-box;transform-origin";
  const skin = (sel, a, b) => `${sel} .sn-skin{fill:${a}}${sel} .sn-skin2{fill:${b}}${sel} .sn-skinS{stroke:${a}}`;
  const css = `
.ba.sournote .sn-skin,.ba.sournote .sn-skin2{transition:fill .6s}.ba.sournote .sn-skinS{transition:stroke .6s}
${skin(".ba.sournote", "#C3DD3A", "#9DBE2A")}
${skin(".ba.sournote.st1", "#DADB3C", "#B9B92A")}
${skin(".ba.sournote.st2", "#F2C53A", "#CFA028")}
${skin(".ba.sournote.st3", "#F6A046", "#D87E32")}
${skin(".ba-gold .ba.sournote.sournote.sournote", "#FFC72E", "#E39F18")}
.ba.sournote .ba-all{animation:none}
/* never quite in time: the wobble speeds up, hangs, and hurries again */
.ba.sournote .sn-wob{${V}:182px 366px;animation:sn-wob 3.1s ease-in-out infinite}
@keyframes sn-wob{0%,100%{transform:rotate(-2.4deg) scale(1.02,.98)}26%{transform:rotate(3deg) scale(.985,1.02)}38%{transform:rotate(.4deg) scale(1.015,.985)}56%{transform:rotate(3.6deg) scale(.985,1.015)}78%{transform:rotate(-3.4deg) scale(1,1)}}
.ba.sournote.rage .sn-wob{animation-duration:1.3s}.ba.sournote.st3 .sn-wob{animation:sn-sag 2.2s ease-in-out infinite}
@keyframes sn-sag{0%,100%{transform:rotate(-4deg) scale(1.05,.94)}50%{transform:rotate(3deg) scale(1.02,.98)}}
.ba.sournote .sn-whip{${V}:285px 290px}
.ba.sournote .sn-upper{${V}:285px 156px;transition:transform .6s cubic-bezier(.3,1.6,.5,1)}
.ba.sournote.st2 .sn-upper{transform:rotate(15deg)}.ba.sournote.st3 .sn-upper{transform:rotate(30deg)}
.ba.sournote .sn-droop{${V}:290px 40px;transition:transform .7s cubic-bezier(.3,1.5,.5,1)}
.ba.sournote.st2 .sn-droop{transform:rotate(-8deg) scale(.86,1.05)}.ba.sournote.st3 .sn-droop{transform:rotate(-18deg) scale(.62,1.12)}
.ba.sournote .sn-flap{${V}:290px 60px;animation:sn-flap 1.3s ease-in-out infinite}
@keyframes sn-flap{0%,100%{transform:none}30%{transform:rotate(-7deg) skewY(5deg) scaleX(.95)}60%{transform:rotate(-13deg) skewY(-4deg) scaleX(.9)}82%{transform:rotate(-4deg) skewY(-3deg)}}
.ba.sournote.rage .sn-flap{animation-duration:.55s}.ba.sournote.st3 .sn-flap{animation-duration:2.4s}
.ba.sournote .sn-arm,.ba.sournote .sn-fist{${V}:76px 290px}
.ba.sournote .sn-fist{animation:sn-fist 2.4s ease-in-out infinite}
@keyframes sn-fist{0%,42%,100%{transform:none}50%{transform:rotate(-13deg)}57%{transform:rotate(6deg)}64%{transform:rotate(-13deg)}71%{transform:rotate(6deg)}78%{transform:rotate(-10deg)}88%{transform:rotate(2deg)}}
.ba.sournote.rage .sn-fist{animation-duration:1.1s}
.ba.sournote .sn-pucker{${V}:190px 306px;animation:sn-suck 2.4s ease-in-out infinite}
@keyframes sn-suck{0%,50%,100%{transform:none}62%{transform:scale(.74)}70%{transform:scale(1.12)}78%{transform:scale(.8)}88%{transform:scale(1.05)}}
.ba.sournote .sn-grit,.ba.sournote .sn-rasp,.ba.sournote .sn-pb,.ba.sournote.rage .sn-pucker{opacity:0}
.ba.sournote.rage .sn-grit{opacity:1}
.ba.sournote .sn-bl,.ba.sournote .sn-br{transition:transform .4s}.ba.sournote .sn-bl{${V}:162px 226px}.ba.sournote .sn-br{${V}:180px 210px}
.ba.sournote.rage .sn-bl{transform:translateY(5px) rotate(8deg)}.ba.sournote.rage .sn-br{transform:translateY(5px) rotate(-6deg)}.ba.sournote.st3 .sn-br{transform:translateY(-8px) rotate(18deg)}
.ba.sournote .sn-steam{opacity:0;transform-box:fill-box;transform-origin:center}.ba.sournote.rage .sn-steam{animation:sn-steam 1.3s ease-out infinite}
@keyframes sn-steam{0%{opacity:0;transform:scale(.4)}25%{opacity:.95}100%{opacity:0;transform:translateY(-60px) scale(1.5)}}
.ba.sournote .sn-peel{${V}:264px 328px;animation:sn-peel 1.5s ease-in-out infinite}@keyframes sn-peel{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(9deg) scale(1.06)}}
/* hit: flattened against nothing, stretched back, three wobbles; the stem whips over and juice squirts out */
.ba.sournote.hit .ba-hitg{animation:sn-splat .9s ease-out}
@keyframes sn-splat{0%{transform:rotate(var(--tilt,0deg))}9%{transform:translate(calc(var(--hd,1)*-20px*var(--hs,1)),0) skewX(calc(var(--hd,1)*7deg)) scale(calc(1 - .08*var(--hs,1)),calc(1 + .07*var(--hs,1)))}24%{transform:translateX(calc(var(--hd,1)*8px)) skewX(calc(var(--hd,1)*-7deg)) scale(calc(1 + .08*var(--hs,1)),calc(1 - .08*var(--hs,1)))}40%{transform:skewX(calc(var(--hd,1)*4deg)) scale(.94,1.07)}56%{transform:skewX(calc(var(--hd,1)*-2.5deg)) scale(1.05,.95)}72%{transform:scale(.98,1.025)}86%{transform:scale(1.01,.99)}100%{transform:rotate(var(--tilt,0deg))}}
.ba.sournote.hit .sn-whip{animation:sn-whip .95s ease-out}
@keyframes sn-whip{10%{transform:rotate(calc(var(--hd,1)*9deg*var(--hs,1)))}26%{transform:rotate(calc(var(--hd,1)*-10deg*var(--hs,1)))}44%{transform:rotate(calc(var(--hd,1)*7deg))}62%{transform:rotate(calc(var(--hd,1)*-4deg))}80%{transform:rotate(calc(var(--hd,1)*2deg))}}
.ba.sournote.hit .sn-arm{animation:sn-armhit .8s ease-out}@keyframes sn-armhit{18%{transform:rotate(26deg)}40%{transform:rotate(-12deg)}62%{transform:rotate(6deg)}}
.ba.sournote .sn-drop{opacity:0;transform-box:fill-box;transform-origin:center}
.ba.sournote.hit .sn-drop{animation:sn-drop .6s both}
.ba.sournote .s1{--sx:-70px;--sy:-50px}.ba.sournote .s2{--sx:-26px;--sy:-84px}.ba.sournote .s3{--sx:36px;--sy:-76px}.ba.sournote .s4{--sx:72px;--sy:-40px}
@keyframes sn-drop{0%{opacity:0;transform:scale(.3);animation-timing-function:cubic-bezier(.1,.7,.5,1)}10%{opacity:1}42%{transform:translate(calc(var(--sx)*.7),var(--sy)) scale(1.1);animation-timing-function:cubic-bezier(.5,0,.9,.6)}85%{opacity:1}100%{opacity:0;transform:translate(var(--sx),calc(var(--sy) + 150px)) scale(.8)}}
/* the taunt: swells up with a breath, leans in, and lets rip */
.ba.sournote.taunt .ba-hitg{animation:sn-blow 1.1s}
@keyframes sn-blow{0%,100%{transform:none}12%{transform:scale(1.05,.93)}30%{transform:rotate(7deg) scale(1.05,1.1)}38%{transform:rotate(8deg) scale(1.06,1.11);animation-timing-function:cubic-bezier(.6,0,.4,1)}48%{transform:translateX(-10px) rotate(-8deg) scale(1.07,.9)}54%{transform:translateX(-8px) rotate(-8deg) scale(1.04,.94)}60%{transform:translateX(-12px) rotate(-8deg) scale(1.07,.9)}66%{transform:translateX(-8px) rotate(-8deg) scale(1.04,.94)}72%{transform:translateX(-12px) rotate(-8deg) scale(1.06,.91)}80%{transform:translateX(-8px) rotate(-6deg) scale(1.02,.96)}91%{transform:rotate(1.5deg) scale(.985,1.02)}}
.ba.sournote.taunt .sn-rasp{animation:sn-on 1.1s steps(1)}@keyframes sn-on{0%{opacity:0}42%{opacity:1}86%{opacity:0}}
.ba.sournote.taunt .sn-pucker{animation:sn-off 1.1s steps(1)}@keyframes sn-off{0%{opacity:1}42%{opacity:0}86%{opacity:1}}
.ba.sournote.taunt.rage .sn-pucker{animation:none}.ba.sournote.taunt.rage .sn-grit{animation:sn-off 1.1s steps(1)}
.ba.sournote.taunt .sn-pb{animation:sn-word .56s .46s ease-out both}
.ba.sournote .sn-pb{transform-box:fill-box;transform-origin:center}
@keyframes sn-word{0%{opacity:0;transform:scale(.2)}20%{opacity:1;transform:scale(1.25) rotate(4deg)}34%{transform:rotate(-4deg)}48%{transform:rotate(3deg)}62%{transform:none}82%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
.ba.sournote .sn-wah{opacity:0;transform-box:fill-box;transform-origin:left center}.ba.sournote.taunt .sn-wah{animation:sn-wah .5s ease-out .46s both}
@keyframes sn-wah{0%{opacity:0;transform:scale(.5,1)}20%{opacity:1}100%{opacity:0;transform:translateX(60px) scale(1.15,1.6)}}
.ba.sournote .sn-tongue{${V}:190px 306px}.ba.sournote.taunt .sn-tongue{animation:sn-tongue .11s ease-in-out infinite alternate}
@keyframes sn-tongue{0%{transform:rotate(-6deg) scaleY(.92)}100%{transform:rotate(7deg) scaleY(1.1)}}
.ba.sournote.taunt .sn-arm{animation:sn-hips 1.1s ease-in-out}@keyframes sn-hips{30%,38%{transform:rotate(18deg)}50%,76%{transform:rotate(-14deg)}}
/* beaten: a shudder, a last stretch, then it sinks into itself */
.ba.sournote.dead{--tilt:0deg}.ba.sournote.dead .ba-hitg{animation:none;transform:none}
.ba.sournote .sn-live{${V}:190px 378px}
.ba.sournote.dead .sn-live{animation:sn-melt 1.05s forwards}
@keyframes sn-melt{0%{transform:none;opacity:1}10%{transform:skewX(4deg) scale(1.03,.97)}20%{transform:skewX(-5deg) scale(.98,1.02)}30%{transform:skewX(5deg) scale(1.02,.98)}46%{transform:scale(.9,1.13);animation-timing-function:cubic-bezier(.6,0,.8,.5)}88%{transform:scale(1.32,.3);opacity:1}100%{transform:scale(1.4,.2);opacity:0}}
.ba.sournote .sn-ooze{${V}:190px 384px}.ba.sournote.dead .sn-puddle{transition:opacity .1s .9s}
.ba.sournote.dead .sn-ooze{animation:sn-spread 1.1s .88s both}
@keyframes sn-spread{0%{transform:scale(.86,1.3)}26%{transform:scale(1.07,.8)}48%{transform:scale(.97,1.1)}68%{transform:scale(1.02,.95)}84%{transform:scale(.995,1.02)}100%{transform:none}}
.ba.sournote .sn-orbit{animation:sn-bob 1.5s ease-in-out infinite alternate}@keyframes sn-bob{0%{transform:translate(-9px,3px)}100%{transform:translate(9px,-3px)}}
@media (prefers-reduced-motion:reduce){.ba.sournote.dead .sn-live{opacity:0}}
`;
  BossArt.register("sournote", { name: "Sour Note", svg, css, ms: { hit: 960, taunt: 1120 } });
})();
