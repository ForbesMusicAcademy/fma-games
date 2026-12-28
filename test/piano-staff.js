/* The music in Piano Along (28 Dec 2026), on a plain canvas. Real notation, large, scrolling right to left to the pink line. The treble staff on its own
   until a part has a left hand in it, then both. Beginner note heads carry their letter; from Intermediate they're plain.
   Sharps are written every time, with no key signature, and a natural where the same line had a sharp earlier in the bar.
   A key you hit turns green on the beat, blue if it was early, orange if it was late. A wrong key shows in red where it sits on the staff.
   The same shape as the tab (bass-draw.js): new Staff(canvas), .load(piece, { letters }), .size(w, h), .draw(t), .oops(key, t). t = seconds into the song.
   piece = PianoAlong.compile. Glyphs are Bravura (lib/font), the standard music font. */
(function(){
"use strict";
const INK = "#26211f", PINK = "#CD499D", RED = "#D62828", MUTED = "#6B6558", FAINT = "#C9C2B2", LINE = "#A8A294", TIME = ["#3E7D4C", "#1F6F96", "#C25E00"], ONTIME = .05;
const G = { treble: "\uE050", bass: "\uE062", four: "\uE084", w: "\uE0A2", h: "\uE0A3", q: "\uE0A4", rw: "\uE4E3", rh: "\uE4E4", rq: "\uE4E5", re: "\uE4E6", rs: "\uE4E7", eu: "\uE240", ed: "\uE241", su: "\uE242", sd: "\uE243", dot: "\uE1E7", sharp: "\uE262", nat: "\uE261" };
const TOP = [10, -2], MID = [6, -6], N = (x, z, w) => { x.font = `${w || 900} ${z}px Nunito, system-ui, sans-serif`; };              // steps above middle C of each staff's top line, and its middle line
const dotted = l => [3, 1.5, .75].includes(l), base = l => dotted(l) ? l / 1.5 : l;
class Staff {
  constructor(cv){ this.cv = cv; this.x = cv.getContext("2d"); }
  size(w, h){ const d = Math.min(2, window.devicePixelRatio || 1); if(!w || !h || (this.w === w && this.h === h && this.d === d)) return; Object.assign(this, { w, h, d }); this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d); }
  oops(m, t){ this.bad = { m, t }; }
  load(c, o){
    this.c = c; this.bad = null; this.letters = !!(o && o.letters); const vs = this.vs = c.voices.map((v, k) => v.map(q => Object.assign({}, q, { v: k }))), n = c.bars.length; this.two = c.two;
    // a hand with a whole bar off gets a whole bar's rest
    if(this.two) vs.forEach((v, k) => { for(let b = 0; b < n; b++) if(!v.some(q => q.bar === b)) v.push({ v: k, rest: true, bar: b, beat: b * 4, on: 0, len: 4 }); v.sort((a, b) => a.beat - b.beat); });
    let gap = 9; const at = [...new Set(vs.flat().filter(q => !q.rest).map(q => Math.round(q.beat * 1000) / 1000))].sort((a, b) => a - b); at.forEach((b, i) => { if(i) gap = Math.min(gap, b - at[i - 1]); }); this.gap = gap;
    let hi = 10, lo = this.two ? -10 : 2;
    this.items = []; this.beams = [];
    vs.forEach((v, k) => { const mem = {}; let run = [];
      const close = () => { if(run.length > 1){ const d = this.dir(run.flatMap(q => q.ns), k), b = { k, up: d, qs: run }; run.forEach(q => { q.beam = b; q.up = d; }); this.beams.push(b); } run = []; };
      v.forEach(q => { this.items.push(q); if(q.rest){ close(); return; } const key = a => q.bar + ":" + a;
        q.ns.forEach(n => { hi = Math.max(hi, n.at); lo = Math.min(lo, n.at); }); q.up = this.dir(q.ns, k);
        q.ns = q.ns.map(n => Object.assign(n, { acc: n.sharp ? G.sharp : mem[key(n.at)] ? G.nat : "" })); q.ns.forEach(n => { mem[key(n.at)] = n.sharp; });
        // two keys side by side sit either side of the stem
        const s = q.ns.slice().sort((a, b) => q.up ? a.at - b.at : b.at - a.at); s.forEach((n, i) => { n.side = i && Math.abs(n.at - s[i - 1].at) === 1 && !s[i - 1].side ? 1 : 0; });
        if(q.len < 1){ if(run.length && (Math.floor(run[0].on) !== Math.floor(q.on) || run[0].bar !== q.bar)) close(); run.push(q); } else close(); }); close(); });
    this.hi = hi; this.lo = lo; }
  dir(ns, k){ const a = Math.max(...ns.map(n => n.at)), b = Math.min(...ns.map(n => n.at)); return a - MID[k] < MID[k] - b || a === b && a < MID[k]; }          // stems point to the middle of the staff
  draw(t){
    if(!this.w || !this.c) return; const { x, w, h, c, two } = this, small = w < 560, low = h < 285, tight = low || small;
    // room, in staff spaces: above the top line, the staves, and below them. ledger lines and stems need it
    const head = tight ? 40 : 58, above = Math.max(1.1, (this.hi - 10) / 2 + 1), between = two ? 4.3 : 0, below = two ? Math.max(1.6, (-10 - this.lo) / 2 + 1) : Math.max(1.9, (2 - this.lo) / 2 + 1), tall = above + 4 + (two ? between + 4 : 0) + below, sp = Math.min((h - head) / tall, w / (small ? 19 : 25), 38), spare = (h - head - tall * sp) / 2;
    const tops = [head + spare + above * sp, head + spare + (above + 4 + between) * sp], Y = (at, k) => tops[k] + (TOP[k] - at) * sp / 2, foot = (two ? tops[1] : tops[0]) + 4 * sp, lab = sp * 5.5;
    const big = this.letters, rx = big ? sp * .8 : sp * .59, need = rx * 2.25 + (this.items.some(q => q.ns && q.ns.some(n => n.acc)) ? sp * 1.15 : 0), px = Math.max(small ? 58 : 92, Math.min(150, w / 7.5), need / Math.min(1, this.gap)), play = lab + (w - lab) * (small ? .22 : .27), now = t / c.spb, X = b => play + (b - now) * px;
    x.setTransform(this.d, 0, 0, this.d, 0, 0); x.clearRect(0, 0, w, h); x.lineCap = "butt"; x.lineJoin = "round";
    const fs = sp * 4, gl = (g, a, y, s) => { x.textBaseline = "alphabetic"; x.textAlign = "center"; x.font = `${fs * (s || 1)}px Bravura`; x.fillText(g, a, y); }, text = (s, a, y, z, wt, al) => { N(x, z, wt); x.textBaseline = "middle"; x.textAlign = al || "center"; x.fillText(s, a, y); };
    // the bars, the count and the chords
    const ks = two ? [0, 1] : [0], zc = tight ? 14 : 17, yc = head - zc * .55, yn = tight ? 11 : 18;
    for(let b = Math.max(0, Math.floor(now - 3)); b <= Math.min(c.beats, now + w / px + 1); b++){ const bar = b % 4 === 0;
      if(bar){ const a = X(b) - (rx + sp * (this.items.some(q => q.beat === b && q.ns && q.ns.some(n => n.acc)) ? 1.6 : .75)); x.fillStyle = "#8d877b"; x.fillRect(a - 1.25, tops[0], b === c.beats ? sp * .4 : 2.5, foot - tops[0]); } if(b === c.beats) break;
      x.fillStyle = MUTED; text(b % 4 + 1, X(b), yc, zc, 800); if(px > 70){ x.fillStyle = "#A39B8B"; text("+", X(b + (c.bars[b >> 2].swing ? 2 / 3 : .5)), yc, 13, 700); }
      const C = c.bars[b >> 2].chords.find(k => k.beat === b % 4); if(C && X(b) > lab - 10){ x.fillStyle = INK; text(C.name, X(b) - 7, yn, tight ? 17 : 22, 900, "left"); } }
    x.strokeStyle = LINE; x.lineWidth = Math.max(1, sp * .09); x.beginPath(); ks.forEach(k => { for(let i = 0; i < 5; i++){ x.moveTo(0, tops[k] + i * sp); x.lineTo(w, tops[k] + i * sp); } }); x.stroke();
    x.strokeStyle = PINK; x.lineWidth = 4; x.lineCap = "round"; x.globalAlpha = .75; x.beginPath(); x.moveTo(play, head + 2); x.lineTo(play, Math.min(h - 6, foot + below * sp * .8)); x.stroke(); x.globalAlpha = 1; x.lineCap = "butt";      // behind the notes
    const seen = q => { const a = X(q.beat); return a > lab - sp * 3 && a < w + sp * 4; }, gone = q => q.rest ? now > q.beat + Math.min(1, q.len) : q.n.g === "miss" || !(q.n.g) && now > q.beat + 1.2, got = q => !q.rest && q.n.g && q.n.g !== "miss";
    const tone = q => got(q) ? TIME[Math.abs(q.n.d) <= ONTIME ? 0 : q.n.d < 0 ? 1 : 2] : q.n && q.n.off || gone(q) ? FAINT : INK, ledger = (a, at, k) => { x.lineWidth = Math.max(1.5, sp * .13); x.beginPath(); for(let l = TOP[k] + 2; l <= at; l += 2){ x.moveTo(a - rx * 1.6, Y(l, k)); x.lineTo(a + rx * 1.6, Y(l, k)); } for(let l = TOP[k] - 10; l >= at; l -= 2){ x.moveTo(a - rx * 1.6, Y(l, k)); x.lineTo(a + rx * 1.6, Y(l, k)); } x.stroke(); };
    const blob = (a, y, n, len, col, fill) => {                      // one note head
      if(!big && !fill){ x.fillStyle = col; const g = base(len) >= 4 ? G.w : base(len) >= 2 ? G.h : G.q; if(g !== G.q){ x.save(); x.fillStyle = "#fff"; x.beginPath(); x.ellipse(a, y, rx * .8, sp * .38, 0, 0, 7); x.fill(); x.restore(); } return gl(g, a, y); }
      const open = !fill && base(len) >= 2; x.beginPath(); x.ellipse(a, y, sp * .76, sp * .57, -.14, 0, 7); x.fillStyle = open ? "#fff" : col; x.fill(); x.strokeStyle = col; x.lineWidth = sp * (open ? .17 : .08); x.stroke(); x.fillStyle = open ? col : "#fff"; text(n.name, a, y + sp * .05, sp * .98, 900); };
    const spots = q => { const a = X(q.beat), s = rx * (big ? 1.86 : 1.9); return q.ns.map(n => [n, a + (n.side ? (q.up ? s : -s) : 0), Y(n.at, q.v)]); }, stemX = q => X(q.beat) + (q.up ? 1 : -1) * (rx - sp * .06), H = sp * 3.1;
    const beamY = b => { const ys = b.qs.flatMap(q => q.ns.map(n => Y(n.at, b.k))); return b.up ? Math.min(...ys) - sp * 2.7 : Math.max(...ys) + sp * 2.7; };
    for(const q of this.items){ if(!seen(q)) continue; const a = X(q.beat), k = q.v;
      if(q.rest){ x.fillStyle = gone(q) ? FAINT : MUTED; const b = base(q.len), whole = b >= 4, mid = Y(MID[k], k); gl(whole ? G.rw : b >= 2 ? G.rh : b >= 1 ? G.rq : b >= .5 ? G.re : G.rs, whole ? X(q.bar * 4 + 1.5) : a, whole ? mid - sp : mid); if(dotted(q.len)) gl(G.dot, a + sp * .95, mid - sp * .5); continue; }
      const col = tone(q), sp2 = spots(q), ys = sp2.map(s => s[2]), pop = q.n.pop != null ? Math.max(0, 1 - (t - q.n.pop) / .25) : 0; x.fillStyle = x.strokeStyle = col;
      if(base(q.len) < 4){ const sx = stemX(q), far = q.up ? Math.max(...ys) : Math.min(...ys), end = q.beam ? beamY(q.beam) : q.up ? Math.min(...ys) - H : Math.max(...ys) + H; x.lineWidth = Math.max(2, sp * .13); x.beginPath(); x.moveTo(sx, far); x.lineTo(sx, end); x.stroke();
        if(!q.beam && q.len < 1){ x.textAlign = "left"; x.textBaseline = "alphabetic"; x.font = fs + "px Bravura"; x.fillText(base(q.len) >= .5 ? (q.up ? G.eu : G.ed) : q.up ? G.su : G.sd, sx - sp * .06, end); } }
      sp2.forEach(([n, b, y]) => { x.strokeStyle = col; ledger(b, n.at, k); });
      if(pop){ x.globalAlpha = pop * .3; x.fillStyle = col; sp2.forEach(([, b, y]) => { x.beginPath(); x.arc(b, y, sp * (1 + (1 - pop) * .9), 0, 7); x.fill(); }); x.globalAlpha = 1; }
      let left = 0; sp2.forEach(([n, b, y]) => { const mine = q.n.lost && q.n.lost.includes(n.m) ? RED : col; blob(b, y, n, q.len, mine); x.fillStyle = mine; if(n.acc){ const stack = sp2.some(s => s[0] !== n && s[0].acc && Math.abs(s[0].at - n.at) < 6) ? left++ % 2 : 0; gl(n.acc, a - (sp2.some(s => s[1] < a) ? rx * 1.9 : 0) - rx - sp * (.62 + stack * .85), y); } if(dotted(q.len)) gl(G.dot, Math.max(...sp2.map(s => s[1])) + rx + sp * .35, y - (n.at % 2 ? 0 : sp * .5)); }); }
    for(const b of this.beams){ if(!b.qs.some(seen)) continue; const y = beamY(b), th = sp * .5, dir = b.up ? 1 : -1, xs = b.qs.map(stemX), bar = (a, z, row) => x.fillRect(a - sp * .065, (b.up ? y : y - th) + dir * row * sp * .78, z - a + sp * .13, th); x.fillStyle = b.qs.every(gone) ? FAINT : INK; bar(xs[0], xs[xs.length - 1], 0);
      b.qs.forEach((q, i) => { if(base(q.len) >= .5) return; const nx = b.qs[i + 1], pv = b.qs[i - 1]; if(nx && base(nx.len) < .5) bar(xs[i], xs[i + 1], 1); else if(!pv || base(pv.len) >= .5) nx ? bar(xs[i], xs[i] + sp * .9, 1) : bar(xs[i] - sp * .9, xs[i], 1); }); }
    // the wrong key they pressed, where it sits on the staff
    const bad = this.bad && t - this.bad.t < .8 && t >= this.bad.t - .05 ? this.bad : null; if(bad){ const NM = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"][bad.m % 12], st = "CDEFGAB".indexOf(NM[0]) + 7 * (Math.floor(bad.m / 12) - 5), k = two && bad.m < 60 ? 1 : 0; let at = st; while(at > TOP[k] + 5) at -= 7; while(at < TOP[k] - 14) at += 7;
      const y = Y(at, k), a = play; x.globalAlpha = Math.min(1, (.8 - (t - bad.t)) / .3); x.strokeStyle = RED; ledger(a, at, k); x.fillStyle = "#fff"; x.beginPath(); x.ellipse(a, y, sp * 1.02, sp * .8, 0, 0, 7); x.fill(); blob(a, y, { name: NM[0] }, 1, RED, true); if(NM[1]){ x.fillStyle = RED; gl(G.sharp, a - sp * 1.45, y); } x.globalAlpha = 1; }
    // the clefs stay put and the music slides under them
    const g = x.createLinearGradient(0, 0, lab, 0); g.addColorStop(0, "#fff"); g.addColorStop(.8, "#fff"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, lab, h); x.strokeStyle = LINE; x.lineWidth = Math.max(1, sp * .09); x.beginPath(); ks.forEach(k => { for(let i = 0; i < 5; i++){ x.moveTo(sp * .5, tops[k] + i * sp); x.lineTo(lab, tops[k] + i * sp); } }); x.stroke();
    x.fillStyle = INK; if(two) x.fillRect(sp * .5 - 2, tops[0], 3.5, foot - tops[0]); gl(G.treble, sp * 1.95, tops[0] + 3 * sp); if(two) gl(G.bass, sp * 1.95, tops[1] + sp); ks.forEach(k => { gl(G.four, sp * 4.3, tops[k] + sp); gl(G.four, sp * 4.3, tops[k] + 3 * sp); }); }
}
window.PianoStaff = { Staff };
})();
