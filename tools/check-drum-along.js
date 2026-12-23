// node tools/check-drum-along.js : checks every groove, the marking for a whole kit, and that the sticks land where and when they should.
require("../rudiments-data.js"); require("../drum-along-data.js"); require("../drum-motion.js"); const assert = require("assert");
const { SETS, G, DRUMS, PADS, compile, repeat, KitJudge, ownBar } = globalThis.DrumAlong, M = globalThis.Motion, Rud = globalThis.Rudiments;
assert.equal(SETS.length, 6); assert(SETS.every(s => s.grooves.length === 5)); assert.equal(Object.keys(G).length, 30);
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, noise = s => s * Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.283 * rnd());
const play = (c, fn) => { const ns = c.notes.map(n => Object.assign({}, n)), J = KitJudge(ns, () => {}, Rud), hs = ns.flatMap((n, i) => fn(n, i).map(h => Object.assign({ vel: .7, hand: null, dr: n.dr }, h))).sort((a, b) => a.t - b.t); hs.forEach(J.hit); J.sweep(1e9); return { J, ns, pct: J.score() }; };
const full = (n, d) => [...Array(n.gr)].map((_, k) => ({ t: n.t + d - (k + 1) * .045 })).concat({ t: n.t + d });
for(const id in G) for(const rate of [.62, .8, 1]){
  const g = G[id], c = compile(repeat(g, 2), g.bpm * rate), N = id + " x" + rate;
  // one drum at a time for each hand, and never two hits by one limb at once
  for(const h of ["R", "L", "F"]){ const l = c.notes.filter(n => n.hand === h); l.forEach((n, i) => i && assert(n.t > l[i - 1].t + .05, N + " " + h)); }
  assert.equal(play(c, n => full(n, 0)).pct, 100, N + " perfect"); assert(play(c, n => full(n, .02)).pct >= 95, N + " 20 ms late");
  const good = play(c, n => full(n, noise(.022))).pct; assert(good >= 80, N + " a steady student " + good);
  assert.equal(play(c, () => []).pct, 0); if(c.notes.length > 8) assert(play(c, (n, k) => k % 2 ? [] : full(n, 0)).pct < 60, N + " half the notes");
  // the right rhythm on the wrong drums scores nothing
  const swap = { sn: "k", k: "sn", rd: "hi", hh: "rd", cr: "fl", hi: "rd", mi: "cr", fl: "mi" }; const wr = play(c, n => c.notes.some(m => m.dr === swap[n.dr] && Math.abs(m.t - n.t) < .14) ? [] : [{ t: n.t, dr: swap[n.dr] }]).pct; assert(wr <= 10, N + " wrong drums " + wr);   // left out where the other drum is written there too: that hit would be right
  // mashing every drum doesn't earn a star
  let once = 0; const m = play(c, () => once++ ? [] : Object.keys(DRUMS).flatMap(dr => Array.from({ length: Math.floor(c.end / .1) }, (_, i) => ({ t: i * .1, dr })))).pct; assert(m < 50, N + " mashing gets " + m);
  // the sticks: the tip (or shoulder, or butt) meets the head to 3 mm in height and 2 cm across at every hit, no faster than a real arm, and never jumps
  for(const h of ["R", "L"]){ const H = new M.Hand(c.hits, c.len, h); let last = null, top = 0;
    c.hits.filter(e => e.hand === h && e.tech !== "cross").forEach(e => { const d = M.V.sub(H.pose(e.t + 1e-6).contact, M.aim(e).p), across = Math.hypot(d[0], d[2]); assert(Math.abs(d[1]) < .003, `${N} ${h} is ${(d[1] * 1000).toFixed(1)} mm off the head`); assert(across < .02, `${N} ${h} lands ${(across * 1000).toFixed()} mm across`); });
    for(let t = 0; t < c.len; t += .004){ const p = H.pose(t).tip; if(last) top = Math.max(top, M.V.len(M.V.sub(p, last)) / .004); last = p; } assert(top < 16, `${N} ${h} stick at ${top.toFixed(1)} m/s`); }
}
assert(Object.values(PADS).every(d => d === "" || DRUMS[d])); assert.equal(new Set(Object.values(PADS).filter(Boolean)).size, 8);
// a beat a student makes: every square they fill is played, by a hand that's free
for(let k = 0; k < 400; k++){ const cells = new Set(); for(let i = 0; i < 16; i++){ let hands = 0; for(const d in DRUMS) if(rnd() < .2 && (d === "k" || hands++ < 2)) cells.add(d + ":" + i); } const c = compile([ownBar([...cells])], 88); assert.equal(c.notes.length, cells.size); assert(c.notes.every(n => cells.has(n.dr + ":" + Math.round(n.tick / 3)))); }
console.log("30 grooves at 3 speeds: written right, marked right, and the sticks land on the drums");
