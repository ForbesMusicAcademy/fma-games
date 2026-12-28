/* Real instruments for Bass Along and Drum Along (27 Dec 2026): a double bass, electric guitar through an amp and organ (band-sounds-data.js), with
   the recorded kit from Drum Along (drum-sounds.js). bass-band.js decides who plays what. The amp and the way each instrument is played follow
   Dave's trainer (practice-oracle/guitar).
     await BandSounds.ready        every recording is in. BandSounds.settled: finished, or failed and won't come. BandSounds.loaded: it worked
     const p = BandSounds.players(ac, dest)
     p.bass(t, midi, seconds, v)   p.organ(...)     one note. The bass is a double bass: Dave picked it over the electric on all six songs
   Smooth on purpose (Dave, 27 Dec 2026): no horn, softly played recordings behind the tune, nothing pushed up above 2 kHz, and a light bass.
     p.guitar(tone, t, midi, seconds, v, soft)                   tone = a name in TONES, soft = the gently picked recordings
     p.strum(tone, t, [midi], seconds, v, up)                    a chord, the strings a few thousandths apart
     p.cluck(tone, t, [midi], v)                                 fingers resting on the strings: funk's scratch
     p.stop() */
(function(){
"use strict";
const DATA = "band-sounds-data.js?v=3", semi = n => Math.pow(2, n / 12); let bank = null, settled = false;
const fetched = () => window.BAND_SOUNDS ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = DATA; s.onload = ok; s.onerror = () => no(new Error("couldn't fetch " + DATA)); document.head.append(s); });
async function load(){
  await fetched(); const src = window.BAND_SOUNDS, C = window.OfflineAudioContext || window.webkitOfflineAudioContext, ctx = new C(1, 1, 44100), out = {};
  const dec = async x => { const s = atob(x.d), u = new Uint8Array(s.length); for(let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    const buf = await ctx.decodeAudioData(u.buffer), a = buf.getChannelData(0); let top = 0, i = 0; for(let k = 0; k < a.length; k++) top = Math.max(top, Math.abs(a[k])); while(i < a.length && Math.abs(a[i]) < top * .04) i++;
    return { m: x.m, cents: x.cents, g: x.g, buf, at: Math.max(0, i / buf.sampleRate - .002) }; };      // each browser puts its own bit of silence in front of an MP3
  for(const k of Object.keys(src)) out[k] = await Promise.all(src[k].map(dec)); bank = out; window.BAND_SOUNDS = null;
}
function room(ac){ const sr = ac.sampleRate, n = Math.floor(sr * .8), ir = ac.createBuffer(2, n, sr); let seed = 23; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 * 2 - 1;
  for(let c = 0; c < 2; c++){ const d = ir.getChannelData(c); let lp = 0; for(let i = Math.floor(.009 * sr); i < n; i++){ lp += .4 * (rnd() - lp); d[i] = lp * .4 * Math.exp(-i / sr * 8); } } return ir; }
// pickup, compressor, valve, speaker. level evens the tones out
const TONES = {
  clean:  { low: 130, body: 0,  bite: [2500, -4], top: 3000, drive: .45, squeeze: -20, level: .95 },
  warm:   { low: 110, body: 1,  bite: [2300, -7], top: 2500, drive: .6, squeeze: -18, level: .95 },
  crunch: { low: 120, body: 1,  bite: [2000, -5], top: 2500, drive: 1.3, squeeze: -22, level: .55 },
  bright: { low: 170, body: -1, bite: [2700, -3], top: 3500, drive: .45, squeeze: -24, level: .95 }
};
function players(ac, dest){
  const turn = {}; let live = []; const wet = ac.createConvolver(), wg = ac.createGain(); wet.buffer = room(ac); wg.gain.value = .5; wet.connect(wg); wg.connect(dest);
  const bq = (type, f, g, q) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; if(g != null) b.gain.value = g; if(q) b.Q.value = q; return b; }, chain = l => (l.reduce((a, b) => (a.connect(b), b)), l[0]);
  const place = (pan, send) => { const p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(), s = ac.createGain(); if(p.pan) p.pan.value = pan; s.gain.value = send; p.connect(dest); p.connect(s); s.connect(wet); return p; };
  const amps = {}; function amp(name, pan){ const key = name + pan; if(amps[key]) return amps[key]; const T = TONES[name], comp = ac.createDynamicsCompressor(), push = ac.createGain(), valve = ac.createWaveShaper(), out = ac.createGain(), c = new Float32Array(2049);
    comp.threshold.value = T.squeeze; comp.ratio.value = 3; comp.attack.value = .006; comp.release.value = .16; push.gain.value = T.drive / 1.6; out.gain.value = T.level; for(let i = 0; i < 2049; i++){ const x = (i - 1024) / 1024 * 1.6; c[i] = x >= 0 ? Math.tanh(x) : Math.tanh(x * .82) / .9; } valve.curve = c; valve.oversample = "2x";
    return amps[key] = chain([ac.createGain(), bq("highpass", T.low), comp, bq("peaking", 420, T.body, .8), bq("peaking", T.bite[0], T.bite[1], .8), push, valve, bq("highpass", 80), bq("lowpass", T.top, null, .8), out, place(pan, .22)]); }
  const trim = ac.createGain(); trim.gain.value = .54;
  const low = chain([bq("highpass", 48, null, .7), bq("peaking", 105, -5, .6), bq("peaking", 230, -2.5, .8), bq("peaking", 750, 4, .7), bq("lowpass", 1800, null, .5), trim, place(0, .02)]), keys = chain([bq("highpass", 260), bq("peaking", 300, -3, .8), bq("lowpass", 2800), place(-.3, .3)]);
  function note(set, t, m, len, v, into, o = {}){
    if(!bank) return; const l = bank[set]; let near = 99; for(const x of l) near = Math.min(near, Math.abs(x.m - m)); const c = l.filter(x => Math.abs(x.m - m) === near && x.m === l.find(y => Math.abs(y.m - m) === near).m), k = set + c[0].m, x = c[turn[k] = ((turn[k] ?? -1) + 1) % c.length];
    const s = ac.createBufferSource(), g = ac.createGain(), vol = x.g * v, end = t + len, r = o.release || .03; s.buffer = x.buf; const base = semi(m - x.m - x.cents / 100);
    if(o.bend){ const n = Math.max(2, Math.ceil(len * 120)), cv = new Float32Array(n); for(let i = 0; i < n; i++) cv[i] = base * semi(o.bend(i / (n - 1) * len)); s.playbackRate.setValueCurveAtTime(cv, t, len); } else s.playbackRate.value = base;
    if(o.attack){ g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + o.attack); } else g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(vol, Math.max(end, t + (o.attack || 0))); g.gain.setTargetAtTime(0, Math.max(end, t + (o.attack || 0)), r);
    s.connect(g); g.connect(into); s.start(t, x.at); s.stop(end + r * 7); live.push(s); s.onended = () => { live = live.filter(y => y !== s); }; }
  const sway = (at, w, hz) => x => x < at ? 0 : w * Math.min(1, (x - at) / .35) * Math.sin((x - at) * hz * 6.283);
  const api = { slide: (t, m, len, v, k) => note("bass", t, m, len, v, low, { release: .06, bend: x => x < .07 ? -k * (1 - x / .07) : 0 }),      // from k semitones away
    dead: (t, m, v) => note("bass", t, m, .018, v, low, { release: .012 }),      // a muted string: just the click
    bass: (t, m, len, v) => note("bass", t, m, len, v, low, { release: .06 }), organ: (t, m, len, v) => note("organ", t, m, len, v, keys, { attack: .03, release: .05 }),
    guitar: (tone, t, m, len, v, soft) => note(soft ? "soft" : "guitar", t, m, len, v, amp(tone, .25), { bend: len > .7 ? sway(.3, .1, 5) : null }),
    strum: (tone, t, ms, len, v, up) => (up ? ms.slice().reverse() : ms).forEach((m, i) => note("soft", t + i * .009, m, len, v * (1 - i * .05), amp(tone, -.35), { release: .035 })),
    cluck: (tone, t, ms, v) => ms.forEach((m, i) => note("soft", t + i * .002, m, .02, v, amp(tone, -.35), { release: .008 })),
    stop(){ live.forEach(s => { try { s.stop(); } catch(e){} }); live = []; } };
  return api;
}
const api = { players, TONES, get loaded(){ return !!bank; }, get settled(){ return settled; } };
api.ready = load().catch(e => console.warn("The recorded band didn't load, so the computer one plays", e)).then(() => { settled = true; }); window.BandSounds = api;
})();
