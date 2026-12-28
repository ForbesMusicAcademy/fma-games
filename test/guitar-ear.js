/* What Guitar Along hears (28 Dec 2026): single notes and small chords on a guitar, by cable or microphone. Checked by: node tools/check-guitar-ear.js

     const ear = GuitarEar(sampleRate, { want, note })
       want(t)      the notes due around t: [{ m, ns: [{ m }], at }], at = when each is due, on the same clock
       note(h)      something was played: { t, m, missing?, rung? }. m = the note, or the top note of the chord that was due; missing = how many of its
                    strings weren't heard; rung = a note that was still ringing over it
     ear.push(samples, end)     new sound, in order. end = the time just after its last sample
     GuitarEar.listen(det, hooks) -> { step() }    the same, fed from the games' shared microphone (fma-listen.js)

       band(t)      optional: true when the band's own tune, out loud, has a note starting at t. Mixed with a held key it reads as a note nobody played,
                    so only notes that were due are believed then (Piano Along, 28 Dec 2026)

   How: a pick makes a sudden rise across the spectrum (the games' rule for strings that are still ringing: a jump in loudness misses restrums). Then:
     one note due     the pitch is read. If another string is still ringing over it, the reading can be wrong, so the due note's own overtones are looked for
     a chord due      each of its notes is looked for on its own. Half of them is enough to count, and the page takes a little off for what's missing
     nothing due      only a clear, new, properly loud note is passed on
   Everything is worked out on the device and thrown away. */
(function(root){
"use strict";
const LATE = .3, hz = m => 440 * Math.pow(2, (m - 69) / 12), pc = m => ((m % 12) + 12) % 12, FFT = 1024;
function fft(re, im){ const n = re.length; for(let i = 1, j = 0; i < n; i++){ let b = n >> 1; for(; j & b; b >>= 1) j ^= b; j ^= b; if(i < j){ [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for(let l = 2; l <= n; l <<= 1){ const a = -2 * Math.PI / l, wr = Math.cos(a), wi = Math.sin(a); for(let i = 0; i < n; i += l){ let r = 1, q = 0; for(let k = 0; k < l / 2; k++){ const u = i + k, v = u + l / 2, x = re[v] * r - im[v] * q, y = re[v] * q + im[v] * r; re[v] = re[u] - x; im[v] = im[u] - y; re[u] += x; im[u] += y; const t = r * wr - q * wi; q = r * wi + q * wr; r = t; } } } }
function GuitarEar(sr, o){
  const SIZE = Math.round(sr * 2), ring = new Float32Array(SIZE), HOP = Math.round(sr * .005), hann = Float32Array.from({ length: FFT }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / FFT)); let n = 0, zero = null, next = FFT, frames = [], ons = [], sent = [], loud = [];
  const at = i => ring[((i % SIZE) + SIZE) % SIZE], T = i => zero + i / sr, I = t => Math.round((t - zero) * sr), lo = Math.ceil(80 * FFT / sr), hi = Math.floor(5000 * FFT / sr);
  let last = null; const re = new Float32Array(FFT), im = new Float32Array(FFT);
  function frame(end){                                               // how much brighter than a moment ago
    let e = 0; for(let i = 0; i < FFT; i++){ const x = at(end - FFT + i); re[i] = x * hann[i]; im[i] = 0; if(i > FFT - 441) e += x * x; } fft(re, im); const m = new Float32Array(hi); for(let k = lo; k < hi; k++) m[k] = Math.log1p(300 * Math.hypot(re[k], im[k]) / FFT * 4);
    const was = frames.length > 2 ? frames[frames.length - 3].m : null; let f = 0; if(was) for(let k = lo; k < hi; k++) f += Math.max(0, m[k] - Math.max(was[k], k ? was[k - 1] : 0, k + 1 < hi ? was[k + 1] : 0));      // a rise that was next door a moment ago is only the string wobbling
    frames.push({ i: end, m, f: f / (hi - lo) * 10, e: Math.sqrt(e / 441) }); if(frames.length > 220) frames.shift(); }
  // the exact moment: where the sound's brightness jumps most, to a thousandth of a second
  function pluck(i){ const H = Math.round(sr / 1000), from = i - 60 * H, e = []; if(from < n - SIZE + 2 || from < 1) return i; for(let k = 0; k < 75; k++){ let q = 0; for(let j = from + k * H; j < from + (k + 1) * H && j < n; j++){ const d = at(j) - at(j - 1); q += d * d; } e.push(q); }
    const mean = (a, b) => { let q = 0; for(let k = a; k < b; k++) q += e[k]; return q / (b - a); }, top = Math.max(...e) * .002 + 1e-12; let best = 0, w = -1; for(let k = 20; k < 63; k++){ const r = mean(k, k + 10) / (mean(k - 18, k) + top); if(r > best){ best = r; w = k; } } return best > 1.25 ? from + w * H : i - Math.round(sr * .012); }
  function onset(){                                                  // looks one frame back, so a peak can be seen to be one
    const l = frames.length; if(l < 12) return; const a = frames[l - 3], b = frames[l - 2], c = frames[l - 1]; if(!(b.f >= a.f && b.f > c.f)) return; const med = frames.slice(-60, -2).map(x => x.f).sort((x, y) => x - y), mid = med[med.length >> 1], t = T(b.i), due = o.want(t).some(q => Math.abs(q.at - t) < .16);
    if(b.f < mid * (due ? 1.7 : 2.4) + (due ? .1 : .3) || c.e < 4e-4) return; const i = pluck(b.i), prev = ons[ons.length - 1]; if(prev && i - prev.i < sr * .055){ if(b.f > prev.f) prev.f = b.f; return; } if(prev && i - prev.i < sr * .13 && b.f < prev.f * .5 && !o.want(t).some(q => Math.abs(q.at - t) < .05)) return;      // the pick's own rattle
    ons.push({ i, f: b.f, done: false }); if(ons.length > 24) ons.shift(); }
  // one stretch of sound, ready to be asked how strong any pitch is in it
  function look(i0, len){ const N = Math.round(len * sr), D = sr > 60000 ? 4 : 2, M = Math.floor(N / D), x = new Float32Array(M); for(let k = 0; k < M; k++){ let q = 0; for(let d = 0; d < D; d++) q += at(i0 + k * D + d); x[k] = q / D * (.5 - .5 * Math.cos(2 * Math.PI * (k + .5) / M)); } const memo = {};
    const mag = f => { const key = Math.round(f * 10); if(memo[key] != null) return memo[key]; const w = 2 * Math.PI * f * D / sr, c = 2 * Math.cos(w); let a = 0, b = 0; for(let k = 0; k < M; k++){ const y = x[k] + c * a - b; b = a; a = y; } return memo[key] = Math.sqrt(Math.max(0, a * a + b * b - c * a * b)) / M * 4; };
    const tone = m => { const f = hz(m); let q = 0; for(let k = 1; k <= 8 && f * k < 4800; k++) q += Math.sqrt(mag(f * k)) / Math.sqrt(k); return q; }; return { mag, tone, len }; }
  /* Is note m sounding? Its overtones together stand clear of the notes a semitone either side, and so does its own pitch, or its second overtone on a low string that a small microphone hardly hears */
  function has(L, m){ const f = hz(m), up = 1.0595, s = L.tone(m), side = Math.max(L.tone(m - 1), L.tone(m + 1)), stand = k => { const a = L.mag(f * k); return f * k * .0595 * L.len < 1.1 ? null : a > 1.5 * Math.max(L.mag(f * k * up), L.mag(f * k / up)) && a > 2e-4; }, one = stand(1), two = stand(2), three = stand(3);
    if(s < 1.12 * side) return 0; if(one === true || (one === null || m < 52) && (two || three)) return s; return 0; }
  function pitch(i0, len){                                           // YIN over the middle of the note. { m, sure }
    const W = Math.round(sr * .026), tMax = Math.round(sr / 72), N = W + tMax, got = [], room = Math.round(len * sr) - N; if(room < 0) return null; const d = new Float32Array(tMax + 1);
    for(const p of room > sr * .03 ? [0, .5, 1] : [1]){ const s = i0 + Math.round(room * p), x = new Float32Array(N); for(let k = 0; k < N; k++) x[k] = at(s + k); let run = 0, t = Math.floor(sr / 1100); d[0] = 1; for(let q = 1; q <= tMax; q++){ let e = 0; for(let k = 0; k < W; k += 2){ const y = x[k] - x[k + q]; e += y * y; } run += e; d[q] = e * q / (run || 1); }
      while(t < tMax){ if(d[t] < .16){ while(t + 1 < tMax && d[t + 1] < d[t]) t++; break; } t++; } if(t >= tMax) continue; const a = d[t - 1], b = d[t], c = d[t + 1], z = a - 2 * b + c; got.push({ m: 69 + 12 * Math.log2(sr / (t + (z ? .5 * (a - c) / z : 0)) / 440), sure: 1 - b }); }
    if(!got.length) return null; got.sort((a, b) => a.m - b.m); const g = got[got.length >> 1]; return Math.abs(g.m - Math.round(g.m)) > .42 ? null : { m: Math.round(g.m), sure: g.sure }; }
  function judge(q, k){
    q.done = true; const t = T(q.i), nx = ons[k + 1], gap = nx ? (nx.i - q.i) / sr : 9, len = Math.max(.05, Math.min(.2, gap - .012, T(n) - t) - .02), i0 = q.i + Math.round(sr * .02), dues = o.want(t).filter(d => Math.abs(d.at - t) < Math.max(.3, 0)).sort((a, b) => Math.abs(a.at - t) - Math.abs(b.at - t)), due = dues[0], L = look(i0, len), near = due && Math.abs(due.at - t) < .2;
    const level = Math.sqrt((() => { let e = 0, c = 0; for(let i = i0; i < i0 + sr * .04 && i < n; i += 2){ e += at(i) * at(i); c++; } return e / Math.max(1, c); })()), usual = loud.length ? loud.slice().sort((a, b) => a - b)[loud.length >> 1] : 0;
    const before = Math.min(.09, (k ? (q.i - ons[k - 1].i) / sr : 9) - .02), P = before > .045 ? look(q.i - Math.round((before + .004) * sr), before) : null, rose = m => { if(!P) return 1.5; const a = look(i0, Math.min(len, before)); return a.tone(m) / (P.tone(m) + 1e-5); };
    const rung = m => sent.some(s => t - s.t > .04 && t - s.t < 4 && s.all.includes(m)), say = (m, x) => { sent.push({ t, all: x && x.all || [m] }); if(sent.length > 12) sent.shift(); if(x && x.good){ loud.push(level); if(loud.length > 15) loud.shift(); } o.note(Object.assign({ t, m }, x && x.missing ? { missing: x.missing } : {}, x && x.rung != null ? { rung: x.rung } : {})); };
    // a finger landing, or a scrape, just before the pick: the louder one that follows is the note
    if(nx && gap < .13 && nx.f > q.f * 1.15 && !dues.some(d => Math.abs(d.at - t) < d.near) && dues.length) return;
    const chords = near ? dues.filter(d => d.ns.length > 1 && Math.abs(d.at - t) < .3) : [];
    if(due && due.ns.length > 1){ let best = null; for(const d of chords.length ? chords : [due]){ const on = d.ns.filter(x => has(L, x.m)); if(!best || on.length / d.ns.length > best.on.length / best.d.ns.length + .01) best = { d, on }; }
      if(best && best.on.length * 2 >= best.d.ns.length && (best.on.length > 1 || best.d.ns.length === 2 && (best.on.some(x => rose(x.m) > 1.1) || !P))) return say(best.d.m, { all: best.d.ns.map(x => x.m), missing: best.d.ns.length - best.on.length, good: true }); }
    if(!near && k && t - T(ons[k - 1].i) < .15) return;                  // too soon after the last pick to be another, and nothing is due
    const y = pitch(i0, len), H1 = y ? hz(y.m) : 0, ghost = !!y && L.mag(H1) < .07 * Math.max(L.mag(H1 * 2), L.mag(H1 * 3), L.mag(H1 * 4)), clear = y && y.sure > .86 && !ghost && !(o.band && o.band(t)),      // ghost: two ringing strings can add up to a low note nobody played
      singles = dues.filter(d => d.ns.length === 1);
    if(y) { const d = singles.find(d => pc(d.m) === pc(y.m)); if(d) return say(y.m, { good: true, all: [y.m, d.m] }); }
    // the reading is some other note. If that one was ringing already, the due note may be under it
    for(const d of singles) if(!(clear && !rung(y.m) && rose(y.m) > 1.25)){ const s = has(L, d.m); if(s && (rung(d.m) || rose(d.m) > 1.2)) return say(d.m, { good: true, rung: y && y.m !== d.m && rung(y.m) ? y.m : null }); }
    if(!clear || level < usual * .3 || (rung(y.m) && rose(y.m) < 1.35)) return;      // a hum, a scrape, or a string that was sounding anyway
    if(due && due.ns.length > 1 && due.ns.some(x => pc(x.m) === pc(y.m))) return say(due.m, { all: due.ns.map(x => x.m), missing: due.ns.length - 1, good: true });
    if(level > Math.max(.0015, usual * .3)) say(y.m); }
  function settle(){ for(let k = 0; k < ons.length; k++){ const q = ons[k]; if(q.done) continue; const nx = ons[k + 1], wait = nx && nx.i - q.i < sr * .2 ? Math.max(.14, (nx.i - q.i) / sr + .02) : .225; if((n - q.i) / sr >= wait) judge(q, k); else break; } }
  return { LATE, push(x, end){ if(zero == null || Math.abs(T(n) - (end - x.length / sr)) > .05){ zero = end - x.length / sr - n / sr; if(ons.length) ons.forEach(q => { q.done = true; }); } for(let i = 0; i < x.length; i++){ ring[n % SIZE] = x[i]; n++; if(n >= next){ next += HOP; frame(n); onset(); } } settle(); }, get heard(){ return frames.length ? frames[frames.length - 1].e : 0; } };
}
/* From the page's microphone. Each step takes the sound that has come in since the last one */
GuitarEar.listen = (det, o) => { let ear = null, last = null, buf = null, tail = null;
  return { step(){ if(!det.ready || !det.an) return; const sr = det.ctx.sampleRate, now = det.ctx.currentTime; if(!ear){ ear = GuitarEar(sr, o); buf = new Float32Array(det.an.fftSize); last = now; return; } const n = Math.min(buf.length, Math.round((now - last) * sr)); if(n < 128) return; det.an.getFloatTimeDomainData(buf); ear.push(buf.slice(buf.length - n), last + n / sr); last = n === buf.length ? now : last + n / sr; } }; };
GuitarEar.LATE = LATE; root.GuitarEar = GuitarEar;
})(typeof window !== "undefined" ? window : globalThis);
