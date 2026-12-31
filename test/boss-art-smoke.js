/* The Smoke Machine, the final boss: a big pink-and-gold stage fog box on wheels. Two chunky stage lights are its eyes (barn doors for eyebrows,
   beams shining up), twin chrome stacks stand either side like horns, a vent full of steel slats is its grin with the heater glowing behind and a
   curl of fog for a tongue, a HEADLINER sign with chasing bulbs is on its chest, and it wears a crown at a jaunty angle.
   It's a heavy engine on castors: it chugs, rocks on its springs and rolls. Idle: the stacks puff in turn, the lights look about. Taunt: sucks in a
   huge breath, then FWOOSH. Rage: red lights, gauge off the scale. Hit: rolls back, then trundles forward again.
   Damage: bulbs blow (25%), a stack snaps off, a lens cracks, the hatch swings open and a letter drops on the sign (50%), a wheel comes off and the
   smoke turns black (75%). Defeated: it shudders, the lights go out, it drops on its corner, and the crown rolls off. Registers itself. */
(function(){
  if(!window.BossArt || !BossArt.parts) return;
  const { INK, MAW, stroke: S, xEye, sweat, word, tube, fall, sp, f1 } = BossArt.parts;
  const PINK = "#D4668C", PINKD = "#A8436A", PINKL = "#F4B3C8", GOLD = "#FFB805", GOLDD = "#C98A12", CHROME = "#d9dde0", CHROMED = "#929aa2", GREY = "#3f3f44", WARM = "#75706a", FOG = "#F3EAFB", FOGD = "#CDBBE0";
  const FONT = `font-family="Nunito,ui-rounded,system-ui,sans-serif" font-weight="900"`;
  const BOX = "M74 158 H326 Q350 158 351 182 L358 304 Q359 330 332 330 H68 Q41 330 42 304 L49 182 Q50 158 74 158Z";
  const CLOUD = "M-34 14 C-54 14 -54 -12 -34 -13 C-34 -34 -6 -38 2 -23 C12 -40 40 -31 36 -11 C56 -10 55 14 35 14 Z";
  const cloud = (x, y, s, cls, d) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}"${d === undefined ? "" : ` style="animation-delay:${d}s"`}><path class="sm-cloud" d="${CLOUD}" ${S} stroke-width="6"/><path class="sm-cloudd" d="M-40 6 C-20 10 28 10 46 -2 C48 6 44 11 35 11 H-34 C-40 11 -42 9 -40 6Z"/></g></g>`;
  let n = 0; const rows = ["", "", ""];              // three sets of bulbs, lit in turn
  const bulb = (x, y) => { rows[n++ % 3] += `<circle cx="${x}" cy="${y}" r="5"/>`; };
  for(let x = 104; x <= 296; x += 19.2) bulb(f1(x), 170);
  bulb(312, 192); for(let x = 296; x >= 104; x -= 19.2) bulb(f1(x), 214); bulb(88, 192);
  const bulbs = rows.map((r, i) => `<g class="sm-bulb b${i}" stroke="${INK}" stroke-width="2.6">${r}</g>`).join("");
  const dud = (x, y) => `<circle cx="${f1(x)}" cy="${y}" r="5" fill="${WARM}" stroke="${INK}" stroke-width="2.6"/><path d="M${f1(x - 5)} ${y - 6} l4 5 l-2 3 l5 4" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
  let stripes = ""; for(let x = 52; x <= 330; x += 26) stripes += `M${x} 324 L${x + 11} 302 H${x + 24} L${x + 13} 324Z`;
  const screw = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${GOLD}" stroke="${INK}" stroke-width="3.4"/><path d="M${x - 3} ${y + 3} L${x + 3} ${y - 3}" stroke="${INK}" stroke-width="2.6"/>`;
  // steel slats, cut to points like fangs
  let teeth = ""; [30, 40, 34, 42, 34, 40, 30].forEach((h, i) => { const x = 114 + i * 25, y = 234 - 5 * Math.sin((i + .5) / 7 * Math.PI); teeth += `<path${i === 4 ? ' class="o3"' : ""} d="M${x} ${f1(y)} H${x + 22} V${f1(y + h - 12)} L${x + 11} ${f1(y + h)} L${x} ${f1(y + h - 12)}Z" fill="${CHROME}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path${i === 4 ? ' class="o3"' : ""} d="M${x + 15} ${f1(y + 2)} V${f1(y + h - 12)}" stroke="${CHROMED}" stroke-width="5"/>`; });
  const MOUTH = "M102 232 Q200 214 298 232 Q304 296 200 298 Q96 296 102 232Z";
  // a stage light on its yoke, which is also an eye
  const can = (cx, cy, side, k, extra) => `<g class="sm-can ${side}"><g class="sm-canhit">
      <circle class="sm-halo" cx="${cx}" cy="${cy}" r="70" fill="${GOLD}"/>
      <path d="M${cx - 58} ${cy} Q${cx - 58} ${cy + 66} ${cx} ${cy + 66} Q${cx + 58} ${cy + 66} ${cx + 58} ${cy}" fill="none" stroke="${INK}" stroke-width="23" stroke-linecap="round"/><path d="M${cx - 58} ${cy} Q${cx - 58} ${cy + 66} ${cx} ${cy + 66} Q${cx + 58} ${cy + 66} ${cx + 58} ${cy}" fill="none" stroke="${GOLD}" stroke-width="12" stroke-linecap="round"/><path d="M${cx + 4} ${cy + 70} Q${cx + 60} ${cy + 66} ${cx + 62} ${cy + 6}" fill="none" stroke="${GOLDD}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="56" fill="${GREY}" ${S} stroke-width="9"/><path d="M${cx + 36} ${cy - 36} A51 51 0 0 1 ${cx - 36} ${cy + 36} A58 58 0 0 0 ${cx + 36} ${cy - 36}Z" fill="#000" opacity=".35"/><path d="M${cx - 48} ${cy - 10} A49 49 0 0 1 ${cx - 16} ${cy - 46}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>
      <circle cx="${cx}" cy="${cy}" r="44" fill="${INK}"/>
      <g class="ba-eye ${side}"><circle class="sm-lens" cx="${cx}" cy="${cy}" r="39" stroke="${INK}" stroke-width="4"/><circle class="sm-lensr" cx="${cx}" cy="${cy}" r="29" fill="none" stroke-width="4"/><path d="M${cx - 37} ${cy - 10} A39 39 0 0 1 ${cx + 37} ${cy - 10} Q${cx} ${cy - 30} ${cx - 37} ${cy - 10}Z" fill="${INK}" opacity=".13"/>
        <g class="ba-look"><g class="ba-pup ${side}"><circle cx="${cx + 7 * k}" cy="${cy + 7}" r="16" fill="${INK}"/><circle cx="${cx + 7 * k - 6}" cy="${cy + 1}" r="5" fill="#fff"/></g></g>
        <path d="M${cx - 26} ${cy - 12} A29 29 0 0 1 ${cx - 12} ${cy - 27}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${extra}</g>
      <g class="dd sm-xs"><circle cx="${cx}" cy="${cy}" r="39" fill="#4c4c50" stroke="${INK}" stroke-width="4"/>${xEye(cx, cy + 4, 34)}</g>
      <circle cx="${cx - 58}" cy="${cy}" r="8.5" fill="${GOLD}" ${S} stroke-width="4.5"/><circle cx="${cx + 58}" cy="${cy}" r="8.5" fill="${GOLD}" ${S} stroke-width="4.5"/>
      <g class="sm-brow ${side}"><g class="ba-brow"><g transform="translate(${cx} ${cy - 48}) rotate(${15 * k})"><path d="M-56 -13 Q-58 -19 -50 -19 H50 Q58 -19 56 -13 L50 12 H-50Z" fill="${GREY}" ${S} stroke-width="7"/><path d="M-44 -10 H${k > 0 ? 6 : 30}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/><path d="M-51 6 H51 L50 12 H-50Z" fill="#000" opacity=".4"/></g></g></g>
    </g></g>`;
  // a beam in three flat steps, so it thins out as it goes up
  const beam = (cx, cy, side, c) => `<g class="sm-beam ${side}"><g fill="${c}"><path d="M${cx - 34} ${cy} L${cx - 48} ${cy - 86} H${cx + 48} L${cx + 34} ${cy}Z" opacity=".5"/><path d="M${cx - 48} ${cy - 86} L${cx - 57} ${cy - 134} H${cx + 57} L${cx + 48} ${cy - 86}Z" opacity=".3"/><path d="M${cx - 57} ${cy - 134} L${cx - 64} ${cy - 172} H${cx + 64} L${cx + 57} ${cy - 134}Z" opacity=".14"/></g></g>`;
  const wheelArt = `<circle r="23" fill="${GREY}" ${S} stroke-width="8"/><circle r="10" fill="${CHROME}" ${S} stroke-width="4"/><path d="M0 -10 V10 M-10 0 H10" stroke="${INK}" stroke-width="3"/><path d="M-15 -7 A17 17 0 0 1 -5 -16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
  const bracket = x => `<path d="M${x - 22} 326 H${x + 22} L${x + 11} 354 H${x - 11}Z" fill="${GOLDD}" ${S} stroke-width="6"/><path d="M${x - 14} 334 L${x - 8} 348" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>`;
  const stackTop = (x, y) => `<path d="M${x - 12} ${y + 46} V${y + 12} L${x - 21} ${y - 8} H${x + 21} L${x + 12} ${y + 12} V${y + 46}" fill="${CHROME}" ${S} stroke-width="8"/><path d="M${x + 3} ${y + 44} V${y + 12} L${x + 9} ${y - 4} H${x + 16} L${x + 8} ${y + 13} V${y + 44}Z" fill="${CHROMED}"/><path d="M${x - 5} ${y + 40} V${y + 16}" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="${x}" cy="${y - 8}" rx="21" ry="6.5" fill="${INK}" ${S} stroke-width="5"/>`;
  const crownArt = `<path d="M-38 16 L-44 -20 L-20 -3 L0 -34 L20 -3 L44 -20 L38 16Z" fill="${GOLD}" ${S} stroke-width="7"/><path d="M10 -14 L20 1 L39 -13 L35 13 H8Z" fill="${GOLDD}" opacity=".8"/><path d="M-33 -6 L-31 4 M-2 -18 L-9 -6" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><rect x="-41" y="11" width="82" height="15" rx="5" fill="${GOLD}" ${S} stroke-width="6"/><circle cy="18" r="5" fill="${PINK}" stroke="${INK}" stroke-width="2.6"/><circle cx="-22" cy="18" r="4" fill="#4A9CC2" stroke="${INK}" stroke-width="2.4"/><circle cx="22" cy="18" r="4" fill="#4A9CC2" stroke="${INK}" stroke-width="2.4"/><circle cy="-34" r="6.5" fill="${PINK}" ${S} stroke-width="4"/>`;
  const svg = () => `<svg class="ba smoke" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="200" cy="380" rx="150" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all">
    <!-- castors: these stay on the floor while the box rides on its springs -->
    ${bracket(96)}${bracket(304)}<g class="o3"><g transform="translate(96 355)"><g class="sm-spin">${wheelArt}</g></g></g><g transform="translate(304 355)"><g class="sm-spin">${wheelArt}</g></g>
    <g class="sm-ride"><g class="sm-chug">
    ${beam(134, 96, "l", "#8ECAE7")}${beam(266, 96, "r", GOLD)}
    <!-- the mains lead -->
    <path d="M350 306 C392 304 404 334 380 348 C362 358 372 374 396 368" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M350 306 C392 304 404 334 380 348 C362 358 372 374 396 368" fill="none" stroke="${WARM}" stroke-width="6" stroke-linecap="round"/>
    <!-- chrome stacks -->
    ${tube("M58 280 H40 Q26 280 26 264 V176", CHROME, 17, 2.6, 0)}${tube("M342 280 H360 Q374 280 374 264 V176", CHROME, 17, 2.6, 0)}
    <g class="o2">${stackTop(26, 132)}</g>${stackTop(374, 132)}<path class="d2" d="M14 172 L20 160 L26 170 L33 158 L38 172Z" fill="${INK}" ${S} stroke-width="5"/>
    <!-- the box -->
    <path d="${BOX}" fill="${PINK}"/><path d="M330 162 Q347 166 347 182 L354 304 Q355 326 332 326 H68 Q48 326 46 312 Q200 330 322 296 Q338 230 330 162Z" fill="${PINKD}" opacity=".7"/>
    <path d="M62 222 L64 186 Q65 172 80 171" fill="none" stroke="${PINKL}" stroke-width="8" stroke-linecap="round"/>
    <path d="M47 302 H353 L354 306 Q355 324 334 324 H66 Q45 324 46 306Z" fill="${GOLD}"/><path d="${stripes}" fill="${INK}"/><path d="M44 300 H356" stroke="${INK}" stroke-width="6"/>
    <path d="${BOX}" fill="none" ${S} stroke-width="11"/>
    ${screw(66, 290)}${screw(334, 290)}
    <!-- the sign -->
    <rect x="86" y="168" width="228" height="48" rx="14" fill="${INK}" stroke="${INK}" stroke-width="6"/>
    <g ${FONT} font-size="25" fill="${GOLD}" class="sm-sign"><text x="107" y="201" textLength="166" lengthAdjust="spacingAndGlyphs">HEADLINE</text><g class="sm-r"><text x="274.5" y="201" textLength="19" lengthAdjust="spacingAndGlyphs">R</text></g></g>
    ${bulbs}<g class="d1">${dud(142.4, 170)}${dud(276.8, 214)}</g><g class="d2">${dud(238.4, 170)}${dud(88, 192)}${dud(161.6, 214)}</g><g class="d3">${dud(104, 170)}${dud(296, 170)}${dud(219.2, 214)}${dud(312, 192)}</g>
    <!-- the vent grin, with the heater glowing behind the slats -->
    <path d="${MOUTH}" fill="${MAW}"/><path class="sm-heat" d="M112 262 Q124 250 134 264 Q146 246 160 264 Q176 248 190 266 Q206 248 220 266 Q236 248 250 264 Q262 248 274 262 Q284 252 291 262 Q284 293 200 294 Q116 293 112 262Z" fill="#E8622E"/><path class="sm-heat b" d="M136 278 Q148 266 160 279 Q176 266 190 281 Q206 266 220 280 Q236 266 252 278 Q240 292 200 293 Q160 292 136 278Z" fill="#FFB84A"/>
    ${teeth}<path d="${MOUTH}" fill="none" ${S} stroke-width="8"/>
    <g class="sm-tongue"><path d="M188 288 C186 318 214 312 212 328 C210 342 186 338 190 326 C170 334 180 354 202 352 C232 350 240 326 230 310 C224 298 222 298 222 288Z" fill="${FOG}" ${S} stroke-width="6"/><path d="M226 318 C230 334 216 346 200 346 C214 340 222 334 220 318Z" fill="${FOGD}"/></g>
    <!-- gauge -->
    <circle cx="328" cy="250" r="22" fill="#FBF8EF" ${S} stroke-width="6"/><path d="M313 257 A16 16 0 0 1 315 241" fill="none" stroke="#4fb86a" stroke-width="5.5"/><path d="M340 240 A16 16 0 0 1 343 257" fill="none" stroke="#C0392B" stroke-width="5.5"/><g class="sm-needle"><path d="M328 251 V235" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/></g><circle cx="328" cy="251" r="4.5" fill="${INK}"/>
    <!-- the hatch with its smoke dial: swings open on one screw -->
    <g class="d2"><rect x="54" y="228" width="40" height="54" rx="6" fill="${INK}"/><path d="M62 238 q10 7 0 14 q-10 7 0 14 M84 234 C74 246 90 256 78 274" fill="none" stroke="${GOLD}" stroke-width="4.5" stroke-linecap="round"/></g>${sp("d3", 76, 240, 0)}
    <g class="sm-panel"><rect x="54" y="228" width="40" height="54" rx="6" fill="${PINKD}" ${S} stroke-width="6"/><circle cx="74" cy="247" r="11" fill="${GOLD}" ${S} stroke-width="4.5"/><path d="M74 247 L79 240" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><rect x="65" y="264" width="18" height="11" rx="4" fill="${GREY}" ${S} stroke-width="3"/><rect class="sm-toggle" x="66" y="266" width="8" height="7" rx="2" fill="#E25B4A"/></g>
    <!-- dents and cracks -->
    <path class="d1" d="M350 204 L336 212 L344 224" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path class="d2" d="M320 326 L314 308 L326 298 L316 284" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path class="d3" d="M120 326 L128 310 L116 300 M44 204 L58 212 L52 224" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- the lights -->
    ${can(134, 96, "l", 1, `<path class="d2" d="M104 72 L124 92 L114 104 L134 122 M124 92 L146 84 L154 66" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`)}
    ${can(266, 96, "r", -1, `<path class="d3 ba-spiral" d="M266 98 m0 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -20 0 a16 16 0 1 1 32 0 a22 22 0 1 1 -44 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`)}
    <g class="o4"><g class="sm-crown"><g class="sm-crownhop"><g transform="translate(296 16) rotate(20)">${crownArt}</g></g></g></g>
    <g class="d1">${sweat(356, 150)}</g><g class="d3">${sweat(60, 150, .7)}</g>${sp("d3", 220, 240, .6)}${sp("d2", 28, 164, 1.1)}
    <!-- smoke: each stack in turn -->
    <g class="sm-puffs"><g class="o2">${cloud(26, 104, 1.05, "sm-puff", 0)}</g><g class="d2">${cloud(24, 146, .8, "sm-puff", 0)}</g>${cloud(374, 104, 1.05, "sm-puff", .7)}</g>
    <g class="dd">${cloud(200, 270, .8, "sm-last")}</g>
    <g class="sm-blast">${cloud(118, 268, 1.5, "sm-big a")}${cloud(286, 262, 1.6, "sm-big b")}${cloud(200, 280, 2.5, "sm-big c")}</g>
    <g class="ba-flash"><path d="${BOX}" fill="#fff"/><circle cx="134" cy="96" r="60" fill="#fff"/><circle cx="266" cy="96" r="60" fill="#fff"/></g>
    </g></g>
    ${word("sm-word", 200, 284, -3, "FWOOSH!", 50, PINK)}
  </g></g>
  ${fall(2, 26, 150, 22, 378, -280, `<g transform="rotate(-84) translate(-26 -150)">${stackTop(26, 132)}</g>`)}
  ${fall(3, 96, 355, 66, 366, 620, `<g class="sm-flat">${wheelArt}</g>`)}
  ${fall(4, 296, 16, 334, 376, 380, `<g transform="rotate(-14) scale(.94)">${crownArt}</g>`, .7)}
  <g class="ba-fx"></g>
</svg>`;
  const V = "transform-box:view-box;transform-origin";
  const css = `
.ba.smoke .ba-all{animation:none}
/* a heavy engine on springs: chug, chug. The castors never leave the floor */
.ba.smoke .sm-chug{${V}:200px 330px;animation:sm-chug 1.4s infinite}
@keyframes sm-chug{0%,100%{transform:none;animation-timing-function:cubic-bezier(.2,.7,.4,1)}10%{transform:translateY(4px) rotate(-.9deg)}26%{transform:translateY(-3px) rotate(-.2deg)}50%{transform:none;animation-timing-function:cubic-bezier(.2,.7,.4,1)}60%{transform:translateY(4px) rotate(.9deg)}76%{transform:translateY(-3px) rotate(.2deg)}}
.ba.smoke.rage .sm-chug{animation-duration:.6s}.ba.smoke.st3 .sm-chug{animation:sm-misfire 1.9s infinite}
@keyframes sm-misfire{0%,100%{transform:none}6%{transform:translateY(5px) rotate(-2deg)}14%{transform:translateY(-3px)}20%{transform:translateY(5px) rotate(1deg)}28%{transform:none}52%{transform:none}56%{transform:translateX(-5px) rotate(-1.5deg)}60%{transform:translateX(5px) rotate(1.5deg)}64%{transform:translateX(-5px) rotate(-1.5deg)}68%{transform:translateX(4px)}72%{transform:translateY(8px)}84%{transform:translateY(-1px)}}
.ba.smoke .sm-lens{fill:#FFF8DA;transition:fill .4s}.ba.smoke .sm-lensr{stroke:#F1DFA4;transition:stroke .4s}
.ba.smoke.rage .sm-lens{fill:#FFC4B4}.ba.smoke.rage .sm-lensr{stroke:#F29380}
.ba.smoke .sm-halo{opacity:.2;transform-box:fill-box;transform-origin:center;animation:sm-halo 1.8s ease-in-out infinite}
@keyframes sm-halo{0%,100%{opacity:.12;transform:scale(.94)}50%{opacity:.3;transform:scale(1.03)}}
.ba.smoke.rage .sm-halo{fill:#E25B4A;animation-duration:.7s}
/* the lights look about, one after the other, and their beams go with them */
.ba.smoke .sm-can,.ba.smoke .sm-canhit{${V}:134px 162px}.ba.smoke .sm-can.r,.ba.smoke .r .sm-canhit{transform-origin:266px 162px}
.ba.smoke .sm-can.l{animation:sm-pan 5.2s ease-in-out infinite}.ba.smoke .sm-can.r{animation:sm-pan 5.2s ease-in-out .22s infinite}
@keyframes sm-pan{0%,14%,100%{transform:none}22%,42%{transform:rotate(-7deg)}50%,54%{transform:none}62%,84%{transform:rotate(7deg)}92%{transform:none}}
.ba.smoke .sm-can .ba-look{animation:sm-peek 5.2s ease-in-out -.18s infinite}@keyframes sm-peek{0%,14%,100%{transform:none}20%,42%{transform:translateX(-10px)}48%,54%{transform:none}60%,84%{transform:translateX(10px)}90%{transform:none}}
.ba.smoke.rage .sm-can,.ba.smoke.rage .sm-can .ba-look{animation-duration:2.6s}
.ba.smoke .sm-beam{transition:opacity .4s}
.ba.smoke .sm-beam.l{${V}:134px 120px;animation:sm-sweepl 5.2s ease-in-out infinite}.ba.smoke .sm-beam.r{${V}:266px 120px;animation:sm-sweepr 5.2s ease-in-out .22s infinite}
@keyframes sm-sweepl{0%,14%,100%{transform:rotate(-10deg)}22%,42%{transform:rotate(-24deg)}50%,54%{transform:rotate(-10deg)}62%,84%{transform:rotate(8deg)}92%{transform:rotate(-10deg)}}
@keyframes sm-sweepr{0%,14%,100%{transform:rotate(10deg)}22%,42%{transform:rotate(-8deg)}50%,54%{transform:rotate(10deg)}62%,84%{transform:rotate(24deg)}92%{transform:rotate(10deg)}}
.ba.smoke.rage .sm-beam g{fill:#E25B4A}.ba.smoke.rage .sm-beam{animation-duration:2.6s}
.ba.smoke.st2 .sm-beam.l{opacity:0}
.ba.smoke.st3 .sm-beam.r path{animation:sm-flicker 1.1s steps(1) infinite}@keyframes sm-flicker{0%{opacity:.4}60%{opacity:0}70%{opacity:.3}80%{opacity:0}}
.ba.smoke .sm-bulb{fill:#FFE9A8;animation:sm-chase 1.2s steps(1) infinite}
@keyframes sm-chase{0%{fill:#fff}33%{fill:${GOLD}}66%{fill:${GOLDD}}}
.ba.smoke .sm-bulb.b1{animation-delay:-.4s}.ba.smoke .sm-bulb.b2{animation-delay:-.8s}.ba.smoke.rage .sm-bulb{animation-duration:.45s}
.ba.smoke.dead .sm-bulb{animation:none;fill:${WARM}}.ba.smoke.dead .sm-sign{fill:${WARM}}
.ba.smoke .sm-r{${V}:278px 184px;transition:transform .8s cubic-bezier(.4,0,.5,2)}.ba.smoke.st2 .sm-r{transform:rotate(38deg) translate(3px,3px)}
.ba.smoke .sm-heat{animation:sm-heat .9s ease-in-out infinite alternate;${V}:200px 296px}.ba.smoke .sm-heat.b{animation-duration:.6s}
@keyframes sm-heat{0%{transform:scaleY(.8)}100%{transform:scaleY(1.12)}}.ba.smoke.rage .sm-heat{animation-duration:.3s}
.ba.smoke .sm-tongue{${V}:205px 290px;animation:sm-lick 2.8s ease-in-out infinite}@keyframes sm-lick{0%,100%{transform:rotate(-5deg)}30%{transform:rotate(6deg) scaleY(1.06)}55%{transform:rotate(-3deg) scaleY(.9)}78%{transform:rotate(8deg) scaleY(1.03)}}
.ba.smoke .sm-cloud{fill:${FOG};transition:fill .6s}.ba.smoke .sm-cloudd{fill:${FOGD};transition:fill .6s}
.ba.smoke.st2 .sm-cloud{fill:#C9C4BB}.ba.smoke.st2 .sm-cloudd{fill:#A39D94}.ba.smoke.st3 .sm-cloud{fill:#8d8880}.ba.smoke.st3 .sm-cloudd{fill:#6e6962}
.ba.smoke .sm-puff{opacity:0;animation:sm-puff 1.4s ease-out infinite}
@keyframes sm-puff{0%{opacity:0;transform:scale(.3)}10%{opacity:1;transform:translateY(-8px) scale(.75)}70%{opacity:1}100%{opacity:0;transform:translate(8px,-92px) scale(1.35)}}
.ba.smoke.rage .sm-puff{animation-duration:.95s}.ba.smoke.st3 .sm-puff{animation-duration:1.9s}
.ba.smoke.dead .sm-puffs,.ba.smoke.dead .sm-tongue{display:none}
/* hit: it rolls back on its castors, the box lurching late on its springs, then trundles forward */
.ba.smoke.hit .ba-hitg{animation:sm-rollback 1.05s}
@keyframes sm-rollback{0%{transform:rotate(var(--tilt,0deg));animation-timing-function:cubic-bezier(.1,.7,.3,1)}26%{transform:translateX(calc(var(--hd,1)*-26px*var(--hs,1))) rotate(var(--tilt,0deg));animation-timing-function:ease-in-out}44%{transform:translateX(calc(var(--hd,1)*-25px*var(--hs,1))) rotate(var(--tilt,0deg));animation-timing-function:ease-in-out}84%{transform:translateX(calc(var(--hd,1)*4px)) rotate(var(--tilt,0deg))}100%{transform:rotate(var(--tilt,0deg))}}
.ba.smoke .sm-spin{transform-box:fill-box;transform-origin:center}.ba.smoke.hit .sm-spin{animation:sm-wheels 1.05s}
@keyframes sm-wheels{0%{transform:none;animation-timing-function:cubic-bezier(.1,.7,.3,1)}26%{transform:rotate(calc(var(--hd,1)*-75deg*var(--hs,1)));animation-timing-function:ease-in-out}44%{transform:rotate(calc(var(--hd,1)*-72deg*var(--hs,1)));animation-timing-function:ease-in-out}84%{transform:rotate(calc(var(--hd,1)*12deg))}100%{transform:none}}
.ba.smoke .sm-ride{${V}:200px 340px}.ba.smoke.hit .sm-ride{animation:sm-lurch 1.05s ease-out}
@keyframes sm-lurch{8%{transform:rotate(calc(var(--hd,1)*-7deg*var(--hs,1))) scale(.98,1.02)}24%{transform:translateY(5px) rotate(calc(var(--hd,1)*5deg*var(--hs,1))) scale(1.02,.96)}40%{transform:translateY(-2px) rotate(calc(var(--hd,1)*-3deg))}56%{transform:rotate(calc(var(--hd,1)*2deg))}72%{transform:rotate(calc(var(--hd,1)*-1.5deg))}88%{transform:rotate(calc(var(--hd,1)*1deg))}}
.ba.smoke.hit .sm-canhit{animation:sm-canhit .85s .04s ease-out}.ba.smoke.hit .r .sm-canhit{animation-delay:.1s}
@keyframes sm-canhit{14%{transform:rotate(calc(var(--hd,1)*15deg))}32%{transform:rotate(calc(var(--hd,1)*-12deg))}50%{transform:rotate(calc(var(--hd,1)*8deg))}68%{transform:rotate(calc(var(--hd,1)*-4deg))}84%{transform:rotate(calc(var(--hd,1)*2deg))}}
.ba.smoke .sm-crownhop{${V}:290px 40px}.ba.smoke.hit .sm-crownhop{animation:sm-crownhop .8s}
@keyframes sm-crownhop{0%{transform:none;animation-timing-function:cubic-bezier(.1,.6,.4,1)}32%{transform:translateY(calc(-30px*var(--hs,1))) rotate(calc(var(--hd,1)*-24deg));animation-timing-function:cubic-bezier(.6,0,.9,.6)}60%{transform:translateY(3px)}74%{transform:translateY(-8px) rotate(6deg);animation-timing-function:ease-in}88%{transform:none}}
/* the taunt: breathes in, swelling and shaking, everything shut; then blows it all out and is shoved back by it */
.ba.smoke .sm-big,.ba.smoke .sm-word{opacity:0;transform-box:fill-box;transform-origin:center}
.ba.smoke.taunt .ba-hitg{animation:sm-kick 1.25s}
@keyframes sm-kick{0%,40%{transform:none;animation-timing-function:cubic-bezier(.1,.7,.3,1)}56%{transform:translateX(16px)}74%{transform:translateX(16px)}100%{transform:none}}
.ba.smoke.taunt .sm-ride{animation:sm-breath 1.25s}
@keyframes sm-breath{0%{transform:none}10%{transform:scale(1.03,.95)}30%{transform:scale(.95,1.08)}33%{transform:translateX(-3px) scale(.95,1.09)}36%{transform:translateX(3px) scale(.95,1.09)}39%{transform:translateX(-3px) scale(.95,1.1)}42%{transform:scale(.95,1.1);animation-timing-function:cubic-bezier(.6,0,.3,1)}50%{transform:translateY(10px) scale(1.1,.88)}56%{transform:scale(1.07,.92)}62%{transform:scale(1.09,.9)}68%{transform:scale(1.07,.92)}74%{transform:scale(1.08,.91)}88%{transform:scale(.98,1.03)}100%{transform:none}}
.ba.smoke.taunt .sm-big{animation:sm-big .78s .5s both}.ba.smoke.taunt .sm-big.a{animation-delay:.58s}.ba.smoke.taunt .sm-big.b{animation-delay:.64s}
@keyframes sm-big{0%{opacity:0;transform:scale(.1);animation-timing-function:cubic-bezier(.1,.7,.3,1)}12%{opacity:1}34%{transform:scale(1.05)}66%{opacity:1;transform:translateY(-8px) scale(1.1)}100%{opacity:0;transform:translateY(-44px) scale(1.3)}}
.ba.smoke.taunt .sm-word{animation:sm-wordin .7s .54s both}
@keyframes sm-wordin{0%{opacity:0;transform:scale(.3)}22%{opacity:1;transform:scale(1.18) rotate(-4deg)}38%,72%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-34px)}}
.ba.smoke.taunt .sm-puff{animation:none}
.ba.smoke .sm-needle{${V}:328px 251px;animation:sm-needle 1.4s ease-in-out infinite}@keyframes sm-needle{0%,100%{transform:rotate(-46deg)}50%{transform:rotate(-20deg)}}
.ba.smoke.rage .sm-needle{animation:sm-needler .3s ease-in-out infinite}@keyframes sm-needler{0%,100%{transform:rotate(56deg)}50%{transform:rotate(76deg)}}
.ba.smoke.dead .sm-needle{animation:none;transform:rotate(-86deg)}
.ba.smoke .sm-brow{transition:transform .4s}.ba.smoke .sm-brow.l{${V}:178px 60px}.ba.smoke .sm-brow.r{${V}:222px 60px}
.ba.smoke.rage .sm-brow.l{transform:translateY(5px) rotate(5deg)}.ba.smoke.rage .sm-brow.r{transform:translateY(5px) rotate(-5deg)}.ba.smoke.st3 .sm-brow.r{transform:translateY(-6px) rotate(20deg)}
.ba.smoke.dead .sm-brow.l{transform:translateY(-6px) rotate(-26deg)}.ba.smoke.dead .sm-brow.r{transform:translateY(-6px) rotate(26deg)}
.ba.smoke .sm-panel{${V}:89px 277px;transition:transform .8s cubic-bezier(.4,0,.5,1.9)}.ba.smoke.st2 .sm-panel{transform:rotate(-68deg)}.ba.smoke.st3 .sm-panel{transform:rotate(-84deg)}
.ba.smoke .sm-toggle{animation:sm-toggle 2s steps(1) infinite}@keyframes sm-toggle{50%{transform:translateX(8px)}}
.ba.smoke .sm-crown{${V}:290px 40px;transition:transform .6s cubic-bezier(.3,1.6,.5,1)}.ba.smoke.st2 .sm-crown{transform:rotate(8deg)}.ba.smoke.st3 .sm-crown{transform:rotate(20deg) translate(6px,2px)}
.ba.smoke.st3{--tilt:-6deg}.ba.smoke.st3 .ba-hitg{transform-origin:304px 374px}
.ba.smoke.dead{--tilt:-6deg}
/* beaten: it shakes itself to bits, lights out, drops on the corner with no wheel, and lets go one last puff */
.ba.smoke.dead .sm-chug,.ba.smoke.dead .sm-can,.ba.smoke.dead .sm-can .ba-look{animation:none}
.ba.smoke.dead .ba-hitg{animation:sm-end 1.7s forwards}
@keyframes sm-end{0%{transform:rotate(-6deg)}5%{transform:translateX(-7px) rotate(-4deg)}10%{transform:translateX(7px) rotate(-7deg)}15%{transform:translateX(-7px) rotate(-3deg)}20%{transform:translateX(7px) rotate(-7deg)}25%{transform:translateX(-6px) rotate(-3deg)}30%{transform:translateX(5px) rotate(-6deg)}40%{transform:translateY(-10px) rotate(1deg);animation-timing-function:cubic-bezier(.6,0,.9,.6)}54%{transform:translateY(4px) rotate(-10deg);animation-timing-function:ease-out}64%{transform:rotate(-7deg);animation-timing-function:ease-in}74%{transform:translateY(4px) rotate(-10deg)}100%{transform:translateY(4px) rotate(-9.5deg)}}
.ba.smoke.dead .sm-can.l{transform:rotate(-9deg);transition:transform .5s .85s cubic-bezier(.4,0,.5,1.8)}.ba.smoke.dead .sm-can.r{transform:rotate(12deg);transition:transform .5s .95s cubic-bezier(.4,0,.5,1.8)}
.ba.smoke.dead .sm-beam,.ba.smoke.dead .sm-halo{opacity:0!important;animation:none}.ba.smoke.dead .sm-heat{animation:none;fill:#5c3a34}
.ba.smoke .sm-xs path{stroke:#EDE6DA}
.ba.smoke .sm-last{opacity:0}.ba.smoke.dead .sm-last{animation:sm-last 2.6s 1.5s ease-out both}@keyframes sm-last{0%{opacity:0;transform:scale(.2)}16%{opacity:1;transform:scale(1)}60%{opacity:1}100%{opacity:0;transform:translate(8px,-110px) scale(1.3)}}
.ba-gold .ba.smoke .sm-cloud{fill:#FFF3C4}.ba-gold .ba.smoke .sm-cloudd{fill:#F2CE68}
`;
  BossArt.register("smoke", { name: "The Smoke Machine", svg, css, ms: { hit: 1080, taunt: 1300 } });
})();
