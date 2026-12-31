/* A scene for the top of a small page, with the player's character standing in it (31 Dec 2026). Same drawing style as fma-world.js.
     const p = FMAPlace($("place"), "lab")       lab | neck (a guitar neck for a road) | keys (the same road, a keyboard) | camp
     p.tone("#4FA04A")                           lab only: the colour of the light
   Looks and sizes: fma-place.css. */
(function(){
const INK = "#26211f", o = (w = 4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
let uid = 0, seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, f = n => (+n).toFixed(1), each = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join("");
const box = (x, y, w, h, c, r = 5, s = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${o(s)}/>`;
const grad = (id, st) => `<linearGradient id="${id}" x2="0" y2="1">${st.map(([p, c]) => `<stop offset="${p}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const glow = (id, c, a) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const note = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="10" ry="7.500" transform="rotate(-20)" fill="${c}" ${o(3.5)}/><path d="M9-3V-34q12 4 12 17" fill="none" ${o(4)}/></g>`;

const S = {
  lab(u){ seed = 23;
    const flask = (x, y, c, k) => `<path d="M${x - 12} ${y - 104}v40l-38 52q-8 12 6 12h88q14 0 6-12l-38-52v-40z" fill="#EAF6FA" ${o(5)}/><path d="M${x - 31} ${y - 38}h62l19 26q5 8-4 8h-92q-9 0-4-8z" fill="${c}"/><path d="M${x - 18} ${y - 104}h36" ${o(8)}/><path d="M${x - 30} ${y - 24}l10-14" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><g class="bub" style="--d:${-k * 1.7}s">${note(x - 4, y - 112, c, .9)}</g>`;
    const tube = (x, c, h) => `<rect x="${x}" y="300" width="20" height="66" rx="10" fill="#EAF6FA" ${o(4)}/><rect x="${x + 4}" y="${362 - h}" width="12" height="${h}" rx="6" fill="${c}"/>`;
    let w = "M-140 0"; for(let i = 0; i < 14; i++) w += `q15-${i % 2 ? 26 : 62} 30 0t30 0`;
    return `<defs>${grad(u + "w", [[0, "#23384A"], [1, "#3A5C70"]])}${glow(u + "l", "#FFF3C9", .5)}<clipPath id="${u}s"><rect x="176" y="136" width="236" height="138" rx="12"/></clipPath></defs>
    <rect width="1200" height="500" fill="url(#${u}w)"/><rect class="tone" width="1200" height="400" fill="#4FA59F" opacity=".34"/>
    <g stroke="#fff" stroke-opacity=".07" stroke-width="3">${each(8, i => `<path d="M0 ${40 + i * 48}H1200"/>`)}${each(24, i => `<path d="M${i * 52} 0V400"/>`)}</g><ellipse cx="600" cy="250" rx="330" ry="260" fill="url(#${u}l)"/>
    <path d="M-10 92H150V60M412 200H474V70M1210 128H1010V60" fill="none" stroke="${INK}" stroke-width="20" stroke-linejoin="round"/><path d="M-10 92H150V56M412 200H474V56M1210 128H1010V56" fill="none" stroke="#B9654A" stroke-width="11" stroke-linejoin="round"/>
    ${box(150, 112, 288, 186, "#4A4450", 18, 5)}<rect x="176" y="136" width="236" height="138" rx="12" fill="#12302E" ${o(4)}/><g clip-path="url(#${u}s)"><path d="M176 205H412M235 136V274M294 136V274M353 136V274" stroke="#2F6B5F" stroke-width="3"/><g transform="translate(240 206)"><path class="wave" d="${w}" fill="none" stroke="#8DF0B0" stroke-width="7" stroke-linecap="round"/></g></g>${each(3, i => `<circle cx="${196 + i * 22}" cy="286" r="5.500" fill="${["#E8433F", "#FEAA00", "#4FB86A"][i]}" ${o(2.5)}/>`)}
    <path d="M-10 400H1210V510H-10z" fill="#D9CDB9"/><g fill="#BFAF97">${each(3, r => each(14, i => (i + r) % 2 ? `<path d="M${f(600 + (i - 7) * (90 + r * 26))} ${400 + r * 34}h${90 + r * 26}l${f((i - 6) * 26)} 34h-${116 + r * 26}z"/>` : ""))}</g><path d="M-10 400H1210" ${o(5)}/>
    ${box(40, 366, 380, 22, "#C98B4E")}<path d="M74 388V452M386 388V452" ${o(16)}/><path d="M74 388V450M386 388V450" stroke="#8F5B2C" stroke-width="8"/>${tube(88, "#CD499D", 44) + tube(120, "#FEAA00", 28) + tube(152, "#8ECAE6", 52)}<path d="M80 330h100" ${o(6)}/>
    ${box(230, 306, 156, 60, "#8ECAE6", 8)}${each(4, i => `<circle cx="${256 + i * 34}" cy="326" r="9" fill="#FBF7EF" ${o(3)}/><path d="M${256 + i * 34} 326l${[5, -5, 0, 6][i]} -${[6, 6, 8, 4][i]}" ${o(3)}/>`)}<path d="M250 350h112" ${o(4)}/>
    ${box(770, 366, 400, 22, "#C98B4E")}<path d="M806 388V452M1134 388V452" ${o(16)}/><path d="M806 388V450M1134 388V450" stroke="#8F5B2C" stroke-width="8"/>${flask(846, 366, "#CD499D", 0)}${flask(966, 366, "#4FB86A", 1)}${flask(1086, 366, "#FEAA00", 2)}
    ${box(1010, 160, 200, 14, "#C98B4E", 3)}${each(3, i => box(1030 + i * 50, 112 - i % 2 * 12, 34, 46 + i % 2 * 12, ["#E8623E", "#8ECAE6", "#A070E8"][i], 7))}`; },

  road(u, keys){ seed = 61;
    const T = 206, X = (k, y) => 600 + k * (34 + (y - T) * .92), wood = keys ? "#FBF7EF" : "#7A4B2C";
    const pick = (x, y, s, c, d, k) => `<g class="${k ? "sway" : ""}"><path d="M${x} ${y}v-${50 * s}" ${o(15 * s)}/><path d="M${x} ${y}v-${50 * s}" stroke="#8F5B2C" stroke-width="${8 * s}"/><g transform="translate(${x} ${y - 44 * s}) scale(${s})"><path d="M0 0C-22-14-58-62-52-88Q-44-108 0-108T52-88C58-62 22-14 0 0z" fill="${c}" ${o(5)}/><path d="M-34-84q8-10 26-11" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/><path d="M8-16q24-26 28-54" stroke="${d}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/></g></g>`;
    const sign = (x, y, s, t, c, r) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-64" ${o(14)}/><path d="M0 0V-64" stroke="#8F5B2C" stroke-width="7"/><g transform="translate(0 -88) rotate(${r})"><circle r="33" fill="${c}" ${o(5)}/><text y="13" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="37" fill="${INK}">${t}</text></g></g>`;
    const fy = i => T + 294 * Math.pow(i / 9, 1.75) + 6;
    const bed = keys ? `<path d="M${f(X(-1, T))} ${T}H${f(X(1, T))}L${f(X(1, 520))} 520H${f(X(-1, 520))}z" fill="${wood}" ${o(6)}/>${each(6, i => { const k = -1 + (i + 1) * 2 / 7; return `<path d="M${f(X(k, T))} ${T}L${f(X(k, 520))} 520" ${o(4)}/>`; })}${[1, 2, 4, 5, 6].map(i => { const k = -1 + i * 2 / 7, h = 388; return `<path d="M${f(X(k - .085, T))} ${T}H${f(X(k + .085, T))}L${f(X(k + .085, h))} ${h}H${f(X(k - .085, h))}z" fill="#3A3440" ${o(4)}/>`; }).join("")}`
      : `<path d="M${f(X(-1, T))} ${T}H${f(X(1, T))}L${f(X(1, 520))} 520H${f(X(-1, 520))}z" fill="${wood}" ${o(6)}/><path d="M${f(X(-.93, T))} ${T}L${f(X(-.93, 520))} 520M${f(X(.93, T))} ${T}L${f(X(.93, 520))} 520" stroke="#F4E3C2" stroke-width="6"/>${each(9, i => `<path d="M${f(X(-.95, fy(i)))} ${f(fy(i))}H${f(X(.95, fy(i)))}" stroke="${INK}" stroke-width="${f(5 + i)}"/><path d="M${f(X(-.95, fy(i)))} ${f(fy(i) - 1)}H${f(X(.95, fy(i)))}" stroke="#E8DFC8" stroke-width="${f(1.5 + i * .55)}"/>`)}${[2, 4, 6].map(i => { const y = (fy(i) + fy(i + 1)) / 2; return `<ellipse cx="600" cy="${f(y)}" rx="${f(5 + i * 3)}" ry="${f(2 + i * 1.1)}" fill="#FBF7EF" ${o(2)}/>`; }).join("")}${each(6, i => { const k = -.78 + i * .312; return `<path d="M${f(X(k, T))} ${T}L${f(X(k, 520))} 520" stroke="${INK}" stroke-width="${f(6 - i * .4)}"/><path d="M${f(X(k, T))} ${T}L${f(X(k, 520))} 520" stroke="#E9EDF0" stroke-width="${f(3.2 - i * .3)}"/>`; })}`;
    const far = keys ? `<path d="M500 208V122Q600 84 700 122V208z" fill="#8F3B32" ${o(5)}/><path d="M520 206V136Q600 106 680 136V206z" fill="#B4553F"/><path d="M548 206v-44h104v44z" fill="#FBF7EF" ${o(4)}/><path d="M562 178h76M562 190h76" ${o(3)}/>`
      : `<path d="M572 208L548 150Q536 100 560 84Q574 78 584 92Q600 62 616 92Q626 78 640 84Q664 100 652 150L628 208z" fill="#C98B4E" ${o(5)}/>${[108, 134, 160].map(y => `<path d="M${y > 150 ? 550 : 545} ${y}h-22M${y > 150 ? 650 : 655} ${y}h22" ${o(6)}/><ellipse cx="516" cy="${y}" rx="10" ry="8" fill="#FBF7EF" ${o(4)}/><ellipse cx="684" cy="${y}" rx="10" ry="8" fill="#FBF7EF" ${o(4)}/><circle cx="566" cy="${y}" r="5" fill="#E9EDF0" ${o(3)}/><circle cx="634" cy="${y}" r="5" fill="#E9EDF0" ${o(3)}/>`).join("")}<path d="M570 206h60" stroke="#FBF7EF" stroke-width="9"/>`;
    return `<defs>${grad(u + "s", [[0, "#6FBCE0"], [1, "#FDF0CF"]])}${glow(u + "n", "#FFF6D2", .95)}${grad(u + "g", [[0, "#8CC46A"], [1, "#5FA552"]])}</defs>
    <rect width="1200" height="500" fill="url(#${u}s)"/><circle cx="880" cy="140" r="150" fill="url(#${u}n)"/><circle cx="880" cy="140" r="42" fill="#FFF3C4"/>
    <g class="drift" fill="#fff" opacity=".85"><path d="M150 116q34-36 78-14q30-34 72-6q46-4 48 24H140q-10-4 10-4z"/><path d="M960 70q24-26 56-10q28-24 58 0q34-2 34 20H948q-6-6 12-10z"/></g>
    <path d="M-10 250Q150 150 330 222T640 212T900 190T1210 236V510H-10z" fill="#A9D3A0"/>${far}<path d="M-10 262Q260 176 520 208Q600 200 680 208Q960 180 1210 270V510H-10z" fill="url(#${u}g)" ${o(5)}/>
    ${bed}${pick(330, 268, .72, "#4FB86A", "#2F7A52") + pick(866, 262, .72, "#FEAA00", "#C98A12") + pick(204, 322, 1.1, "#CD499D", "#8A2F69", 1) + pick(1010, 318, 1.1, "#4FB86A", "#2F7A52", 1) + pick(66, 420, 1.6, "#FEAA00", "#C98A12") + pick(1150, 416, 1.6, "#8ECAE6", "#4A8FB0")}
    ${sign(384, 330, .74, "E", "#FBF7EF", -5) + sign(806, 322, .74, "G", "#8ECAE6", 6) + sign(272, 440, 1.12, "A", "#FEAA00", -4) + sign(930, 440, 1.12, "C", "#F2A9D6", 5)}
    <g fill="none" stroke="#3F7F42" stroke-width="5" stroke-linecap="round">${each(16, i => { const s = i % 2 ? 1 : -1, y = 330 + rnd() * 150, x = 600 + s * (260 + (y - 300) + rnd() * 260); return `<path d="M${f(x)} ${f(y)}l6-13 6 13 6-10"/>`; })}</g>`; },
  neck(u){ return S.road(u, false); }, keys(u){ return S.road(u, true); },

  camp(u){ seed = 97;
    const pine = (x, y, s, c, k) => `<g class="${k ? "sway" : ""}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-30" ${o(18)}/><path d="M0 0V-30" stroke="#7A4B2C" stroke-width="10"/><path d="M0-250L44-176H24L66-104H36L84-24H-84L-36-104H-66L-24-176H-44z" fill="${c}" ${o(5)}/><path d="M6-226l18 34M10-154l24 38M12-84l34 44" stroke="#fff" stroke-opacity=".18" stroke-width="7" stroke-linecap="round"/></g></g>`;
    return `<defs>${grad(u + "s", [[0, "#1F2350"], [.55, "#5A3F86"], [1, "#E88B78"]])}${glow(u + "f", "#FFC35A", .85)}${glow(u + "m", "#FFF6D8", .5)}${grad(u + "g", [[0, "#3F6B52"], [1, "#2C5043"]])}</defs>
    <rect width="1200" height="500" fill="url(#${u}s)"/>${each(46, () => `<circle cx="${f(rnd() * 1200)}" cy="${f(rnd() * 230)}" r="${f(1.2 + rnd() * 2)}" fill="#fff" opacity=".85"/>`)}
    <circle cx="930" cy="110" r="110" fill="url(#${u}m)"/><path d="M944 72a40 40 0 1 0 26 58a34 34 0 0 1-26-58z" fill="#FFF3C4" ${o(4)}/>
    <path d="M-10 340L130 200L240 292L380 160L520 300L660 214L800 316L930 206L1060 300L1210 210V510H-10z" fill="#56407E"/><path d="M380 160l-34 32 22 8 16-14 20 18 14-8z M130 200l-26 26 18 6 12-10 16 12 10-6z M930 206l-28 24 20 6 12-10 16 12 12-6z" fill="#D9C7EC" opacity=".75"/>
    ${pine(430, 400, .8, "#2F6355") + pine(740, 398, .74, "#2F6355") + pine(500, 392, .56, "#28544E") + pine(676, 392, .6, "#28544E")}
    <path d="M-10 396Q300 372 600 388T1210 392V510H-10z" fill="url(#${u}g)" ${o(5)}/>${pine(64, 440, 1.25, "#3E7D5C", 1) + pine(1140, 440, 1.3, "#3E7D5C", 1)}
    <ellipse cx="850" cy="412" rx="260" ry="150" fill="url(#${u}f)"/>
    <path d="M160 440L276 250L416 440z" fill="#FEAA00" ${o(6)}/><path d="M276 250L416 440H470L326 262z" fill="#D98A12" ${o(6)}/><path d="M276 296L236 440H318z" fill="#4A2A4E" ${o(5)}/><path d="M276 296L262 440H236z" fill="#FFD27A" ${o(4)}/><path d="M276 250V232M160 440l-22 12M470 440l20 10" ${o(6)}/><path d="M276 232l34 10-34 12z" fill="#CD499D" ${o(4)}/>
    <g transform="translate(850 444)"><path d="M-62 2L58-18M62 2L-58-18" ${o(26)}/><path d="M-62 2L58-18M62 2L-58-18" stroke="#8F5B2C" stroke-width="16" stroke-linecap="round"/><g class="flame"><path d="M-40-14Q-56-62-22-92Q-20-70-8-66Q-14-114 20-138Q14-104 34-84Q58-56 40-14Q0 4-40-14z" fill="#F0703A" ${o(6)}/><path d="M-20-12Q-30-44-6-62Q-2-44 6-42Q8-66 18-74Q34-40 20-12Q0-2-20-12z" fill="#FFD766"/></g>${each(7, i => `<ellipse cx="${-72 + i * 24}" cy="${i % 2 ? 12 : 8}" rx="15" ry="11" fill="${i % 2 ? "#8A8594" : "#A9A4B2"}" ${o(4)}/>`)}</g>
    <g transform="translate(1012 440)"><path d="M-56-22H52a18 18 0 0 1 0 36H-56z" fill="#8F5B2C" ${o(5)}/><ellipse cx="-56" cy="-4" rx="13" ry="18" fill="#E3B27A" ${o(5)}/><ellipse cx="-56" cy="-4" rx="5" ry="8" fill="none" stroke="#A8723C" stroke-width="3"/><path d="M-20 6h50" stroke="#6D4321" stroke-width="4" stroke-linecap="round"/></g>`; }
};
window.FMAPlace = function(el, kind){
  const u = "fp" + (++uid); el.querySelectorAll("svg.sc").forEach(s => s.remove());
  el.insertAdjacentHTML("afterbegin", `<svg class="sc" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${S[kind](u)}</svg>`);
  if(window.IntersectionObserver) new IntersectionObserver(e => el.classList.toggle("off", !e[e.length - 1].isIntersecting)).observe(el);
  return { tone(c){ const t = el.querySelector(".tone"); if(t) t.setAttribute("fill", c); } };
};
})();
