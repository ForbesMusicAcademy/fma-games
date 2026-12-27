/* The band for Bass Along (27 Dec 2026), played live by the page so it stays locked to the tab at any speed.
     const b = BassBand.make(ac, keep)          keep(node) = the page's list of sounds it can stop
     b.events(piece, { loud, bass, set })       -> [{ t, go(at) }] in song seconds, sorted: what the band plays for a piece (BassAlong.compile)
                                                bass = which notes the band's own bass plays: (note) => true
     b.click(at, one)  b.bass(at, midi, seconds, level)  b.fanfare()  b.cheer(at, seconds)
   loud = the sound comes out of a speaker and a microphone is listening for the student's bass. The band then keeps out of the bass's way: no
   bass, no chords, the tune an octave up, and the kick becomes a high tick (the listener cuts everything above 600 Hz).
   The band is real recordings: BandSounds (bass, guitar, sax, organ) and DrumSounds (the kit). Each song has its own feel, in FEEL. If the
   recordings can't be fetched, the computer-made sounds below play the same parts, so a round is never silent. */
(function(){
"use strict";
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function make(ac, keep){
  const desk = ac.createDynamicsCompressor(), out = ac.createGain(); out.gain.value = .85; out.connect(desk); desk.connect(ac.destination);
  const nz = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = nz.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const env = (t, v, len, a) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v), t + (a || .001)); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(out); return g; };
  const hold = (t, v, len, a, rel) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, Math.max(t + a, t + len - rel)); g.gain.linearRampToValueAtTime(.0001, t + len); g.connect(out); return g; };
  const hiss = (t, v, len, type, f, q) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(); s.buffer = nz; b.type = type; b.frequency.value = f; b.Q.value = q || .7; s.connect(b); b.connect(env(t, v, len)); s.start(t, Math.random()); s.stop(t + len); keep(s); };
  const osc = (t, len, f, type, to, cents) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if(cents) o.detune.value = cents; o.connect(to); o.start(t); o.stop(t + len + .02); keep(o); return o; };
  const tone = (t, v, len, f0, f1, type, a) => { const o = osc(t, len, f0, type || "sine", env(t, v, len, a)); if(f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + Math.min(len, .12)); };
  const click = (t, one) => tone(t, one ? .3 : .16, .05, one ? 1900 : 1350, one ? 1900 : 1350, "square");
  function drum(e, t, loud){
    if(e === "k"){ if(loud) tone(t, .2, .045, 2600, 2100, "triangle"); else { tone(t, .95, .3, 130, 46); hiss(t, .12, .02, "highpass", 2500); } }
    else if(e === "s"){ hiss(t, loud ? .2 : .42, .16, "highpass", 1600); if(!loud) tone(t, .35, .1, 240, 175, "triangle"); }
    else if(e === "h") hiss(t, .1, .045, "highpass", 7600); else hiss(t, loud ? .16 : .3, 1.3, "highpass", 4500);
  }
  // the recorded players. Out loud, everything the student's microphone could mistake for a bass is taken out below 700 Hz
  let real = null; function band(loud){
    if(!(window.BandSounds && BandSounds.loaded && window.DrumSounds && DrumSounds.loaded)) return null; real = real || {}; const k = loud ? "loud" : "full"; if(real[k]) return real[k];
    let to = out; if(loud){ const a = ac.createBiquadFilter(), b = ac.createBiquadFilter(), c = ac.createBiquadFilter(); [a, b, c].forEach(f => { f.type = "highpass"; f.frequency.value = 900; }); a.connect(b); b.connect(c); c.connect(out); to = a; }
    return real[k] = { p: BandSounds.players(ac, to), d: DrumSounds.kit(ac, to) };
  }
  const swingy = f => f === "blues" || f === "trad";
  function beatOf(B, x, at, loud, f){                                // one written drum note, played the way that song's drummer would
    const b = x.beat % 4, on = Math.abs(b - Math.round(b)) < .01, H = (n, v, m) => B.d.hit(n, at, v, m);
    if(x.d === "k") loud ? drum("k", at, true) : H("kick", b === 0 ? .8 : .62, .9);
    else if(x.d === "s") f === "canon" ? H("stick", .7, .8) : H("snare", f === "funk" ? .82 : f === "blues" ? .6 : .7, .72);
    else if(x.d === "c") H("crash", .55, .42); else if(swingy(f)) H("ride", on ? (b % 2 ? .62 : .45) : .25, .4); else H("hat", on ? .6 : .3, .5);
  }
  const strings = {};
  function string(m){                                               // two and a half seconds of one plucked note
    if(strings[m]) return strings[m]; const R = ac.sampleRate, n = Math.round(R * 2.6), b = ac.createBuffer(1, n, R), x = b.getChannelData(0), P = R / hz(m) - .5, N = Math.floor(P), fr = P - N, L = N + 1, w = new Float32Array(L);
    let lp = 0, i = 0, p = 0, top = 0, mean = 0; for(let k = 0; k < L; k++){ lp += .42 * (Math.random() * 2 - 1 - lp); w[k] = lp; } for(let k = L - 1, q = Math.floor(L * .17); k >= q; k--) w[k] -= w[k - q] * .7;      // plucked part way along, over a pickup
    for(let k = 0; k < L; k++) mean += w[k] / L; for(let k = 0; k < L; k++) w[k] -= mean;
    for(let k = 0; k < n; k++){ const a = w[i], y = .5 * (a + w[(i + 1) % L]) * .9975; x[k] = Math.tanh(a * 1.6) * (.5 + .5 * Math.exp(-k / R / .3)) * Math.min(1, k / 40); w[i] = y * (1 - fr) + p * fr; p = y; i = (i + 1) % L; top = Math.max(top, Math.abs(x[k])); }
    for(let k = 0; k < n; k++) x[k] /= top; return strings[m] = b;
  }
  function bass(t, m, len, v){ const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = string(m); len = Math.min(len, 2.5); g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + Math.max(.02, len - .04)); g.gain.linearRampToValueAtTime(.0001, t + len); s.connect(g); g.connect(out); s.start(t); s.stop(t + len + .02); keep(s); }
  const soft = ac.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 2400; soft.connect(out);
  function lead(t, m, len, loud){ const g = ac.createGain(), v = loud ? .028 : .05; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.setValueAtTime(v, Math.max(t + .015, t + len - .08)); g.gain.linearRampToValueAtTime(.0001, t + len); g.connect(soft); if(loud) m += 12; osc(t, len, hz(m), "sawtooth", g, -5); osc(t, len, hz(m), "square", g, 5); }
  const notesOf = c => [0, c.kind === "m" ? 3 : 4, 7].concat(c.kind === "7" ? 10 : []).map(k => { let m = c.root + k + 48; while(m < 55) m += 12; while(m > 67) m -= 12; return m; });
  const pad = (t, c, len) => notesOf(c).forEach((m, i) => { const g = hold(t, .02, len, .03, .08); osc(t, len, hz(m), "sine", g, i * 2); osc(t, len, hz(m) * 2, "sine", g); });
  const stab = (t, c) => notesOf(c).forEach((m, i) => { const g = env(t + i * .006, .05, .16, .003); osc(t + i * .006, .16, hz(m + 12), "triangle", g); osc(t + i * .006, .16, hz(m + 12), "sawtooth", env(t + i * .006, .012, .1, .003)); });
  const STAB = { 3: [.5, 1.5, 2.5, 3.5], 4: [1, 3], 5: [1.5, 3.5] };        // what the guitar does: disco off-beats, a blues backbeat, funk
  const FEEL = ["trad", "rock", "canon", "disco", "blues", "funk"], SAX = { trad: 1, funk: 1 }, TONE = { trad: "bright", rock: "crunch", canon: "clean", disco: "clean", blues: "warm", funk: "bright" };
  // a chord as a guitarist would hold it: four strings, close together, above the bass
  const shape = c => { const n = notesOf(c).sort((a, b) => a - b); return n.concat(n.map(m => m + 12)).slice(0, 4); }, power = c => { let r = c.root + 36; while(r < 45) r += 12; return [r, r + 7, r + 12]; };
  // what the guitar and the organ do under one chord: [beat, go(at)] inside the bar
  function comp(P, f, c, s){
    const ev = [], G = TONE[f], add = (b, go) => { if(b >= c.beat - .01 && b < c.beat + c.len - .01) ev.push([b, go]); }, organ = v => ev.push([c.beat, a => notesOf(c).forEach(m => P.organ(a, m, c.len * s * .96, v))]);
    if(f === "trad") [0, 1, 2, 3].forEach(b => add(b, a => P.strum(G, a, shape(c), .16, b % 2 ? .5 : .28)));                       // the banjo player's chop
    else if(f === "rock") for(let b = 0; b < 4; b += .5) add(b, a => P.strum(G, a, power(c), s * (b % 2 ? .3 : .44), b % 2 ? .42 : .6));      // chugging along with the bass
    else if(f === "canon"){ organ(.2); const n = shape(c); for(let b = 0; b < 4; b += .5) add(b, a => P.strum(G, a, [n[[0, 1, 2, 3, 2, 1, 2, 1][Math.round((b - c.beat) * 2) % 8]]], s * .9, .34)); }      // picked, one string at a time
    else if(f === "disco"){ organ(.17); [.5, 1.5, 2.5, 3.5].forEach(b => add(b, a => P.strum(G, a, shape(c), s * .2, .5, true))); }
    else if(f === "blues"){ organ(.15); [1, 3].forEach(b => add(b, a => P.strum(G, a, shape(c), s * .3, .55))); }
    else { [.5, 1.75, 3.25].forEach(b => add(b, a => P.strum(G, a, shape(c), s * .16, .55, b !== .5))); [.25, 1, 1.25, 2.25, 2.5, 3, 3.5].forEach(b => add(b, a => P.cluck(G, a, shape(c), .5))); }      // chops and scratches
    return ev;
  }
  return { click, desk: out, bass(t, m, len, v){ const B = band(false); if(B) B.p.bass(t, m, len, v); else bass(t, m, len, v); }, hush(){ if(real) Object.values(real).forEach(b => { b.p.stop(); b.d.stop(); }); },
    fanfare(){ const t = ac.currentTime + .06; [64, 67, 71, 76, 79].forEach((m, i) => tone(t + i * .1, .2, .34, hz(m), hz(m), "triangle", .008)); },
    cheer(t, len, v){ const n = ac.createBufferSource(), a = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nz; n.loop = true; a.type = "bandpass"; a.frequency.value = 1150; a.Q.value = .55; n.connect(a); a.connect(g); g.connect(out); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v || .2, t + Math.min(.5, len * .25)); g.gain.exponentialRampToValueAtTime(.0002, t + len); n.start(t, Math.random()); n.stop(t + len); keep(n); },
    events(piece, o){
      const ev = [], s = piece.spb, add = (t, go) => ev.push({ t, go });
      const B = band(o.loud), f = FEEL[o.set] || "rock";
      if(B){
        piece.drums.forEach(x => add(x.t, at => beatOf(B, x, at, o.loud, f)));
        piece.bars.forEach((b, i) => { const t = i * 4 * s;
          b.tune.forEach(([at, len, m]) => add(t + at * s, a => { const d = len * s * .95; if(o.loud) B.p.guitar("bright", a, m + 12, d, .9); else if(SAX[f]) B.p.sax(a, m, d, .5); else B.p.guitar(f === "rock" ? "bright" : f === "blues" ? "warm" : "clean", a, m, d, .85); }));
          if(!o.loud) b.chords.forEach(c => comp(B.p, f, c, s).forEach(([x, go]) => add(t + x * s, go))); });
        piece.notes.forEach(n => { if(o.bass(n)) add(n.t, a => B.p.bass(a, n.m, n.len * s * .94, .8)); });
        return ev.sort((a, b) => a.t - b.t);
      }
      piece.drums.forEach(x => add(x.t, at => drum(x.d, at, o.loud)));
      piece.bars.forEach((b, i) => { const t = i * 4 * s; b.tune.forEach(([at, len, m]) => add(t + at * s, a => lead(a, m, len * s * .95, o.loud)));
        if(!o.loud) b.chords.forEach(c => { add(t + c.beat * s, a => pad(a, c, c.len * s * .96)); (STAB[o.set] || []).filter(x => x >= c.beat && x < c.beat + c.len).forEach(x => add(t + x * s, a => stab(a, c))); }); });
      piece.notes.forEach(n => { if(o.bass(n)) add(n.t, a => bass(a, n.m, n.len * s * .94, .62)); });
      return ev.sort((a, b) => a.t - b.t);
    } };
}
window.BassBand = { make };
})();
