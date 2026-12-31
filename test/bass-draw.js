/* The tab in Bass Along (27 Dec 2026), on a plain canvas so it runs on any phone or iPad. The bass line scrolls right to left to the pink line, a third
   of the way across, with the drummer's kick under it and the count and the chord on top. G string on top, the way tab is written.
   A note you hit turns green on the beat, blue if it was early, orange if it was late. A wrong string lights up red (Dave, 28 Dec 2026, who also
   had the fretboard under it taken out). new Tab(canvas), .load(piece), .size(w, h), .draw(t, options), .oops(string, t). t = seconds into the song. */
(function(){
"use strict";
const A = BassAlong, INK = "#26211f", PINK = "#CD499D", GOOD = "#3E7D4C", RED = "#D62828", MUTED = "#6B6558", TIME = [GOOD, "#1F6F96", "#C25E00"], F = (x, z, w) => { x.font = `${w || 900} ${z}px Nunito, system-ui, sans-serif`; };
class Pic { constructor(cv){ this.cv = cv; this.x = cv.getContext("2d"); }
  size(w, h){ const d = Math.min(2, window.devicePixelRatio || 1); if(!w || !h || (this.w === w && this.h === h && this.d === d)) return; Object.assign(this, { w, h, d }); this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d); }
  open(){ const x = this.x; x.setTransform(this.d, 0, 0, this.d, 0, 0); x.clearRect(0, 0, this.w, this.h); x.textBaseline = "middle"; x.lineCap = "round"; return x; } }
const pill = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, Math.min(r, w / 2, h / 2)); };

class Tab extends Pic {
  constructor(cv, str){ super(cv); this.str = str || A.STR; }           // the strings, thinnest first. A guitar's notes carry ns: every string in the shape
  oops(s, t){ this.bad = { s, t }; }
  load(c){ this.c = c; this.bad = null; const l = this.min = Math.min(...c.notes.map((n, i) => i ? n.beat - c.notes[i - 1].beat : 9)); this.close = l < .3 ? 1.6 : l < .45 ? 1.25 : 1; this.sub = c.notes.some(n => Math.abs(n.beat * 2 % 1) > .01 && Math.abs(n.beat * 4 % 1) > .01) ? 3 : 2; }
  draw(t, o = {}){
    if(!this.w || !this.c) return; const x = this.open(), { w, h, c, str } = this, N = str.length, still = o.still, small = w < 560, low = !still && h < (N > 4 ? 285 : 215);      // low: a phone on its side
    const top = still ? 9 : low ? 52 : Math.max(small ? 66 : 78, h * (N > 4 ? .2 : .23)), foot = still ? 9 : low ? 38 : Math.max(38, h * (N > 4 ? .12 : .17)), gap = (h - top - foot) / (N - 1), Y = s => top + gap * s, lab = still ? 0 : small ? 40 : 58;
    const px = still ? (w - 14) / 8 : Math.max(small ? 60 : 92, Math.min(150, w / 7.5)) * this.close, play = still ? 9 : lab + (w - lab) * (small ? .3 : .33), now = still ? 0 : t / c.spb, X = b => play + (b - now) * px, ky = h - foot * .46;
    const r = still ? Math.min(7, gap * .46) : Math.min(low ? 15 : small ? 21 : 28, gap * .46, px * Math.max(.25, Math.min(1, this.min)) * .47);
    if(!still) for(let b = Math.max(0, Math.floor(now - 2)); b <= Math.min(c.beats, now + w / px + 1); b++){                     // the bars, the count and the chords
      const bar = b % 4 === 0; x.strokeStyle = bar ? "#8d877b" : "#EEE8DA"; x.lineWidth = bar ? 2.5 : 1.5; x.beginPath(); x.moveTo(X(b) - (bar ? r + 5 : 0), Y(0)); x.lineTo(X(b) - (bar ? r + 5 : 0), Y(N - 1)); x.stroke(); if(b === c.beats) break;
      x.textAlign = "center"; F(x, small ? 14 : 16, 800); x.fillStyle = MUTED; x.fillText(b % 4 + 1, X(b), top - r - 11); if(px > 70) { F(x, 13, 700); x.fillStyle = "#A39B8B"; if(this.sub === 2) x.fillText("+", X(b + .5), top - r - 11); }
      const C = c.bars[b >> 2].chords.find(k => k.beat === b % 4); if(C && X(b) > lab - 10){ F(x, small || low ? 17 : 21); x.textAlign = "left"; x.fillStyle = INK; x.fillText(C.name, X(b) - 7, low ? 11 : Math.max(12, top - r - 36)); } }
    x.strokeStyle = still ? "#CFC7B6" : "#A8A294"; for(let s = 0; s < N; s++){ x.lineWidth = still ? 1 : 1.2 + s * 2.1 / (N - 1); x.beginPath(); x.moveTo(lab, Y(s)); x.lineTo(w, Y(s)); x.stroke(); }
    const bad = this.bad && t - this.bad.t < .7 && t >= this.bad.t - .05 ? this.bad : null, glow = bad ? Math.min(1, (.7 - (t - bad.t)) / .3) : 0;      // the string they played, when it's the wrong one
    if(bad){ x.globalAlpha = glow; x.fillStyle = "#FBD5D5"; x.fillRect(lab, Y(bad.s) - r, w, r * 2); x.strokeStyle = RED; x.lineWidth = 6; x.beginPath(); x.moveTo(lab, Y(bad.s)); x.lineTo(w, Y(bad.s)); x.stroke(); x.globalAlpha = 1; }
    if(!still){ for(const k of c.drums){ if(k.d !== "k") continue; const a = X(k.beat); if(a < lab - 20 || a > w + 20) continue; const age = t - k.t, hot = age >= 0 && age < .18 ? 1 - age / .18 : 0; x.fillStyle = age > .02 && !hot ? "#CFC7B6" : INK; x.beginPath(); x.arc(a, ky, (small ? 7 : 9) + hot * 5, 0, 7); x.fill(); } }
    // a cross = dead note. A curve = hammer on or pull off, a line = slide, with the word under it
    if(!still){ x.strokeStyle = PINK; x.lineWidth = 4; x.globalAlpha = .75; x.beginPath(); x.moveTo(play, Y(0) - r - 2); x.lineTo(play, ky + 14); x.stroke(); x.globalAlpha = 1; }      // the playhead goes behind the notes, so it never crosses out a number
    if(!still) for(const n of c.dead || []){ const a = X(n.beat); if(a < lab || a > w + 20) continue; const q = r * .5; x.strokeStyle = t > n.t + .1 ? "#CFC7B6" : MUTED; x.lineWidth = 4; x.beginPath(); x.moveTo(a - q, Y(n.s) - q); x.lineTo(a + q, Y(n.s) + q); x.moveTo(a + q, Y(n.s) - q); x.lineTo(a - q, Y(n.s) + q); x.stroke(); }
    const marks = () => { for(const n of c.notes){ if(!n.tech || still) continue; const a = X(n.from.beat), b = X(n.beat), y = Y(n.s), m = (a + b) / 2; if(b < lab || a > w) continue; x.strokeStyle = x.fillStyle = INK; x.lineWidth = 3; x.beginPath(); if(n.tech === "s"){ x.moveTo(a + r + 2, y + 6); x.lineTo(b - r - 2, y - 6); } else { x.moveTo(a, y - r - 1); x.quadraticCurveTo(m, y - r - 13, b, y - r - 1); } x.stroke(); F(x, 13, 800); x.textAlign = "center"; x.fillText(n.tech === "s" ? "slide" : n.m < n.from.m ? "pull" : "hammer", m, y + r + 9); } };
    for(const n of c.notes){ if(still && n.beat >= 8) break; const a = X(n.beat); if(a > w + 20 || a + n.len * px < lab - 30) continue; const got = n.g && n.g !== "miss", past = !still && !got && (n.g === "miss" || n.wrong && t > n.t + .2), pop = n.pop != null ? Math.max(0, 1 - (t - n.pop) / .25) : 0;
      x.globalAlpha = n.off || past ? .3 : 1; const how = !got || Math.abs(n.d) <= A.ONTIME ? 0 : n.d < 0 ? 1 : 2, col = got ? TIME[how] : PINK, tail = n.len * px - r - (still ? 2 : 7);
      const R = r + pop * 5; if(n.ns && n.ns.length > 1){ x.fillStyle = col; const q = r * .3; pill(x, a - q, Y(n.ns[0].s), q * 2, Y(n.ns[n.ns.length - 1].s) - Y(n.ns[0].s), q); x.fill(); }      // strings played together are joined up
      for(const k of n.ns || [n]){ const y = Y(k.s);
      if(n.len >= .5 && tail > r){ x.fillStyle = got ? ["#CFE3D3", "#C9E1EE", "#F6DCC2"][how] : "#F3D9E8"; const q = r * .5; pill(x, a, y - q, tail, q * 2, q); x.fill(); }
      if(r > 11){ x.fillStyle = got ? ["#2B5836", "#154F6C", "#8E4400"][how] : "#983475"; pill(x, a - R, y - R + 3, R * 2, R * 2, R * .62); x.fill(); }      // a thin lower edge, so a note stands up off its string
      x.fillStyle = col; pill(x, a - R, y - R, R * 2, R * 2, R * .62); x.fill(); if(!still){ F(x, Math.max(13, r * 1.25)); x.textAlign = "center"; x.fillStyle = "#fff"; x.fillText(k.f, a, y + 1); }
      if(!still && n.fret && !got){ x.strokeStyle = RED; x.lineWidth = 5; pill(x, a - R - 3, y - R - 3, R * 2 + 6, R * 2 + 6, R * .7); x.stroke(); } } x.globalAlpha = 1; }
    marks(); if(still) return;
    x.fillStyle = "#fff"; x.fillRect(0, 0, lab, h); x.textAlign = "right"; str.forEach((s, i) => { const b = bad && bad.s === i; if(b){ x.fillStyle = RED; x.globalAlpha = glow; pill(x, 3, Y(i) - 15, lab - 6, 30, 9); x.fill(); x.globalAlpha = 1; } F(x, small ? 18 : 22); x.fillStyle = b ? "#fff" : INK; x.fillText(s, lab - (small ? 13 : 20), Y(i) + 1); }); x.fillStyle = INK; F(x, small ? 12 : 15, 800); x.fillText("Kick", lab - 5, ky);
     } }

window.BassDraw = { Tab };
})();
