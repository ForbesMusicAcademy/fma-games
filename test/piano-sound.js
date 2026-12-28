/* A piano for Piano Along (28 Dec 2026), made by the computer: no recordings yet. It plays the student's part in Hear it, and their own keys when the
   keyboard is plugged in by USB and has no speaker of its own.
     const p = PianoSound.make(ac, dest, keep)     keep(node) = the page's list of sounds it can stop
     p.play(at, key, seconds, level)   p.down(key, level)   p.up(key)   p.warm()  gets the notes ready ahead of time
     PianoSound.render(key, rate, seconds, o)      one note as plain numbers: { bright, seed }. Also what tools/check-piano-ear.js listens to
   How: each string's overtones, a touch sharp the way a stiff wire's are, two strings a hair apart, dying away faster the higher they are, and the hammer's thud. */
(function(root){
"use strict";
function render(m, sr, secs, o){
  o = o || {}; const f = 440 * Math.pow(2, (m - 69) / 12), n = Math.round(sr * secs), d = new Float32Array(n), B = 7.5e-5 * Math.pow(2, (m - 48) / 9), bright = o.bright == null ? 1 : o.bright, slow = Math.pow(2, (60 - m) / 14); let s = o.seed || m * 77 + 5; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for(let k = 1; k <= 22; k++){ const fk = f * k * Math.sqrt(1 + B * k * k); if(fk > Math.min(9000, sr * .45)) break; const hit = Math.abs(Math.sin(Math.PI * k * .121)) + .06, a = hit * Math.exp(-(k - 1) * (.23 + (m - 40) * .006) / bright) * (k === 1 && m < 52 ? .62 : 1);
    for(const [cents, share] of [[-.7, .55], [.8, .45]]){ const w = 2 * Math.PI * fk * Math.pow(2, cents / 1200) / sr, c = 2 * Math.cos(w), ph = rnd() * 6.283; let y1 = Math.sin(ph - w), y2 = Math.sin(ph - 2 * w); const fast = Math.exp(-(2.2 + k * .75) / slow / sr), long = Math.exp(-(.42 + k * .2) / slow / sr); let e1 = a * share * .62, e2 = a * share * .38; for(let i = 0; i < n; i++){ const y = c * y1 - y2; y2 = y1; y1 = y; d[i] += y * (e1 + e2); e1 *= fast; e2 *= long; } } }
  let lp = 0; for(let i = 0; i < sr * .03 && i < n; i++){ lp += .25 * (rnd() * 2 - 1 - lp); d[i] += lp * .5 * Math.exp(-i / (sr * .006)); }                    // the hammer
  const up = Math.round(sr * .0015); for(let i = 0; i < up; i++) d[i] *= i / up; const fade = Math.round(sr * .15); for(let i = 0; i < fade && i < n; i++) d[n - 1 - i] *= i / fade; let top = 0; for(const v of d) top = Math.max(top, Math.abs(v)); for(let i = 0; i < n; i++) d[i] *= .9 / top; return d; }
function make(ac, dest, keep){
  const bank = new Map(), held = new Map(), out = ac.createGain(), STEP = 3; out.gain.value = 1.1; out.connect(dest); keep = keep || (() => {});
  const near = m => Math.round(m / STEP) * STEP, get = k => { let b = bank.get(k); if(!b){ const d = render(k, ac.sampleRate, k < 60 ? 4 : 3); b = ac.createBuffer(1, d.length, ac.sampleRate); b.copyToChannel(d, 0); bank.set(k, b); } return b; };      // one note in three, the ones between shifted to fit
  function start(at, m, v){ const k = near(m), s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); s.buffer = get(k); s.playbackRate.value = Math.pow(2, (m - k) / 12); f.type = "lowpass"; f.frequency.value = 1400 + 7000 * Math.min(1, v); g.gain.setValueAtTime(v * v * .55 + v * .1, at); s.connect(f); f.connect(g); g.connect(out); s.start(at); return { s, g }; }
  const stop = (x, at, rel) => { x.g.gain.setTargetAtTime(0, at, rel); try { x.s.stop(at + rel * 7); } catch(e){} };
  return { play(at, m, len, v){ const x = start(at, m, v); keep(x.s); stop(x, at + Math.max(.06, len), .045); }, down(m, v){ this.up(m); held.set(m, start(ac.currentTime, m, v)); }, up(m){ const x = held.get(m); if(x){ held.delete(m); stop(x, ac.currentTime, .06); } }, quiet(){ [...held.keys()].forEach(m => this.up(m)); }, out,
    warm(){ let k = near(43); const go = () => { get(k); k += STEP; if(k <= 84) setTimeout(go, 15); }; go(); } }; }
root.PianoSound = { render, make };
})(typeof window !== "undefined" ? window : globalThis);
