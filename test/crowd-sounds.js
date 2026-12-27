/* A real crowd for the gigs (28 Dec 2026). The recordings are in crowd-sounds-data.js, licences in lib/crowd-sounds-LICENSE.txt.
     await CrowdSounds.ready                    fetched and decoded (it starts by itself). CrowdSounds.loaded: it worked
     const c = CrowdSounds.make(ac, out)        a crowd on this audio context
     c.wait(t, secs, level)                     a big hall full of people talking before the show
     c.bed(t, secs, from, to)                   the crowd during a scene, swelling from one level to another
     c.roar(t, secs, level)                     they go off
     c.behind(t, secs)                          the crowd heard through a wall, clearing as the door opens
     c.stop()                                   fades out quickly */
(function(){
"use strict";
let bank = null; const DATA = "crowd-sounds-data.js?v=1";
const fetched = () => window.CROWD_SOUNDS ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = DATA; s.onload = ok; s.onerror = () => no(new Error("couldn't fetch " + DATA)); document.head.append(s); });
async function load(){ await fetched(); const C = window.OfflineAudioContext || window.webkitOfflineAudioContext, ctx = new C(1, 1, 48000), out = {};
  await Promise.all(Object.entries(window.CROWD_SOUNDS).map(async ([k, d]) => { const s = atob(d), u = new Uint8Array(s.length); for(let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); out[k] = await ctx.decodeAudioData(u.buffer); })); bank = out; window.CROWD_SOUNDS = null; }
function make(ac, dest){
  let out = ac.createGain(), live = [], n = 0; out.connect(dest);
  // one recording: which, when, how long, where in it to start, speed, and a line of [seconds in, level]
  function run(k, t, len, off, rate, env, to){ const s = ac.createBufferSource(), g = ac.createGain(), b = bank[k]; s.buffer = b; s.loop = true; s.loopStart = .2; s.loopEnd = b.duration - .5; s.playbackRate.value = rate; g.gain.setValueAtTime(0, t); env.forEach(([x, v]) => g.gain.linearRampToValueAtTime(v, t + x)); s.connect(g); g.connect(to || out); s.start(t, off % (b.duration - 1)); s.stop(t + len + .02); live.push(s); }
  // two copies of the theatre crowd, a little faster and slower, make a few hundred people sound like thousands
  const many = (t, len, env, v) => { const o = 3 * n++; run("cheer", t, len, 1 + o, 1.05, env.map(([x, y]) => [x, y * v]), out); run("cheer", t, len, 13 + o, .9, env.map(([x, y]) => [x, y * v * .8]), out); };
  return {
    wait(t, len, v){ run("wait", t, len, 2 + 4 * n++, 1, [[Math.min(.5, len / 4), v], [len * .8, v], [len, 0]]); },
    bed(t, len, a, b){ many(t, len, [[.5, a], [len * .6, b], [Math.max(len * .6, len - 1), b], [len, 0]], 1); },
    roar(t, len, v){ run("roar", t, len, .1, 1, [[Math.min(.35, len / 5), v], [len * .5, v * .8], [len, 0]]); many(t, len, [[len * .25, v * .6], [len * .6, v * .5], [len, 0]], 1); },
    behind(t, len){ const f = ac.createBiquadFilter(); f.type = "lowpass"; f.Q.value = .5; f.frequency.setValueAtTime(300, t); f.frequency.setValueAtTime(300, t + len * .6); f.frequency.exponentialRampToValueAtTime(5000, t + len); f.connect(out); run("cheer", t, len, 4, .96, [[.7, .7], [len * .7, .8], [len, .8]], f); },
    stop(){ const old = live, was = out; live = []; was.gain.setTargetAtTime(0, ac.currentTime, .06); setTimeout(() => { old.forEach(s => { try { s.stop(); } catch(e){} }); was.disconnect(); }, 400); out = ac.createGain(); out.connect(dest); } };
}
const api = { make, get loaded(){ return !!bank; } }; api.ready = load().catch(e => console.warn("The recorded crowd didn't load, so the computer one plays", e)); window.CrowdSounds = api;
})();
