/* The places in Bass Along (27 Dec 2026): one for each set, to suit its song. It's where the band rehearses. You're there from the start with your
   amp; each line you learn brings the next player in (drums, guitar, keys, singer), and the fifth puts the lights up. Then it's the gig.
     BassWorld.room(el, set, n)     .go(spb) the players move in time   .rest()        n = lines learned in the set, 0 to 5, or -1 for the empty place (a locked set)
                                    hero = the character busy in the place (bass-hero.js, for the menu), instead of holding a bass beside the amp
     BassWorld.icon(id)             a small picture of what a line is called
     BassWorld.gig(n, won)          the gig's stage: a light for each part learned, the curtain opens at five, the band's on it once it's won
     BassWorld.TINT[set]
   Drum Along uses the same places. With window.ALONG = "drums" the student is the drummer: a bass player joins the band in the drummer's spot, the
   practice room leaves the student out (they're behind the 3D kit), and drum-icons.js puts in the pictures for the grooves. */
(function(){
"use strict";
const INK = "#26211f", PINK = "#CD499D", SKY = "#8ECAE6", GOLD = "#F5B83D", CREAM = "#FBF7EF", o = (w = 4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, f, w = 4) => `<path d="${d}" fill="${f || "none"}" ${w ? o(w) : ""}/>`, R = (x, y, w, h, f, r = 3, s = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${s ? o(s) : ""}/>`, C = (x, y, r, f, s = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s ? o(s) : ""}/>`;
const T = (x, y, s, z, f = INK, more = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${z}" fill="${f}" ${more}>${s}</text>`, each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const DRUMS = window.ALONG === "drums", GUITAR = window.ALONG === "guitar", PIANO = window.ALONG === "piano";
let uid = 0; const grad = (id, l) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${l.map(([p, c]) => `<stop offset="${p}" stop-color="${c}"/>`).join("")}</linearGradient>`, halo = (id, c) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const F = 232;                                                      // where the floor starts, in a 1200 x 300 picture

/* ---------- the six places ---------- */
const PLACES = [
  { name: "Parade Street", tint: "#FBE3A6", art: u => `<defs>${grad(u + "a", [[0, "#6A3F86"], [.6, "#F08A5D"], [1, "#FFD08A"]])}</defs><rect width="1200" height="${F}" fill="url(#${u}a)"/>`
    + each(5, i => { const x = i * 250 - 20, c = ["#E9A05C", "#7FB7A6", "#D9789F", "#F0CF7A", "#8FA9D6"][i]; return R(x, 26 + i % 2 * 14, 236, F, c) + each(3, k => R(x + 24 + k * 70, 132, 44, 100, "#5B3B52", 20) + R(x + 24 + k * 70, 44 + i % 2 * 8, 44, 50, "#FFE9A8", 3)) + P(`M${x - 6} 112H${x + 242}M${x - 6} 88H${x + 242}`, "", 5) + each(14, k => `<path d="M${x + 4 + k * 17.5} 88V112" stroke="${INK}" stroke-width="3"/>`); })
    + P("M0 8Q300 74 600 14T1200 8", "", 3) + each(24, i => { const x = 12 + i * 50, y = 34 + 14 * Math.sin(i / 12 * 6.283 - 1); return P(`M${x} ${y}h30l-15 30z`, ["#7A3E9D", "#3E9D5B", GOLD][i % 3], 3); })
    + `<rect y="${F}" width="1200" height="70" fill="#8B7383"/><path d="M0 ${F}H1200" ${o(5)}/>` },
  { name: "Mountain Hall", tint: "#CFE6EA", art: u => { const rock = "#232A4D", gems = (x, k, c) => `<g transform="translate(${x} ${F}) scale(${k})"><circle cy="-46" r="92" fill="url(#${u}${c ? "p" : "c"})"/>${[[-34, -22, 13, 58], [32, 20, 13, 66], [0, 0, 18, 104]].map(([a, r, w, h], i) => `<g transform="translate(${a} 4) rotate(${r})">${P(`M${-w} 0V${-h + 20}L0 ${-h}L${w} ${-h + 20}V0z`, c ? ["#B0468F", "#CD499D", "#E58ABF"][i] : ["#2E9BA8", "#4FC3D9", "#8FE3EC"][i])}<path d="M${-w * .3} -6V${-h + 22}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`).join("")}</g>`;
    const torch = x => `<circle cx="${x}" cy="96" r="84" fill="url(#${u}t)"/>` + P(`M${x - 9} 118H${x + 9}L${x + 5} 168H${x - 5}z`, "#8A5D38") + P(`M${x - 17} 106H${x + 17}L${x + 11} 122H${x - 11}z`, "#5B5367") + P(`M${x} 56Q${x + 24} 84 ${x + 14} 106H${x - 14}Q${x - 22} 88 ${x - 6} 78Q${x - 2} 70 ${x} 56z`, "#F08A2D") + P(`M${x + 1} 80Q${x + 11} 94 ${x + 6} 106H${x - 7}Q${x - 9} 94 ${x + 1} 80z`, "#FFE28A", 0);
    // the king himself, carved out of the back wall, with his beard running down into the lake
    const king = P("M470 232V126Q470 84 494 70L480 18L528 48L552 4L576 42L600 -4L624 42L648 4L672 48L720 18L706 70Q730 84 730 126V232z", "#7580A6", 6) + P("M490 70Q600 46 710 70V88Q600 64 490 88z", GOLD, 4) + [530, 600, 670].map((x, i) => P(`M${x} ${i % 2 ? 50 : 58}l10 11-10 11-10-11z`, PINK, 3)).join("")
      + P("M500 108Q548 88 588 118L582 136Q544 114 504 126z", "#56608A") + P("M700 108Q652 88 612 118L618 136Q656 114 696 126z", "#56608A") + [548, 652].map(x => `<circle cx="${x}" cy="137" r="34" fill="url(#${u}t)"/>` + P(`M${x - 20} 136Q${x} 122 ${x + 20} 136Q${x} 152 ${x - 20} 136z`, "#FFD45E")).join("") + P("M590 124L578 170Q600 184 622 170L610 124", "#8A95BA")
      + P("M492 160Q540 160 566 182Q600 168 634 182Q660 160 708 160L700 240H660L648 262L630 240H614L600 268L586 240H570L552 262L540 240H500z", "#A3ACCB", 5) + P("M574 192Q600 184 626 192Q600 204 574 192z", "#2B2547", 4) + `<path d="M526 180Q522 208 530 234M560 200Q556 220 560 236M640 200Q644 220 640 236M674 180Q678 208 670 234M600 208V236" fill="none" ${o(3.5)}/>`;
    return `<defs>${grad(u + "a", [[0, "#2B3560"], [1, "#4B679A"]])}${halo(u + "t", "#FFB84D")}${halo(u + "c", "#6FE3EC")}${halo(u + "p", "#F27CC6")}</defs><rect width="1200" height="${F}" fill="url(#${u}a)"/>`
      + each(9, i => `<path d="M${40 + i * 140} ${70 + i % 3 * 26}l26 16 34-8M${70 + i * 140} ${140 - i % 2 * 30}l22 12" fill="none" stroke="#232A4D" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`) + torch(412) + torch(788)
      + `<rect x="0" y="190" width="1200" height="44" fill="#1F8A96"/><path d="M0 190H1200" ${o(4)}/>` + king + `<rect x="430" y="212" width="340" height="22" fill="#1F8A96" opacity=".72"/>` + each(13, i => `<path d="M${26 + i * 94} ${202 + i % 2 * 14}q12-7 24 0t24 0" fill="none" stroke="#9FF0F0" stroke-width="3.5" stroke-linecap="round"/>`)
      + P(`M-10-3000H1210V26${each(20, i => `L${1184 - i * 62} ${[54, 34, 78, 30, 46][i % 5] * (i > 7 && i < 12 ? .5 : 1)}L${1152 - i * 62} 24`)}L-10 26z`, rock) + gems(96, 1, 0) + gems(212, .62, 1) + gems(300, .4, 0) + gems(1104, 1, 1) + gems(986, .62, 0) + gems(900, .4, 1)
      + `<rect y="${F}" width="1200" height="70" fill="#6A6488"/><path d="M0 ${F}H1200" ${o(5)}/>` + each(15, i => `<path d="M${20 + i * 84} ${252 + i % 3 * 13}l20-5 18 6" fill="none" stroke="#4F4A6C" stroke-width="4" stroke-linecap="round"/>`); } },
  { name: "Town Hall", tint: "#F3D6E3", art: u => `<rect width="1200" height="${F}" fill="#F1E2C6"/><rect y="176" width="1200" height="60" fill="#B07A52"/><path d="M0 176H1200" ${o(4)}/>` + each(18, i => R(8 + i * 68, 186, 52, 36, "#9A6643", 3, 3))
    + each(5, i => { const x = 90 + i * 215; return `<g transform="translate(${x} 0)">${P("M0 160V70Q80 -40 160 70V160z", "#5B84B1", 6)}${P("M80 14V160M0 104H160", "", 4)}${[[40, 78], [120, 78], [40, 132], [120, 132]].map(([a, b], k) => C(a, b, 21, [PINK, GOLD, "#6FBF8B", "#E8623E"][(k + i) % 4], 4)).join("")}</g>`; })
    + `<rect y="${F}" width="1200" height="70" fill="#D9A566"/><path d="M0 ${F}H1200" ${o(5)}/>` + each(15, i => `<path d="M${i * 86 - 30} 300L${i * 86 + 10} ${F}" stroke="#B98549" stroke-width="3"/>`) },
  { name: "The Arcade", tint: "#DCD0F5", art: u => `<defs>${halo(u + "h", "#B07BFF")}</defs><rect width="1200" height="${F}" fill="#2C2350"/>` + each(26, i => `<rect x="${(i * 137) % 1180}" y="${(i * 53) % 150}" width="22" height="22" fill="${[PINK, "#4FC3D9", GOLD, "#7DDB8A"][i % 4]}" opacity=".4"/>`)
    + `<ellipse cx="985" cy="66" rx="260" ry="80" fill="url(#${u}h)"/>` + T(985, 82, "ARCADE", 46, "#FFD9F0", `stroke="${PINK}" stroke-width="5" paint-order="stroke" letter-spacing="10"`)
    + each(10, i => { const x = 10 + i * 120, c = [PINK, "#4FC3D9", GOLD, "#7DDB8A", "#E8623E"][i % 5]; return P(`M${x} ${F + 6}V108l14-22h70l14 22V${F + 6}z`, c) + R(x + 14, 112, 70, 50, "#17132B", 5) + each(4, k => `<rect x="${x + 22 + (k * 17 + i * 11) % 48}" y="${120 + k * 9}" width="${k % 2 ? 18 : 9}" height="8" fill="${["#7DFF9A", "#FFE28A", "#FF9BD0", "#9BE7FF"][(k + i) % 4]}"/>`) + P(`M${x + 6} 176h86l8 16H${x - 2}z`, "#3B3164") + C(x + 28, 184, 5, "#E8433F", 2) + C(x + 66, 184, 5, "#FFE28A", 2); })
    + `<rect y="${F}" width="1200" height="70" fill="#463A78"/><path d="M0 ${F}H1200" ${o(5)}/>` },
  { name: "Blues Club", tint: "#F6CDBB", art: u => { let b = ""; for(let r = 0; r < 12; r++) for(let c = 0; c < 26; c++) if((r * 7 + c * 5) % 8 < 3) b += `<rect x="${c * 48 + (r % 2) * 24 - 24}" y="${r * 20}" width="44" height="16" rx="2" fill="${(r + c) % 2 ? "#7D3B34" : "#5E2A2B"}"/>`;
    return `<defs>${halo(u + "h", "#6FC7FF")}${halo(u + "l", "#FFD98A")}</defs><rect width="1200" height="${F}" fill="#6E3330"/>${b}<ellipse cx="905" cy="74" rx="190" ry="80" fill="url(#${u}h)"/>` + T(905, 92, "BLUES", 50, "#E6F6FF", `stroke="#3FA3E0" stroke-width="6" paint-order="stroke" letter-spacing="12"`)
      + [0, 1].map(q => `<g transform="translate(${q ? 1200 : 0} 0) scale(${q ? -1 : 1} 1)">${P(`M-10-6H210Q190 110 60 170Q90 200 70 ${F + 4}H-10z`, "#B3263C", 5)}<path d="M50 0Q50 90 20 160M110 0Q100 80 50 140M165 0Q150 60 90 120" fill="none" stroke="#7E1428" stroke-width="5"/></g>`).join("") + [270, 640].map(x => `<ellipse cx="${x}" cy="110" rx="110" ry="100" fill="url(#${u}l)"/>${P(`M${x} 0V72M${x - 32} 104q0-32 32-32t32 32z`, GOLD)}`).join("") + `<rect y="${F}" width="1200" height="70" fill="#4A2A2E"/><path d="M0 ${F}H1200" ${o(5)}/>`; } },
  { name: "Funk Palace", tint: "#C5E9DC", art: u => `<rect width="1200" height="${F}" fill="#F4C95D"/>` + [["#E8623E", 330], [PINK, 270], ["#7A4FB0", 210], ["#3FA7A0", 150]].map(([c, r]) => `<circle cx="600" cy="${F}" r="${r * 1.55}" fill="${c}"/>`).join("") + C(600, F, 140, "#F9E7B8", 0) + `<path d="M985 0V52" ${o(4)}/>` + `<g transform="translate(985 92)">${C(0, 0, 38, "#CFE3EE", 5)}<path d="M-36-12H36M-36 12H36M-14-35Q-26 0-14 35M14-35Q26 0 14 35" fill="none" stroke="#7F9FB3" stroke-width="3"/><path d="M-22-20h12v10h-12zM8 2h12v10H8z" fill="#fff"/></g>`
    + each(18, i => `<path d="M0-10L3-3 10 0 3 3 0 10-3 3-10 0-3-3z" fill="#fff" transform="translate(${(i * 211 + 60) % 1180} ${(i * 67) % 190 + 14}) scale(${i % 3 ? .9 : 1.5})"/>`) + `<rect y="${F}" width="1200" height="70" fill="#5B3A86"/>` + each(14, i => P(`M${i * 90 - 20} ${F}h88l${(i - 6) * 5} 68h-96z`, i % 2 ? "#7A4FB0" : "#E58ABF", 3)) + `<path d="M0 ${F}H1200" ${o(5)}/>` }
];

/* ---------- the band ---------- */
const who = x => Object.assign({ gear: "none", body: "kid", acc: "none", eyewear: "none", beard: "none", mark: "none", extra: "none", eyes: "round", mouth: "grin", hairColor: "#2b211d", bottom: "jeans", pants: "#4d6fe0", accent: "#e8433f" }, x);
const BAND = { drums: who({ skin: "#6d4730", hair: "afro", top: "tee", color: "#ffc42b" }), guitar: who({ skin: "#f3c9a5", hair: "short", hairColor: "#b5561f", top: "hoodie", color: "#7cc36b", gear: "guitar" }), keys: who({ skin: "#e5ab7f", hair: "bob", hairColor: "#ff6fa3", top: "jacket", color: "#4aa8ff" }), sing: who({ skin: "#8d5a3a", hair: "long", top: "tee", color: "#cd499d" }) };
if(DRUMS) BAND.drums = who({ body: "teen", skin: "#6d4730", hair: "ponytail", top: "stripes", color: "#ffc42b", pants: "#3a3a3d", gear: "bass", gearColor: "#8ecae6" });       // first to join a drummer: the bass player from the gig stage
if(GUITAR) BAND.guitar = who({ body: "teen", skin: "#6d4730", hair: "ponytail", top: "stripes", color: "#ffc42b", pants: "#3a3a3d", gear: "bass", gearColor: "#8ecae6" });       // Guitar Along: the student is the guitarist, so a bass player has that spot
// what the student holds: their own guitar if they have picked one
if(PIANO) BAND.keys = who({ body: "teen", skin: "#6d4730", hair: "ponytail", top: "stripes", color: "#ffc42b", pants: "#3a3a3d", gear: "bass", gearColor: "#8ecae6" });       // Piano Along: the student plays the keys, so a bass player has that spot
const GEAR = p => DRUMS ? "none" : PIANO ? "keytar" : !GUITAR ? "bass" : ["guitar", "acoustic", "flyingv", "doubleneck", "rustbucket", "stickerbomb", "glitter", "lightning", "goldv", "diamondneck"].includes(p.gear) ? p.gear : "guitar";
const at = (svg, x, y, w) => svg.replace("<svg", `<svg x="${x - w / 2}" y="${y - w}" width="${w}" height="${w}"`), me = () => Object.assign({}, Player.get(), { gear: GEAR(Player.get()) });
function band(y, k, n, cheer){                                      // from the back forward: each has their own small bob
  const g = (i, s) => n >= i ? `<g class="bm" style="--i:${i}" data-i="${i}">${s}</g>` : "", W = 190 * k, X = d => 600 + d * k;
  return g(1, at(PlayerArt.svg(BAND.drums, "full", cheer ? "cheer" : undefined), X(20), y - 14 * k, W * .94) ) + (n >= 1 && !DRUMS ? FMAWorld.kit(X(20), y, .62 * k) : "")
    + g(3, at(PlayerArt.svg(BAND.keys, "full", cheer ? "cheer" : undefined), X(232), y - 6 * k, W * .94)) + (n >= 3 && !PIANO ? `<g transform="translate(${X(232)} ${y}) scale(${k})">${P("M-44-46L30 4M44-46L-30 4", "", 6)}${R(-66, -62, 132, 20, "#3F3737", 5)}${each(9, i => `<rect x="${-58 + i * 13}" y="-59" width="10" height="9" fill="#fff"/>`)}</g>` : "")
    + g(2, at(PlayerArt.svg(BAND.guitar, "full"), X(-230), y + 6 * k, W)) + (n >= 4 ? g(4, at(PlayerArt.svg(BAND.sing, "full", "cheer"), X(128), y + 18 * k, W)) + `<g transform="translate(${X(88)} ${y + 16 * k}) scale(${k})">${P("M0 0V-84M-16 0H16", "", 5)}${C(0, -90, 9, "#8d877b")}</g>` : ""); }
const bassist = (x, y, w) => `<g class="bm" style="--i:0">${at(PlayerArt.svg(me(), "full"), x, y, w)}</g>`;
// Drum Along's gig picture: the same band, with the student at the kit and the bass player where the student stands in Bass Along
const drumBand = () => { const b = BAND.drums; BAND.drums = me(); const s = band(344, 1, 4).replace('<g class="bm" style="--i:3"', FMAWorld.kit(620, 344, .62) + '<g class="bm" style="--i:3"'); BAND.drums = b; return s + at(PlayerArt.svg(b, "full"), 490, 356, 200); };
// Drum Along's practice room is seen over the top of the kit, so the players stand either side of it, two and two, the first to join nearest
const beside = n => { const g = (i, x, y, c, w, pose) => n >= i ? `<g class="bm" style="--i:${i}" data-i="${i}">${at(PlayerArt.svg(c, "full", pose), x, y, w)}</g>` : "", X = [0, 296, 150, 904, 1056];
  return g(3, X[3], 278, BAND.keys, 178) + (n >= 3 && !PIANO ? `<g transform="translate(${X[3]} 284)">${P("M-44-46L30 4M44-46L-30 4", "", 6)}${R(-66, -62, 132, 20, "#3F3737", 5)}${each(9, i => `<rect x="${-58 + i * 13}" y="-59" width="10" height="9" fill="#fff"/>`)}</g>` : "")
    + g(2, X[2], 284, BAND.guitar, 190) + g(1, X[1], 280, BAND.drums, 190) + g(4, X[4], 288, BAND.sing, 190, "cheer") + (n >= 4 ? `<g transform="translate(${X[4] - 40} 288)">${P("M0 0V-84M-16 0H16", "", 5)}${C(0, -90, 9, "#8d877b")}</g>` : ""); };
const css = `.bw{position:absolute;overflow:hidden}.bw>svg{position:absolute;inset:0;width:100%;height:100%;display:block}.bw .bm{transform-box:fill-box;transform-origin:50% 100%}.bw.go .bm{animation:bwb calc(var(--spb)*1s) ease-in-out infinite alternate}@keyframes bwb{from{transform:none}to{transform:scaleY(.965) translateY(2px)}}.bw .up{animation:bwin .6s cubic-bezier(.3,1.4,.5,1) both}@keyframes bwin{from{transform:translateY(-60px);opacity:0}}@media (prefers-reduced-motion:reduce){.bw *{animation:none!important}}`;
let styled = false;
function room(el, set, n, hero){ set %= 6;                          // sets 6 to 17 are the same six songs, a level up
  if(!styled){ styled = true; const s = document.createElement("style"); s.textContent = css; document.head.append(s); } const u = "bw" + ++uid; el.classList.add("bw"); el.classList.remove("go");
  const lights = n >= 5 ? `<g>${P("M0 10Q300 70 600 26T1200 10", "", 3)}${each(25, i => { const x = 12 + i * 49, y = 40 + 15 * Math.sin(i / 12.5 * 6.283 - 1.2); return `<circle cx="${x}" cy="${y}" r="17" fill="#FFE9A8" opacity=".4"/>` + C(x, y, 8, ["#FFF3C4", "#F7A8D3", "#A9DDF3"][i % 3], 3); })}</g>` : "";
  el.innerHTML = `<svg viewBox="${n < 0 ? "0 74 1200 130" : "0 0 1200 300"}" preserveAspectRatio="xMidY${n < 0 ? "Mid" : "Max"} slice" aria-hidden="true">${PLACES[set].art(u)}${n < 0 ? "" : lights + (hero ? `<g transform="translate(367 0)">${band(280, .78, n)}</g>${hero}` : DRUMS ? beside(n) : FMAWorld.amp(412, 168, 84, 84) + band(276, 1, n) + bassist(490, 288, 200))}</svg>`;
  return { go(spb){ el.style.setProperty("--spb", spb); el.classList.add("go"); }, rest(){ el.classList.remove("go"); } };
}

/* ---------- the gig ---------- */
function gig(n, won){
  const u = "bg" + ++uid, open = n >= 5 || won, cols = [PINK, SKY, GOLD, "#7DDB8A", "#E8623E"];
  return `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${grad(u + "s", won ? [[0, "#3A2470"], [1, "#B0468F"]] : [[0, "#1B1B3C"], [1, "#3D2C5E"]])}</defs><rect width="360" height="200" fill="url(#${u}s)"/>`
    + (open ? "" : each(8, i => P(`M${26 + i * 38.5} 26h38.5V152h-38.5z`, i % 2 ? "#8E2140" : "#A62B4C", 3)))
    + each(5, i => i < n || won ? `<path d="M${50 + i * 65} 22L${22 + i * 65 + (i - 2) * -8} 152h60z" fill="${cols[i]}" opacity="${won ? .5 : .6}"/>` : "")
    + `<path d="M0 152H360V200H0z" fill="#2A2233"/><path d="M0 152H360" ${o(4)}/>` + (won ? `<svg x="20" y="14" width="320" height="160" viewBox="290 80 620 310" preserveAspectRatio="xMidYMax meet">${DRUMS ? drumBand() : band(344, 1, 4) + bassist(490, 356, 200)}</svg>` : open ? `<g transform="translate(180 154)">${P("M0 0V-74M-18 0H18", "", 5)}${C(0, -80, 9, "#B9B2A5")}</g>${FMAWorld.amp(92, 100, 54, 54)}` : "")
    + (open ? [0, 1].map(q => `<g transform="translate(${q ? 360 : 0} 0) scale(${q ? -1 : 1} 1)">${P("M-6 18H52Q48 84 14 112Q22 130 18 154H-6z", "#A62B4C", 4)}</g>`).join("") : "")
    + R(-6, 6, 372, 20, "#26211f", 0, 0) + each(5, i => (i < n || won ? `<circle cx="${50 + i * 65}" cy="22" r="17" fill="${cols[i]}" opacity=".45"/>` : "") + C(50 + i * 65, 22, 9, i < n || won ? "#FFF6D0" : "#5B5367", 3))
    + (won ? each(26, i => `<rect x="${(i * 83) % 356}" y="${(i * 47) % 120 + 26}" width="7" height="4" fill="${cols[i % 5]}" transform="rotate(${i * 40} ${(i * 83) % 356} ${(i * 47) % 120 + 26})"/>`) : "")
    + each(13, i => { const x = 6 + i * 29, y = 190 - i % 3 * 5, c = ["#17132B", "#221A38"][i % 2]; return (won ? `<path d="M${x - 9} ${y}l-6-26M${x + 9} ${y}l6-28" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` : "") + `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><rect x="${x - 17}" y="${y + 8}" width="34" height="30" rx="12" fill="${c}"/>`; }) + `</svg>`;
}

/* ---------- a picture for each line, 120 x 72 ---------- */
const strings = (l, x = 8, w = 104) => l.map(y => `<path d="M${x} ${y}H${x + w}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`).join(""), dot = (x, y, t, f = PINK, r = 12) => C(x, y, r, f, 3) + (t ? T(x, y + 5, t, 14, "#fff") : ""), note = (x, y, f = INK) => `<g transform="translate(${x} ${y})"><ellipse rx="7" ry="5.5" fill="${f}" transform="rotate(-20)"/><path d="M6-2V-26" stroke="${f}" stroke-width="3.5"/></g>`;
const ICONS = {
  ring: P("M60 10q22 0 22 26 0 12 8 18H30q8-6 8-18 0-26 22-26z", GOLD) + C(60, 60, 6, INK, 0) + P("M22 22q-8 12 0 26M98 22q8 12 0 26", "", 4),
  beat: P("M60 62Q22 38 30 20q10-16 30 2 20-18 30-2 8 18-30 42z", "#E8433F") + `<path d="M8 38H40l7-14 11 28 9-20 5 6H112" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`,
  change: strings([20, 52]) + `<path d="M34 24Q60 24 60 36T84 48" fill="none" stroke="${PINK}" stroke-width="7"/>` + P("M78 38l16 12-18 8z", PINK, 0) + C(28, 20, 9, PINK, 3),
  strings: strings([16, 36, 56]) + [[30, 16], [60, 36], [90, 56]].map(([x, y], i) => C(x, y, 10, [PINK, SKY, GOLD][i], 3)).join(""),
  home: P("M24 38L60 8 96 38V64H24z", "#E8623E") + P("M16 42L60 6 104 42", "", 6) + R(50, 42, 20, 22, "#6E4426", 2) + R(76, 42, 13, 13, "#FFE28A", 1, 3),
  kick: C(60, 36, 29, CREAM, 5) + C(60, 36, 21, PINK, 3) + T(60, 43, "1 3", 19, "#fff") + P("M36 60l-9 8M84 60l9 8", "", 5),
  engine: R(18, 24, 58, 26, "#3E8FB0", 6) + R(72, 10, 28, 40, "#E8623E") + R(79, 17, 14, 12, "#FFE9A8", 2, 3) + P("M28 24V10h12v14", INK) + [32, 56, 86].map(x => C(x, 56, 10, GOLD, 4)).join("") + C(22, 6, 5, "#fff", 2),
  gap: P("M0 40H42V72H0zM78 40h42V72H78z", "#8FB36B") + `<path d="M34 28Q60 0 86 26" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>` + C(30, 31, 8, PINK, 3) + P("M84 18l5 12-12-2", "", 4),
  boom: P("M60 4l9 16 18-8-5 19 20 5-18 10 9 18-20-4-3 12-12-11-14 10 1-18-23 2 15-15-15-14 21 1z", GOLD) + T(61, 45, "BOOM", 17),
  early: C(60, 40, 25, CREAM, 5) + P("M60 40V24M60 40l11 6", "", 5) + C(38, 14, 9, "#E8433F") + C(82, 14, 9, "#E8433F") + P("M42 60l-7 9M78 60l7 9", "", 5),
  three: R(6, 14, 108, 44, "#6E4426") + [33, 60, 87].map(x => `<path d="M${x} 14V58" stroke="#D8CFC0" stroke-width="4"/>`).join("") + `<path d="M6 28H114M6 44H114" stroke="#EADFCB" stroke-width="3"/>` + dot(74, 44, "3"),
  f: P("M34 6V68", "", 6) + P("M36 8H98L84 26l14 18H36z", PINK) + T(58, 35, "F", 26, "#fff"),
  loop: `<path d="M34 18H86A18 18 0 0 1 86 54H34A18 18 0 0 1 34 18z" fill="none" ${o(6)}/>` + P("M54 6l16 12-16 12z", INK, 0) + [[34, 18, PINK], [86, 18, SKY], [86, 54, GOLD], [34, 54, "#7DB46C"]].map(([x, y, c]) => C(x, y, 9, c, 3)).join(""),
  garage: P("M14 28L60 6l46 22V66H14z", "#C9705A") + R(28, 30, 64, 36, "#EDE6D6") + `<path d="M28 42H92M28 54H92" stroke="${INK}" stroke-width="3"/>` + R(54, 57, 12, 5, INK, 2, 0),
  up2: P("M10 66V52H44V36H78V20H112V66z", "#8ECAE6") + `<path d="M22 40Q30 10 62 14" fill="none" stroke="${PINK}" stroke-width="6" stroke-linecap="round"/>` + P("M58 4l18 10-16 11z", PINK, 0),
  octave: `<path d="M12 62Q32-14 54 60Q72 2 92 60" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>` + C(100, 40, 14, "#E8623E") + P("M90 31q10 8 20 0M90 49q10-8 20 0", "", 3) + P("M4 68H116", "", 4),
  five: strings([20, 52]) + `<path d="M36 52L82 20" ${o(5)}/>` + dot(36, 52, "R") + dot(82, 20, "5", "#3E8FB0"),
  shape: strings([14, 36, 58]) + P("M24 58L62 36 62 14", "", 5) + dot(24, 58, "R") + dot(62, 36, "5", "#3E8FB0") + dot(62, 14, "8", "#D98A1F"),
  sneaky: [[22, 54, 24], [46, 36, 20], [70, 48, 24], [94, 26, 20]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a + 40})"><ellipse rx="7" ry="10" cy="-3" fill="${INK}"/><ellipse rx="5" ry="5" cy="13" fill="${INK}"/></g>`).join(""),
  mirror: P("M60 0V10", "", 4) + C(60, 38, 27, "#CFE3EE", 5) + `<path d="M35 28H85M34 46H86M50 13Q42 38 50 63M70 13Q78 38 70 63" fill="none" stroke="#6F93A8" stroke-width="3"/>` + [[16, 18], [104, 16], [18, 58], [102, 58]].map(([x, y]) => `<path d="M0-9L2.5-2.5 9 0 2.5 2.5 0 9-2.5 2.5-9 0-2.5-2.5z" fill="#fff" stroke="${INK}" stroke-width="1.5" transform="translate(${x} ${y})"/>`).join(""),
  shuffle: [[-22, 34, "#E8433F"], [0, 58, INK], [22, 84, PINK]].map(([a, x, c]) => `<g transform="translate(${x} 40) rotate(${a})">${R(-14, -24, 32, 46, CREAM, 5)}${P("M2 9Q-10 0-6-7 0-13 2-5 4-13 10-7 14 0 2 9z", c, 0)}</g>`).join(""),
  walk: P("M8 66H30V54H50V42H70V30H90V18H112V66z", "#E9A05C") + note(22, 46) + note(42, 36) + note(62, 26, PINK),
  four: P("M58 26V70", "", 7) + P("M22 8H84L104 24 84 40H22z", "#3E9D5B") + T(56, 32, "D  4", 22, "#fff"),
  turn: P("M60 4L104 36 60 68 16 36z", GOLD, 5) + `<path d="M48 50V34a12 12 0 0 1 24 0v6" fill="none" ${o(6)}/>` + P("M62 38h20L72 52z", INK, 0),
  last: C(56, 38, 29, INK, 3) + C(56, 38, 20, "none", 1) + `<circle cx="56" cy="38" r="22" fill="none" stroke="#6b625e" stroke-width="2"/>` + C(56, 38, 10, PINK, 3) + C(56, 38, 2.5, INK, 0) + P("M100 6V34L76 44", "", 5),
  pocket: P("M26 8H94V44Q94 66 60 68 26 66 26 44z", "#4D6FE0") + `<path d="M33 24H87M33 24V44Q34 58 60 61 86 58 87 44V24" fill="none" stroke="#FFD98A" stroke-width="3" stroke-dasharray="6 5"/>` + note(50, 18, INK) + note(74, 14, PINK),
  rubber: `<path d="M22 36Q60-6 98 36Q60 78 22 36z" fill="none" stroke="${INK}" stroke-width="11"/><path d="M22 36Q60-6 98 36Q60 78 22 36z" fill="none" stroke="#E8623E" stroke-width="5"/>` + C(14, 36, 8, SKY, 3) + C(106, 36, 8, SKY, 3) + T(60, 43, "&", 22),
  fill: P("M34 26H86L79 66H41z", "#fff") + P("M37 40Q50 34 60 40T83 40L79 66H41z", SKY, 3) + P("M34 26H86", "", 5) + P("M58 4q10 12 0 16-10-4 0-16z", "#3E8FB0", 3),
  quick: P("M34 20Q48 34 62 28L98 46Q108 52 104 60H34z", "#E8433F") + P("M32 60H106", "#fff", 7) + P("M66 32l-5 8M76 37l-5 8", "", 3) + P("M4 28H24M10 42H26M2 56H22", "", 4),
  final: each(9, i => `<path d="M60 34L${60 + 44 * Math.cos(i * .698)} ${34 + 30 * Math.sin(i * .698)}" stroke="${[PINK, "#E8623E", "#3E8FB0"][i % 3]}" stroke-width="6" stroke-linecap="round" stroke-dasharray="16 8"/>`) + C(60, 34, 10, GOLD, 3) + each(4, i => C([12, 106, 24, 98][i], [14, 12, 60, 62][i], 4, GOLD, 2))
};
const icon = id => `<svg viewBox="0 0 120 72" aria-hidden="true">${ICONS[id] || ""}</svg>`;
window.BassWorld = { DRUMS, GUITAR, GEAR, art: { P, R, C, T, each, o, INK, PINK, SKY, GOLD, CREAM, note }, BAND, at, room, gig, icon, ICONS, PLACES, TINT: PLACES.map(p => p.tint) };
})();
