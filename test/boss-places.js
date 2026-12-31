/* Where each boss lives, and its big attack (31 Dec 2026). Drawn the same way as fma-world.js: flat shapes, ink outlines on what's
   near, soft light far away, on a 1200 x 675 picture with the ground from about y 480 down.

   const p = BossPlaces.on(yardEl)      yardEl already holds the player's own stage (FMAWorld.stage)
     p.go("amp")          show that boss's place over the stage; p.go(null) fades back to their own stage
     p.fight(true)        the light drops for a fight
     p.attack({ kind, boss, player, art, me })   the boss winds up and sends something along the ground; the player jumps it.
                          It never costs anything and never lands. Games call it when the player is doing WELL (half and quarter
                          health), never for a miss (Dave, 15 Dec 2026: a miss gets the smallest reaction).
     p.lunge(bossEl)      just the wind-up and lunge (the start of a fight)
   BossPlaces.svg(kind)   the picture on its own

   Calm rules, as in fma-world.js: at most three slow movements in a place, nothing flashes, all still off screen, and with less
   movement asked for the places hold still and the attacks don't happen. */
(function(){
const INK = "#26211f", o = (w = 4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
let uid = 0, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, f0 = n => n.toFixed(0), each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const box = (x, y, w, h, c, r = 4, s = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${o(s)}/>`;
const grad = (id, st, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([p, c, a]) => `<stop offset="${p}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ""}/>`).join("")}</linearGradient>`;
const glow = (id, c, a = .8) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const wire = (d, c, w = 9) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 7}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round" transform="translate(-1 -2)"/>`;
const stack = (x, y, w, h, c = "#4A3F44", g = "#8A6A52", lamp = "#FFD27A") => box(x, y, w, h, c, 8, 5) + box(x + 9, y + h * .3, w - 18, h * .6, g, 5, 3) + each(5, i => `<path d="M${x + 12} ${f0(y + h * .38 + i * h * .1)}H${x + w - 12}" stroke="#000" stroke-opacity=".22" stroke-width="3"/>`) + each(3, i => `<circle cx="${x + 20 + i * 17}" cy="${f0(y + h * .16)}" r="5" fill="#FBF7EF" ${o(2)}/>`) + `<circle cx="${x + w - 18}" cy="${f0(y + h * .16)}" r="5" fill="${lamp}" ${o(2)}/>`;
const boards = (u, line, lip, edge) => `<path d="M-20 480H1220V612H-20z" fill="url(#${u}g)"/><path d="M-20 480H1220" ${o(5)}/>${each(17, i => `<path d="M${200 + i * 50} 482L${-100 + i * 87} 610" stroke="${line}" stroke-width="3"/>`)}<path d="M-20 612H1220V690H-20z" fill="${lip}" ${o(5)}/><path d="M-20 632H1220" stroke="${edge}" stroke-width="4"/>`;

const P = {
  /* The Amp: a canyon whose walls are stacks of amps */
  amp(u){ seed = 41;
    const mesa = (x, y, w, c, d) => `<path d="M${x} 490L${x + 26} ${y + 34}L${x + 40} ${y}H${x + w - 40}L${x + w - 22} ${y + 40}L${x + w} 490z" fill="${c}"/><path d="M${x + 36} ${y + 16}H${x + w - 36}M${x + 22} ${y + 60}H${x + w - 20}M${x + 14} ${y + 116}H${x + w - 12}" stroke="${d}" stroke-width="9" opacity=".6"/>`;
    return `<defs>${grad(u + "s", [[0, "#5B3A86"], [.42, "#D2607A"], [.75, "#FFA45E"], [1, "#FFDFA0"]])}${glow(u + "sun", "#FFF3CF", .95)}${grad(u + "g", [[0, "#C8623F"], [1, "#E58A56"]])}</defs>
    <rect width="1200" height="675" fill="url(#${u}s)"/><circle cx="600" cy="330" r="280" fill="url(#${u}sun)"/><circle cx="600" cy="330" r="86" fill="#FFF3CF"/>
    <g class="drift" fill="#fff" opacity=".28"><path d="M150 130q30-34 72-14q26-34 66-6q44-6 46 26H140q-10-4 10-6z"/><path d="M820 96q26-28 60-10q30-26 62 0q36-2 36 22H806q-6-8 14-12z"/></g>
    ${mesa(330, 330, 190, "#C46A72", "#D98579")}${mesa(700, 300, 230, "#C46A72", "#D98579")}${mesa(210, 380, 260, "#A64B52", "#BF6158")}${mesa(790, 372, 250, "#A64B52", "#BF6158")}
    ${wire("M196 236Q600 372 1004 230", "#3F3737", 5)}${each(9, i => { const t = (i + 1) / 10, x = 196 + 808 * t, y = 236 + 4 * t * (1 - t) * 68 - 3 * t; return `<path d="M${f0(x - 15)} ${f0(y + 4)}h30l-15 34z" fill="${["#FEAA00", "#CD499D", "#8ECAE6"][i % 3]}" ${o(3)}/>`; })}
    ${stack(-30, 60, 176, 120, "#5B4046", "#9A6E52") + stack(-50, 180, 220, 150) + stack(-60, 330, 260, 170, "#3F3737", "#7C5F50", "#7DFF9A") + stack(1054, 84, 170, 116, "#3F3737", "#7C5F50", "#8ECAE6") + stack(1030, 200, 220, 140, "#5B4046", "#9A6E52") + stack(1000, 340, 260, 160)}
    <path d="M-20 480Q300 466 600 480T1220 478V690H-20z" fill="url(#${u}g)" ${o(5)}/><path d="M60 520h120M380 506h90M760 514h150M1010 540h110M250 560h70M640 566h110" stroke="#A94B33" stroke-width="5" stroke-linecap="round"/>
    <path d="M-20 622Q200 606 420 624T900 618T1220 626V690H-20z" fill="#8E3D33" ${o(5)}/><g><path d="M206 494v-46q0-13 11-13t11 13v46M206 476h-20v-22M228 468h18v-20" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><path d="M206 494v-46q0-13 11-13t11 13v46M206 476h-20v-22M228 468h18v-20" fill="none" stroke="#4FA04A" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`; },

  /* The Tangle: a wood where every vine is a lead */
  cables(u){ seed = 77; const C = ["#CD499D", "#4A9CC2", "#FEAA00", "#4FB86A"];
    const plug = (x, y, a, c) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-10" y="0" width="20" height="34" rx="5" fill="${c}" ${o(4)}/><rect x="-5" y="34" width="10" height="22" rx="2" fill="#D9DDE0" ${o(3)}/><circle cy="60" r="6" fill="#D9DDE0" ${o(3)}/></g>`;
    const vine = (x, l, b, c, k) => `<g class="sway s${k % 3}" style="transform-origin:${x}px -20px">${wire(`M${x} -20C${x + b} ${l * .3} ${x - b} ${l * .7} ${x} ${l}`, c)}${plug(x, l, 0, c)}</g>`;
    const trunk = (x, w, c) => `<path d="M${x} 500C${x + w * .3} 340 ${x - w * .1} 180 ${x + w * .1} -20H${x + w * .9}C${x + w * 1.1} 180 ${x + w * .7} 340 ${x + w} 500z" fill="${c}" ${o(5)}/>${each(4, i => `<path d="M${f0(x + w * (.18 + i * .2))} 496C${f0(x + w * (.42 + i * .13))} 340 ${f0(x + w * (.04 + i * .27))} 180 ${f0(x + w * (.24 + i * .17))} -16" fill="none" stroke="${[C[i], "#000"][0]}" stroke-width="${w * .1}" opacity=".5"/>`)}`;
    const flower = (x, y, c) => `<path d="M${x} ${y}q-8-30 0-52" fill="none" ${o(9)}/><path d="M${x} ${y}q-8-30 0-52" fill="none" stroke="#4FB86A" stroke-width="4"/>${each(6, i => `<ellipse cx="${x}" cy="${y - 72}" rx="9" ry="15" fill="${c}" ${o(3)} transform="rotate(${i * 60} ${x} ${y - 57})"/>`)}<circle cx="${x}" cy="${y - 57}" r="9" fill="#FFF3C4" ${o(3)}/>`;
    return `<defs>${grad(u + "s", [[0, "#0F3B47"], [.6, "#1F7471"], [1, "#7CC7A0"]])}${glow(u + "l", "#E8FFD0", .7)}${grad(u + "g", [[0, "#2F7A52"], [1, "#4E9E5C"]])}${grad(u + "r", [[0, "#F2FFD8", .4], [1, "#F2FFD8", 0]])}</defs>
    <rect width="1200" height="675" fill="url(#${u}s)"/><ellipse cx="600" cy="390" rx="430" ry="240" fill="url(#${u}l)"/>
    <g fill="#185F61">${each(9, i => { const x = 60 + i * 130 + rnd() * 40, w = 26 + rnd() * 26; return `<path d="M${f0(x)} 500C${f0(x + 14)} 300 ${f0(x - 14)} 160 ${f0(x + 4)} -10h${f0(w)}C${f0(x + w + 14)} 160 ${f0(x + w - 12)} 300 ${f0(x + w + 8)} 500z"/>`; })}</g>
    <g fill="none" stroke="#124E54" stroke-width="13"><path d="M-10 90Q160 260 330 80T700 110T1210 60"/><path d="M-10 30Q240 170 470 24T980 60T1210 130"/></g>
    <path class="beam" d="M520-10L330 500H620L640-10z" fill="url(#${u}r)"/><path class="beam" d="M760-10L760 500H980L850-10z" fill="url(#${u}r)"/>
    ${trunk(-60, 190, "#3A4A52")}${trunk(1060, 200, "#3A4A52")}
    ${vine(236, 200, 40, C[0], 0) + vine(352, 120, 26, C[2], 1) + vine(520, 86, 20, C[1], 2) + vine(706, 130, -30, C[3], 0) + vine(842, 88, 20, C[0], 1) + vine(976, 220, -44, C[1], 2)}
    <path d="M-20 484Q140 462 330 482T720 478T1220 486V690H-20z" fill="url(#${u}g)" ${o(5)}/>${each(26, i => { const x = 20 + i * 46 + rnd() * 20, y = 506 + rnd() * 96; return `<path d="M${f0(x)} ${f0(y)}l5-13l5 13l6-10l3 10" fill="none" stroke="#25663F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`; })}
    ${flower(120, 512, "#FEAA00") + flower(182, 526, "#F7A8D3") + flower(1050, 520, "#8ECAE6") + flower(1112, 508, "#F7A8D3") + flower(596, 494, "#FEAA00")}
    <path d="M-20 624Q160 606 380 624T860 616T1220 626V690H-20z" fill="#1E5A44" ${o(5)}/>${wire("M-20 652Q200 622 400 654T800 646T1220 656", C[0], 8)}${wire("M-20 634Q160 668 420 640T900 662T1220 636", C[2], 8)}`; },

  /* Tick-Tock: the top of the clock tower */
  metronome(u){ seed = 15;
    const gear = (x, y, r, n, c, d, cls) => `<g transform="translate(${x} ${y})"><g class="${cls}">${each(n, i => `<rect x="${-r * .13}" y="${-r * 1.17}" width="${r * .26}" height="${r * .4}" rx="4" fill="${c}" ${o(5)} transform="rotate(${360 / n * i})"/>`)}<circle r="${r}" fill="${c}" ${o(5)}/><circle r="${r * .74}" fill="none" stroke="${d}" stroke-width="${r * .09}"/>${each(5, i => `<circle cx="0" cy="${-r * .46}" r="${r * .17}" fill="${d}" ${o(4)} transform="rotate(${i * 72})"/>`)}<circle r="${r * .18}" fill="#FBF7EF" ${o(4)}/></g></g>`;
    let bricks = ""; for(let r = 0; r < 25; r++) for(let c = 0; c < 26; c++) if(rnd() < .24) bricks += `<rect x="${c * 48 + (r % 2 ? 24 : 0) - 24}" y="${r * 20}" width="44" height="16" rx="2" fill="${rnd() < .5 ? "#5A4F86" : "#3C345F"}"/>`;
    return `<defs>${grad(u + "w", [[0, "#3A3160"], [1, "#574A80"]])}${glow(u + "m", "#FFF1C0", .85)}${grad(u + "f", [[0, "#7FA9DC"], [.6, "#F7C6A8"], [1, "#FFE6AE"]])}${grad(u + "g", [[0, "#7A4C3A"], [1, "#A56C48"]])}<clipPath id="${u}c"><circle cx="600" cy="236" r="196"/></clipPath></defs>
    <rect width="1200" height="675" fill="url(#${u}w)"/>${bricks}<circle cx="600" cy="236" r="380" fill="url(#${u}m)"/>
    <circle cx="600" cy="236" r="222" fill="#C98A3C" ${o(6)}/><circle cx="600" cy="236" r="198" fill="url(#${u}f)" ${o(5)}/>
    <g clip-path="url(#${u}c)"><g fill="#9C6B93" opacity=".75">${each(12, i => `<path d="M${390 + i * 38} 440V${f0(340 + rnd() * 50)}h34V440z"/>`)}<path d="M470 350l22-60l22 60zM690 356l18-46l18 46z"/></g><path class="drift" d="M440 180q20-24 48-8q22-22 48 0q26 0 24 18H434q-6-6 6-10z" fill="#fff" opacity=".7"/></g>
    ${each(12, i => `<path d="M600 ${i % 3 ? 54 : 50}v${i % 3 ? 20 : 34}" stroke="${INK}" stroke-width="${i % 3 ? 8 : 13}" stroke-linecap="round" transform="rotate(${i * 30} 600 236)"/>`)}
    <path d="M600 236L520 176" ${o(15)}/><g class="tock" style="transform-origin:600px 236px"><path d="M600 266V92" ${o(9)}/><path d="M600 86l12 26h-24z" fill="${INK}" ${o(4)}/></g><circle cx="600" cy="236" r="15" fill="#FEAA00" ${o(5)}/>
    ${gear(150, 150, 108, 12, "#D79A3C", "#A86E22", "cog")}${gear(330, 60, 60, 9, "#B9654A", "#8A4432", "cog back")}${gear(1070, 220, 126, 14, "#B9654A", "#8A4432", "cog back")}${gear(890, 60, 66, 9, "#D79A3C", "#A86E22", "cog")}
    <path d="M60-10V480M1160-10V480" stroke="${INK}" stroke-width="44"/><path d="M60-10V480M1160-10V480" stroke="#6E4632" stroke-width="34"/><path d="M50 0V480M1150 0V480" stroke="#8E5F43" stroke-width="7"/>
    <path d="M318-10V96" ${o(5)}/><path d="M294 96h48l16 60h-80z" fill="#FEAA00" ${o(5)}/><circle cx="318" cy="162" r="12" fill="#FFF3C4" ${o(4)}/>${boards(u, "#6A402F", "#593628", "#432619")}`; },

  /* The Drum Kit: a ridge of giant drums under a cymbal moon */
  kit(u){ seed = 63;
    const drum = (x, y, w, h, c, d, ln = 0) => { const r = w * .16; const p = `M${x} ${y}V${y + h}A${w / 2} ${r} 0 0 0 ${x + w} ${y + h}V${y}z`; return `<path d="${p}" fill="${c}" ${ln ? o(5) : ""}/>${ln ? each(4, i => `<rect x="${f0(x + w * (.14 + i * .22))}" y="${f0(y + h * .34 + r * [.55, .95, .95, .55][i])}" width="13" height="${f0(h * .3)}" rx="5" fill="#E7E3EC" ${o(3)}/>`) : ""}<path d="M${x} ${y + (ln ? 14 : 6)}A${w / 2} ${r} 0 0 0 ${x + w} ${y + (ln ? 14 : 6)}" fill="none" stroke="${d}" stroke-width="${ln ? 12 : 8}"/><ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${r}" fill="${ln ? "#F4EFE4" : d}" ${ln ? o(5) : ""}/>`; };
    const cloud = (x, y, k, c, op) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 60q-44-4-36-40q8-34 48-28q14-46 66-38q34 6 42 34q50-14 66 22q14 44-38 50z" fill="${c}" opacity="${op}"/>`;
    return `<defs>${grad(u + "s", [[0, "#151638"], [.55, "#3A3478"], [1, "#9A5C9E"]])}${glow(u + "m", "#FFE2A0", .6)}${grad(u + "cy", [[0, "#FFE28A"], [1, "#D9942A"]], 1)}${grad(u + "h", [[0, "#EFE7D8"], [1, "#FFFDF6"]])}</defs>
    <rect width="1200" height="675" fill="url(#${u}s)"/>${each(46, () => `<circle cx="${f0(rnd() * 1200)}" cy="${f0(rnd() * 300)}" r="${(1 + rnd() * 1.7).toFixed(1)}" fill="#fff" opacity="${(.4 + rnd() * .5).toFixed(1)}"/>`)}
    <circle cx="600" cy="176" r="300" fill="url(#${u}m)"/><g transform="rotate(-8 600 176)"><ellipse cx="600" cy="176" rx="142" ry="126" fill="url(#${u}cy)" ${o(5)}/>${[112, 88, 64].map(r => `<ellipse cx="600" cy="176" rx="${r}" ry="${f0(r * .885)}" fill="none" stroke="#B8761C" stroke-width="3" opacity=".55"/>`).join("")}<circle cx="600" cy="172" r="30" fill="#FFE9A8" ${o(4)}/><circle cx="600" cy="170" r="6" fill="${INK}"/><path d="M500 116q24-32 62-42" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7" fill="none"/></g>
    <g class="drift">${cloud(160, 130, 1.3, "#6A5AA8", .7)}${cloud(880, 90, 1.5, "#6A5AA8", .7)}</g>
    ${drum(250, 330, 180, 180, "#4B4088", "#6A5CB0") + drum(420, 376, 150, 130, "#54489A", "#7466BC") + drum(640, 380, 170, 130, "#4B4088", "#6A5CB0") + drum(790, 320, 190, 190, "#54489A", "#7466BC")}
    ${drum(-60, 210, 270, 300, "#CD499D", "#A83480", 1) + drum(1000, 240, 260, 270, "#3E86B4", "#2A6690", 1) + drum(120, 392, 170, 100, "#FEAA00", "#C98408", 1) + drum(916, 400, 160, 90, "#CD499D", "#A83480", 1)}
    <path d="M300 130l-34 66h28l-20 56l66-80h-32l28-42z" fill="#FFE28A" ${o(4)}/><path d="M934 150l-26 50h22l-16 44l52-62h-26l22-32z" fill="#FFE28A" ${o(4)}/>
    <rect y="488" width="1200" height="190" fill="#2A2550"/><path d="M-40 560V640A640 120 0 0 0 1240 640V560z" fill="#8E3D74" ${o(5)}/><ellipse cx="600" cy="560" rx="660" ry="84" fill="#D9D3E0" ${o(5)}/><ellipse cx="600" cy="554" rx="622" ry="72" fill="url(#${u}h)" ${o(4)}/><ellipse cx="600" cy="554" rx="250" ry="29" fill="none" stroke="#D8CDBC" stroke-width="5"/>`; },

  /* Captain Fuzz: the deck of his ship at sunset */
  stompbox(u){ seed = 29;
    return `<defs>${grad(u + "s", [[0, "#2D6E8E"], [.4, "#F08A6A"], [.7, "#FFC27C"], [1, "#FFE7B4"]])}${grad(u + "w", [[0, "#3FA3A6"], [1, "#1E5F7C"]])}${glow(u + "sun", "#FFF6D8", .95)}${grad(u + "sl", [[0, "#FFFDF4"], [1, "#EBD9B8"]])}${grad(u + "g", [[0, "#8A5534"], [1, "#BE8450"]])}</defs>
    <rect width="1200" height="675" fill="url(#${u}s)"/><circle cx="330" cy="330" r="230" fill="url(#${u}sun)"/><circle cx="330" cy="330" r="62" fill="#FFF6D8"/>
    <g class="drift" fill="#fff" opacity=".5"><path d="M60 170q24-30 58-12q26-30 60-2q34-4 36 20H50q-8-4 10-6z"/><path d="M980 120q24-28 54-10q26-28 58 0q32-2 34 20H968q-6-8 12-10z"/></g>
    <path d="M900 372q34-64 74-30q30-50 84 2q50 0 60 28z" fill="#B8666E"/><rect y="370" width="1200" height="130" fill="url(#${u}w)"/><g class="shine" stroke="#BDEBE4" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M250 396h150M290 420h90M60 412h70M860 402h110M520 398h60M1040 424h80"/></g>
    <path d="M640-20V490" stroke="${INK}" stroke-width="36"/><path d="M640-20V490" stroke="#8A5534" stroke-width="26"/><path d="M633-20V490" stroke="#A97046" stroke-width="6"/>
    <path d="M430 54H850" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M430 54H850" stroke="#A97046" stroke-width="13" stroke-linecap="round"/>
    <g class="sail" style="transform-origin:640px 54px"><path d="M446 62Q500 180 440 296Q640 350 840 296Q780 180 834 62z" fill="url(#${u}sl)" ${o(6)}/><path d="M514 66Q556 190 512 312M768 66Q724 190 768 312" fill="none" stroke="#D9C39A" stroke-width="5"/>
      <path d="M640 204C606 160 548 176 548 214C548 238 584 240 584 218C592 246 624 244 640 222C656 244 688 246 696 218C696 240 732 238 732 214C732 176 674 160 640 204z" fill="#6B3A22" ${o(5)}/><circle cx="604" cy="142" r="19" fill="#FBF7EF" ${o(5)}/><circle cx="676" cy="142" r="19" fill="#FBF7EF" ${o(5)}/><path d="M632 116h16v26h-16z" fill="#4FB86A" ${o(4)}/></g>
    <path d="M430 60L150 480M850 60L1090 480M200 404H440M260 316H440M330 208H440M846 208H930M846 316H996M1044 404H850" stroke="${INK}" stroke-width="4" fill="none" opacity=".85"/>
    <path d="M640-20l0 34l-92 14l24-26z" fill="#CD499D"/>
    <path d="M-20 432H1220" ${o(26)}/><path d="M-20 432H1220" stroke="#BE8450" stroke-width="17"/>${each(16, i => `<path d="M${20 + i * 78} 440v44" ${o(20)}/><path d="M${20 + i * 78} 440v44" stroke="#A97046" stroke-width="11"/>`)}
    ${boards(u, "#6E4228", "#7A3B2C", "#54261C")}
    <g transform="translate(96 520)"><path d="M-58 44v-66q58-20 116 0v66q-58 18-116 0z" fill="#A97046" ${o(5)}/><path d="M-60-4q60 18 120 0M-60 26q60 18 120 0" fill="none" ${o(9)}/><path d="M-60-4q60 18 120 0M-60 26q60 18 120 0" fill="none" stroke="#C9C3CF" stroke-width="4"/><ellipse cy="-24" rx="57" ry="15" fill="#5E3820" ${o(4)}/><circle cx="-20" cy="-34" r="17" fill="#4FB86A" ${o(4)}/><circle cx="16" cy="-36" r="18" fill="#E8623E" ${o(4)}/></g>
    <g transform="translate(1106 500)"><path d="M0 60V6" ${o(20)}/><circle r="54" fill="none" stroke="${INK}" stroke-width="21"/><circle r="54" fill="none" stroke="#A97046" stroke-width="12"/>${each(4, i => `<path d="M0-76V76" stroke="${INK}" stroke-width="13" stroke-linecap="round" transform="rotate(${i * 45})"/><path d="M0-74V74" stroke="#C98B4E" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 45})"/>`)}<circle r="17" fill="#FEAA00" ${o(5)}/></g>`; },

  /* The Sour Note: a sour swamp, with a lemon for a moon */
  sournote(u){ seed = 51;
    const note = (x, y, k, a, c) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M12 0V-46q20 4 22 24" fill="none" ${o(8)}/><ellipse rx="15" ry="11" fill="${c}" ${o(4)} transform="rotate(-18)"/></g>`;
    const tree = (x, k, fl, c) => `<g transform="translate(${x} 492) scale(${fl * k} ${k})"><path d="M-34 6C-10-60-46-130 6-210C22-240 70-250 96-236C64-222 44-196 40-160C70-190 110-190 128-172C92-168 56-140 40-108C26-70 30-30 48 6z" fill="${c}" ${o(5)}/><path d="M0-10C10-70-14-120 18-190" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="8" stroke-linecap="round"/></g>`;
    const bub = (x, y, r, d) => `<circle class="bub" style="--d:${d}s" cx="${x}" cy="${y}" r="${r}" fill="#E9FF9A" fill-opacity=".5" ${o(3)}/>`;
    return `<defs>${grad(u + "s", [[0, "#2B1648"], [.55, "#7A2F78"], [1, "#E07A9A"]])}${glow(u + "m", "#F6FF9E", .75)}${grad(u + "w", [[0, "#9CC23A"], [1, "#4F7A2C"]])}${grad(u + "g", [[0, "#6E5068"], [1, "#94708A"]])}</defs>
    <rect width="1200" height="675" fill="url(#${u}s)"/><circle cx="600" cy="190" r="330" fill="url(#${u}m)"/>
    <circle cx="600" cy="190" r="128" fill="#F2D92E" ${o(6)}/><circle cx="600" cy="190" r="110" fill="#FFFBD0"/>${each(8, i => `<path d="M600 178L${f0(600 - 34)} 100Q600 78 ${f0(600 + 34)} 100z" fill="#F7E64A" stroke="#E2C41E" stroke-width="3" stroke-linejoin="round" transform="rotate(${i * 45} 600 190)"/>`)}<path d="M516 132q18-30 48-44" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M-10 420Q140 330 300 392T620 384T920 388T1210 360V500H-10z" fill="#4A2560"/><path d="M-10 450Q200 390 420 432T840 424T1210 416V500H-10z" fill="#38204C"/>
    ${tree(90, 1.55, 1, "#3B2B4E")}${tree(1110, 1.6, -1, "#3B2B4E")}
    ${note(236, 156, 1.1, -14, "#B6D93A") + note(286, 226, .9, 12, "#8FBF3A") + note(200, 262, .8, -24, "#D7EC62") + note(960, 150, 1.1, 16, "#B6D93A") + note(906, 224, .9, -10, "#D7EC62") + note(1006, 262, .8, 22, "#8FBF3A")}
    <path d="M-20 456H1220V560H-20z" fill="url(#${u}w)" ${o(5)}/><g class="shine" stroke="#E1F58E" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M250 474h110M480 470h80M700 476h120M900 470h60"/></g>
    ${bub(330, 456, 15, 0) + bub(470, 462, 10, -2.2) + bub(842, 458, 17, -1.1) + bub(660, 462, 9, -3.4)}
    ${each(3, i => { const x = [420, 780, 930][i]; return `<path d="M${x - 44} 482C${x - 50} 440 ${x - 24} 446 ${x} 446S${x + 50} 440 ${x + 44} 482z" fill="#8FBF3A" ${o(4)}/><circle cx="${x - 14}" cy="446" r="9" fill="#fff" ${o(3)}/><circle cx="${x + 14}" cy="446" r="9" fill="#fff" ${o(3)}/><circle cx="${x - 13}" cy="447" r="4" fill="${INK}"/><circle cx="${x + 15}" cy="447" r="4" fill="${INK}"/><path d="M${x - 14} 466q14 9 28 0" fill="none" ${o(3)}/>`; })}
    ${boards(u, "#573D54", "#4A3148", "#33203A").replace(/M-20 480H1220V612/, "M-20 488H1220V612").replace("M-20 480H1220\"", "M-20 488H1220\"")}
    <path d="M120 612V500M1080 612V500" ${o(34)}/><path d="M120 612V500M1080 612V500" stroke="#7C5F78" stroke-width="24"/><path d="M104 500q16-22 32 0q6 26-4 40t-8 0t-10-6t-10-34z" fill="#B6D93A" ${o(4)}/><path d="M1064 500q16-22 32 0q2 34-8 28t-10 18t-12-20z" fill="#B6D93A" ${o(4)}/>`; },

  /* The Mic: a television studio with the red light on */
  mic(u){ seed = 87;
    const lampAt = (x, a) => `<g transform="translate(${x} 74) rotate(${a})"><path d="M0-40V-10" ${o(8)}/><path d="M-24-10h48l10 52h-68z" fill="#4A4450" ${o(5)}/><ellipse cy="42" rx="34" ry="9" fill="#FFF3C4" ${o(4)}/></g>`;
    return `<defs>${grad(u + "c", [[0, "#7A1638"], [.7, "#B32650"], [1, "#8A1B40"]])}${grad(u + "g", [[0, "#2E2A48"], [1, "#4A4470"]])}${grad(u + "b", [[0, "#FFF3C4", .5], [1, "#FFF3C4", 0]])}${glow(u + "p", "#FFE9A8", .55)}${glow(u + "r", "#FF6A5A", .7)}</defs>
    <rect width="1200" height="675" fill="url(#${u}c)"/>${each(21, i => `<path d="M${i * 60} 0q-14 250 0 500h26q-12-250 0-500z" fill="#5E0F2C" opacity=".55"/><path d="M${i * 60 + 40} 0q-8 250 0 500h7q-7-250 0-500z" fill="#E0567A" opacity=".5"/>`)}
    <path d="M0 0H1200V64Q1140 112 1080 64T960 64T840 64T720 64T600 64T480 64T360 64T240 64T120 64T0 64z" fill="#8A1B40" ${o(5)}/><path d="M0 52Q60 98 120 52T240 52T360 52T480 52T600 52T720 52T840 52T960 52T1080 52T1200 52" fill="none" stroke="#FEAA00" stroke-width="7"/>
    <path class="beam" d="M250 96L60 560H470L300 90z" fill="url(#${u}b)"/><path class="beam" d="M950 96L1140 560H730L900 90z" fill="url(#${u}b)"/>${lampAt(276, 12)}${lampAt(924, -12)}
    <ellipse cx="600" cy="190" rx="280" ry="150" fill="url(#${u}r)"/><path d="M500 60V130M700 60V130" ${o(7)}/><rect x="430" y="128" width="340" height="118" rx="22" fill="#2B1622" ${o(7)}/><rect x="448" y="146" width="304" height="82" rx="12" fill="#E8433F" ${o(4)}/><text x="600" y="208" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="60" letter-spacing="5" fill="#FFF6E4">ON AIR</text>
    ${[-1, 1].map(q => `<g transform="translate(${600 + q * 560} 0)">${box(-70, 170, 140, 330, "#3A3450", 8, 6)}${each(8, i => `<path d="M${i % 2 ? 2 : -60} ${182 + (i >> 1) * 78}h58l-29 34zM${i % 2 ? 2 : -60} ${250 + (i >> 1) * 78}h58l-29-34z" fill="${i % 3 ? "#5A5278" : "#6E6592"}" stroke="${INK}" stroke-width="2.500"/>`)}</g>`).join("")}
    <rect y="484" width="1200" height="200" fill="url(#${u}g)"/><path d="M0 484H1200" ${o(5)}/><ellipse cx="600" cy="560" rx="560" ry="66" fill="#CD499D" ${o(5)}/><ellipse cx="600" cy="552" rx="528" ry="56" fill="#F2E3EE" ${o(4)}/><ellipse cx="600" cy="552" rx="430" ry="40" fill="none" stroke="#E3A9CD" stroke-width="7"/><ellipse cx="600" cy="552" rx="420" ry="50" fill="url(#${u}p)"/>
    <g transform="translate(110 470)"><path d="M0 40L-44 170M0 40L44 170M0 40V176" ${o(11)}/>${box(-62, -30, 118, 74, "#4A4450", 10, 5)}${box(54, -14, 40, 42, "#2B2634", 6, 5)}<ellipse cx="95" cy="7" rx="9" ry="20" fill="#8ECAE6" ${o(4)}/><circle cx="-28" cy="-46" r="25" fill="#5A5278" ${o(5)}/><circle cx="26" cy="-46" r="25" fill="#5A5278" ${o(5)}/><circle cx="-28" cy="-46" r="7" fill="#FBF7EF"/><circle cx="26" cy="-46" r="7" fill="#FBF7EF"/><circle cx="-44" cy="-12" r="6" fill="#FF5A4A"/></g>`; },

  /* The Headliner: the biggest stage there is */
  smoke(u){ seed = 33;
    let crowd = ""; for(let r = 0; r < 5; r++) for(let i = 0; i < 40; i++){ const side = i % 2 ? 1 : -1, x = 600 + side * (330 + (i >> 1) * 26 + r * 4), y = 432 - r * 30 - (i >> 1) * 3.4; if(x > -20 && x < 1220) crowd += `<circle cx="${f0(x + rnd() * 8)}" cy="${f0(y)}" r="13" fill="${["#5B4796", "#4A3883", "#6E58AE"][(i + r) % 3]}"/>`; if(rnd() < .12) crowd += `<circle cx="${f0(x)}" cy="${f0(y - 16)}" r="4" fill="#CFE6FF"/>`; }
    const truss = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#4A4460" ${o(5)}/>`, spot = (x, a, c) => `<g transform="translate(${x} 92) rotate(${a})"><path d="M-17-4h34l7 38h-48z" fill="#2B2634" ${o(4)}/><ellipse cy="34" rx="24" ry="7" fill="${c}" ${o(3)}/></g>`;
    return `<defs>${grad(u + "s", [[0, "#0E0B2C"], [.6, "#3B1F68"], [1, "#8A3A86"]])}${["#FFE9A8", "#F7A8D3", "#A9DDF3"].map((c, i) => grad(u + "b" + i, [[0, c, .6], [1, c, 0]])).join("")}${glow(u + "p", "#FFD0EC", .8)}${grad(u + "g", [[0, "#3A2F58"], [1, "#5C4A82"]])}</defs>
    <rect width="1200" height="675" fill="url(#${u}s)"/>${each(40, () => `<circle cx="${f0(rnd() * 1200)}" cy="${f0(rnd() * 170)}" r="${(1 + rnd() * 1.6).toFixed(1)}" fill="#fff" opacity=".7"/>`)}${crowd}
    <path d="M330 490V250Q330 118 600 118T870 250V490z" fill="#241542" ${o(7)}/><path d="M372 490V262Q372 158 600 158T828 262V490z" fill="#4B2A7C" ${o(4)}/><ellipse cx="600" cy="360" rx="230" ry="190" fill="url(#${u}p)" opacity=".75"/>
    ${each(17, i => { const a = Math.PI * (1 - i / 16), x = 600 + 250 * Math.cos(a), y = 262 - 124 * Math.sin(a); return `<circle cx="${f0(x)}" cy="${f0(y)}" r="8" fill="${i % 2 ? "#FFE28A" : "#fff"}" ${o(3)}/>`; })}${each(5, i => `<circle cx="351" cy="${300 + i * 38}" r="8" fill="${i % 2 ? "#fff" : "#FFE28A"}" ${o(3)}/><circle cx="849" cy="${300 + i * 38}" r="8" fill="${i % 2 ? "#fff" : "#FFE28A"}" ${o(3)}/>`)}
    <path d="M600 214l22 46 50 6-37 35 10 50-45-25-45 25 10-50-37-35 50-6z" fill="#FEAA00" ${o(6)}/>
    ${truss(20, 56, 1160, 26)}<path d="M20 82${each(29, i => `L${40 + i * 40} ${i % 2 ? 82 : 58}`)}" fill="none" stroke="${INK}" stroke-width="4"/>${truss(20, 56, 30, 440)}${truss(1150, 56, 30, 440)}
    <path class="beam" d="M210 120L60 580H400L236 120z" fill="url(#${u}b1)"/><path class="beam" d="M455 126L430 590H650L478 126z" fill="url(#${u}b0)"/><path class="beam" d="M722 126L560 590H780L745 126z" fill="url(#${u}b2)"/><path class="beam" d="M964 120L800 580H1140L990 120z" fill="url(#${u}b1)"/>
    ${spot(222, 8, "#F7A8D3") + spot(467, 2, "#FFE9A8") + spot(733, -2, "#A9DDF3") + spot(977, -8, "#F7A8D3")}
    ${stack(64, 250, 130, 110, "#2B2634", "#5A5278", "#F7A8D3") + stack(64, 360, 130, 130, "#2B2634", "#5A5278", "#8ECAE6") + stack(1006, 250, 130, 110, "#2B2634", "#5A5278", "#8ECAE6") + stack(1006, 360, 130, 130, "#2B2634", "#5A5278", "#F7A8D3")}
    ${boards(u, "#2C2344", "#241A3C", "#CD499D")}<g class="drift" fill="#fff"><ellipse cx="180" cy="600" rx="260" ry="30" opacity=".22"/><ellipse cx="960" cy="604" rx="300" ry="32" opacity=".24"/><ellipse cx="580" cy="620" rx="340" ry="24" opacity=".18"/></g>`; }
};
const svg = kind => { const u = "bp" + (++uid); return `<svg class="sc place" data-kind="${kind}" viewBox="0 0 1200 675" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${P[kind](u)}<rect class="dim" width="1200" height="675" fill="#140F2E"/><rect class="wash" width="1200" height="675" fill="#FFE9A8"/></svg>`; };

const css = `.fw>svg.place{opacity:0;transition:opacity .6s}.fw>svg.place.on{opacity:1}
.place .drift{animation:bpd 16s ease-in-out infinite alternate}@keyframes bpd{to{transform:translateX(46px)}}
.place .shine{animation:bpd 9s ease-in-out infinite alternate}
.place .sway{animation:bps 5.2s ease-in-out infinite alternate}.place .s1{animation-duration:6.4s;animation-delay:-2s}.place .s2{animation-duration:4.6s;animation-delay:-3s}@keyframes bps{from{transform:rotate(-1.6deg)}to{transform:rotate(1.8deg)}}
.place .cog{animation:bpc 40s linear infinite}.place .cog.back{animation-direction:reverse;animation-duration:28s}@keyframes bpc{to{transform:rotate(360deg)}}
.place .tock{animation:bpt 24s linear infinite}@keyframes bpt{${Array.from({ length: 12 }, (_, i) => `${(i * 100 / 12).toFixed(2)}%,${((i + .86) * 100 / 12).toFixed(2)}%{transform:rotate(${i * 30}deg)}${((i + .96) * 100 / 12).toFixed(2)}%{transform:rotate(${i * 30 + 33}deg)}`).join("")}100%{transform:rotate(360deg)}}
.place .sail{animation:bpl 5s ease-in-out infinite alternate}@keyframes bpl{to{transform:scale(1.018,.985)}}
.place .bub{transform-box:fill-box;transform-origin:50% 100%;animation:bpb 4.5s var(--d) ease-in infinite}@keyframes bpb{0%{transform:scale(.1);opacity:0}25%{opacity:1}80%{transform:scale(1) translateY(-14px);opacity:1}90%,100%{transform:scale(1.3) translateY(-18px);opacity:0}}
.place .dim{opacity:0;transition:opacity .8s}.fw.fight .place .dim{opacity:calc(.3 - var(--lift)*.06)}
.bpfx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible}
@media(prefers-reduced-motion:reduce){.fw>svg.place{transition:none}}`;
const RM = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- what each boss sends along the ground. (x, y) = where it is, t = seconds since it left, d = which way it goes (-1 = left) ---------- */
const FX = {
  amp: (x, y, t, d) => [0, 1, 2].map(i => { const h = 58 + i * 16, X = x - d * i * 44; return `<path d="M${X} ${y - h * 1.7}Q${X + d * h * .9} ${y - h * .85} ${X} ${y}" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${X} ${y - h * 1.7}Q${X + d * h * .9} ${y - h * .85} ${X} ${y}" fill="none" stroke="${["#FFE28A", "#FEAA00", "#F08A4A"][i]}" stroke-width="12" stroke-linecap="round"/>`; }).join(""),
  cables: (x, y, t, d, x0) => { let p = `M${x0} ${y - 60}`; const n = 16; for(let i = 1; i <= n; i++){ const u = i / n, X = x0 + (x - x0) * u; p += `L${f0(X)} ${f0(y - 24 - 60 * (1 - u) * (1 - u) - 24 * Math.sin(u * 15 - t * 13) * Math.min(1, u * 4))}`; } const a = d < 0 ? 180 : 0;
    return `<g stroke-linejoin="round">${wire(p, "#CD499D", 14)}</g><g transform="translate(${x} ${y - 24}) rotate(${a})"><rect x="-6" y="-17" width="52" height="34" rx="8" fill="#FFB805" ${o(6)}/><rect x="46" y="-8" width="34" height="16" rx="4" fill="#D9DDE0" ${o(5)}/><circle cx="84" r="10" fill="#D9DDE0" ${o(5)}/><circle cx="18" cy="-9" r="7" fill="#fff" ${o(3)}/><circle cx="20" cy="-9" r="3" fill="${INK}"/></g>`; },
  metronome: (x, y, t, d) => [[0, 48, "#E3A53C", "#A86E22"], [118, 33, "#B9654A", "#8A4432"]].map(([b, r, c, e]) => `<g transform="translate(${x - d * b} ${y - r}) rotate(${f0(d * t * 380 * 48 / r)})">${each(9, i => `<rect x="${-r * .17}" y="${-r * 1.2}" width="${r * .34}" height="${r * .5}" rx="4" fill="${c}" ${o(5)} transform="rotate(${i * 40})"/>`)}<circle r="${r}" fill="${c}" ${o(5)}/><circle r="${r * .5}" fill="${e}" ${o(4)}/><circle r="${r * .18}" fill="#FBF7EF"/></g>`).join(""),
  kit: (x, y, t, d) => { const w = Math.cos(t * 17), k = .2 + .08 * w; return `<path d="M${x - d * 100} ${y - 58}h${-d * 70}M${x - d * 96} ${y - 34}h${-d * 104}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><g transform="translate(${x} ${y - 46}) rotate(${f0(d * -7 + w * 5)})"><ellipse rx="86" ry="${f0(86 * k)}" fill="#F2C14E" ${o(6)}/><ellipse rx="58" ry="${f0(58 * k)}" fill="none" stroke="#B8761C" stroke-width="4"/><ellipse cy="-5" rx="22" ry="11" fill="#FFE9A8" ${o(5)}/></g>`; },
  stompbox: (x, y, t, d) => [["#4FB86A", 0], ["#CD499D", 104], ["#FEAA00", 204]].map(([c, b], j) => { const X = x - d * b, r = 34 - j * 3, Y = y - r - Math.abs(Math.sin(t * 7 + j)) * 34; return `<g transform="translate(${f0(X)} ${f0(Y)}) rotate(${f0(d * t * 300)})"><path d="${each(20, i => { const a = i * Math.PI / 10, q = i % 2 ? r * .82 : r * 1.16; return `${i ? "L" : "M"}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; })}z" fill="${c}" ${o(5)}/><circle cx="-9" cy="-4" r="7" fill="#fff" ${o(3)}/><circle cx="9" cy="-4" r="7" fill="#fff" ${o(3)}/><circle cx="-8" cy="-3" r="3" fill="${INK}"/><circle cx="10" cy="-3" r="3" fill="${INK}"/></g>`; }).join(""),
  sournote: (x, y, t, d) => `${[60, 104, 140].map((b, i) => `<circle cx="${x - d * b}" cy="${y - 20 - i * 16}" r="${11 - i * 2}" fill="#D7EC62" ${o(4)}/>`).join("")}<g transform="translate(${x} ${y - 50}) rotate(${f0(d * t * 330)})"><circle r="50" fill="#F2D92E" ${o(6)}/><circle r="41" fill="#FFFBD0"/>${each(8, i => `<path d="M0-6L-12-32Q0-40 12-32z" fill="#F7E64A" stroke="#D9B818" stroke-width="3" stroke-linejoin="round" transform="rotate(${i * 45})"/>`)}</g>`,
  mic: (x, y, t, d) => [0, 1].map(i => { const X = x - d * i * 66, w = Math.sin(t * 24 + i) * 6; let p = `M${X} ${y}`; for(let k = 1; k <= 6; k++) p += `L${f0(X + d * (k % 2 ? 26 + w : -6 - w))} ${y - k * 21}`; return `<path d="${p}" fill="none" stroke="${INK}" stroke-width="23" stroke-linejoin="round" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${i ? "#8ECAE6" : "#FF7A6A"}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>`; }).join(""),
  smoke: (x, y, t, d) => { const B = [[0, 40, 40], [52, 50, 46], [112, 38, 36], [26, 84, 30], [84, 90, 28], [160, 26, 24]], q = (a, b) => 5 * Math.sin(t * 9 + a * b); return B.map(([b, h, r], i) => `<circle cx="${f0(x - d * b)}" cy="${f0(y - h + q(i, 2))}" r="${r + 5}" fill="${INK}"/>`).join("") + B.map(([b, h, r], i) => `<circle cx="${f0(x - d * b)}" cy="${f0(y - h + q(i, 2))}" r="${r}" fill="${i % 2 ? "#E3D3F2" : "#F6EEFB"}"/>`).join("") + `<path d="M${x - d * 2} ${y - 56}l${d * 20} 9M${x - d * 58} ${y - 47}l${-d * 20}-9" ${o(7)}/><circle cx="${x + d * 6}" cy="${y - 38}" r="6" fill="${INK}"/><circle cx="${x - d * 52}" cy="${y - 38}" r="6" fill="${INK}"/><path d="M${x - d * 40} ${y - 18}q${d * 18} 12 ${d * 36} 0" fill="none" ${o(6)}/>`; }
};
let styled = false;
function on(el){
  if(!styled){ styled = true; const s = document.createElement("style"); s.textContent = css; document.head.append(s); }
  let now = null, busy = 0;
  const api = {
    get kind(){ return now; },
    go(kind){
      if(kind && !P[kind]) kind = null; if(kind === now) return api; now = kind;
      el.querySelectorAll(":scope>svg.place").forEach(s => { s.classList.remove("on"); setTimeout(() => s.remove(), 650); });
      if(kind){ const first = [...el.querySelectorAll(":scope>svg.sc")].pop(), t = document.createElement("template"); t.innerHTML = svg(kind); const s = t.content.firstChild;
        if(first){ s.setAttribute("preserveAspectRatio", first.getAttribute("preserveAspectRatio")); first.after(s); } else el.prepend(s);
        s.getBoundingClientRect(); s.classList.add("on"); }
      return api; },
    fight(v){ el.classList.toggle("fight", !!v); return api; },
    lunge(bossEl, d = -1){ const s = bossEl && bossEl.querySelector("svg"); if(!s || RM.matches || !s.animate) return; s.style.transformOrigin = "50% 93%";
      s.animate([{ transform: "none", easing: "cubic-bezier(.3,0,.4,1)" }, { transform: `translateX(${-d * 6}%) rotate(${-d * 5}deg) scale(1.05,.91)`, offset: .34, easing: "ease-in" }, { transform: `translateX(${-d * 7}%) rotate(${-d * 6}deg) scale(1.06,.9)`, offset: .42, easing: "cubic-bezier(.5,0,.3,1)" }, { transform: `translateX(${d * 11}%) rotate(${d * 9}deg) scale(.96,1.07)`, offset: .56, easing: "cubic-bezier(.3,0,.4,1)" }, { transform: `translateX(${d * 3}%) rotate(${-d * 2}deg) scale(1.02,.98)`, offset: .78 }, { transform: "none" }], { duration: 1050 }); },
    attack(a){                                                       // -> how long it takes in ms (0 = not now)
      const draw = FX[a.kind], b = a.boss && a.boss.getBoundingClientRect(), p = a.player && a.player.getBoundingClientRect(); if(!draw || RM.matches || !b || !b.width || !p || !p.width || performance.now() < busy) return 0;
      const base = [...el.querySelectorAll(":scope>svg.sc")].pop(), fx = document.createElementNS("http://www.w3.org/2000/svg", "svg"); fx.setAttribute("class", "bpfx"); fx.setAttribute("viewBox", "0 0 1200 675"); fx.setAttribute("preserveAspectRatio", base ? base.getAttribute("preserveAspectRatio") : "xMidYMax slice"); el.append(fx);
      const m = fx.getScreenCTM().inverse(), X = v => v * m.a + m.e, Y = v => v * m.d + m.f, bx = X(b.left + b.width / 2), px = X(p.left + p.width / 2), gy = Y(p.bottom) - 22, d = px < bx ? -1 : 1, edge = d < 0 ? X(el.getBoundingClientRect().left) - 320 : X(el.getBoundingClientRect().right) + 320;
      const WAIT = .56, SPEED = 640, x0 = bx + d * 70, meet = WAIT + Math.abs(px - x0) / SPEED, end = WAIT + Math.abs(edge - x0) / SPEED; busy = performance.now() + end * 1000;
      api.lunge(a.boss, d); setTimeout(() => a.art && a.art.taunt && a.art.taunt(), WAIT * 1000 - 120);
      const ps = a.player.querySelector("svg"); if(ps && ps.animate){ ps.style.transformOrigin = "50% 93%"; const up = -Math.min(46, 100 * 150 * p.width / 280 / p.width);     // high enough to clear it
        ps.animate([{ transform: "none", easing: "ease-in-out" }, { transform: "scale(1.07,.87)", offset: .2, easing: "cubic-bezier(.2,.7,.4,1)" }, { transform: `translateY(${up}%) scale(.97,1.05)`, offset: .5, easing: "cubic-bezier(.6,0,.8,.4)" }, { transform: "translateY(0) scale(1.09,.86)", offset: .8, easing: "ease-out" }, { transform: "none" }], { duration: 960, delay: Math.max(0, meet * 1000 - 480) }); }
      if(a.me) setTimeout(() => { try { a.me.pose("star", 620); a.me.mood("streak", 1100); } catch(e){} }, Math.max(0, meet * 1000 - 330));
      const t0 = performance.now(), tick = () => { const t = (performance.now() - t0) / 1000; if(t >= end || !fx.isConnected){ fx.remove(); return; } if(t > WAIT){ const s = t - WAIT, x = x0 + d * SPEED * s; fx.innerHTML = `<g opacity="${Math.min(1, s * 9).toFixed(2)}">${draw(x, gy, s, d, x0)}</g>`; } requestAnimationFrame(tick); }; tick();
      return end * 1000; }
  };
  return api;
}
window.BossPlaces = { on, svg, kinds: Object.keys(P), FX };
})();
