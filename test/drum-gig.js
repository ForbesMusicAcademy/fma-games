/* The gig's song (Drum Along, 23 Dec 2026): a band the game plays live, so it stays locked to the scroller at any speed and no
   recorded drums fight the student's. Song 1 is "When the Saints Go Marching In" (traditional, public domain), our own arrangement.
     const g = DrumGig.make(ac, out, keep)     keep(node) = the page's list of sounds it can stop
     g.beat(song, t, b, spb)                   schedules beat b (0 = the first beat) at audio time t
     g.cheer(t, seconds, level)                the crowd
   A song: bars = how many it needs, chords = one per bar [root (MIDI, low), "maj" | "7"], lead = [bar, beat, length in beats, MIDI note]
   Bars 0 to 3 are the intro (the first groove); the tune starts with its pick-up in bar 3. */
(function(){
"use strict";
const G = [43, "maj"], C = [48, "maj"], D = [50, "maj"], G7 = [43, "7"];
const g4 = 67, a4 = 69, b4 = 71, c5 = 72, d5 = 74;
const up = bar => [[bar, 1, 1, g4], [bar, 2, 1, b4], [bar, 3, 1, c5]];            // "Oh when the"
const SONGS = [{ name: "When the Saints Go Marching In", bars: 20, key: "G",
  chords: [G, G, C, D,  G, G, G, G,  G, G, D, D,  G, G7, C, C,  G, D, G, G],
  lead: [...up(3), [4, 0, 3.6, d5], ...up(5), [6, 0, 3.6, d5], ...up(7), [8, 0, 2, d5], [8, 2, 2, b4], [9, 0, 2, g4], [9, 2, 2, b4], [10, 0, 3.6, a4],
    [11, 1, 1, b4], [11, 2, 1, b4], [11, 3, 1, a4], [12, 0, 3, g4], [12, 3, 1, g4], [13, 0, 2, b4], [13, 2, 1, d5], [13, 3, 1, d5], [14, 0, 3.6, c5],
    [15, 2, 1, b4], [15, 3, 1, c5], [16, 0, 2, d5], [16, 2, 2, b4], [17, 0, 2, g4], [17, 2, 2, a4], [18, 0, 3.8, g4], [19, 0, 3.5, g4]],
  sing: 12 }];                                                    // the crowd joins in from this bar

const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function make(ac, desk, keep){
  const out = ac.createGain(); out.gain.value = .7; out.connect(desk);       // the band's own volume, under the player's drums
  const drive = ac.createWaveShaper(), amp = ac.createBiquadFilter(), level = ac.createGain(), curve = new Float32Array(1024);
  for(let i = 0; i < 1024; i++){ const x = i / 511.5 - 1; curve[i] = Math.tanh(x * 4.5); }
  drive.curve = curve; drive.oversample = "2x"; amp.type = "lowpass"; amp.frequency.value = 2600; amp.Q.value = .8; level.gain.value = .13; drive.connect(amp); amp.connect(level); level.connect(out);
  const nz = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = nz.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const shape = (t, v, len, a, rel, to) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, Math.max(t + a, t + len - rel)); g.gain.linearRampToValueAtTime(.0001, t + len); g.connect(to); return g; };
  const osc = (t, len, f, type, to, cents) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if(cents) o.detune.value = cents; o.connect(to); o.start(t); o.stop(t + len + .02); keep(o); return o; };
  const power = (t, len, root, v) => { const g = shape(t, v, len, .004, Math.min(.05, len * .4), drive); [0, 7, 12].forEach((k, i) => osc(t, len, hz(root + k), "sawtooth", g, i * 4 - 4)); };
  const bass = (t, len, m) => { const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(320, t + .18); lp.connect(shape(t, .42, len, .005, .05, out)); osc(t, len, hz(m), "sawtooth", lp); osc(t, len, hz(m), "sine", lp); };
  const lead = (t, len, m, v) => { const g = shape(t, v, len, .02, Math.min(.12, len * .3), amp2), o = [osc(t, len, hz(m), "sawtooth", g, -5), osc(t, len, hz(m), "square", g, 5)];
    if(len > .7){ const l = ac.createOscillator(), a = ac.createGain(); l.frequency.value = 5.4; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(16, t + .6); l.connect(a); o.forEach(x => a.connect(x.detune)); l.start(t); l.stop(t + len); keep(l); } };
  const amp2 = ac.createBiquadFilter(); amp2.type = "lowpass"; amp2.frequency.value = 2300; amp2.connect(out);
  const organ = (t, len, m) => { const g = shape(t, .017, len, .03, .08, out); [1, 2, 3].forEach((k, i) => osc(t, len, hz(m) * k, "sine", g, i * 2)); };
  // a crowd singing "oh": a few slightly out-of-tune voices through a mouth-shaped filter
  const mouth = [[480, 6], [860, 7]].map(([f, q]) => { const b = ac.createBiquadFilter(); b.type = "bandpass"; b.frequency.value = f; b.Q.value = q; b.connect(out); return b; });
  const sing = (t, len, m) => { const g = shape(t, .1, len, .09, .14, mouth[0]); g.connect(mouth[1]); [-19, -7, 6, 17].forEach((c, i) => osc(t + i * .012, len, hz(m - 12), "sawtooth", g, c)); };
  return {
    beat(s, t, b, spb){
      const bar = b >> 2, q = b % 4; if(b < 0 || bar >= s.bars) return; const [root, kind] = s.chords[bar], last = bar === s.bars - 1, half = spb / 2;
      if(last){ if(q === 0){ power(t, spb * 3.6, root, .5); bass(t, spb * 3.6, root - 12 < 28 ? root : root - 12); } }
      else {
        const low = root - 12 < 28 ? root : root - 12, chug = bar >= 4;
        [0, 1].forEach(i => { const five = q === 3 && i === 1; bass(t + i * half, half * .92, five ? low + 7 : low); if(chug) power(t + i * half, half * (i ? .55 : .8), root, i ? .3 : .42); });
        if(!chug && (q === 0 || q === 2)) power(t, spb * (q ? 1.6 : 1.9), root, .42);      // the intro: big slow chords over the four kicks
      }
      if(q === 0) [0, 4, 7].concat(kind === "7" ? 10 : []).forEach(k => organ(t, spb * 3.9, root + 12 + k));
      s.lead.forEach(([br, bt, len, m]) => { if(br !== bar || bt !== q) return; lead(t, len * spb * .96, m, .05); if(bar >= s.sing) sing(t, len * spb * .96, m); });
    },
    cheer(t, len, v){ const n = ac.createBufferSource(), a = ac.createBiquadFilter(), g = shape(t, .0001, len, .01, .01, out); n.buffer = nz; n.loop = true; a.type = "bandpass"; a.frequency.value = 1150; a.Q.value = .55; n.connect(a); a.connect(g);
      g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.5, len * .25)); g.gain.exponentialRampToValueAtTime(.0002, t + len); n.start(t, Math.random()); n.stop(t + len); keep(n);
      for(let i = 0; i < 5; i++){ const at = t + .15 + Math.random() * len * .5, w = shape(at, v * .1, .38, .05, .2, out), o = osc(at, .38, 900 + Math.random() * 500, "sine", w); o.frequency.linearRampToValueAtTime(1500 + Math.random() * 700, at + .16); o.frequency.linearRampToValueAtTime(1000, at + .38); } }
  };
}
window.DrumGig = { SONGS, make };
})();
