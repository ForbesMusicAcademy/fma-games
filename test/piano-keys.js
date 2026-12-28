/* A keyboard plugged in by USB, for Piano Along (28 Dec 2026): turns single key presses into the notes and chords that were due, for BassAlong.Judge.
   Through a microphone it's guitar-ear.js that listens instead. Checked by: node tools/check-piano-ear.js
     const k = PianoKeys({ want, hit, wrong })
       want(t)    the notes due around t that aren't marked yet: [{ ns: [{ m }], m, at }]
       hit(h)     for the marking: { t, m, missing?, lost? }. lost = the keys of the chord that never came
       wrong(m, t)  a key that belongs to nothing, to show on the staff
     k.press(t, key)   k.step(now)   k.clear()
   Fingers never land exactly together. The keys of a chord are gathered for GATHER seconds and marked at the first one's time: at once if they all come,
   otherwise when the time is up, with a little off for what's missing. Fewer than half of them isn't the chord. The octave is forgiven, as in the other games. */
(function(root){
"use strict";
const GATHER = .14, LATE = .17, SPILL = .45, pc = m => ((m % 12) + 12) % 12;
function PianoKeys(o){
  let open = [], done = [];
  const take = (left, m) => { let b = -1; left.forEach((x, i) => { if(pc(x) === pc(m) && (b < 0 || Math.abs(x - m) < Math.abs(left[b] - m))) b = i; }); if(b >= 0) left.splice(b, 1); return b >= 0; };
  const shut = g => { open = open.filter(x => x !== g); const n = g.n.ns.length, short = g.left.length; done.push({ t: g.t, left: g.left.slice() }); if(done.length > 6) done.shift(); if((n - short) * 2 >= n) o.hit(Object.assign({ t: g.t, m: g.n.m }, short || g.bad ? { missing: Math.max(1, short), lost: g.left } : {})); };
  return {
    press(t, m){
      this.step(t); for(const g of open) if(take(g.left, m)){ if(!g.left.length) shut(g); return; }
      const due = o.want(t).filter(n => !open.some(g => g.n === n) && n.ns.some(x => pc(x.m) === pc(m))).sort((a, b) => Math.abs(a.at - t) - Math.abs(b.at - t))[0];
      const old = done.find(d => t - d.t < SPILL && d.left.some(x => pc(x) === pc(m))); if(old && !(due && Math.abs(due.at - t) < .1)){ take(old.left, m); return; }      // the last finger of a slow chord, already marked: costs nothing more
      if(due){ if(due.ns.length === 1) return o.hit({ t, m: due.m }); const g = { n: due, t, left: due.ns.map(x => x.m), bad: 0 }; take(g.left, m); open.push(g); return; }
      if(o.wrong) o.wrong(m, t); const g = open[open.length - 1]; if(g){ g.bad++; return; }                                                                                      // a wrong key inside a chord: the chord isn't clean
      const c = o.want(t).filter(n => n.ns.length > 1 && Math.abs(n.at - t) < .1)[0]; if(c && !c.slip){ c.slip = 1; return; } o.hit({ t, m }); },
    step(now){ for(const g of open.slice()) if(now - g.t > GATHER) shut(g); },
    clear(){ open = []; done = []; } }; }
PianoKeys.LATE = LATE; root.PianoKeys = PianoKeys;
})(typeof window !== "undefined" ? window : globalThis);
