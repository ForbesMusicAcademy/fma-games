/* The tile pictures for Piano Along (28 Dec 2026), 120 x 72, the same ink and colours as the others. Parts that share a name with a guitar part share its
   picture, so guitar-icons.js loads first. These are the ones that are piano's own. */
(function(){
"use strict";
const { P, R, C, T, each, INK, PINK, SKY, GOLD, CREAM, note } = BassWorld.art, { line, hop, E, foot, arrow, burst, star, num } = BassWorld.kit, W = BassWorld.ICONS;
const BLUE = "#3E8FB0", GREEN = "#7DB46C", BROWN = "#6E4426", WOOD = "#E9B872", g = (x, y, k, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
// a few keys of a piano: n white keys from C or wherever, lit = { index: colour }, black = which gaps have a black key, dark = { gap: colour }
const keys = (x, y, w, h, n, lit = {}, black = [0, 1, 3, 4, 5], dark = {}) => each(n, i => R(x + i * w / n, y, w / n, h, lit[i] || "#fff", 2, 3.5)) + black.filter(i => i < n - 1).map(i => R(x + (i + 1) * w / n - w / n * .3, y, w / n * .6, h * .58, dark[i] || INK, 2, 3)).join("");
const door = (x, f) => R(x, 10, 34, 54, f, 3, 5) + C(x + 27, 39, 3, GOLD, 2.5), rocket = (x, y, k, r) => g(x, y, k, P("M-10 18V-10Q-10-26 0-34 10-26 10-10V18z", "#fff") + C(0, -8, 5, SKY, 3) + P("M-10 4L-22 20H-10zM10 4L22 20H10z", "#E8433F") + P("M-6 20L0 34 6 20z", GOLD, 3), r), giant = (x, f) => P(`M${x - 23} 66V34Q${x - 23} 10 ${x} 10T${x + 23} 34V66z`, f, 5) + C(x - 8, 32, 3, INK, 0) + C(x + 8, 32, 3, INK, 0) + line(`M${x - 13} 24l9 4M${x + 13} 24l-9 4M${x - 9} 47H${x + 9}`, INK, 4), bubble = (x, y, t, f, s) => P(`M${x} ${y}h40v32h-${s > 0 ? 14 : 26}l${-10 * s} 11v-11h-${s > 0 ? 16 : 14}z`, f) + T(x + 20, y + 23, t, 20, "#fff");
Object.assign(W, {
  tb2: door(20, PINK) + door(66, BLUE) + R(8, 62, 104, 6, BROWN, 2, 0), tb3: W.tb2, tb4: R(8, 27, 16, 18, PINK, 6) + R(31, 27, 16, 18, PINK, 6) + R(54, 27, 58, 18, BLUE, 8),
  ti3: keys(12, 10, 96, 52, 5, { 1: PINK, 4: BLUE }, [0, 1, 3]), ti4: line("M8 62H112", INK, 4) + hop("M12 60Q24 6 42 60Q54 22 68 60Q78 36 88 60", 4) + C(98, 46, 13, PINK), ta3: R(28, 44, 64, 20, "#8E97A3", 4, 5) + E(60, 40, 24, 10, "#E8433F") + arrow("M60 4V20", "M49 17h22L60 32z", GOLD), ta4: rocket(40, 38, .92, 18) + rocket(82, 38, .92, 18),
  kb2: keys(12, 10, 96, 52, 5, {}, [0, 1, 3], { 1: PINK }), ki3: P("M6 66V30Q10 6 60 6T114 30V66z", "#4A4F66", 5) + P("M30 66V44Q30 24 60 24T90 44V66z", "#171432", 4) + P("M60 34l9 10-9 16-9-16z", "#4FC3D9", 3), ka3: giant(34, GREEN) + giant(86, BLUE),
  oi2: R(8, 24, 104, 26, GOLD, 6, 5) + R(40, 29, 40, 16, "#D8F2C4", 7, 3.5) + E(60, 37, 8, 5, "#fff", 3) + line("M50 30V44M70 30V44", INK, 3), bb3: keys(10, 26, 100, 40, 5, { 0: PINK, 3: GOLD }, [0, 1, 3, 4]) + hop("M22 22Q50-8 76 16", 4) + P("M70 8l14 12-17 4z", INK, 0),
  bi3: keys(8, 12, 104, 48, 6, { 1: PINK, 4: PINK }, [0, 1, 3, 4]) + arrow("M36 50H56", "M54 41l15 9-15 9z", GOLD), ba2: P("M84 6a24 24 0 1 0 22 34A20 20 0 0 1 84 6z", GOLD, 4) + foot(14, 58, 65, .8) + foot(34, 44, 65, .8) + foot(54, 60, 65, .8),
  rb1: bubble(12, 8, "R", PINK, 1) + bubble(66, 20, "L", BLUE, -1), rb2: note(30, 58, BLUE) + note(94, 34, PINK) + arrow("M44 50L70 30", "M64 22l16 1-7 14z", GOLD), rb3: keys(10, 8, 100, 40, 6, { 0: PINK }, [0, 2, 3, 4]) + arrow("M18 68V60", "M9 62L18 50l9 12z", GOLD), rb4: W.rb3,
  ra2: T(28, 50, "4", 42, PINK) + line("M50 20H66M50 36H72M50 52H66", INK, 4) + R(80, 10, 26, 14, BLUE, 6) + R(80, 48, 26, 14, BLUE, 6) + line("M93 24V48", INK, 5)
});
})();
