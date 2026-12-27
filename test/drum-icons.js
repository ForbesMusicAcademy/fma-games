/* Drum Along's 30 tile pictures, one for what each groove is called: drawn like Bass Along's (bass-world.js), 120 x 72, same ink and colours.
   Load after bass-world.js. Real notation stays in the game itself, large (Dave, 27 Dec 2026). */
(function(){
"use strict";
const { P, R, C, T, each, o, INK, PINK, SKY, GOLD, CREAM } = BassWorld.art, ORANGE = "#E8623E", GREEN = "#7DB46C", BLUE = "#3E8FB0", RED = "#E8433F", WOOD = "#E9B872";
const kick = (x, y, r, f = PINK) => C(x, y, r, CREAM, r > 20 ? 5 : 4) + C(x, y, r * .7, f, 3) + P(`M${x - r * .8} ${y + r * .82}l${-r * .3} ${r * .26}M${x + r * .8} ${y + r * .82}l${r * .3} ${r * .26}`, "", 4);
const tom = (x, y, w, h, f) => P(`M${x - w} ${y}V${y + h}Q${x} ${y + h + w * .5} ${x + w} ${y + h}V${y}z`, f) + `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .34}" fill="#fff" ${o(4)}/>`;
const cym = (x, y, w, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M${-w} 3Q${-w * .3}-4 ${-w * .2}-6 0-14 ${w * .2}-6 ${w * .3}-4 ${w} 3Q0 9 ${-w} 3z" fill="${GOLD}" ${o(4)}/></g>`;
const stick = (x, y, a, l = 58) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0-3.6V3.6L${l * .8} 2.2V-2.2z" fill="${WOOD}" ${o(3.5)}/><ellipse cx="${l * .87}" rx="${l * .1}" ry="4.6" fill="#F6D8A2" ${o(3.5)}/></g>`;
const hop = (d, w = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-dasharray="2 9" stroke-linecap="round"/>`, beam = (x, y, n = 4, f = INK) => each(n, i => `<ellipse cx="${x + i * 21}" cy="${y}" rx="7.5" ry="5.8" fill="${i ? f : PINK}" transform="rotate(-20 ${x + i * 21} ${y})"/><path d="M${x + 6 + i * 21} ${y - 2}V${y - 36}" stroke="${f}" stroke-width="3.5"/>`) + `<path d="M${x + 5} ${y - 34}h${(n - 1) * 21 + 3}M${x + 5} ${y - 24}h${(n - 1) * 21 + 3}" stroke="${f}" stroke-width="6.5"/>`;
const bucket = (x, y, f) => P(`M${x - 25} ${y}h50l-7 36h-36z`, f) + P(`M${x - 25} ${y}Q${x} ${y - 32} ${x + 25} ${y}`, "", 4), drop = (x, y, f = BLUE) => P(`M${x} ${y}q9 11 0 15-9-4 0-15z`, f, 3);
const block = (x, y, s, f) => R(x - 11, y - 13, 22, 26, f, 6) + T(x, y + 6, s, 16, "#fff");
const burst = (x, y, r, f = GOLD) => `<path d="${each(16, i => { const q = i % 2 ? r * .6 : r, a = i * Math.PI / 8; return `${i ? "L" : "M"}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; })}z" fill="${f}" ${o(4)}/>`;
const ICONS = {
  // First beats
  kicks: [[18, PINK], [46, SKY], [74, GOLD], [102, GREEN]].map(([x, f]) => kick(x, 36, 12.5, f)).join(""),
  hats: P("M34 22V66M22 66H46", "", 4) + cym(34, 26, 25) + `<g transform="translate(34 14) scale(1 -1)">${cym(0, 0, 25)}</g>` + kick(84, 40, 24),
  rock: P("M18 62L26 32 48 14 76 12 98 30 106 62z", "#A79F92", 5) + P("M48 14l8 20-14 14M76 12l-4 16 14 12", "", 3) + P("M64 20l-16 24h12l-6 20 20-28H62l8-16z", GOLD, 3.5),
  double: kick(80, 34, 23, SKY) + kick(44, 38, 26),
  move: `<g opacity=".35">${kick(24, 40, 17)}</g>` + kick(88, 38, 23) + hop("M22 14Q50 0 76 10") + P("M74 2l14 12-18 4z", PINK, 0),
  // Fills
  singles: [["R", BLUE, 20], ["L", PINK, 52], ["R", BLUE, 20], ["L", PINK, 52]].map(([s, f, y], i) => C(18 + i * 28, y, 12.5, f, 4) + T(18 + i * 28, y + 5.5, s, 15, "#fff")).join(""),
  fill: bucket(60, 30, SKY) + P("M38 40Q50 34 60 40T82 40", "", 3) + drop(60, 6) + drop(30, 10) + drop(90, 10),
  land: cym(60, 56, 44) + P("M60 58V70M46 70H74", "", 4) + P("M60 40L42 22H53V4H67V22H78z", PINK) + P("M16 44l-10-8M104 44l10-8M24 34l-6-10M96 34l6-10", "", 4),
  toms: tom(22, 30, 14, 18, PINK) + tom(58, 32, 16, 20, SKY) + tom(97, 36, 18, 22, GOLD) + `<path d="M20 14Q56-2 90 14" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` + P("M86 6l13 13-17 1z", INK, 0),
  tomfill: tom(60, 34, 30, 22, ORANGE) + `<ellipse cx="60" cy="34" rx="23" ry="6.5" fill="${SKY}" stroke="${INK}" stroke-width="3"/>` + drop(60, 6) + drop(38, 12) + drop(82, 12),
  // Loud and soft
  accents: [44, 14, 14, 44, 14, 14].map((h, i) => R(9 + i * 17.5, 64 - h, 13, h, h > 20 ? PINK : "#fff", 4, 3.5)).join("") + [15.5, 68].map(x => P(`M${x - 7} 3l14 6-14 6`, "", 4)).join(""),
  semis: beam(24, 58),
  semifill: P("M35 40h50l-7 28h-36z", GREEN) + P("M38 50Q50 44 60 50T82 50", "", 3) + `<g transform="translate(26 4) scale(.62)">${beam(12, 38)}</g>`,
  ghosts: P("M34 66V32a26 26 0 0 1 52 0V66l-9-8-8 8-9-8-9 8-8-8z", "#fff", 5) + `<ellipse cx="51" cy="32" rx="4" ry="6" fill="${INK}"/><ellipse cx="69" cy="32" rx="4" ry="6" fill="${INK}"/><ellipse cx="60" cy="46" rx="4" ry="4.5" fill="${INK}"/>` + C(42, 41, 4, "#F7A8D3", 0) + C(78, 41, 4, "#F7A8D3", 0),
  cross: C(60, 38, 31, "#D8CFC0", 5) + C(60, 38, 24, "#fff", 3) + stick(14, 52, -18, 98),
  // Rudiments on the kit
  doubles: P("M6 62H114", "", 5) + hop("M34 58Q48 22 62 58Q72 36 82 58") + stick(108, 8, 145, 78) + C(34, 58, 5, PINK, 3) + C(62, 58, 5, PINK, 3),
  paradiddle: ["R", "L", "R", "R"].map((s, i) => block(20 + i * 27, i === 1 ? 46 : 28, s, s === "L" ? PINK : BLUE)).join("") + P("M10 66H110", "", 4),
  parakit: `<path d="M60 8A28 28 0 1 1 33 28" fill="none" ${o(5)}/>` + P("M24 34l6-17 13 12z", INK, 0) + [[60, 8, PINK], [89, 36, SKY], [60, 64, GOLD], [32, 44, GREEN]].map(([x, y, f]) => C(x, y, 8, f, 3)).join(""),
  flams: burst(76, 36, 32, GOLD) + C(76, 36, 12, PINK) + C(28, 46, 8, SKY) + hop("M28 32Q42 12 58 22", 3.5),
  drags: burst(84, 36, 30, GOLD) + C(84, 36, 12, PINK) + C(16, 48, 7, SKY) + C(38, 48, 7, SKY) + hop("M16 34Q27 18 38 36M40 32Q48 18 60 24", 3.5),
  // New feels
  half: P("M84 44Q86 22 98 24q12 2 10 14-2 10-16 14z", GREEN) + C(100, 33, 2.6, INK, 0) + P("M30 52v12h13V52M70 52v12h13V52", GREEN) + P("M18 54Q18 12 56 12T94 54z", "#B5793E", 5) + `<path d="M56 14L42 34 48 53M56 14L70 34 64 53M42 34H22M70 34H90M42 34H70" fill="none" stroke="${INK}" stroke-width="3"/>`,
  four: P("M32 14H88L112 64H8z", "#5B3A86", 5) + P("M32 14H60V37H21z", PINK) + P("M60 14H88L99 37H60z", SKY) + P("M21 37H60V64H8z", GOLD) + P("M60 37H99L112 64H60z", GREEN),
  offbeat: P("M60 24V68M46 68H74", "", 4) + cym(60, 38, 34) + `<g transform="translate(60 20) rotate(-9) scale(1 -1)">${cym(0, 0, 34)}</g>` + T(14, 38, "&amp;", 24, PINK) + T(106, 38, "&amp;", 24, PINK),
  dotted: `<ellipse cx="50" cy="54" rx="15" ry="11" fill="${INK}" transform="rotate(-20 50 54)"/><path d="M63 50V6" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` + C(84, 52, 8, PINK, 4),
  shuffle: `<path d="M12 18H36Q54 18 62 36T88 54H96M12 54H36Q54 54 62 36T88 18H96" fill="none" ${o(12)}/><path d="M12 18H36Q54 18 62 36T88 54H96" fill="none" stroke="${PINK}" stroke-width="5" stroke-linecap="round"/><path d="M12 54H36Q54 54 62 36T88 18H96" fill="none" stroke="${SKY}" stroke-width="5" stroke-linecap="round"/>` + P("M94 8l18 10-18 10z", SKY) + P("M94 44l18 10-18 10z", PINK),
  // Show time
  rim: tom(44, 40, 30, 18, RED) + burst(74, 38, 14) + stick(4, 14, 22, 78) + P("M96 14q11 0 11 13 0 6 4 9H81q4-3 4-9 0-13 11-13z", GOLD) + C(96, 41, 3.5, INK, 0),
  moeller: stick(8, 58, -28, 52) + `<path d="M52 34Q66 4 80 24T70 50Q66 66 88 60T112 40" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M52 34Q66 4 80 24T70 50Q66 66 88 60T112 40" fill="none" stroke="${PINK}" stroke-width="2.5" stroke-linecap="round"/>` + P("M104 22l4-10M114 28l5-7", "", 4),
  buzz: `<ellipse cx="52" cy="20" rx="13" ry="17" fill="#fff" ${o(4)} transform="rotate(-24 52 20)"/><ellipse cx="72" cy="20" rx="13" ry="17" fill="#fff" ${o(4)} transform="rotate(18 72 20)"/><ellipse cx="62" cy="44" rx="31" ry="20" fill="${GOLD}" ${o(5)}/><path d="M52 26V62M66 25V63M80 30V58" stroke="${INK}" stroke-width="7"/>` + C(40, 40, 3.6, INK, 0) + P("M36 50q5 5 10 1", "", 3) + P("M94 44l9 0", "", 5) + hop("M2 24Q10 40 22 34", 3.5),
  down: [[16, 14, PINK], [44, 26, SKY], [73, 38, GREEN], [103, 48, GOLD]].map(([x, y, f], i) => tom(x, y, 12 + i, 11, f)).join("") + P("M62 6q22 2 30 18M97 15l-4 12-11-6", "", 4),
  big: P("M38 8H82V26Q82 48 60 50 38 48 38 26z", GOLD, 5) + P("M38 14H22q0 20 18 22M82 14H98q0 20-18 22", "", 5) + P("M60 50V60", "", 7) + R(42, 58, 36, 10, "#6E4426", 3) + `<path d="M60 15l4 9 10 1-7 6 2 10-9-5-9 5 2-10-7-6 10-1z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`
};
for(const k in BassWorld.ICONS) delete BassWorld.ICONS[k]; Object.assign(BassWorld.ICONS, ICONS);
})();
