/* The crowd at a Drum Along gig: it cheers. The band and its songs are in bass-band.js and bass-along-data.js.
     const c = DrumGig.make(ac, out, keep)     keep(node) = the page's list of sounds it can stop
     c.cheer(t, seconds, level) */
(function(){
"use strict";
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function make(ac, desk, keep){
  const out = ac.createGain(); out.gain.value = .7; out.connect(desk);
  const nz = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = nz.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const shape = (t, v, len, a, rel, to) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, Math.max(t + a, t + len - rel)); g.gain.linearRampToValueAtTime(.0001, t + len); g.connect(to); return g; };
  const osc = (t, len, f, type, to, cents) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if(cents) o.detune.value = cents; o.connect(to); o.start(t); o.stop(t + len + .02); keep(o); return o; };
  let real = null;                                                   // the recorded crowd (crowd-sounds.js) if it has loaded
  return { hush(){ if(real) real.stop(); },
    cheer(t, len, v){ if(window.CrowdSounds && CrowdSounds.loaded){ real = real || CrowdSounds.make(ac, out); return real.roar(t, len, Math.min(.6, v * 2.4)); } const n = ac.createBufferSource(), a = ac.createBiquadFilter(), g = shape(t, .0001, len, .01, .01, out); n.buffer = nz; n.loop = true; a.type = "bandpass"; a.frequency.value = 1150; a.Q.value = .55; n.connect(a); a.connect(g);
      g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.5, len * .25)); g.gain.exponentialRampToValueAtTime(.0002, t + len); n.start(t, Math.random()); n.stop(t + len); keep(n);
      for(let i = 0; i < 5; i++){ const at = t + .15 + Math.random() * len * .5, w = shape(at, v * .1, .38, .05, .2, out), o = osc(at, .38, 900 + Math.random() * 500, "sine", w); o.frequency.linearRampToValueAtTime(1500 + Math.random() * 700, at + .16); o.frequency.linearRampToValueAtTime(1000, at + .38); } }
  };
}
window.DrumGig = { make };
})();
