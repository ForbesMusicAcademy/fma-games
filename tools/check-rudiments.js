// node tools/check-rudiments.js : checks rudiments-data.js against the published stickings, and the marking.
require("../rudiments-data.js"); const { RUDS, STOPS, stretch, Judge, winOf } = globalThis.Rudiments, assert = require("assert");
// Stickings as published (names and order: pas.org; letters: the 40-rudiment chart on musescore.com, checked 23 Dec 2026)
const PUB = { 1: "RLRL", 2: "RLRL", 3: "RLRLRLR LRLRLRL", 4: "RL", 5: "RRRLLL", 6: "RRLL", 7: "RRLLR LLRRL", 8: "RLLRRL", 9: "RRLLRRL", 10: "RRLLRRLLR LLRRLLRRL",
  11: "RRLLRRLLRL", 12: "RRLLRRLLRRL", 13: "RRLLRRLLRRLLR LLRRLLRRLLRRL", 14: "RRLLRRLLRRLLRRL", 15: "RRLLRRLLRRLLRRLLR LLRRLLRRLLRRLLRRL",
  16: "RLRR LRLL", 17: "RLRLRR LRLRLL", 18: "RLRLRLRR LRLRLRLL", 19: "RLRRLL", 20: "lR rL", 21: "lRLR rLRL", 22: "lRR rLL", 23: "lRLRLlR rLRLRrL",
  24: "lRLRR rLRLL", 25: "lRRLR rLLRL", 26: "lRLRRLL rLRLLRR", 27: "lRLRrL", 28: "lRRL", 29: "lRLrLR", 30: "lRLLR rLRRL", 31: "llR rrL", 32: "llRL rrLR",
  33: "llRllRL rrLrrLR", 34: "llRLR", 35: "RRLRR LLRLL", 36: "RllRLRR LrrLRLL", 37: "RllRllRLRR LrrLrrLRLL", 38: "llRLRL rrLRLR", 39: "llRllRLRL rrLrrLRLR", 40: "llRllRllRLRL rrLrrLrrLRLR" };
const ids = STOPS.flatMap(s => s.ids); assert.equal(ids.length, 40); assert.equal(new Set(ids).size, 40);
const strokes = { 7: 5, 8: 6, 9: 7, 10: 9, 11: 10, 12: 11, 13: 13, 14: 15, 15: 17 };
for(let i = 1; i <= 40; i++){
  const r = RUDS[i], s = r.cycle.R.map(n => (n.h === "R" ? "l" : "r").repeat(n.gr) + n.h).join("");
  assert.equal(s, PUB[i].replace(/ /g, ""), i + " " + r.name);
  if(strokes[i]) assert.equal(r.cycle.R.length / (r.half ? 1 : 2), strokes[i], r.name + " stroke count");
  assert(r.bpm[0] < r.bpm[1] && r.bpm[1] < r.bpm[2], r.name + " speeds " + r.bpm);
  const st = stretch(i, 32, 0, "both"); st.notes.forEach((n, k) => k && assert(n.b > st.notes[k - 1].b, r.name));
  assert(Math.abs(st.len / r.bpb - Math.round(st.len / r.bpb)) < 1e-6, r.name + " whole bars"); assert(st.len >= 20 && st.len <= 44, r.name + " " + st.len);
}
// marking: play every rudiment at every speed as different players
const play = (id, sp, fn) => {
  const spb = 60 / RUDS[id].bpm[sp], ns = stretch(id, 32, 0, "both").notes.map(n => Object.assign({}, n, { t: n.b * spb, buzz: n.buzz * spb }));
  ns.forEach((n, i) => { n.win = winOf(i ? n.t - ns[i - 1].t : 9, i < ns.length - 1 ? ns[i + 1].t - n.t : 9); });
  const hits = []; ns.forEach((n, i) => fn(n, i).forEach(h => hits.push(Object.assign({ vel: .7, hand: null }, h)))); hits.sort((a, b) => a.t - b.t);
  const J = Judge(ns, () => {}); hits.forEach(J.hit); J.sweep(1e9); return { J, ns, pct: J.score() };
};
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, noise = s => s * Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.283 * rnd());
const full = (n, d) => { const g = []; for(let k = n.gr; k; k--) g.push({ t: n.t + d - k * .045 }); return [...g, { t: n.t + d }]; };
for(let i = 1; i <= 40; i++) for(let sp = 0; sp < 3; sp++){
  const N = RUDS[i].name + " " + sp;
  let r = play(i, sp, n => full(n, 0)); assert.equal(r.pct, 100, N + " perfect"); assert.equal(r.J.extras, 0, N + " extras " + r.J.extras);
  if(RUDS[i].flams || RUDS[i].drags) assert(r.ns.every(n => !n.gr || n.heard === n.gr), N + " grace notes heard");
  assert.equal(play(i, sp, n => [{ t: n.t }]).pct, 100, N + ": a kit that drops grace notes costs nothing");
  assert(play(i, sp, n => full(n, .02)).pct >= 95, N + " 20 ms late");
  assert(play(i, sp, n => full(n, -.02)).pct >= 95, N + " 20 ms early");
  const good = play(i, sp, n => full(n, noise(.022))).pct; assert(good >= 80, N + " a steady student " + good);
  assert.equal(play(i, sp, () => []).pct, 0); assert(play(i, sp, (n, k) => k % 2 ? [] : full(n, 0)).pct < 60, N + " half the notes");
  const w = play(i, sp, n => [{ t: n.t, hand: n.h === "R" ? "L" : "R" }]).pct; assert.equal(w, 50, N + " wrong hands " + w);
}
// buzzes: the bounces after each stroke aren't strays. Mashing the pad doesn't earn a star.
const bz = play(4, 0, n => [0, .05, .1, .15].map(d => ({ t: n.t + d }))); assert.equal(bz.pct, 100); assert.equal(bz.J.extras, 0);
for(const gap of [.05, .07, .09, .12]) for(const i of [1, 16, 7, 22, 38]){
  const spb = 60 / RUDS[i].bpm[0], end = stretch(i, 32, 0, "both").len * spb; let done = false;
  const m = play(i, 0, () => { if(done) return []; done = true; const h = []; for(let t = 0; t < end; t += gap) h.push({ t }); return h; }).pct;
  assert(m < 80, `mashing every ${gap}s on ${RUDS[i].name} gets ${m}`);
}
console.log("all 40 rudiments match the published stickings; marking checks pass");
