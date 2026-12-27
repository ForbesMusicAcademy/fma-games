/* A recorded drum kit for the drum games (Drum Along, 27 Dec 2026). The recordings are in drum-sounds-data.js (all CC0, see its header).
   How it plays follows Dave's trainer (practice-oracle/guitar/band.js): how hard the hit is picks the recording, repeats take turns, and the
   whole kit shares one small room.
     await DrumSounds.ready               every recording fetched and decoded (it starts by itself). Before that hit() does nothing, so wait
                                          for it before a round. DrumSounds.settled: it has finished, or failed and won't come
     const k = DrumSounds.kit(ac, dest)   a kit on this audio context
     k.play(e, t, m)                      a note from DrumAlong.compile() at audio time t: e.dr, e.tech, e.h (how high the stick came from),
                                          e.close (an open hat: when the foot shuts it), e.tick. m = level
     k.hit(name, t, v, m)                 one drum by name, v = how hard, 0 to 1
     k.out                                 the desk: anything else connected here shares the limiter
     k.stop()                             nothing more plays, and what's ringing fades in about a quarter of a second */
(function(){
"use strict";
const PAN = { kick: 0, snare: -.06, rim: -.06, stick: -.08, hat: -.32, open: -.32, chik: -.32, ride: .34, bell: .34, crash: -.26, hi: -.12, mi: .12, fl: .3 };      // as the drummer hears it, like the picture
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
let bank = null, settled = false;
const DATA = "drum-sounds-data.js?v=1";                           // 1.8 MB, fetched after the page has drawn. Bump v when it is rebuilt
const fetched = () => window.DRUM_SOUNDS ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = DATA; s.onload = ok; s.onerror = () => no(new Error("couldn't fetch " + DATA)); document.head.append(s); });
async function load(){
  await fetched(); const src = window.DRUM_SOUNDS, C = window.OfflineAudioContext || window.webkitOfflineAudioContext, ctx = new C(1, 1, 48000), out = {};
  const dec = async h => { const s = atob(h.d), u = new Uint8Array(s.length); for(let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    const buf = await ctx.decodeAudioData(u.buffer), a = buf.getChannelData(0), b = buf.getChannelData(1); let top = 0, i = 0; for(let k = 0; k < a.length; k++) top = Math.max(top, Math.abs(a[k]), Math.abs(b[k]));
    while(i < a.length && Math.max(Math.abs(a[i]), Math.abs(b[i])) < top * .05) i++;
    return { l: h.l, buf, at: Math.max(0, i / buf.sampleRate - .001) }; };            // MP3 decoders put different amounts of silence in front: find the attack, whatever the browser did
  await Promise.all(Object.keys(src).map(async n => { out[n] = await Promise.all(src[n].map(dec)); }));
  bank = out; window.DRUM_SOUNDS = null;
}
function room(ac){                                                  // 0.7 s: a few early bounces, then a soft tail
  const sr = ac.sampleRate, n = Math.floor(sr * .7), ir = ac.createBuffer(2, n, sr); let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 * 2 - 1;
  for(let c = 0; c < 2; c++){ const d = ir.getChannelData(c); let lp = 0; for(const ms of [7, 11, 17, 23, 31]) d[Math.floor((ms + c * 1.7) * sr / 1000)] = rnd() > 0 ? .5 : -.5;
    for(let i = Math.floor(.008 * sr); i < n; i++){ lp += .45 * (rnd() - lp); d[i] += lp * .35 * Math.exp(-i / sr * 9); } }
  return ir;
}
// how hard a hit is, from how high the stick started: a ghost note about .1, a tap .3, a plain note .7, an accent 1
const force = h => clamp((Math.sqrt((h || .24) / .37) - .25) / .75, .04, 1);
const LOUD = .85;
function kit(ac, dest){
  // the peaks are rounded off gently so nothing clips. No look-ahead, so it adds no delay
  const mix = ac.createGain(), top = ac.createWaveShaper(), curve = new Float32Array(4097); for(let i = 0; i < 4097; i++){ const x = (i - 2048) / 2048 * 4, a = Math.abs(x); curve[i] = a < .55 ? x : Math.sign(x) * (.55 + .4 * Math.tanh((a - .55) / .4)); }
  const pad = ac.createGain(); pad.gain.value = .25; top.curve = curve; mix.connect(pad); pad.connect(top); top.connect(dest || ac.destination);
  const dry = ac.createGain(), wet = ac.createGain(), rev = ac.createConvolver(); rev.buffer = room(ac); dry.gain.value = LOUD; wet.gain.value = .13; dry.connect(mix); dry.connect(rev); rev.connect(wet); wet.connect(mix);
  const turn = {}; let live = [], opens = [];
  const pans = {}; for(const n in PAN){ const p = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(); if(p.pan) p.pan.value = PAN[n]; p.connect(dry); pans[n] = p; }
  const shut = t => { opens = opens.filter(o => { if(o.t >= t) return true; o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0, t, .013); o.s.stop(t + .15); return false; }); };      // about 40 ms to silence
  function hit(name, t, v, m = 1){
    if(!bank) return; const all = bank[name], n = all[all.length - 1].l + 1, l = Math.min(n - 1, Math.floor(clamp(v, 0, 1) * n)), c = all.filter(x => x.l === l), key = name + l, x = c[turn[key] = ((turn[key] === undefined ? -1 : turn[key]) + 1) % c.length];
    if(name === "hat" || name === "chik" || name === "open") shut(t);
    const s = ac.createBufferSource(), g = ac.createGain(), within = clamp(v * n - l, 0, 1);
    s.buffer = x.buf; g.gain.setValueAtTime(m * (.85 + .3 * within), t); s.connect(g); g.connect(pans[name]); s.start(t, x.at);      // a small rise within a layer, so there's no step between them
    if(name === "open") opens.push({ s, g, t }); live.push({ s, g, t }); s.onended = () => { live = live.filter(y => y.s !== s); opens = opens.filter(y => y.s !== s); };
  }
  function play(e, t, m = 1){
    let v = force(e.h); const d = e.dr, plain = !e.tech && !e.grace;
    if(plain && (d === "hh" || d === "rd" || d === "k") && e.tick !== undefined) v += e.tick % 12 === 0 ? .12 : -.12;       // the beat leans, the off-beats sit back
    if(d === "hh" || d === "rd") v += .14;                           // cymbals speak from a lower stick than drums do
    if(plain || e.tech === "ghost") v = clamp(v + (Math.random() - .5) * .08, .02, 1);
    if(d === "k") hit("kick", t, v, m);
    else if(d === "sn"){
      if(e.tech === "cross") hit("stick", t, .75, m); else if(e.tech === "rim") hit("rim", t, .8, m);
      else if(e.tech === "buzz"){ const len = Math.min(.34, (e.buzz || .3) * 1.05); for(let i = 0, x = 0; x < len; i++, x += .03 - i * .0006) hit("snare", t + x, i ? .2 : .32, m * (i ? .8 : 1) * (1 - .6 * x / len)); }      // a press roll: the stick's own small bounces
      else hit("snare", t, v, m); }
    else if(d === "hh"){ if(e.close){ hit("open", t, .7, m); const c = t + e.close - (e.at0 !== undefined ? e.at0 : e.t); if(e.foot !== false) hit("chik", c, .5, m); } else hit("hat", t, v, m); }
    else if(d === "cr") hit("crash", t, v, m); else if(d === "rd") hit(e.tech === "bell" ? "bell" : "ride", t, v, m); else hit(d, t, v, m);
  }
  return { hit, play, out: mix, stop(){ const now = ac.currentTime; live.forEach(o => { try { if(o.t > now) o.s.stop(); else { o.g.gain.cancelScheduledValues(now); o.g.gain.setTargetAtTime(0, now, .09); o.s.stop(now + .6); } } catch(e){} }); live = []; opens = []; } };
}
const api = { kit, force, get loaded(){ return !!bank; }, get settled(){ return settled; } };
api.ready = load(); api.ready.catch(e => console.warn("The recorded drums didn't load", e)).then(() => { settled = true; });
window.DrumSounds = api;
})();
