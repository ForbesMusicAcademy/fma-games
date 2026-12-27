/* The 40 International Drum Rudiments (Percussive Arts Society list and numbering) for Rudiment Rush, and the code that turns
   one into notes on a timeline. No page code in here, so tools/check-rudiments.js can test it on its own.

   How a pattern is written: one word per slot, each slot `g` beats long.
     R L   a stroke      R>  an accent      R~  a buzz (press the stick so it bounces)      -  nothing starts here
     lR    a flam: a soft left just before the right      llR  a drag: two soft lefts just before the right
   lead "alt": the pattern swaps hands every time (R L R R, then L R L L).
   lead "half": the pattern always starts on the same hand, so a round plays half of it right-handed, then half left-handed.
   Rolls are written in semiquavers and short fours and sevens in triplets, twice as long as the printed sheet: the same
   rhythm, on a click a student can count. */
(function(root){
  "use strict";
  const T = 1 / 3, S = .25;
  // id = the PAS number. bpm (slow, medium, fast) is worked out from how close the strokes are, unless given.
  const LIST = [
    [1, "Single Stroke Roll", S, "R L R L"],
    [2, "Single Stroke Four", T, "R L R L> - -", "half"],
    [3, "Single Stroke Seven", T, "R L R L R L R> - - - - -", "alt"],
    [4, "Multiple Bounce Roll", .5, "R~ L~"],
    [5, "Triple Stroke Roll", T, "R R R", "alt"],
    [6, "Double Stroke Open Roll", S, "R R", "alt"],
    [7, "Five Stroke Roll", S, "R R L L R> - - -", "alt"],
    [8, "Six Stroke Roll", S, "R> - L L R R L> -", "half"],
    [9, "Seven Stroke Roll", S, "R R L L R R L> -", "half"],
    [10, "Nine Stroke Roll", S, "R R L L R R L L R> - - - - - - -", "alt"],
    [11, "Ten Stroke Roll", S, "R R L L R R L L R> - L> - - - - -", "half"],
    [12, "Eleven Stroke Roll", S, "R R L L R R L L R R L> - - - - -", "half"],
    [13, "Thirteen Stroke Roll", S, "R R L L R R L L R R L L R> - - -", "alt"],
    [14, "Fifteen Stroke Roll", S, "R R L L R R L L R R L L R R L> -", "half"],
    [15, "Seventeen Stroke Roll", S, "R R L L R R L L R R L L R R L L R>" + " -".repeat(15), "alt"],
    [16, "Single Paradiddle", S, "R> L R R", "alt"],
    [17, "Double Paradiddle", T, "R> L R L R R", "alt"],
    [18, "Triple Paradiddle", S, "R> L R L R L R R", "alt"],
    [19, "Single Paradiddle-diddle", T, "R> L R R L L", "half"],
    [20, "Flam", 1, "lR", "alt"],
    [21, "Flam Accent", T, "lR> L R", "alt"],
    [22, "Flam Tap", .5, "lR> R", "alt"],
    [23, "Flamacue", S, "lR L> R L lR - - -", "alt"],
    [24, "Flam Paradiddle", S, "lR> L R R", "alt"],
    [25, "Single Flammed Mill", S, "lR> R L R", "alt"],
    [26, "Flam Paradiddle-diddle", T, "lR> L R R L L", "alt"],
    [27, "Pataflafla", S, "lR L R rL", "half"],
    [28, "Swiss Army Triplet", T, "lR> R L", "half"],
    [29, "Inverted Flam Tap", S, "lR> L", "alt"],
    [30, "Flam Drag", T / 2, "lR> - L L R -", "alt", [54, 66, 80]],
    [31, "Drag", 1, "llR", "alt"],
    [32, "Single Drag Tap", .5, "llR L>", "alt"],
    [33, "Double Drag Tap", T, "llR llR L>", "alt"],
    [34, "Lesson 25", S, "llR L R> -", "half"],
    [35, "Single Dragadiddle", S / 2, "R> R L - R - R -", "alt", [48, 60, 72]],
    [36, "Drag Paradiddle #1", S, "R> - llR L R R", "alt"],
    [37, "Drag Paradiddle #2", S, "R> - llR - llR L R R", "alt"],
    [38, "Single Ratamacue", T, "llR L R L> - -", "alt"],
    [39, "Double Ratamacue", T, "llR - - llR L R L> - -", "alt"],
    [40, "Triple Ratamacue", T, "llR - - llR - - llR L R L> - -", "alt"]
  ];
  const THREE = [36, 39];                                       // these two fall in bars of three
  const flip = h => h === "R" ? "L" : "R";

  const RUDS = {};
  LIST.forEach(([id, name, g, pat, lead, bpm]) => {
    const words = pat.trim().split(/\s+/), side = [];
    words.forEach((w, i) => {
      if(w === "-") return;
      const m = /^([rl]*)([RL])([>~]?)$/.exec(w); if(!m) throw new Error(name + ": " + w);
      side.push({ b: i * g, h: m[2], gr: m[1].length, acc: m[3] === ">", buzz: m[3] === "~" ? g : 0 });
    });
    const len = words.length * g, mirror = side.map(n => Object.assign({}, n, { h: flip(n.h) }));
    const alt = lead === "alt", shift = (list, by) => list.map(n => Object.assign({}, n, { b: n.b + by }));
    const R = alt ? side.concat(shift(mirror, len)) : side, L = alt ? mirror.concat(shift(side, len)) : mirror;
    const min = Math.min(...side.map((n, i) => (i < side.length - 1 ? side[i + 1].b : (alt || lead === "half" || !lead ? len : 99)) - n.b));
    const speed = [.28, .19, .135].map((gap, k) => Math.round(Math.min([66, 84, 104][k], 60 * min / gap)));
    RUDS[id] = { id, name, len: alt ? len * 2 : len, half: lead === "half", cycle: { R, L }, bpb: THREE.includes(id) ? 3 : 4, bpm: bpm || speed,
      flams: side.some(n => n.gr === 1), drags: side.some(n => n.gr === 2) };
  });

  /* the tour: eight stops, five rudiments each, one new idea a stop (24 Dec 2026). Flams and drags come early, straight after
     the paradiddle, triplets get a stop of their own, and the long rolls wait. Saves are kept by rudiment number, so the
     order can change without anyone losing a badge. OLD_ORDER is the order before that: rudiments.html uses it once per
     player, to keep open whatever they already had open. */
  const STOPS = [
    { name: "The Garage", idea: "The five you'll use forever", ids: [1, 6, 16, 7, 20] },
    { name: "The Backyard", idea: "First taps and drags", ids: [22, 9, 10, 31, 32] },
    { name: "The Band Room", idea: "Triplets", ids: [2, 17, 21, 3, 19] },
    { name: "The Town Hall", idea: "Paradiddles grow up", ids: [18, 24, 23, 8, 4] },
    { name: "The Street Party", idea: "Drags on the move", ids: [34, 33, 38, 36, 5] },
    { name: "The Showground", idea: "Long rolls", ids: [11, 12, 13, 14, 15] },
    { name: "The Main Stage", idea: "Tricky flams", ids: [28, 29, 25, 26, 27] },
    { name: "The Festival", idea: "The hardest five", ids: [30, 35, 37, 39, 40] }
  ];
  const OLD_ORDER = [1, 6, 16, 2, 3, 17, 18, 19, 5, 4, 7, 9, 8, 10, 11, 12, 13, 14, 15, 20, 22, 21, 23, 24, 28, 29, 25, 26, 27, 30, 31, 32, 34, 33, 35, 36, 37, 38, 39, 40];

  /* Three easy steps before the first Slow badge: single strokes, a little quicker each time. The warm-up is 1.2 hits a
     second and Slow is 3.6, so these sit between them: 1.8, 2.4 and 3. */
  const STEPS = [{ name: "Walk", bpm: 54, gap: .5 }, { name: "Jog", bpm: 72, gap: .5 }, { name: "Run", bpm: 45, gap: .25 }];
  function step(k, beats){
    const g = STEPS[k].gap, notes = [];
    for(let i = 0; i < beats / g; i++) notes.push({ b: i * g, h: i % 2 ? "L" : "R", gr: 0, acc: false, buzz: 0, cell: i % 4, side: "R", id: 1, rep: Math.floor(i / 4) });
    return { id: 1, notes, len: beats, at: 0, bpb: 4 };
  }

  /* One stretch of a rudiment, about `beats` long, starting at beat `at`: { notes, len, id }.
     lead "both" plays a half-lead rudiment right-handed, rests a bar, then left-handed. */
  function stretch(id, beats, at, lead){
    const r = RUDS[id], notes = []; let b = 0;
    const run = (side, n) => { for(let k = 0; k < n; k++){ r.cycle[side].forEach((x, i) => notes.push(Object.assign({}, x, { b: at + b + x.b, cell: i, side, id, rep: Math.round((b) / r.len) + (side === "L" ? 1000 : 0) }))); b += r.len; } };
    if(r.half && lead === "both"){
      const n = Math.max(1, Math.round(beats / 2 / r.len));
      run("R", n); b = Math.ceil(b / r.bpb - 1e-6) * r.bpb; const swap = at + b; b += r.bpb; run("L", n); 
      return { id, notes, len: Math.ceil(b / r.bpb - 1e-6) * r.bpb, at, swap, bpb: r.bpb };
    }
    run(lead === "L" ? "L" : "R", Math.max(1, Math.round(beats / r.len)));
    return { id, notes, len: Math.ceil(b / r.bpb - 1e-6) * r.bpb, at, bpb: r.bpb };
  }

  /* Marking. win = how far off a hit may be and still count for this note; the bands are the site's own (Rhythm Hop). */
  const BANDS = [[.035, "perfect", 1], [.06, "great", .95], [.09, "good", .85], [.13, "ok", .6]];
  const winOf = (gapBefore, gapAfter, wide) => Math.max(.045, Math.min(wide || .13, Math.min(gapBefore, gapAfter) * .5));
  const band = d => BANDS.find(b => Math.abs(d) <= b[0]) || BANDS[BANDS.length - 1];

  /* A judge follows the notes as they come. notes: [{ t, h, gr, buzz (seconds), win }] in time order (more can be pushed on).
     A flam or drag is several hits for one note: the last one near the beat is the main stroke, the ones just before it are
     the grace notes. Kits often miss grace notes, so they are counted and shown but never cost anything. */
  function Judge(notes, on){
    let next = 0, last = null; const J = { extras: 0, streak: 0, best: 0, hits: 0 };
    const settle = (n, t, hit) => {
      n.d = t - n.t; const b = band(n.d); n.g = b[1]; n.pts = b[2]; n.vel = hit.vel;
      n.pad = hit.hand; if(hit.hand && hit.hand !== n.h){ n.wrong = true; n.pts *= .5; }
      n.done = true; n.at = t; last = n; J.hits++; J.streak++; J.best = Math.max(J.best, J.streak); on("hit", n);
    };
    J.sweep = t => {
      while(next < notes.length){
        const n = notes[next];
        if(n.done){ next++; continue; }
        if(t <= n.t + n.win) break;
        if(n.wait){ const w = n.wait.pop(); n.heard = n.wait.length; n.wait = null; settle(n, w.t, w); }
        else { n.done = true; n.g = "miss"; n.pts = 0; J.streak = 0; on("miss", n); }
        next++;
      }
    };
    J.hit = h => {
      J.sweep(h.t);
      let best = null;
      for(let i = next; i < notes.length && notes[i].t - notes[i].win <= h.t; i++) if(!notes[i].done && Math.abs(h.t - notes[i].t) <= notes[i].win && (!best || Math.abs(h.t - notes[i].t) < Math.abs(h.t - best.t))) best = notes[i];
      if(best){
        // before the beat on a flam or drag: this may be a grace note, so wait for the main stroke
        if(best.gr && h.t < best.t - .012 && (best.wait || []).length < best.gr){ (best.wait = best.wait || []).push(h); on("touch", best); return; }
        best.heard = (best.wait || []).length + (best.early || 0); best.wait = null; settle(best, h.t, h); return;
      }
      // a grace note played a little wide
      const up = notes[next]; if(up && !up.done && up.gr && up.t - h.t < .19 && up.t > h.t){ up.early = (up.early || 0) + 1; return; }
      if(last){
        const after = h.t - last.at;
        if(last.buzz && h.t < last.t + last.buzz) { last.bounces = (last.bounces || 0) + 1; return; }
        if(last.gr && after < .11){ if((last.heard || 0) < last.gr) last.heard = (last.heard || 0) + 1; return; }
        if(after < .035) return;                                  // one stick, bouncing on the pad
      }
      J.extras++; on("extra", h);
    };
    // the round's mark: what each note earned, less half a note for every stray hit past a few
    J.score = list => {
      list = (list || notes).filter(n => n.done); if(!list.length) return 0;
      const stray = Math.max(0, J.extras - Math.ceil(list.length * .06));
      return Math.max(0, Math.min(100, Math.round(100 * (list.reduce((a, n) => a + n.pts, 0) - stray * .5) / list.length)));
    };
    return J;
  }

  root.Rudiments = { RUDS, STOPS, OLD_ORDER, STEPS, step, stretch, Judge, BANDS, winOf, flip };
})(typeof window !== "undefined" ? window : globalThis);
