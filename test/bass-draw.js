/* The two pictures in Bass Along (27 Dec 2026), both on a plain canvas so they run on any phone or iPad.
     Tab: the bass line scrolls right to left to the pink line, the drummer's kick under it, the count and the chord on top.
     Neck: the same note on the strings and frets, with the finger to use. G string on top, the way tab is written.
   Both: new X(canvas), .load(piece), .size(w, h), .draw(t, options). t = seconds into the song. */
(function(){
"use strict";
const A = BassAlong, INK = "#26211f", PINK = "#CD499D", GOOD = "#3E7D4C", BLUE = "#8ECAE6", MUTED = "#6B6558", F = (x, z, w) => { x.font = `${w || 900} ${z}px Nunito, system-ui, sans-serif`; };
class Pic { constructor(cv){ this.cv = cv; this.x = cv.getContext("2d"); }
  size(w, h){ const d = Math.min(2, window.devicePixelRatio || 1); if(!w || !h || (this.w === w && this.h === h && this.d === d)) return; Object.assign(this, { w, h, d }); this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d); }
  open(){ const x = this.x; x.setTransform(this.d, 0, 0, this.d, 0, 0); x.clearRect(0, 0, this.w, this.h); x.textBaseline = "middle"; x.lineCap = "round"; return x; } }
const pill = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, Math.min(r, w / 2, h / 2)); };

class Tab extends Pic {
  load(c){ this.c = c; const l = Math.min(...c.notes.map((n, i) => i ? n.beat - c.notes[i - 1].beat : 9)); this.close = l < .3 ? 1.6 : l < .45 ? 1.25 : 1; this.sub = c.notes.some(n => Math.abs(n.beat * 2 % 1) > .01 && Math.abs(n.beat * 4 % 1) > .01) ? 3 : 2; }
  draw(t, o = {}){
    if(!this.w || !this.c) return; const x = this.open(), { w, h, c } = this, still = o.still, small = w < 560, low = !still && h < 215;      // low: a phone on its side
    const top = still ? 9 : low ? 52 : Math.max(small ? 62 : 72, h * .27), foot = still ? 9 : low ? 38 : Math.max(38, h * .2), gap = (h - top - foot) / 3, Y = s => top + gap * s, lab = still ? 0 : small ? 40 : 58;
    const px = still ? (w - 14) / 8 : Math.max(small ? 58 : 76, Math.min(128, w / 8)) * this.close, play = still ? 9 : lab + (small ? 42 : 90), now = still ? 0 : t / c.spb, X = b => play + (b - now) * px, ky = h - foot * .46;
    const r = still ? Math.min(7, gap * .46) : Math.min(low ? 13 : 18, gap * .52);
    if(!still) for(let b = Math.max(0, Math.floor(now - 2)); b <= Math.min(c.beats, now + w / px + 1); b++){                     // the bars, the count and the chords
      const bar = b % 4 === 0; x.strokeStyle = bar ? "#8d877b" : "#EEE8DA"; x.lineWidth = bar ? 2.5 : 1.5; x.beginPath(); x.moveTo(X(b) - (bar ? r + 5 : 0), Y(0)); x.lineTo(X(b) - (bar ? r + 5 : 0), Y(3)); x.stroke(); if(b === c.beats) break;
      x.textAlign = "center"; F(x, small ? 14 : 16, 800); x.fillStyle = MUTED; x.fillText(b % 4 + 1, X(b), top - r - 11); if(px > 70) { F(x, 13, 700); x.fillStyle = "#A39B8B"; if(this.sub === 2) x.fillText("+", X(b + .5), top - r - 11); }
      const C = c.bars[b >> 2].chords.find(k => k.beat === b % 4); if(C && X(b) > lab - 10){ F(x, small || low ? 17 : 21); x.textAlign = "left"; x.fillStyle = INK; x.fillText(C.name, X(b) - 7, low ? 11 : Math.max(12, top - r - 36)); } }
    x.strokeStyle = still ? "#CFC7B6" : "#A8A294"; for(let s = 0; s < 4; s++){ x.lineWidth = still ? 1 : 1.2 + s * .7; x.beginPath(); x.moveTo(lab, Y(s)); x.lineTo(w, Y(s)); x.stroke(); }
    if(!still){ for(const k of c.drums){ if(k.d !== "k") continue; const a = X(k.beat); if(a < lab - 20 || a > w + 20) continue; const age = t - k.t, hot = age >= 0 && age < .18 ? 1 - age / .18 : 0; x.fillStyle = age > .02 && !hot ? "#CFC7B6" : INK; x.beginPath(); x.arc(a, ky, (small ? 7 : 9) + hot * 5, 0, 7); x.fill(); } }
    // a cross = dead note. A curve = hammer on or pull off, a line = slide, with the word under it
    if(!still) for(const n of c.dead || []){ const a = X(n.beat); if(a < lab || a > w + 20) continue; const q = r * .5; x.strokeStyle = t > n.t + .1 ? "#CFC7B6" : MUTED; x.lineWidth = 4; x.beginPath(); x.moveTo(a - q, Y(n.s) - q); x.lineTo(a + q, Y(n.s) + q); x.moveTo(a + q, Y(n.s) - q); x.lineTo(a - q, Y(n.s) + q); x.stroke(); }
    const marks = () => { for(const n of c.notes){ if(!n.tech || still) continue; const a = X(n.from.beat), b = X(n.beat), y = Y(n.s), m = (a + b) / 2; if(b < lab || a > w) continue; x.strokeStyle = x.fillStyle = INK; x.lineWidth = 3; x.beginPath(); if(n.tech === "s"){ x.moveTo(a + r + 2, y + 6); x.lineTo(b - r - 2, y - 6); } else { x.moveTo(a, y - r - 1); x.quadraticCurveTo(m, y - r - 13, b, y - r - 1); } x.stroke(); F(x, 13, 800); x.textAlign = "center"; x.fillText(n.tech === "s" ? "slide" : n.m < n.from.m ? "pull" : "hammer", m, y + r + 9); } };
    for(const n of c.notes){ if(still && n.beat >= 8) break; const a = X(n.beat); if(a > w + 20 || a + n.len * px < lab - 30) continue; const got = n.g && n.g !== "miss", past = !still && !got && (n.g === "miss" || n.wrong && t > n.t + .2), y = Y(n.s), pop = n.pop != null ? Math.max(0, 1 - (t - n.pop) / .25) : 0;
      x.globalAlpha = n.off || past ? .3 : 1; const col = got ? GOOD : PINK, tail = n.len * px - r - (still ? 2 : 7);
      if(n.len >= .5 && tail > r){ x.fillStyle = got ? "#CFE3D3" : "#F3D9E8"; const q = r * .5; pill(x, a, y - q, tail, q * 2, q); x.fill(); }
      const R = r + pop * 5; x.fillStyle = col; pill(x, a - R, y - R, R * 2, R * 2, R * .62); x.fill(); if(!still){ F(x, Math.max(13, r * 1.25)); x.textAlign = "center"; x.fillStyle = "#fff"; x.fillText(n.f, a, y + 1); }
      if(!still && got && Math.abs(n.d) > .06 && t - n.t < 2.4){ F(x, 13, 800); x.textAlign = "center"; x.fillStyle = n.d < 0 ? "#1f6f96" : "#a34f00"; x.fillText(n.d < 0 ? "early" : "late", a, y + r + 9); } x.globalAlpha = 1; }
    marks(); if(still) return;
    x.fillStyle = "#fff"; x.fillRect(0, 0, lab, h); F(x, small ? 15 : 18); x.textAlign = "right"; x.fillStyle = INK; A.STR.forEach((s, i) => x.fillText(s, lab - 12, Y(i) + 1)); F(x, small ? 12 : 15, 800); x.fillText("Kick", lab - 5, ky);
    x.strokeStyle = PINK; x.lineWidth = 4; x.globalAlpha = .75; x.beginPath(); x.moveTo(play, Y(0) - r - 2); x.lineTo(play, ky + 14); x.stroke(); x.globalAlpha = 1; } }

class Neck extends Pic {
  load(c){ this.c = c; this.frets = Math.max(...c.notes.map(n => n.f)) > 4 ? 8 : 5; }
  // o: on = a round is running, stage = drawn over the gig, calm
  draw(t, o = {}){
    if(!this.w || !this.c) return; const x = this.open(), { w, h, c, frets } = this, small = w < 560, nut = small ? 58 : 96, sp = Math.min(h * (o.stage ? .108 : .155), small ? 34 : 44), nh = sp * 3 + sp * 1.1, cy = o.stage ? h - nh / 2 - sp * .62 : h * .56, y0 = cy - nh / 2, Y = s => cy + (s - 1.5) * sp;
    const L = w - nut + 40, k = frets > 5 ? .035 : .03, tot = 1 - Math.pow(1 - k, frets), at = f => nut + L * (1 - Math.pow(1 - k, f)) / tot, mid = f => f ? (at(f - 1) + at(f)) / 2 : nut - (small ? 28 : 42);
    x.fillStyle = "#C98A4B"; x.strokeStyle = INK; x.lineWidth = 4; pill(x, -20, y0 - 3, nut + 20, nh + 6, 14); x.fill(); x.stroke();
    x.fillStyle = "#6E4426"; x.fillRect(nut, y0, w - nut + 9, nh); x.strokeRect(nut, y0, w - nut + 9, nh); x.fillStyle = "#EADFCB"; [3, 5, 7].filter(f => f <= frets).forEach(f => { x.beginPath(); x.arc(mid(f), cy, sp * .17, 0, 7); x.fill(); });
    x.strokeStyle = "#D8CFC0"; x.lineWidth = 4; for(let f = 1; f <= frets; f++){ x.beginPath(); x.moveTo(at(f), y0 + 2); x.lineTo(at(f), y0 + nh - 2); x.stroke(); } x.strokeStyle = "#FBF7EF"; x.lineWidth = 9; x.beginPath(); x.moveTo(nut, y0 + 2); x.lineTo(nut, y0 + nh - 2); x.stroke();
    // now = the note that should be sounding, next = the one to get ready for
    let i = c.notes.findIndex(n => n.t > t + .001); if(i < 0) i = c.notes.length; const last = c.notes[i - 1], now = last && t < last.t + last.len * c.spb * .96 ? last : null, next = c.notes[i];
    for(let s = 0; s < 4; s++){ const hum = now && now.s === s ? Math.exp(-(t - now.t) * 3) * (o.calm ? 0 : 3.2) : 0, from = now && now.s === s ? (now.f ? at(now.f) : nut) : 0; x.strokeStyle = hum || (now && now.s === s) ? "#FFF6DC" : "#E3D9C6"; x.lineWidth = 2 + s * 1.15; x.beginPath(); x.moveTo(-5, Y(s)); if(hum){ x.lineTo(from, Y(s)); for(let q = 0; q <= 40; q++) x.lineTo(from + (w - from) * q / 40, Y(s) + Math.sin(q / 40 * Math.PI) * hum * Math.sin(t * 95)); } else x.lineTo(w + 5, Y(s)); x.stroke(); }
    F(x, small ? 13 : 15, 800); x.textAlign = "center"; x.fillStyle = o.stage && !o.room ? "#fff" : INK; if(!o.stage || h - (y0 + nh) > 14) for(let f = 1; f <= frets; f++) x.fillText(f, mid(f), y0 + nh + 14);
    const R = Math.min(sp * .52, 24), dot = (n, full, grow) => { const a = mid(n.f), b = Y(n.s), got = n.g && n.g !== "miss"; if(grow){ x.strokeStyle = o.stage ? "#fff" : INK; x.globalAlpha = .55; x.lineWidth = 3; x.beginPath(); x.arc(a, b, R + grow * 26, 0, 7); x.stroke(); x.globalAlpha = 1; }
      x.beginPath(); x.arc(a, b, R, 0, 7); x.fillStyle = full ? (got ? GOOD : PINK) : "#FBF7EF"; x.fill(); x.strokeStyle = full ? INK : PINK; x.lineWidth = full ? 3 : 4; x.stroke(); F(x, R * 1.1); x.textAlign = "center"; x.fillStyle = full ? "#fff" : INK; x.fillText(n.f ? n.finger : "0", a, b + 1); };
    const same = now && next && now.s === next.s && now.f === next.f, wait = next ? (next.t - t) / c.spb : 9; if(next && !same) dot(next, !now, wait < 1 ? Math.max(0, wait) : 0); if(now) dot(now, true, same && wait < .5 ? wait : 0); } }
window.BassDraw = { Tab, Neck };
})();
