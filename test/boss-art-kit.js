/* The Drum Kit: a cheeky drum-kit monster. Its bass drum is the body (face on the front head, an FMA badge, chrome claws), tom-toms are its
   shoulders, a hi-hat is its hat, two crash cymbals are its ears, and chrome arms end in white gloves holding the sticks.
   It's a lot of parts bolted together, so it rattles: every piece answers a knock at its own speed and the cymbals ring on longest.
   Idle: plays itself, stick by stick, with the hi-hat keeping time. Taunt: a roll round its own toms and "BA-DUM-TSS!".
   Damage: gaffer tape on the head (25%), the head rips and the pillow stuffed inside pokes out, the left crash falls off (50%), a stick
   snaps and a tom hangs by one bolt (75%). Defeated: it all comes apart, and the hi-hat rolls round and round on the floor before it settles.
   Loaded after boss-anim.js; registers itself with BossArt.register. */
(function(){
  if(!window.BossArt || !BossArt.parts) return;
  const { INK, MAW, TONGUE, stroke: st, eye, xEye, brow, sweat, word, tube, fall, sp, f1 } = BossArt.parts;
  const GOLD = "#FFB805", BRASS = "#F2B632", BRASSL = "#FFE08A", BRASSD = "#C98A12", PINK = "#D4668C", PINKL = "#F0A3BD", PINKD = "#A8466A", CREAM = "#FBF3E2", BLUE = "#4A9CC2", BLUEL = "#A5D8EE", CHROME = "#d9dde0", STICK = "#EBC88A";
  // a cymbal centred on 0,0: rings turned in the brass, and the wedge of light a real one has
  const cymbal = (rx, ry) => `<ellipse cy="3" rx="${rx}" ry="${ry}" fill="${BRASSD}" ${st} stroke-width="7"/><ellipse rx="${rx - 1}" ry="${ry}" fill="${BRASS}"/><path d="M0 0 L${f1(-rx * .86)} ${f1(-ry * .5)} Q${f1(-rx * .6)} ${f1(-ry * .95)} ${f1(-rx * .3)} ${f1(-ry * .94)}Z M0 0 L${f1(rx * .5)} ${f1(ry * .86)} L${f1(rx * .82)} ${f1(ry * .55)}Z" fill="${BRASSL}"/>
      <ellipse rx="${f1(rx * .68)}" ry="${f1(ry * .66)}" fill="none" stroke="${BRASSD}" stroke-width="2"/><path d="M${f1(-rx * .24)} 0 Q0 ${f1(-ry * 1.5)} ${f1(rx * .24)} 0 Q0 ${f1(ry * .5)} ${f1(-rx * .24)} 0Z" fill="${BRASS}" ${st} stroke-width="4"/>`;
  // a tom-tom centred on 0,0, seen from just above
  const tom = `<path d="M-45 -14 L-41 30 Q0 50 41 30 L45 -14Z" fill="${BLUE}" ${st} stroke-width="8"/><path d="M18 -2 H41 L38 28 Q26 36 12 38Z" fill="#000" opacity=".2"/><path d="M-34 6 L-32 26" stroke="${BLUEL}" stroke-width="7" stroke-linecap="round"/>
      <path d="M-20 8h9v20h-9zM14 8h9v20h-9z" fill="${CHROME}" ${st} stroke-width="3.6"/>
      <ellipse cy="-12" rx="46" ry="16" fill="${CHROME}" ${st} stroke-width="7"/><ellipse cy="-14" rx="37" ry="10.5" fill="${CREAM}" stroke="${INK}" stroke-width="3"/><path d="M-37 -14 A37 10.5 0 0 1 37 -14 A40 9 0 0 0 -37 -14Z" fill="#000" opacity=".15"/>`;
  const claws = () => `<g transform="translate(200 246)" fill="${CHROME}" ${st} stroke-width="4">${[...Array(10)].map((_, i) => `<path d="M-7 -123H7V-103L4 -96H-4L-7 -103Z" transform="rotate(${i * 36 + 18})"/>`).join("")}</g>`;
  // a stick lying along +x from its butt to its tip
  const half = (a, b, tip) => `${tube(`M${a} 0 H${b}`, STICK, 10, 0, 1.7)}${tip ? `<ellipse cx="${b + 6}" rx="11" ry="8.5" fill="${STICK}" ${st} stroke-width="5"/>` : ""}`;
  const splinter = `<path d="M0 -6 L15 -4 L7 -1 L18 3 L6 3 L10 7 L0 6Z" fill="#FFE9BF" ${st} stroke-width="3.5"/>`;
  const stick = (x, y, ang, snap) => `<g transform="translate(${x} ${y}) rotate(${ang})">${snap ? `<g class="d3"><g transform="translate(62 0)">${splinter}</g></g>` : ""}${half(-20, 60)}${snap ? `<g class="o3">${half(58, 116, 1)}</g>` : half(58, 116, 1)}</g>`;
  const glove = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><rect x="-17" y="12" width="32" height="13" rx="6" fill="#fff" ${st} stroke-width="5"/><path d="M-20 0 Q-21 -20 -2 -21 Q20 -20 20 -1 Q20 17 0 17 Q-19 17 -20 0Z" fill="#fff" ${st} stroke-width="6"/><path d="M2 14 Q18 12 17 -4 Q12 8 2 14Z" fill="#000" opacity=".14"/><path d="M4 -12 Q12 -10 14 -4 M2 -3 Q11 -1 12 5" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/><path d="M-20 -4 Q-30 -10 -24 -18 Q-16 -22 -10 -12" fill="#fff" ${st} stroke-width="5"/></g>`;
  const foot = (x, f) => `<g transform="translate(${x} 368) scale(${f} 1)"><path d="M-24 6 Q-26 -14 -6 -15 H10 Q18 -14 18 6Z" fill="#3a3a3e" ${st} stroke-width="6"/><path d="M-16 -4 Q-14 -9 -7 -9" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/></g>`;

  const svg = () => `<svg class="ba kit" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="200" cy="380" rx="136" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all"><g class="dk-bounce">
    <!-- crash-cymbal ears on their stands -->
    <g class="dk-post l">${tube("M52 92 L112 206", CHROME, 8, 1.6, 0)}<g class="o2 o4"><g transform="translate(50 84) rotate(-24)"><g class="dk-crash l"><g class="dk-ring l">${cymbal(56, 15)}</g></g></g></g></g>
    <g class="dk-post r">${tube("M348 92 L288 206", CHROME, 8, 1.6, 0)}<g class="o4"><g transform="translate(350 84) rotate(24)"><g class="dk-crash r"><g class="dk-ring r">${cymbal(56, 15)}</g></g></g></g></g>
    <!-- hi-hat hat -->
    ${tube("M200 146 V88", CHROME, 8, 1.6, 0)}
    <g transform="translate(200 104) scale(1 -1)"><ellipse rx="64" ry="13" fill="${BRASSD}" ${st} stroke-width="7"/></g>
    <g class="o4"><g class="dk-hhtop"><g class="dk-ring h"><path d="M200 74 V34" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M200 74 V34" stroke="${CHROME}" stroke-width="7" stroke-linecap="round"/><g transform="translate(200 80)">${cymbal(66, 15)}</g><rect x="188" y="52" width="24" height="13" rx="5" fill="${PINK}" ${st} stroke-width="5"/></g></g></g>
    <!-- tom-tom shoulders -->
    <g class="dk-hop l"><g transform="translate(102 156) rotate(-20)"><g class="dk-tom l">${tom}</g></g></g>
    <g class="o4"><g class="dk-tomdroop"><g class="dk-hop r"><g transform="translate(298 156) rotate(20)"><g class="dk-tom r">${tom}</g></g></g></g></g>
    <!-- arms and feet -->
    <g class="dk-arm l">${tube("M100 280 Q50 296 38 254", CHROME, 13)}</g><g class="dk-arm r">${tube("M300 280 Q350 296 362 254", CHROME, 13)}</g>
    ${tube("M126 330 L104 360", CHROME, 9)}${tube("M274 330 L296 360", CHROME, 9)}${foot(98, 1)}${foot(302, -1)}
    <!-- the bass drum: its shell going back, the hoop, the head -->
    <circle cx="208" cy="252" r="114" fill="${PINKD}" ${st} stroke-width="9"/>
    <circle cx="200" cy="246" r="116" fill="${PINK}" ${st} stroke-width="10"/>
    <path d="M96 214 A109 109 0 0 1 158 146" fill="none" stroke="${PINKL}" stroke-width="7" stroke-linecap="round"/><path d="M308 262 A109 109 0 0 1 200 355" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="9" stroke-linecap="round"/>
    ${claws()}
    <circle cx="200" cy="246" r="93" fill="${CREAM}" ${st} stroke-width="7"/>
    <g class="dk-skin">
    <path d="M286 214 A90 90 0 0 1 122 292 A104 104 0 0 0 286 214Z" fill="#c9a877" opacity=".38"/><path d="M200 157 A89 89 0 0 0 111 246 A96 96 0 0 1 200 157Z" fill="#fff"/>
    <g transform="translate(200 325)"><rect x="-27" y="-11" width="54" height="21" rx="10.5" fill="${PINK}" ${st} stroke-width="4"/><text y="5.2" text-anchor="middle" font-family="Nunito,ui-rounded,system-ui,sans-serif" font-weight="900" font-size="15" fill="#fff">FMA</text></g>
    <!-- gaffer tape, and the rip with the pillow drummers stuff inside -->
    <g class="d1"><path d="M126 288 L168 306 L162 320 L120 302Z" fill="#8f949a" ${st} stroke-width="4"/><path d="M130 318 L156 284 L168 293 L142 327Z" fill="#aeb3b8" ${st} stroke-width="4"/></g>
    <g class="d2"><path d="M232 300 L246 286 L256 294 L274 280 L276 296 L286 300 L272 312 L268 326 L254 320 L242 330 L240 314Z" fill="${INK}"/><path d="M240 304 Q236 290 250 288 Q256 278 266 286 Q280 284 278 298 Q284 310 270 312 Q264 322 254 315 Q240 318 240 304Z" fill="#fff" ${st} stroke-width="5"/><path d="M248 300 Q254 294 260 299 M264 304 Q269 299 272 303" fill="none" stroke="#b9c3cc" stroke-width="3.5" stroke-linecap="round"/><path d="M276 280 Q292 272 290 258 Q278 262 270 274Z" fill="${CREAM}" ${st} stroke-width="4.5"/></g>
    <path class="d3" d="M118 244 L134 252 L128 264 L144 272" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- the face -->
    <g class="dk-grin"><path d="M140 260 Q200 280 260 260 Q258 312 200 314 Q142 312 140 260Z" fill="${MAW}" ${st} stroke-width="7"/><path d="M168 306 Q200 284 232 306 Q218 311 200 311 Q182 311 168 306Z" fill="${TONGUE}"/>
      <path d="M145 263 Q200 281 255 263 L251 280 Q228 287 208 288 V280 H194 V288 Q170 286 149 280Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M172 270 V284 M230 270 V284" stroke="${INK}" stroke-width="3.4"/></g>
    <g class="dd"><path d="M148 290 Q164 274 180 288 Q196 302 212 288 Q228 274 252 290" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M200 296 Q198 322 212 322 Q228 320 222 286Z" fill="${TONGUE}" ${st} stroke-width="5"/></g>
    ${eye("l", 161, 218, 32, { px: .16, py: .2, lid: .2, tilt: -14, skin: PINK })}${eye("r", 239, 218, 32, { px: -.16, py: .2, lid: .2, tilt: 14, skin: PINK })}
    <g class="dd"><circle cx="161" cy="218" r="28" fill="#fff"/><circle cx="239" cy="218" r="28" fill="#fff"/>${xEye(161, 218, 32)}${xEye(239, 218, 32)}</g>
    <g class="dk-bl"><g class="ba-brow">${brow(120, 184, 190, 204, 20)}</g></g><g class="dk-br"><g class="ba-brow">${brow(280, 184, 210, 204, 20)}</g></g>
    </g>
    <path class="d1" d="M302 178 q9 6 7 17 M310 170 q12 8 10 22" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <g class="d3">${sweat(292, 166)}</g>${sp("d2", 66, 100, 0)}${sp("d3", 270, 120, .7)}
    <!-- sticks and gloves -->
    <g class="dk-arm l"><g class="dk-stick l o4">${stick(36, 244, -64)}</g>${glove(36, 246, -1)}</g>
    <g class="dk-arm r"><g class="dk-stick r o4">${stick(364, 244, -116, true)}</g>${glove(364, 246, 1)}</g>
    <g class="dk-steam"><circle class="ba-smoke" cx="104" cy="118" r="14" fill="#efe9dc" stroke="${INK}" stroke-width="3.5"/><circle class="ba-smoke" cx="296" cy="118" r="14" fill="#efe9dc" stroke="${INK}" stroke-width="3.5" style="animation-delay:1s"/></g>
    <g class="ba-flash"><circle cx="200" cy="246" r="116" fill="#fff"/><ellipse cx="200" cy="90" rx="66" ry="26" fill="#fff"/><ellipse cx="102" cy="162" rx="48" ry="32" fill="#fff"/><ellipse cx="298" cy="162" rx="48" ry="32" fill="#fff"/></g>
  </g>
  <g class="dk-words">${word("dk-w a", 72, 48, -12, "BA-", 40)}${word("dk-w b", 324, 48, 10, "DUM!", 40)}${word("dk-w c", 200, 24, 0, "TSS!", 44, GOLD)}</g>
  </g></g>
  ${fall(2, 50, 84, 44, 374, -380, `<g transform="rotate(-7)">${cymbal(52, 13)}</g>`)}
  ${fall(3, 312, 156, 262, 384, 430, `<g transform="rotate(-9) translate(-88 0)">${half(58, 116, 1)}<g transform="translate(56 0) scale(-1 1)">${splinter}</g></g>`)}
  ${fall(4, 298, 156, 346, 346, 200, `<g transform="rotate(96)">${tom}</g>`, .28)}
  ${fall(4, 350, 84, 300, 388, 300, `<g transform="rotate(4)">${cymbal(52, 12)}</g>`, .42)}
  ${fall(4, 60, 200, 88, 390, -300, `<g transform="rotate(5) translate(-48 0) scale(.85)">${half(-20, 116, 1)}</g>`, .12)}
  <g class="dd dk-hhend"><g class="dk-travel"><g class="dk-coin"><g transform="translate(0 0)">${cymbal(60, 60)}</g></g></g></g>
  <g class="ba-fx"></g>
</svg>`;

  const V = "transform-box:view-box;transform-origin";
  const css = `
.ba.kit{--b:.84s}.ba.kit.rage{--b:.5s}.ba.kit.st3{--b:.72s}
.ba.kit .ba-all{animation:none}
.ba.kit .dk-bounce{${V}:200px 372px;animation:dk-bounce var(--b) ease-in-out infinite}
@keyframes dk-bounce{0%,100%{transform:none}16%{transform:translateY(4px) scale(1.012,.985)}50%{transform:translateY(-5px) scale(.995,1.008)}}
/* the head of the drum gives with every beat */
.ba.kit .dk-skin{${V}:200px 246px;animation:dk-skin var(--b) ease-out infinite}
@keyframes dk-skin{0%,60%,100%{transform:none}12%{transform:scale(1.035)}26%{transform:scale(.988)}40%{transform:scale(1.008)}}
.ba.kit .dk-stick.l{${V}:36px 244px;animation:dk-tapl var(--b) infinite}
.ba.kit .dk-stick.r{${V}:364px 244px;animation:dk-tapr var(--b) infinite;animation-delay:calc(var(--b)*-.5)}
@keyframes dk-tapl{0%,100%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.6,0,.9,.5)}22%{transform:rotate(8deg);animation-timing-function:ease-out}40%{transform:rotate(-4deg)}70%{transform:rotate(-17deg)}}
@keyframes dk-tapr{0%,100%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.6,0,.9,.5)}22%{transform:rotate(-8deg);animation-timing-function:ease-out}40%{transform:rotate(4deg)}70%{transform:rotate(17deg)}}
.ba.kit .dk-tom{transform-box:fill-box;transform-origin:50% 90%;animation:dk-tomhit var(--b) ease-out infinite;animation-delay:calc(var(--b)*.2)}
.ba.kit .dk-tom.r{animation-delay:calc(var(--b)*-.3)}
@keyframes dk-tomhit{0%,60%,100%{transform:none}9%{transform:scale(1.05,.9)}26%{transform:scale(.98,1.04)}}
.ba.kit .dk-hhtop{animation:dk-hh var(--b) infinite}
@keyframes dk-hh{0%,46%,100%{transform:none;animation-timing-function:cubic-bezier(.6,0,.9,.5)}20%{transform:translateY(13px)}30%{transform:translateY(-3px)}}
.ba.kit .dk-crash,.ba.kit .dk-ring{transform-box:fill-box;transform-origin:center}
.ba.kit .dk-ring.h{${V}:200px 84px}
.ba.kit .dk-crash{animation:dk-shim 2.1s ease-in-out infinite}.ba.kit .dk-crash.r{animation-delay:-.75s;animation-duration:2.5s}
@keyframes dk-shim{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(6deg) scaleY(.88)}}
/* a knock: the drum jolts, the toms jump off their mounts, the stands sway and the cymbals are the last to stop */
.ba.kit.hit .ba-hitg{animation:dk-jolt .95s}
@keyframes dk-jolt{0%{transform:rotate(var(--tilt,0deg))}9%{transform:translate(calc(var(--hd,1)*-20px*var(--hs,1)),2px) rotate(calc(var(--hd,1)*-7deg*var(--hs,1))) scale(.96,1.03)}22%{transform:translateX(calc(var(--hd,1)*9px)) rotate(calc(var(--hd,1)*4deg)) scale(1.03,.97)}34%{transform:translateX(calc(var(--hd,1)*-6px)) rotate(calc(var(--hd,1)*-2.4deg))}46%{transform:translateX(calc(var(--hd,1)*4px)) rotate(calc(var(--hd,1)*1.4deg))}58%{transform:translateX(calc(var(--hd,1)*-2px))}70%,100%{transform:rotate(var(--tilt,0deg))}}
.ba.kit.hit .dk-hop{animation:dk-hop .6s .03s}.ba.kit.hit .dk-hop.r{animation-duration:.7s;animation-delay:.08s}
@keyframes dk-hop{0%,100%{transform:none}28%{transform:translateY(calc(-22px*var(--hs,1))) rotate(calc(var(--hd,1)*7deg));animation-timing-function:ease-in}58%{transform:translateY(3px)}76%{transform:translateY(-7px);animation-timing-function:ease-in}}
.ba.kit .dk-hop{${V}:200px 200px}
.ba.kit.hit .dk-ring{animation:dk-swing .95s .04s ease-out}.ba.kit.hit .dk-ring.r{animation-delay:.09s}.ba.kit.hit .dk-ring.h{animation-delay:.06s}
@keyframes dk-swing{12%{transform:rotate(calc(var(--hd,1)*26deg*var(--hs,1))) scaleY(.7)}28%{transform:rotate(calc(var(--hd,1)*-22deg)) scaleY(1.2)}44%{transform:rotate(calc(var(--hd,1)*15deg)) scaleY(.85)}60%{transform:rotate(calc(var(--hd,1)*-10deg))}76%{transform:rotate(calc(var(--hd,1)*5deg))}90%{transform:rotate(calc(var(--hd,1)*-2deg))}}
.ba.kit .dk-post{${V}:112px 206px}.ba.kit .dk-post.r{${V}:288px 206px}
.ba.kit.hit .dk-post{animation:dk-post .85s .03s ease-out}
@keyframes dk-post{14%{transform:rotate(calc(var(--hd,1)*9deg))}32%{transform:rotate(calc(var(--hd,1)*-6deg))}52%{transform:rotate(calc(var(--hd,1)*3.5deg))}74%{transform:rotate(calc(var(--hd,1)*-1.5deg))}}
.ba.kit .dk-arm.l{${V}:92px 280px}.ba.kit .dk-arm.r{${V}:308px 280px}
.ba.kit.hit .dk-arm{animation:dk-flail .7s ease-out}.ba.kit.hit .dk-arm.r{animation-delay:.05s}
@keyframes dk-flail{18%{transform:rotate(calc(var(--hd,1)*15deg))}42%{transform:rotate(calc(var(--hd,1)*-8deg))}68%{transform:rotate(calc(var(--hd,1)*3deg))}}
/* the taunt: sticks up, a roll round the toms, then the hat comes down */
.ba.kit.taunt .ba-hitg{animation:dk-show 1.1s}
@keyframes dk-show{0%,100%{transform:none}10%{transform:scale(1.04,.94)}20%{transform:translateY(-6px) rotate(-3deg)}34%{transform:rotate(3deg)}46%{transform:rotate(-2deg)}58%{transform:scale(1.03,.95);animation-timing-function:cubic-bezier(.2,.6,.4,1)}72%{transform:translateY(-22px) scale(.98,1.04);animation-timing-function:cubic-bezier(.6,0,.9,.6)}84%{transform:scale(1.05,.93)}93%{transform:scale(.99,1.01)}}
.ba.kit.taunt .dk-arm.l{animation:dk-rolll .13s linear 5 alternate,dk-upl .5s .62s ease-out both}
.ba.kit.taunt .dk-arm.r{animation:dk-rollr .13s linear -.06s 5 alternate,dk-upr .5s .62s ease-out both}
@keyframes dk-rolll{0%{transform:rotate(-7deg)}100%{transform:rotate(9deg)}}@keyframes dk-rollr{0%{transform:rotate(7deg)}100%{transform:rotate(-9deg)}}
@keyframes dk-upl{0%,100%{transform:none}35%,60%{transform:rotate(17deg)}}@keyframes dk-upr{0%,100%{transform:none}35%,60%{transform:rotate(-17deg)}}
.ba.kit.taunt .dk-hhtop{animation:dk-tss 1.1s}
@keyframes dk-tss{0%,48%{transform:none}62%{transform:translateY(-24px);animation-timing-function:cubic-bezier(.6,0,.9,.5)}72%{transform:translateY(14px)}78%{transform:translateY(-6px)}84%{transform:translateY(9px)}90%,100%{transform:none}}
.ba.kit.taunt .dk-ring.l,.ba.kit.taunt .dk-ring.r{animation:dk-shim .2s ease-in-out .7s infinite}
.ba.kit.taunt .dk-grin{animation:dk-laugh .22s ease-in-out 5 alternate}
.ba.kit .dk-grin{${V}:200px 264px}@keyframes dk-laugh{to{transform:scale(1.05,1.18)}}
.ba.kit .dk-tomdroop{${V}:258px 196px;transition:transform .7s cubic-bezier(.4,0,.5,1.9)}
.ba.kit.st3 .dk-tomdroop{transform:rotate(30deg) translate(4px,2px)}
.ba.kit.st3 .dk-post.r{transform:rotate(9deg)}
.ba.kit .dk-bl,.ba.kit .dk-br{transition:transform .4s}.ba.kit .dk-bl{${V}:190px 204px}.ba.kit .dk-br{${V}:210px 204px}
.ba.kit.rage .dk-bl{transform:translateY(4px) rotate(8deg)}.ba.kit.rage .dk-br{transform:translateY(4px) rotate(-8deg)}
.ba.kit.st3 .dk-br{transform:translateY(-10px) rotate(18deg)}
.ba.kit.dead .dk-bl{transform:translateY(-12px) rotate(-26deg)}.ba.kit.dead .dk-br{transform:translateY(-12px) rotate(26deg)}
.ba.kit .dk-steam{opacity:0;transition:opacity .4s}.ba.kit.rage .dk-steam{opacity:1}.ba.kit.dead .dk-steam,.ba.kit.dead .dk-grin{opacity:0}
/* beaten: a last rattle, then bits drop one by one while the drum settles back on its shell */
.ba.kit.dead .dk-bounce,.ba.kit.dead .dk-skin,.ba.kit.dead .dk-tom,.ba.kit.dead .dk-stick{animation:none}
.ba.kit.dead .ba-hitg{animation:dk-slump 1.5s forwards}
@keyframes dk-slump{0%{transform:none}6%{transform:translateX(-6px) rotate(-2deg)}12%{transform:translateX(6px) rotate(2deg)}18%{transform:translateX(-6px) rotate(-2deg)}24%{transform:translateX(5px) rotate(2deg)}34%{transform:translateY(-10px) rotate(0);animation-timing-function:cubic-bezier(.6,0,.9,.6)}50%{transform:translateY(12px) rotate(-8deg) scale(1.04,.95)}64%{transform:translateY(8px) rotate(-12deg)}80%{transform:translateY(10px) rotate(-9deg)}100%{transform:translateY(10px) rotate(-10deg)}}
.ba.kit.dead .dk-arm.l{transform:rotate(-52deg)}.ba.kit.dead .dk-arm.r{transform:rotate(52deg)}.ba.kit .dk-arm{transition:transform .6s .35s cubic-bezier(.5,0,.6,1.4)}
.ba.kit.hit .dk-arm,.ba.kit.taunt .dk-arm{transition:none}
/* the hi-hat bounces off, then goes round like a dropped coin, lower and faster, until it lies flat */
.ba.kit .dk-travel{transform:translate(172px,380px)}
.ba.kit.dead .dk-travel{animation:dk-travel 2.7s .3s both}
@keyframes dk-travel{0%{transform:translate(200px,80px);animation-timing-function:cubic-bezier(.2,.6,.5,1)}9%{transform:translate(196px,40px);animation-timing-function:cubic-bezier(.5,0,.9,.6)}26%{transform:translate(184px,330px);animation-timing-function:cubic-bezier(.2,.6,.5,1)}34%{transform:translate(180px,300px);animation-timing-function:cubic-bezier(.5,0,.9,.6)}42%{transform:translate(176px,332px)}70%{transform:translate(172px,356px)}100%{transform:translate(172px,380px)}}
.ba.kit .dk-coin{transform:scaleY(.22)}
.ba.kit.dead .dk-coin{animation:dk-coin 2.7s .3s both}
@keyframes dk-coin{0%{transform:scaleY(.24)}14%{transform:rotate(-160deg) scaleY(.5)}26%{transform:rotate(-330deg) scaleY(.8)}42%{transform:rotate(-352deg) scaleY(.8)}50%{transform:rotate(16deg) scaleY(.68)}57%{transform:rotate(-15deg) scaleY(.6)}64%{transform:rotate(13deg) scaleY(.5)}70%{transform:rotate(-11deg) scaleY(.44)}75%{transform:rotate(9deg) scaleY(.38)}80%{transform:rotate(-7deg) scaleY(.33)}84%{transform:rotate(5deg) scaleY(.3)}88%{transform:rotate(-4deg) scaleY(.27)}92%{transform:rotate(2deg) scaleY(.24)}96%,100%{transform:scaleY(.22)}}
.ba.kit .dk-w{opacity:0;transform-box:fill-box;transform-origin:center}
.ba.kit.taunt .dk-w.a{animation:dk-word .8s ease-out .1s both}.ba.kit.taunt .dk-w.b{animation:dk-word .7s ease-out .32s both}.ba.kit.taunt .dk-w.c{animation:dk-word .5s ease-out .62s both}
@keyframes dk-word{0%{opacity:0;transform:scale(.2)}20%{opacity:1;transform:scale(1.25)}40%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
`;
  BossArt.register("kit", { name: "The Drum Kit", svg, css, ms: { hit: 980, taunt: 1120 } });
})();
