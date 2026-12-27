/* The world the characters live in (24 Dec 2026): flat shapes, ink outlines, dusk skies and soft light, drawn as SVG like the
   characters and the bosses. Every game's scenery comes from here, so it all looks like one place.

   const st = FMAWorld.stage(el, { name, pieces: [1, 2], sky: "dusk" })   the player's own stage. One piece per boss, in the
        st.pieces([1, 2, 3])   show these pieces (a new one drops in)      order of FMAWorld.PIECES
        st.sky("day" | "dusk" | "night")
        st.lift(0..4)          the lights lift as a streak grows, and settle again. They never flash.
   FMAWorld.garage(el, { n, matesHTML })  .set(n)  0-5: what's in the room, and how far the door is up
   FMAWorld.pond(el, { n })               .set(n)  0-5: how awake the pond is
   FMAWorld.bedroom(el)
   FMAWorld.snare(i, hoop, head)  -> svg text    SNARES[i], hoop 0 plain 1 chrome 2 gold, HEADS[head]
   FMAWorld.neck((note, fret, string) => bool) -> svg text    a neck with those notes lit (string 0 = the thinnest)

   Calm rules: at most three slow movements at once, nothing flashes, everything holds still off screen and when the device
   asks for less movement, and anything to read sits on a solid card in front, never straight on the scene.
   The scene fills its element: give the element a size and position:relative. */
(function(){
const INK = "#26211f", o = (w = 4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let uid = 0;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const box = (x, y, w, h, f, r = 4, s = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o(s)}/>`;
const grad = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([p, c, a]) => `<stop offset="${p}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ""}/>`).join("")}</linearGradient>`;
const glow = (id, c, a = .8) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const piece = (n, s) => `<g class="pc" data-n="${n}">${s}</g>`;

function skyline(base, col, lit, minH, maxH, wMin, wMax, win){
  let s = "", x = -20;
  while(x < 1220){
    const w = wMin + rnd() * (wMax - wMin), h = minH + rnd() * (maxH - minH);
    s += `<rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${w.toFixed(0)}" height="${(h + 60).toFixed(0)}" fill="${col}"/>`;
    if(rnd() < .4) s += `<path d="M${x.toFixed(0)} ${(base - h).toFixed(0)}l${(w / 2).toFixed(0)} -26l${(w / 2).toFixed(0)} 26z" fill="${col}"/>`;
    for(let c = 0; c < Math.floor(w / 34); c++) for(let r = 0; r < Math.floor(h / 40); r++) if(rnd() < win) s += `<rect x="${(x + 12 + c * 34).toFixed(0)}" y="${(base - h + 16 + r * 36).toFixed(0)}" width="13" height="16" fill="${lit}"/>`;
    x += w + rnd() * 14;
  }
  return s;
}

/* A drum kit seen from the front, 260 wide, standing on y = 0 */
const kit = (x, y, k = 1, shell = "#CD499D") => `<g transform="translate(${x} ${y}) scale(${k})">
  <path d="M-112-118L-96 0M112-118L96 0" ${o(5)} fill="none"/>
  <ellipse cx="-112" cy="-122" rx="50" ry="13" fill="#F2C14E" ${o()} transform="rotate(-9 -112 -122)"/><ellipse cx="112" cy="-126" rx="54" ry="14" fill="#F2C14E" ${o()} transform="rotate(10 112 -126)"/>
  <path d="M-58-122v42a34 12 0 0 0 58 0v-42z" fill="${shell}" ${o()}/><ellipse cx="-29" cy="-122" rx="30" ry="11" fill="#fff" ${o()}/>
  <path d="M4-122v42a34 12 0 0 0 58 0v-42z" fill="${shell}" ${o()}/><ellipse cx="33" cy="-122" rx="30" ry="11" fill="#fff" ${o()}/>
  <path d="M-108-62v34a30 10 0 0 0 54 0v-34z" fill="${shell}" ${o()}/><ellipse cx="-81" cy="-62" rx="28" ry="10" fill="#fff" ${o()}/>
  <path d="M56-66v44a32 11 0 0 0 60 0v-44z" fill="${shell}" ${o()}/><ellipse cx="86" cy="-66" rx="31" ry="11" fill="#fff" ${o()}/>
  <circle cy="-48" r="52" fill="${shell}" ${o(5)}/><circle cy="-48" r="41" fill="#FBF7EF" ${o(3)}/><path d="M-12-66l26 6-13 12 13 12-26 6 9-18z" fill="${INK}"/></g>`;
const amp = (x, y, w, h, light = "#FF5A4A") => { let s = box(x, y, w, h, "#3F3737", 8, 5) + box(x + 9, y + h * .3, w - 18, h * .62, "#6B5F56", 5, 3);
  for(let i = 1; i < 7; i++) s += `<path d="M${x + 12} ${y + h * .3 + i * h * .088}H${x + w - 12}" stroke="#4B423C" stroke-width="2.5"/>`;
  for(let i = 0; i < 4; i++) s += `<circle cx="${x + 20 + i * 16}" cy="${y + h * .16}" r="5" fill="#FBF7EF" ${o(2)}/>`;
  return s + `<circle cx="${x + w - 18}" cy="${y + h * .16}" r="5" fill="${light}" ${o(2)}/>`; };
const speaker = (x, y, w, h) => box(x, y, w, h, "#2F2A2E", 6, 5) + `<circle cx="${x + w / 2}" cy="${y + h * .25}" r="${w * .22}" fill="#5A504F" ${o(3)}/><circle cx="${x + w / 2}" cy="${y + h * .66}" r="${w * .34}" fill="#5A504F" ${o(3)}/><circle cx="${x + w / 2}" cy="${y + h * .66}" r="${w * .13}" fill="#8b7f7b"/>`;

/* ---------- Direction A: your own stage. Eight pieces drop in, one per boss. ---------- */
const sceneYard = (opt = {}) => {
  const u = "y" + (++uid); seed = 23;
  const beams = [[250, 330], [470, 500], [730, 700], [950, 870]].map(([x, tx], i) => `<path class="beam b${i}" d="M${x - 14} 92L${tx - 120} 500H${tx + 120}L${x + 14} 92z" fill="url(#${u}bm)"/>`).join("");
  let heads = ""; for(let i = 0; i < 26; i++){ const x = i * 48 - 6 + rnd() * 18, y = 652 + rnd() * 16, r = 24 + rnd() * 9; heads += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}"/>`; if(i % 4 === 1) heads += `<path d="M${x.toFixed(0)} ${(y - 8).toFixed(0)}q-30-34-22-74" fill="none" stroke="#1D1626" stroke-width="13" stroke-linecap="round"/>`; }
  let bulbs = ""; for(let i = 0; i < 15; i++) bulbs += `<circle cx="${424 + i * 25}" cy="${i % 2 ? 114 : 116}" r="5" fill="#FFF3C4"/><circle cx="${424 + i * 25}" cy="186" r="5" fill="#FFF3C4"/>`;
  let planks = ""; for(let i = 1; i < 14; i++) planks += `<path d="M${200 + i * 57.5} 470L${60 + i * 77} 588" stroke="#8A5A33" stroke-width="3"/>`;
  return `<svg class="sc yard" viewBox="0 0 1200 675" preserveAspectRatio="${opt.fit || "xMidYMax slice"}" aria-hidden="true"><defs>
   ${grad(u + "d", [[0, "#6FB7DE"], [.6, "#BFE3EF"], [1, "#FBE6BE"]])}${grad(u + "s", [[0, "#3A2458"], [.45, "#8A4272"], [.78, "#E8775C"], [1, "#FFC27C"]])}${grad(u + "n", [[0, "#14142F"], [.55, "#382459"], [1, "#8B3F73"]])}
   ${glow(u + "sun", "#FFF1C9", .95)}${glow(u + "pool", "#FFE9A8", .5)}${grad(u + "bm", [[0, "#FFF3C4", .55], [1, "#FFF3C4", 0]])}${grad(u + "fl", [[0, "#9C6638"], [1, "#C78A4E"]])}</defs>
   <rect width="1200" height="675" fill="url(#${u}d)"/><rect class="sky dusk" width="1200" height="675" fill="url(#${u}s)"/>
   <g class="sky night"><rect width="1200" height="675" fill="url(#${u}n)"/>${Array.from({ length: 34 }, () => `<circle cx="${(rnd() * 1200).toFixed(0)}" cy="${(rnd() * 260).toFixed(0)}" r="${(1 + rnd() * 1.8).toFixed(1)}" fill="#fff"/>`).join("")}</g>
   <g class="sunset"><circle cx="905" cy="350" r="190" fill="url(#${u}sun)"/><circle cx="905" cy="350" r="58" fill="#FFF0C4"/></g>
   <g class="far">${skyline(470, "#8E527A", "#FFCF8A", 60, 200, 60, 150, .1)}</g><g class="mid">${skyline(490, "#5C2C4A", "#FFB36B", 40, 130, 110, 220, .34)}</g>
   <rect y="488" width="1200" height="190" fill="#3B3240"/>
   ${piece(5, `<path d="M212 112H988V404q-97 14-194 0t-194 0t-194 0t-194 0z" fill="#2C6E8F" ${o(5)}/><g fill="#8ECAE6">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, b = a + .2; return `<path d="M600 270L${(600 + 420 * Math.cos(a)).toFixed(0)} ${(270 + 420 * Math.sin(a)).toFixed(0)}L${(600 + 420 * Math.cos(b)).toFixed(0)} ${(270 + 420 * Math.sin(b)).toFixed(0)}z" clip-path="url(#${u}cl)"/>`; }).join("")}</g><clipPath id="${u}cl"><path d="M216 116H984V400H216z"/></clipPath><path d="M640 150L520 292h66l-28 106 122-146h-68z" fill="#CD499D" ${o(6)}/><path d="M212 112H988" ${o(9)}/>`)}
   <path d="M200 468H1000L1140 590H60z" fill="url(#${u}fl)" ${o(5)}/>${planks}<path d="M60 590H1140V642H60z" fill="#6E4426" ${o(5)}/><path d="M60 606H1140" stroke="#54321B" stroke-width="3"/>
   ${piece(4, `<path d="M424 452H776L800 482H400z" fill="#5A4A58" ${o(5)}/><path d="M400 482H800V506H400z" fill="#43363F" ${o(5)}/>${kit(600, 474, 1.12)}`)}
   ${piece(1, amp(196, 316, 128, 74) + amp(196, 390, 128, 96) + amp(330, 372, 100, 112))}
   ${piece(7, speaker(14, 300, 104, 150) + speaker(14, 450, 104, 168) + speaker(1082, 300, 104, 150) + speaker(1082, 450, 104, 168) + `<path d="M516 584V436M492 586h48" ${o(7)} fill="none"/><path d="M516 440l34-22" ${o(6)}/><rect x="543" y="396" width="20" height="34" rx="10" fill="#5A504F" ${o(3)} transform="rotate(48 553 413)"/>`)}
   ${piece(3, `<path d="M76 588V74M112 588V74M1088 588V74M1124 588V74" stroke="${INK}" stroke-width="7"/><path d="${Array.from({ length: 12 }, (_, i) => `M76 ${74 + i * 42}l36 42M1088 ${74 + i * 42}l36 42`).join("")}" stroke="${INK}" stroke-width="4"/><rect x="60" y="54" width="1080" height="28" fill="#4A4450" ${o(5)}/><path d="${Array.from({ length: 26 }, (_, i) => `M${66 + i * 41} 80l20-24l20 24`).join("")}" stroke="${INK}" stroke-width="3" fill="none"/>${beams}${[250, 470, 730, 950].map((x, i) => `<path d="M${x - 22} 78h44l8 34h-60z" fill="#3F3737" ${o(4)}/><ellipse cx="${x}" cy="113" rx="29" ry="8" fill="${["#FFF3C4", "#F7A8D3", "#A9DDF3", "#FFF3C4"][i]}" ${o(3)}/>`).join("")}<ellipse cx="600" cy="540" rx="430" ry="46" fill="url(#${u}pool)"/>`)}
   ${piece(2, `<g fill="none" stroke-linecap="round"><path d="M320 484C250 540 420 560 380 582S230 566 214 588" stroke="${INK}" stroke-width="11"/><path d="M320 484C250 540 420 560 380 582S230 566 214 588" stroke="#CD499D" stroke-width="6"/><path d="M430 480C520 500 420 540 540 548S700 520 730 566" stroke="${INK}" stroke-width="11"/><path d="M430 480C520 500 420 540 540 548S700 520 730 566" stroke="#8ECAE6" stroke-width="6"/></g>${[["#E8623E", 420], ["#4FA59F", 474]].map(([c, x]) => box(x, 556, 44, 26, c, 5, 4) + `<circle cx="${x + 12}" cy="565" r="4" fill="#fff"/><circle cx="${x + 30}" cy="565" r="4" fill="#fff"/><rect x="${x + 15}" y="572" width="14" height="6" rx="3" fill="${INK}"/>`).join("")}`)}
   ${piece(8, `<g class="smoke"><ellipse cx="240" cy="572" rx="230" ry="26" fill="#fff" opacity=".28"/><ellipse cx="900" cy="578" rx="270" ry="28" fill="#fff" opacity=".28"/><ellipse cx="590" cy="592" rx="300" ry="20" fill="#fff" opacity=".22"/></g><rect x="400" y="102" width="400" height="98" rx="16" fill="#2A1630" ${o(5)}/>${bulbs}<text x="600" y="169" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="46" fill="#FFF3C4">${esc(opt.name || "FMA").toUpperCase()}</text>`)}
   ${piece(6, `<g class="crowd" fill="#1D1626">${heads}<rect y="664" width="1200" height="20"/></g>`)}</svg>`;
};

/* ---------- The garage: Rudiment Rush. The door lifts a little with every badge. ---------- */
const sceneGarage = () => { const u = "g" + (++uid); seed = 91;
  const street = `<rect x="330" y="96" width="540" height="334" fill="url(#${u}s)"/><circle cx="730" cy="240" r="110" fill="url(#${u}sun)"/><circle cx="730" cy="240" r="34" fill="#FFF0C4"/><g transform="translate(0 -80)">${skyline(470, "#8E527A", "#FFCF8A", 40, 110, 60, 120, .2)}</g><rect x="330" y="372" width="540" height="60" fill="#6E5A6E"/>`;
  let bricks = ""; for(let r = 0; r < 26; r++) for(let c = 0; c < 26; c++) if(rnd() < .22) bricks += `<rect x="${c * 48 + (r % 2 ? 24 : 0) - 24}" y="${r * 20}" width="44" height="16" rx="2" fill="${rnd() < .5 ? "#B8644F" : "#93452F"}" opacity=".6"/>`;
  return `<svg class="sc garage" viewBox="0 60 1200 675" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${grad(u + "s", [[0, "#5A3A78"], [.6, "#E8775C"], [1, "#FFC27C"]])}${glow(u + "sun", "#FFF1C9", .9)}${glow(u + "l", "#FFE9A8", .6)}<clipPath id="${u}c"><rect x="330" y="96" width="540" height="334"/></clipPath>${grad(u + "f", [[0, "#6B5A55"], [1, "#4A3E3D"]])}${grad(u + "hw", [[0, "#2F2833"], [1, "#463B4B"]])}</defs>
   <rect width="1200" height="675" fill="#A4523F"/>${bricks}<rect y="430" width="1200" height="310" fill="url(#${u}f)"/><path d="M0 430H1200" ${o(5)}/>
   <g clip-path="url(#${u}c)">${street}<g class="matesbox"></g><g class="door">${[0, 1, 2, 3, 4].map(i => `<rect x="330" y="${96 + i * 67}" width="540" height="67" fill="#D8CDBA" stroke="#A79A85" stroke-width="4"/><path d="M340 ${114 + i * 67}H860" stroke="#EFE7D8" stroke-width="5"/>`).join("")}<rect x="560" y="402" width="80" height="12" rx="6" fill="${INK}"/></g></g>
   <path d="M330 430V96H870V430" fill="none" ${o(12)}/><rect x="306" y="70" width="588" height="34" rx="6" fill="#7A3A30" ${o(5)}/>
   ${piece(1, `<path d="M190 0V92" ${o(5)}/><path d="M150 128q0-40 40-40t40 40z" fill="#CD499D" ${o(4)}/><circle cx="190" cy="132" r="13" fill="#FFF3C4" ${o(3)}/><ellipse cx="190" cy="250" rx="210" ry="190" fill="url(#${u}l)"/>`)}
   ${piece(2, `<g transform="rotate(-3 170 270)">${box(96, 188, 132, 166, "#8ECAE6", 3, 4)}<path d="M178 208l-46 60h26l-12 50 54-66h-28z" fill="#CD499D" ${o(4)}/><path d="M116 336h92" stroke="${INK}" stroke-width="6"/></g><g transform="rotate(4 268 200)">${box(240, 150, 60, 78, "#FBF7EF", 3, 4)}<circle cx="270" cy="184" r="17" fill="#E8623E"/></g>`)}
   ${piece(3, `<path d="M300 116Q600 176 900 116" fill="none" stroke="${INK}" stroke-width="4"/>${Array.from({ length: 13 }, (_, i) => { const t = (i + .5) / 13, x = 300 + 600 * t, y = 116 + 120 * t * (1 - t); return `<circle cx="${x.toFixed(0)}" cy="${(y + 11).toFixed(0)}" r="9" fill="${["#FFF3C4", "#F7A8D3", "#A9DDF3"][i % 3]}" ${o(3)}/>`; }).join("")}`)}
   ${piece(4, amp(930, 300, 132, 140, "#7DFF9A") + `<g transform="translate(0 74)"><path d="M912 118h256" ${o(12)}/>${box(934, 58, 60, 54, "#E8623E", 3)}${box(1000, 74, 72, 38, "#4FA59F", 3)}<path d="M1094 112V62a22 10 0 0 1 44 0v50z" fill="#8ECAE6" ${o(4)}/></g>`)}
   <path d="M548 430H652L936 740H264z" fill="url(#${u}hw)" ${o(5)}/><path d="M600 430V740" stroke="#7B6C80" stroke-width="4"/><path d="M548 430L264 740M652 430L936 740" stroke="#FBF7EF" stroke-width="6"/></svg>`; };

/* ---------- Snares: one drawing, a small list of looks ---------- */
const SNARES = [
  { n: "Practice Pad", w: "Start", pad: 1 }, { n: "Garage Snare", w: "First badge", c: ["#F4EBD6", "#D9CBAA"] }, { n: "Cherry Red", w: "Garage gig", c: ["#E8433F", "#A32623"] },
  { n: "Timber", w: "Backyard gig", c: ["#C98B4E", "#8F5B2C"], f: "wood" }, { n: "Sky Sparkle", w: "Band Room gig", c: ["#8ECAE6", "#4B93BC"], f: "spark" }, { n: "Marching Snare", w: "Town Hall gig", c: ["#FBF7EF", "#D8CFC0"], f: "dia", h: 1.45 },
  { n: "Carnival Stripes", w: "Street Party gig", c: ["#FBF7EF", "#D8CFC0"], f: "stripe" }, { n: "Hammered Copper", w: "Showground gig", c: ["#D98352", "#8E4526"], f: "ham" }, { n: "Black Nickel", w: "Main Stage gig", c: ["#5E5A66", "#201D26"], f: "metal" },
  { n: "Festival Galaxy", w: "Festival gig", c: ["#5A3A98", "#221A4D"], f: "gal" }, { n: "Golden Snare", w: "All 40", c: ["#FFD766", "#C98A12"], f: "metal", g: 1 }];
const HEADS = [["White", "#fff"], ["Black Dot", "#fff"], ["Paint Splat", "#fff"], ["Bullseye", "#fff"], ["Blackout", "#3A3440"]];
const snare = (i, hoop = 0, head = 0) => { const S = SNARES[i], u = "s" + (++uid); seed = 5 + i;
  if(S.pad) return `<svg viewBox="0 0 240 200" aria-hidden="true"><ellipse cx="120" cy="160" rx="96" ry="22" fill="#000" opacity=".12"/><path d="M40 84h160v66H40z" fill="#B8894F" ${o(5)}/><path d="M40 106h160M40 128h160M66 84v66M174 84v66" stroke="${INK}" stroke-width="4"/><path d="M34 70v14a86 26 0 0 0 172 0V70z" fill="#7A5A3A" ${o(5)}/><ellipse cx="120" cy="70" rx="86" ry="26" fill="#6E7C86" ${o(5)}/><ellipse cx="120" cy="68" rx="62" ry="17" fill="#8794A0"/></svg>`;
  const H = 62 * (S.h || 1), y0 = 60, y1 = y0 + H, body = `M26 ${y0}V${y1}A94 30 0 0 0 214 ${y1}V${y0}A94 30 0 0 1 26 ${y0}z`, hc = S.g ? ["#FFE79A", "#D79A1C"] : [["#CFC8BA", "#9A9284"], ["#FFFFFF", "#A9B8C4"], ["#FFE28A", "#D79A1C"]][hoop];
  let f = "";
  if(S.f === "wood") for(let k = 0; k < 6; k++) f += `<path d="M20 ${y0 + 20 + k * 14}q50 ${26 + k} 100 ${26 + k}t100-${26 + k}" fill="none" stroke="#7A4A22" stroke-width="${2 + k % 2 * 2}" opacity=".55"/>`;
  if(S.f === "spark" || S.f === "gal") for(let k = 0; k < 90; k++) f += `<circle cx="${(26 + rnd() * 188).toFixed(0)}" cy="${(y0 + 14 + rnd() * (H + 20)).toFixed(0)}" r="${(.8 + rnd() * 2).toFixed(1)}" fill="${S.f === "gal" ? ["#fff", "#F7A8D3", "#A9DDF3"][k % 3] : "#fff"}" opacity="${(.5 + rnd() * .5).toFixed(1)}"/>`;
  if(S.f === "gal") f = `<path d="M10 ${y0 + 60}q90-50 220 20l0 34q-110-60-220-14z" fill="#CD499D" opacity=".55"/>` + f;
  if(S.f === "dia") for(let k = 0; k < 6; k++){ const x = 38 + k * 33, y = y0 + 20 + Math.sin((k + .5) / 6 * Math.PI) * 24 + H * .3; f += `<path d="M${x} ${y - 26}l14 26-14 26-14-26z" fill="#CD499D"/>`; }
  if(S.f === "stripe") for(let k = 0; k < 9; k++) f += `<path d="M${22 + k * 24} ${y0}l18 0l-8 ${H + 40}h-18z" fill="${["#E8433F", "#4AA8E0", "#F2C14E"][k % 3]}"/>`;
  if(S.f === "ham") for(let k = 0; k < 60; k++) f += `<ellipse cx="${(28 + rnd() * 184).toFixed(0)}" cy="${(y0 + 14 + rnd() * (H + 18)).toFixed(0)}" rx="6" ry="4.5" fill="${k % 2 ? "#F1AE80" : "#A9572F"}" opacity=".6"/>`;
  if(S.f === "metal") f += `<path d="M60 ${y0}h22v${H + 40}h-22zM92 ${y0}h8v${H + 40}h-8z" fill="#fff" opacity=".38"/>`;
  const hoopAt = y => `<path d="M22 ${y - 7}V${y + 7}A98 32 0 0 0 218 ${y + 7}V${y - 7}A98 32 0 0 1 22 ${y - 7}z" fill="url(#${u}h)" ${o(4)}/>`;
  const lugs = [44, 78, 120, 162, 196].map(x => { const dy = Math.sqrt(1 - ((x - 120) / 94) ** 2) * 30; return `<path d="M${x} ${y0 + dy + 8}V${y1 + dy - 4}" stroke="${INK}" stroke-width="7"/><path d="M${x} ${y0 + dy + 8}V${y1 + dy - 4}" stroke="${hc[0]}" stroke-width="2.5"/><rect x="${x - 6}" y="${y0 + dy + H * .32}" width="12" height="${H * .34}" rx="5" fill="${hc[0]}" ${o(3)}/>`; }).join("");
  const hd = HEADS[head], art = [``, `<ellipse cx="120" cy="${y0 - 4}" rx="28" ry="8" fill="${INK}"/>`, `<g><ellipse cx="96" cy="${y0 - 8}" rx="22" ry="7" fill="#CD499D"/><ellipse cx="140" cy="${y0 + 2}" rx="26" ry="8" fill="#4AA8E0"/><ellipse cx="150" cy="${y0 - 14}" rx="12" ry="4" fill="#F2C14E"/><circle cx="78" cy="${y0 + 4}" r="4" fill="#E8433F"/></g>`, `<ellipse cx="120" cy="${y0 - 4}" rx="62" ry="18" fill="#E8433F"/><ellipse cx="120" cy="${y0 - 4}" rx="42" ry="12" fill="#fff"/><ellipse cx="120" cy="${y0 - 4}" rx="22" ry="6.5" fill="#E8433F"/>`, `<ellipse cx="100" cy="${y0 - 10}" rx="46" ry="10" fill="#fff" opacity=".12"/>`][head];
  return `<svg viewBox="0 0 240 ${S.h ? 228 : 200}" aria-hidden="true"><defs>${grad(u, [[0, S.c[0]], [1, S.c[1]]], 1, 0)}${grad(u + "h", [[0, hc[0]], [1, hc[1]]], 1, 0)}<clipPath id="${u}c"><path d="${body}"/></clipPath></defs><ellipse cx="120" cy="${y1 + 32}" rx="98" ry="18" fill="#000" opacity=".12"/><path d="${body}" fill="url(#${u})"/><g clip-path="url(#${u}c)">${f}</g><path d="${body}" fill="none" ${o(5)}/>${lugs}${hoopAt(y1)}<ellipse cx="120" cy="${y0 - 5}" rx="98" ry="32" fill="url(#${u}h)" ${o(5)}/><ellipse cx="120" cy="${y0 - 6}" rx="87" ry="26" fill="${hd[1]}" ${o(3)}/>${art}</svg>`; };

/* ---------- Rhythm Hop: a pond that comes to life ---------- */
const frog = (x, y, k = 1, c = "#7CC45A") => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-34 0q-14-26 8-30q4-18 26-18t26 18q22 4 8 30z" fill="${c}" ${o(4)}/><circle cx="-14" cy="-46" r="11" fill="#fff" ${o(4)}/><circle cx="14" cy="-46" r="11" fill="#fff" ${o(4)}/><circle cx="-13" cy="-46" r="5" fill="${INK}"/><circle cx="15" cy="-46" r="5" fill="${INK}"/><path d="M-14-22q14 12 28 0" fill="none" ${o(4)}/></g>`;
const pad = (x, y, rx = 62, c = "#4FA04A") => `<path d="M${x - rx} ${y}v14a${rx} 18 0 0 0 ${rx * 2} 0v-14z" fill="#2F6E3A" ${o(4)}/><path d="M${x} ${y}L${x + rx * .78} ${y - 11}A${rx} 18 0 1 0 ${x + rx * .97} ${y + 4}z" fill="${c}" ${o(4)}/>`;
const lily = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${[-52, 52, -26, 26, 0].map(a => `<path d="M0 0q-13-20 0-40q13 20 0 40z" fill="${a ? "#F7A8D3" : "#FBD3E8"}" ${o(3)} transform="rotate(${a})"/>`).join("")}</g>`;
const reed = (x, y, h) => `<path d="M${x} ${y}q-6-${h / 2} 4-${h}M${x + 12} ${y}q10-${h * .4} 0-${h * .8}" fill="none" stroke="#2F7A4A" stroke-width="7" stroke-linecap="round"/><rect x="${x - 3}" y="${y - h - 30}" width="14" height="42" rx="7" fill="#7A4A22" ${o(3)}/>`;
const PADS = [190, 400, 610, 1030];
const scenePond = () => { const u = "p" + (++uid);
  return `<svg class="sc pond" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${grad(u + "s", [[0, "#8ED0EC"], [1, "#F3F6DC"]])}${grad(u + "w", [[0, "#5FBFC4"], [1, "#256F86"]])}${glow(u + "sun", "#FFF6D0", .95)}${glow(u + "l", "#FFE9A8", .75)}</defs>
   <rect width="1200" height="600" fill="url(#${u}s)"/><circle cx="960" cy="150" r="170" fill="url(#${u}sun)"/>
   <path d="M0 330Q160 210 340 300T700 270T1200 310V420H0z" fill="#B5DDB0"/><path d="M0 360Q200 280 420 350T860 330T1200 350V430H0z" fill="#7DBF7F"/>
   ${[60, 150, 1010, 1110].map((x, i) => `<path d="M${x} 372v-60" stroke="#6E4A2A" stroke-width="12"/><circle cx="${x}" cy="${282 - i % 2 * 12}" r="42" fill="#3F9159" ${o(3)}/><circle cx="${x - 12}" cy="${270 - i % 2 * 12}" r="18" fill="#62B277"/>`).join("")}
   <rect y="384" width="1200" height="220" fill="url(#${u}w)"/><path d="M0 384H1200" stroke="#2F6E3A" stroke-width="5"/><g class="shine" stroke="#C5EFEF" stroke-width="5" stroke-linecap="round" opacity=".65"><path d="M90 424h80M480 414h110M820 432h90M260 566h120M700 574h70M1060 556h90"/></g>
   ${PADS.map(x => pad(x, 500)).join("")}${reed(20, 590, 130)}${reed(1160, 596, 150)}
   ${piece(1, frog(505, 478, .72) + pad(505, 478, 34, "#62B257").replace(/^/, "") + frog(505, 476, .72))}${piece(2, lily(300, 556, 1) + lily(330, 566, .7) + lily(1110, 478, .8) + lily(720, 446, .55))}
   ${piece(3, `<g class="float">${frog(820, 538, .95, "#9BCF4A").replace("translate", "translate")}</g>` + pad(820, 536, 48) + frog(820, 532, .95, "#9BCF4A"))}
   ${piece(5, `<path d="M60 250Q330 330 600 262T1130 250" fill="none" stroke="${INK}" stroke-width="3"/>${[[120, 262], [290, 284], [640, 258], [850, 243], [1010, 244]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y + 30}" rx="60" ry="56" fill="url(#${u}l)"/><path d="M${x} ${y}v8" ${o(3)}/><rect x="${x - 16}" y="${y + 8}" width="32" height="40" rx="12" fill="${["#F7A8D3", "#FFE28A", "#A9DDF3"][i % 3]}" ${o(4)}/>`).join("")}`)}${piece(4, `<g class="fly"><g transform="translate(470 330)"><ellipse cx="-14" cy="-12" rx="22" ry="8" fill="#E3F6FA" ${o(3)} transform="rotate(28 -14 -12)"/><ellipse cx="14" cy="-12" rx="22" ry="8" fill="#E3F6FA" ${o(3)} transform="rotate(-28 14 -12)"/><path d="M-30 6h50" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M-30 6h50" stroke="#4AA8E0" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="5" r="7" fill="#CD499D" ${o(3)}/></g></g>`)}</svg>`; };

/* ---------- A bedroom, the first place in Song Packs ---------- */
const sceneBedroom = () => { const u = "b" + (++uid);
  return `<svg class="sc" viewBox="0 42 1200 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${grad(u + "n", [[0, "#2B2E63"], [1, "#B5669A"]])}${glow(u + "l", "#FFE9A8", .7)}</defs><rect width="1200" height="520" fill="#6B93A8"/><path d="${Array.from({ length: 13 }, (_, i) => `M${i * 96 + 30} 0V390`).join("")}" stroke="#7BA3B6" stroke-width="22"/>
   <rect y="390" width="1200" height="130" fill="#A9713F"/><path d="M0 390H1200" ${o(5)}/><path d="M0 376H1200" stroke="#FBF7EF" stroke-width="18"/><path d="M0 430H1200M0 474H1200" stroke="#8A5A33" stroke-width="3"/>
   ${box(500, 60, 250, 190, "url(#" + u + "n)", 4, 8)}<circle cx="680" cy="112" r="22" fill="#FFF3C4"/><circle cx="560" cy="96" r="3" fill="#fff"/><circle cx="610" cy="130" r="2.5" fill="#fff"/><path d="M500 250v-40l40-24 40 24v-20l50-30 50 30v60z" fill="#4A2C55"/><path d="M625 60V250M500 155H750" ${o(6)}/><path d="M486 50h50q6 120-36 214h-22zM764 50h-50q-6 120 36 214h22z" fill="#CD499D" ${o(5)}/><path d="M470 46H780" ${o(9)}/>
   ${box(40, 300, 300, 70, "#FBF7EF", 14, 5)}${box(30, 330, 330, 70, "#4FA59F", 12, 5)}<path d="M36 400v26M352 400v26" ${o(12)}/>${box(56, 286, 90, 40, "#fff", 14, 4)}<path d="M30 240v170" ${o(14)}/>
   <g transform="rotate(-4 190 150)">${box(130, 80, 120, 150, "#E8623E", 3, 4)}<circle cx="190" cy="140" r="34" fill="#FBF7EF" ${o(4)}/><path d="M150 206h80" ${o(6)}/></g><g transform="rotate(3 340 140)">${box(296, 96, 90, 112, "#FBF7EF", 3, 4)}<path d="M350 112l-32 42h20l-8 34 36-46h-20z" fill="#8ECAE6" ${o(3)}/></g>
   ${amp(830, 280, 150, 134)}<ellipse cx="1090" cy="210" rx="190" ry="170" fill="url(#${u}l)"/><path d="M1090 150V410" ${o(8)}/><path d="M1040 170l22-70h56l22 70z" fill="#FFE28A" ${o(5)}/><ellipse cx="1090" cy="412" rx="42" ry="10" fill="#3F3737" ${o(4)}/>
   <ellipse cx="620" cy="456" rx="270" ry="38" fill="#CD499D" ${o(5)}/><ellipse cx="620" cy="454" rx="210" ry="27" fill="#E58ABF"/></svg>`; };

/* ---------- A guitar neck that lights up the notes you know ---------- */
const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"], OPEN = [4, 11, 7, 2, 9, 4];
const neck = lit => { let s = `<rect x="70" y="20" width="900" height="250" fill="#6E4426" ${o(6)}/><rect x="56" y="16" width="18" height="258" rx="4" fill="#FBF7EF" ${o(4)}/>`;
  for(let f = 1; f <= 5; f++) s += `<path d="M${70 + f * 180} 20V270" stroke="#D8CFC0" stroke-width="7"/>`; s += `<circle cx="520" cy="145" r="13" fill="#D8CFC0"/><circle cx="880" cy="145" r="13" fill="#D8CFC0"/>`;
  for(let i = 0; i < 6; i++) s += `<path d="M66 ${42 + i * 41}H970" stroke="#EADFCB" stroke-width="${2 + i * .7}"/>`;
  for(let i = 0; i < 6; i++) for(let f = 0; f <= 5; f++){ const n = NAMES[(OPEN[i] + f) % 12], x = f ? 70 + f * 180 - 90 : 30, y = 42 + i * 41, on = lit(n, f, i); s += `<g class="nt ${on ? "on" : ""}">${on ? `<circle cx="${x}" cy="${y}" r="30" fill="#FFE9A8" opacity=".35"/>` : ""}<circle cx="${x}" cy="${y}" r="18" fill="${on ? "#FFF3C4" : f ? "#583519" : "#E6DDCB"}" ${o(on ? 4 : 2)}/>${on ? `<text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="17" fill="${INK}">${n}</text>` : ""}</g>`; }
  return `<svg viewBox="0 0 990 290" aria-hidden="true">${s}</svg>`; };
/* ---------- What the games call ---------- */
const css = `.fw{position:relative;overflow:hidden;--lift:0}.fw>svg.sc{position:absolute;inset:0;width:100%;height:100%;display:block}
.fw .pc{opacity:0;transform:translateY(-26px)}.fw .pc.on{opacity:1;transform:none}.fw.live .pc{transition:opacity .5s,transform .6s cubic-bezier(.3,1.4,.5,1)}
.fw .sky{opacity:0}.fw.live .sky,.fw.live .sunset{transition:opacity 1.2s}
.fw .yard[data-sky=dusk] .dusk,.fw .yard[data-sky=night] .dusk,.fw .yard[data-sky=night] .night{opacity:1}.fw .yard[data-sky=day] .sunset,.fw .yard[data-sky=night] .sunset{opacity:0}.fw .yard[data-sky=day] .far{opacity:.35}
.fw .beam{opacity:calc(.55 + var(--lift)*.11);transition:opacity .8s}.fw .wash{opacity:calc(var(--lift)*.035);transition:opacity .8s;pointer-events:none}
.fw .crowd{transition:transform .8s;transform:translateY(calc(var(--lift)*-5px))}
.fw .smoke{animation:fwsm 14s ease-in-out infinite alternate}.fw .shine{animation:fwsm 9s ease-in-out infinite alternate}@keyframes fwsm{to{transform:translateX(36px)}}
.fw .fly{animation:fwfly 9s ease-in-out infinite alternate}@keyframes fwfly{50%{transform:translate(120px,-34px)}to{transform:translate(250px,12px)}}
.fw .door{transition:transform .8s cubic-bezier(.4,0,.3,1)}.fw.off *{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){.fw *{animation:none!important;transition:none!important}}`;
let styled = false;
// scenes hold still while they're off the screen
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("off", !e.isIntersecting))) : null;
function mount(el, svg){
  if(!styled){ styled = true; const s = document.createElement("style"); s.textContent = css; document.head.append(s); }
  const old = el.querySelector(":scope > svg.sc"); if(old) old.remove();
  el.classList.add("fw"); el.classList.remove("live"); el.insertAdjacentHTML("afterbegin", svg);
  if(io) io.observe(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("live")));      // the first picture is simply there; later changes move
  return el.querySelector(":scope > svg.sc");
}
const show = (svg, on) => svg.querySelectorAll(".pc").forEach(p => p.classList.toggle("on", on(+p.dataset.n)));
const PIECES = [null, { n: "amps", t: "Your amps" }, { n: "leads and pedals", t: "Leads and pedals" }, { n: "lights", t: "Stage lights" }, { n: "drum kit", t: "A drum kit" },
  { n: "backdrop", t: "A backdrop" }, { n: "crowd", t: "A crowd" }, { n: "speakers", t: "A microphone and speakers" }, { n: "name in lights", t: "Your name in lights" }];
window.FMAWorld = {
  PIECES, SNARES, HEADS, PADS, INK, snare, neck, frog, kit, amp,
  stage(el, opt = {}){
    const svg = mount(el, sceneYard(opt).replace("</svg>", `<rect class="wash" width="1200" height="675" fill="#FFE9A8"/></svg>`));
    const api = { el, svg, pieces(list){ const s = new Set(list || []); show(svg, n => s.has(n)); return api; }, sky(k){ svg.dataset.sky = k; return api; },
      lift(n){ el.style.setProperty("--lift", Math.max(0, Math.min(4, n))); return api; } };
    return api.pieces(opt.pieces).sky(opt.sky || "dusk");
  },
  garage(el, opt = {}){
    const svg = mount(el, sceneGarage()); if(opt.matesHTML) svg.querySelector(".matesbox").innerHTML = opt.matesHTML;
    const api = { el, svg, set(n){ show(svg, k => k <= n); svg.querySelector(".door").style.transform = `translateY(${-62 * Math.min(5, n)}px)`; return api; },
      lift(n){ el.style.setProperty("--lift", Math.max(0, Math.min(4, n))); return api; } };
    return api.set(opt.n || 0);
  },
  pond(el, opt = {}){ const svg = mount(el, scenePond()); const api = { el, svg, set(n){ show(svg, k => k <= n); return api; } }; return api.set(opt.n || 0); },
  bedroom(el){ const svg = mount(el, sceneBedroom()); return { el, svg }; }
};
})();
