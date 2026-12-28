/* The band for Bass Along and Drum Along (27 Dec 2026), played live by the page so it stays locked to the student's part at any speed.
     const b = BassBand.make(ac, keep)          keep(node) = the page's list of sounds it can stop
     b.events(piece, { loud, bass, set })       -> [{ t, go(at) }] in song seconds, sorted: what the band plays for a piece (BassAlong.compile)
                                                bass = which notes the band's own bass plays: (note) => true
     make(ac, keep, vol, dest): vol = how loud the whole band is, dest = where it goes, if not straight to the speakers
     b.click(at, one)  b.bass(at, midi, seconds, level)  b.fanfare()  b.cheer(at, seconds)
   loud = the sound comes out of a speaker and a microphone is listening for the student's bass. The band then keeps out of the bass's way: no
   bass, no chords, the tune an octave up, and the kick becomes a high tick (the listener cuts everything above 600 Hz).
   The band is real recordings: BandSounds (bass, guitar, organ) and DrumSounds (the kit). Each song has its own feel, in FEEL. If the
   recordings can't be fetched, the computer-made sounds below play the same parts, so a round is never silent.

   The arrangement (ARR) follows reference/game-composition-guide.md. A song grows: every part has its own job for each player, one player has
   the tune, and another answers in the gaps it leaves. When a line goes round again in practice, the two swap over. The drummer adds quiet extra
   snare notes and a fill into the next part, and never moves the kick or the beat the student is marked on.
   drumPiece() makes the same thing for a drummer: the band without drums, its bass locked to the kick in the groove. */
(function(){
"use strict";
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
const FILL = ["fill", "final", "i55", "a35", "a55", "r15", "r25", "k25"];      // bass lines that end in a fill of their own
function make(ac, keep, vol, dest){
  const desk = ac.createDynamicsCompressor(), out = ac.createGain(); out.gain.value = vol || .85; out.connect(desk); desk.connect(dest || ac.destination);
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
  const late = (ms, spread) => (ms + (Math.random() * 2 - 1) * (spread || 0)) / 1000;      // people aren't machines, but only by a few thousandths
  function beatOf(B, x, at, loud, f){                                // one written drum note, played the way that song's drummer would
    const b = x.beat % 4, on = Math.abs(b - Math.round(b)) < .01, H = (n, v, m, l) => B.d.hit(n, at + (l || 0), v, m), v = (Math.random() - .5) * .1;
    if(x.d === "k") loud ? drum("k", at, true) : H("kick", b === 0 ? .8 : .62, .9);
    else if(x.d === "s") f === "canon" ? H("stick", .7, .8, late(6)) : H("snare", (f === "funk" ? .82 : f === "blues" ? .6 : .7) + v / 2, .72, late(7, 2));
    else if(x.d === "c") H("crash", .4, .28); else if(swingy(f)) H("ride", (on ? (b % 2 ? .5 : .36) : .2) + v, .3, late(2, 2)); else H("hat", (on ? .48 : .24) + v, .34, late(2, 2));
  }
  // what a drummer adds that isn't written: ghost notes, and a fill in the last bar of a part. [beat, drum, how hard, level]
  const GHOST = { rock: [[2.25, "snare", .1, .5]], disco: [[3.75, "snare", .1, .5]], funk: [[1.75, "snare", .1, .6], [2.25, "snare", .12, .6], [3.75, "snare", .1, .55]], trad: [[2.5, "snare", .1, .4]], blues: [[5 / 3, "snare", .1, .4]] };
  const FILLS = { trad: [[2.5, "snare", .3, .6], [3, "snare", .5, .65], [3.25, "snare", .35, .6], [3.5, "snare", .6, .7]], rock: [[3, "snare", .7, .7], [3.25, "snare", .5, .6], [3.5, "hi", .7, .7], [3.75, "fl", .75, .75]],
    canon: [[3, "fl", .3, .5], [3.5, "fl", .45, .6]], disco: [[2.5, "open", .4, .26], [3.5, "open", .45, .28], [3.75, "snare", .5, .6]], blues: [[8 / 3, "snare", .35, .55], [3, "snare", .5, .65], [10 / 3, "snare", .4, .6], [11 / 3, "hi", .6, .7]], funk: [[2.75, "snare", .3, .55], [3.25, "snare", .55, .65], [3.5, "hi", .6, .65], [3.75, "fl", .65, .7]] };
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
  function lead(t, m, len, loud){ const g = ac.createGain(), v = loud ? .028 : .05; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.setValueAtTime(v, Math.max(t + .015, t + len - .08)); g.gain.linearRampToValueAtTime(.0001, t + len); g.connect(soft); if(loud) m += loud === true ? 12 : loud; osc(t, len, hz(m), "triangle", g, -3); osc(t, len, hz(m), "triangle", g, 3); }
  const notesOf = c => [0, c.kind === "m" ? 3 : 4, 7].concat(c.kind === "7" ? 10 : []).map(k => { let m = c.root + k + 48; while(m < 55) m += 12; while(m > 67) m -= 12; return m; });
  const pad = (t, c, len) => notesOf(c).forEach((m, i) => { const g = hold(t, .02, len, .03, .08); osc(t, len, hz(m), "sine", g, i * 2); osc(t, len, hz(m) * 2, "sine", g); });
  const stab = (t, c) => notesOf(c).forEach((m, i) => { const g = env(t + i * .006, .05, .16, .003); osc(t + i * .006, .16, hz(m + 12), "triangle", g);  });
  const STAB = { 3: [.5, 1.5, 2.5, 3.5], 4: [1, 3], 5: [1.5, 3.5] };        // what the guitar does: disco off-beats, a blues backbeat, funk
  const FEEL = ["road", "king", "canon", "disco", "blues", "funk"], TONE = { trad: "bright", rock: "crunch", canon: "clean", disco: "clean", blues: "warm", funk: "bright" };
  // a chord as a guitarist would hold it: four strings, close together, above the bass
  const shape = c => { const n = notesOf(c).sort((a, b) => a - b); return n.concat(n.map(m => m + 12)).slice(0, 4); }, power = c => { let r = c.root + 36; while(r < 45) r += 12; return [r, r + 7, r + 12]; };
  /* Who does what in each of the five parts: Intro, Verse, Lift, Chorus, Ending.
       tune, reply = who plays the tune, and who answers. under = that player adds a lower harmony to the tune's longer notes
       comp = what the rhythm guitar does (COMP), pad = the organ's level, v = the rhythm guitar's level */
  const ARR = {
    trad:  [{ tune: "soft", reply: "organ", comp: "ring", v: .8 }, { tune: "lead", reply: "soft", comp: "chop", v: .85 }, { tune: "lead", reply: "organ", comp: "boom" }, { tune: "lead", under: "soft", reply: "soft", comp: "chop", pad: .2 }, { tune: "lead", under: "soft", comp: "boom", pad: .24 }],
    rock:  [{ tune: "soft", reply: "organ", comp: "ring" }, { tune: "lead", reply: "organ", comp: "mute", v: .8 }, { tune: "organ", reply: "lead", comp: "mute" }, { tune: "lead", reply: "organ", comp: "chug", pad: .16, v: .8 }, { tune: "lead", under: "soft", reply: "soft", comp: "chug", pad: .22, v: .8 }],
    canon: [{ tune: "organ", reply: "soft", comp: "none" }, { tune: "lead", reply: "organ", comp: "pick" }, { tune: "soft", reply: "organ", comp: "ring", pad: .15, v: .7 }, { tune: "lead", comp: "pick", pad: .22 }, { tune: "lead", under: "soft", reply: "soft", comp: "push", pad: .26 }],
    disco: [{ tune: "soft", reply: "organ", comp: "none", pad: .15 }, { tune: "lead", reply: "organ", comp: "offs", v: .85 }, { tune: "organ", reply: "lead", comp: "push" }, { tune: "lead", under: "soft", reply: "soft", comp: "sixteen", v: .85 }, { tune: "lead", under: "soft", comp: "offs", pad: .22 }],
    blues: [{ tune: "soft", reply: "soft", comp: "none", pad: .13 }, { tune: "lead", reply: "soft", comp: "back" }, { tune: "organ", reply: "lead", comp: "back" }, { tune: "lead", reply: "organ", comp: "charl" }, { tune: "lead", under: "soft", comp: "back", pad: .22 }],
    funk:  [{ tune: "soft", comp: "scratch", v: .8 }, { tune: "lead", reply: "organ", comp: "chank" }, { tune: "organ", reply: "lead", comp: "ring", v: .7 }, { tune: "lead", under: "soft", reply: "soft", comp: "scratch" }, { tune: "lead", under: "soft", comp: "scratch", pad: .2 }]
  };
  // [beat, seconds or beats held, how hard, which strings, up]. held: under 1 = that part of a beat
  const E8 = [0, .5, 1, 1.5, 2, 2.5, 3, 3.5];
  const COMP = {
    none: [], ring: "ring", push: [[0, 1.4, .46], [1.5, .4, .4, 0, 1], [2.5, 1.3, .46, 0, 1]],
    chop: [0, 1, 2, 3].map(b => [b, .22, b % 2 ? .52 : .26]), boom: [[0, .9, .45, "low"], [1, .22, .5], [1.5, .18, .28, 0, 1], [2, .9, .42, "low"], [3, .22, .52], [3.5, .18, .3, 0, 1]],
    mute: E8.map(b => [b, .2, b % 2 ? .38 : .56, "power"]), chug: E8.map(b => [b, b === 1.5 || b === 3.5 ? .45 : .34, b % 2 ? .42 : .6, "power"]),
    pick: E8.map((b, i) => [b, .95, i ? .32 : .4, [0, 1, 2, 3, 2, 1, 2, 1][i]]), offs: [.5, 1.5, 2.5, 3.5].map(b => [b, .2, .5, 0, 1]),
    sixteen: [[.5, .18, .5], [.75, .12, .3, 0, 1], [1.5, .18, .5], [1.75, .12, .3, 0, 1], [2.5, .18, .5], [2.75, .12, .3, 0, 1], [3.5, .18, .5], [3.75, .12, .3, 0, 1]],
    back: [[1, .28, .55], [3, .28, .58]], charl: [[0, .8, .46], [1.5, .25, .5, 0, 1]],
    chank: [[.5, .16, .55], [2.75, .14, .5, 0, 1], [1, 0, .4], [1.25, 0, .35], [3, 0, .4], [3.5, 0, .35]],
    scratch: [[.5, .16, .55], [1.75, .14, .5, 0, 1], [3.25, .14, .52, 0, 1], [.25, 0, .4], [1, 0, .5], [1.25, 0, .4], [2.25, 0, .4], [2.5, 0, .5], [3, 0, .5], [3.5, 0, .4]]
  };
  // two songs with their own band parts. like = the feel they borrow a guitar tone, fills and ghost notes from
  const OWN = {
    road: { like: "rock", arr: [{ tune: "lead", comp: "riff", v: .85 }, { tune: "lead", reply: "organ", comp: "mute", v: .75 }, { tune: "organ", comp: "ring", v: .8 }, { tune: "lead", under: "soft", reply: "soft", comp: "push8", pad: .16, v: .85 }, { tune: "lead", comp: "riff", pad: .16, v: .95 }] },
    king: { like: "rock", arr: [{ tune: "soft", comp: "none" }, { tune: "soft", comp: "tick", v: .6 }, { tune: "lead", comp: "mute", v: .8 }, { tune: "organ", comp: "chug", pad: .16, v: .75 }, { tune: "lead", under: "soft", comp: "hits", v: 1.1 }] } };
  Object.assign(COMP, { hits: [[0, .35, .62], [2, .35, .58]], tick: [0, 1, 2, 3].map(b => [b, .16, .4, "power"]), riff: [[0, .3, .6, "power"], [.5, .3, .5, "power"], [2, .7, .58, "power"]], push8: [[.5, .4, .4, "power"], [1, .4, .5, "power"], [2, .4, .5, "power"], [3, .3, .5, "power"]] });
  const LEAD = { trad: "clean", rock: "warm", canon: "clean", disco: "clean", blues: "warm", funk: "clean" };
  for(const k in OWN){ ARR[k] = OWN[k].arr; [TONE, FILLS, GHOST, LEAD].forEach(o => { o[k] = o[OWN[k].like]; }); }
  const swung = (b, sw) => { const i = Math.floor(b + 1e-6), f = b - i; return sw ? i + (f <= .5 ? f * 4 / 3 : 2 / 3 + (f - .5) * 2 / 3) : b; };
  // under one chord: [beat, go(at)] inside the bar
  function comp(P, f, A, c, s, sw){
    const ev = [], G = TONE[f], how = COMP[A.comp], k = A.v || 1, in_ = b => b >= c.beat - .01 && b < c.beat + c.len - .01; if(A.pad) ev.push([c.beat, a => notesOf(c).forEach((m, i) => P.organ(a + i * .012, m, c.len * s * .96, A.pad))]);
    if(how === "ring"){ ev.push([c.beat, a => P.strum(G, a + late(6), TONE[f] === "crunch" ? power(c) : shape(c), c.len * s * .92, .5 * k)]); return ev; }
    const n = shape(c); for(const [b, len, v, what, up] of how) if(in_(b)) ev.push([swung(b, sw), a => { a += late(6, 3); const u = v * k * (.94 + Math.random() * .12);
      if(!len) P.cluck(G, a, n, u * 1.1); else P.strum(G, a, typeof what === "number" ? [n[what]] : what === "low" ? [n[b >= 2 ? 2 : 0] - 12] : what === "power" ? power(c) : n, s * len, u, up); }]);
    return ev;
  }
  // a note of the tune or the answer: "lead" is the main guitar, "soft" a gently picked one, or the organ
  function sing(P, who, f, a, m, len, v){ if(who === "organ") P.organ(a, m, len, .62 * v); else if(who === "soft") P.guitar("clean", a + late(7, 4), m, len, .8 * v, true); else P.guitar(LEAD[f], a + late(7, 4), m, len, .85 * v); }
  const under = (m, c) => { for(let k = m - 3; k > m - 10; k--) if(notesOf(c).some(x => (x - k) % 12 === 0)) return k; return null; };
  // the whole band but the drums and the bass, for one bar. go = which time round this is in practice, 0 for the first
  function barOf(P, add, b, t, s, f, loud){
    const A = ARR[f][b.part] || ARR[f][1], go = b.go || 0, swap = go % 2 && A.reply && A.tune !== A.reply, who = swap ? A.reply : A.tune, back = swap ? A.tune : A.reply, sw = b.swing, B = (x, d) => [swung(x, sw), swung(x + d, sw) - swung(x, sw)];
    b.tune.forEach(([x, d, m], i) => { const [at, len] = B(x, d), v = x % 1 ? .88 : 1, c = b.chords.filter(q => q.beat <= x + .01).pop();
      add(t + at * s, a => loud ? P.guitar("bright", a, m + (loud === true ? 12 : loud), len * s * .95, .9) : sing(P, who, f, a, m, len * s * (d >= 2 ? .95 : .9), v)); const u = !loud && A.under && d >= 1 && under(m, c); if(u) add(t + at * s, a => sing(P, A.under, f, a, u, len * s * .9, .55)); });
    if(loud) return; if(back) (b.reply || []).forEach(([x, d, m]) => { const [at, len] = B(x, d); add(t + at * s, a => sing(P, back, f, a, m, len * s * .88, .72)); });
    if(b.last) b.chords.forEach(c => { add(t + c.beat * s, a => { P.strum(TONE[f], a, shape(c), c.len * s, .6); notesOf(c).forEach(m => P.organ(a, m, c.len * s, .2)); }); });      // everyone lands together and lets it ring
    else b.chords.forEach(c => comp(P, f, A, c, s, sw).forEach(([x, go]) => add(t + x * s, go)));
  }
  let realCrowd = null;                                              // a recorded crowd (crowd-sounds.js) if it has loaded
  return { click, desk: out, solo(){ const B = band(false); return B && B.p; }, bass(t, m, len, v){ const B = band(false); if(B) B.p.bass(t, m, len, v); else bass(t, m, len, v); }, hush(){ if(realCrowd) realCrowd.stop(); if(real) Object.values(real).forEach(b => { b.p.stop(); b.d.stop(); }); },
    fanfare(){ const t = ac.currentTime + .06; [64, 67, 71, 76, 79].forEach((m, i) => tone(t + i * .1, .2, .34, hz(m), hz(m), "triangle", .008)); },
    cheer(t, len, v){ v = v || .2; if(window.CrowdSounds && CrowdSounds.loaded){ realCrowd = realCrowd || CrowdSounds.make(ac, out); return realCrowd.roar(t, len, Math.min(.6, v * 2.4)); } const n = ac.createBufferSource(), a = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nz; n.loop = true; a.type = "bandpass"; a.frequency.value = 1150; a.Q.value = .55; n.connect(a); a.connect(g); g.connect(out); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v || .2, t + Math.min(.5, len * .25)); g.gain.exponentialRampToValueAtTime(.0002, t + len); n.start(t, Math.random()); n.stop(t + len); keep(n); },
    events(piece, o){
      const ev = [], s = piece.spb, add = (t, go) => ev.push({ t, go });
      o = Object.assign({}, o, { set: o.set % 6 }); const B = band(o.loud), f = FEEL[o.set] || "rock";
      piece.bars.forEach((b, i) => { b.last = i === piece.bars.length - 1 && b.part === 4; });
      if(B){
        piece.drums.forEach(x => add(x.t, at => beatOf(B, x, at, o.loud, f)));
        piece.bars.forEach((b, i) => { if(b.part == null) return; const t = i * 4 * s; barOf(B.p, add, b, t, s, f, o.loud);
          if(!piece.drums.length || b.last) return; const mine = FILL.includes(b.line), x = b.k === 3 && !mine ? FILLS[f] : GHOST[f] || [];      // where the student has a fill, the drummer keeps out of it
          x.forEach(([q, n, v, m]) => add(t + q * s, a => B.d.hit(n, a + late(4, 3), v, m))); });
        (piece.dead || []).forEach(n => { if(o.bass(n)) add(n.t, a => B.p.dead(a, n.m, .5)); });
        piece.notes.forEach(n => { if(o.bass(n)) add(n.t, a => n.tech === "s" ? B.p.slide(a, n.m, n.len * s * .8, .75, n.m - n.from.m) : B.p.bass(a, n.m, n.len * s * (n.len >= 2 ? .85 : .76), (n.v || (n.first ? .85 : n.beat % 1 ? .62 : .72)) * (.95 + Math.random() * .1))); });
        return ev.sort((a, b) => a.t - b.t);
      }
      piece.drums.forEach(x => add(x.t, at => drum(x.d, at, o.loud)));
      piece.bars.forEach((b, i) => { const t = i * 4 * s; b.tune.forEach(([at, len, m]) => add(t + at * s, a => lead(a, m, len * s * .95, o.loud)));
        if(!o.loud) b.chords.forEach(c => { add(t + c.beat * s, a => pad(a, c, c.len * s * .96)); (STAB[o.set] || []).filter(x => x >= c.beat && x < c.beat + c.len).forEach(x => add(t + x * s, a => stab(a, c))); }); });
      piece.notes.forEach(n => { if(o.bass(n)) add(n.t, a => bass(a, n.m, n.len * s * .94, .62)); });
      return ev.sort((a, b) => a.t - b.t);
    } };
}
/* A song for a drummer. drums = a compiled groove (DrumAlong.compile), set = which song, part = where in it to start (0 to 4), whole = a gig: the
   song once through, so it ends properly. The bass plays on every kick, because locking with it is the bass player's job. */
function drumPiece(drums, set, part, whole){ set %= 6;
  const S = BassAlong.SETS[set].song, NB = Math.round(drums.beats / 4), T = drums.TICKS, notes = [], spb = drums.spb;
  const at = i => { let k = part * 4 + i; if(!whole) while(k >= 20) k -= 16; return Math.min(19, k); }, three = drums.notes.map(n => n.hand !== "F" && n.tick % T % (T / 4) !== 0 ? Math.floor(n.tick / T / 4) : -1);
  const bars = Array.from({ length: NB }, (_, i) => { const k = at(i); return { chords: S.bars[k], tune: S.tune[k], reply: S.reply[k], part: Math.floor(k / 4), k: k % 4, go: 0, swing: three.includes(i) }; });
  bars.forEach((b, i) => { const end = whole && i === NB - 1, chordAt = x => b.chords.filter(c => c.beat <= x + .01).pop(), nx = (bars[i + 1] || bars[0]).chords[0], low = r => 28 + (r + 8) % 12;
    let ks = [...new Set(drums.notes.filter(n => n.dr === "k" && n.bar === i).map(n => n.tick / T - i * 4))]; if(end) ks = b.chords.map(c => c.beat); else { if(!ks.length) ks = [0, 2]; if(ks[0] > 0) ks.unshift(0); b.chords.forEach(c => { if(!ks.some(x => Math.abs(x - c.beat) < .01)) ks.push(c.beat); }); }
    ks.sort((x, y) => x - y); ks.forEach((x, j) => { const c = chordAt(x), r = low(c.root), to = j < ks.length - 1 ? ks[j + 1] : 4, first = Math.abs(x - c.beat) < .01, lastOne = j === ks.length - 1 && j > 0; let m = r;
      if(!first){ if(lastOne && x >= 3 && nx.root !== c.root) m = low(nx.root) + (low(nx.root) > r ? -1 : 1); else if(x % 1) m = r; else if(x === 2) m = r + 7 <= 43 ? r + 7 : r - 5; }      // the fifth on 3, and a step into the next chord
      notes.push({ t: (i * 4 + x) * spb, beat: i * 4 + x, m, len: Math.min(end ? 4 : 1.9, to - x), v: first ? .85 : .72 }); }); });
  return { bars, notes, drums: [], spb, beats: drums.beats, song: S };
}
window.BassBand = { make, drumPiece };
})();
