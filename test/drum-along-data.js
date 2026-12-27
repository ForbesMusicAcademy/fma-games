/* Drum Along (23 Dec 2026): the grooves, how a groove becomes timed hits, and the marking for a whole kit.
   Order and ideas follow curriculum/drum-skills-ladder.md. Checked by: node tools/check-drum-along.js

   A bar is { R, L, F }: right hand, left hand, feet, each [slots per beat, "tokens"]. A token is a drum and its marks.
     drums  cr crash   hh hi-hat   rd ride   hi mi fl  high, mid and floor tom   sn snare   k kick   . nothing
     marks  > accent   g ghost   x cross-stick   ! rimshot   f flam   d drag   z buzz   2 second of a double   b bell   m Moeller whip
            o open hi-hat (the left foot lifts, and closes it again on the next hat or half a beat later) */
(function(root){
"use strict";
const TICKS = 12;                                                   // per beat: semiquavers and triplets both fit
const MARK = { ">": "accent", g: "ghost", x: "cross", "!": "rim", f: "flam", d: "drag", z: "buzz", 2: "double2", b: "bell", m: "moeller", o: "open" };
const DRUMS = { hh: "Hi-hat", cr: "Crash", rd: "Ride", hi: "High tom", mi: "Mid tom", fl: "Floor tom", sn: "Snare", k: "Kick" };
const X8 = "hh hh hh hh hh hh hh hh", C8 = "cr hh hh hh hh hh hh hh", RIDE = "rd rd rd rd rd rd rd rd", BACK = [2, ". . sn . . . sn ."], K13 = [2, "k . . . k . . ."];
const beat = (R, F, L) => ({ R: [2, R || X8], L: L || BACK, F: F || K13 });
// g: id, name, bpm at full speed, bars. stick shows R and L under the notes, stroke shows D T U, soft = unmarked notes are low taps
const SETS = [
  { name: "First beats", idea: "Kick, snare and hi-hat", grooves: [
    { id: "kicks", name: "Four kicks", idea: "Your foot on every beat", bpm: 100, bars: [{ F: [1, "k k k k"] }] },
    { id: "hats", name: "Hats and kick", idea: "Your hand joins your foot", bpm: 100, bars: [{ R: [2, X8], F: K13 }] },
    { id: "rock", name: "Rock beat", idea: "The snare lands on 2 and 4", bpm: 100, bars: [beat()] },
    { id: "double", name: "Double kick", idea: "Two quick kicks after beat 3", bpm: 100, bars: [beat(X8, [2, "k . . . k k . ."])] },
    { id: "move", name: "Move the kick", idea: "A new kick pattern each bar", bpm: 96, bars: [beat(X8, [2, "k . . k k . . ."]), beat(X8, [2, "k . k . . k . ."])] } ] },
  { name: "Fills", idea: "Leave the beat, land on the crash", grooves: [
    { id: "singles", name: "Single strokes", idea: "Right, left, right, left", bpm: 120, bars: [{ stick: 1, R: [2, "sn . sn . sn . sn ."], L: [2, ". sn . sn . sn . sn"] }] },
    { id: "fill", name: "First fill", idea: "Three bars, then a snare fill", bpm: 96, bars: [beat(), beat(), beat(), { say: { 2: "Fill" }, R: [2, "hh hh hh hh sn . sn ."], L: [2, ". . sn . . sn . sn"], F: [2, "k . . . . . . ."] }] },
    { id: "land", name: "Land on the crash", idea: "Finish the fill with a crash", bpm: 96, bars: [beat(C8), { say: { 2: "Fill" }, R: [2, "hh hh hh hh sn . sn ."], L: [2, ". . sn . . sn . sn"], F: [2, "k . . . . . . ."] }] },
    { id: "toms", name: "Around the toms", idea: "Two on each drum", bpm: 104, bars: [{ stick: 1, R: [2, "sn . hi . mi . fl ."], L: [2, ". sn . hi . mi . fl"] }] },
    { id: "tomfill", name: "Tom fill", idea: "End the fill on the toms", bpm: 96, bars: [beat(C8), beat(), beat(), { say: { 2: "Fill" }, R: [2, "hh hh hh hh sn . hi ."], L: [2, ". . sn . . sn . fl"], F: [2, "k . . . . . . ."] }] } ] },
  { name: "Loud and soft", idea: "Stick height sets the volume", grooves: [
    { id: "accents", name: "Accents", idea: "Loud on the beat, soft between", bpm: 116, bars: [{ stick: 1, soft: 1, say: { 0: "Accents" }, R: [2, "sn> . sn> . sn> . sn> ."], L: [2, ". sn . sn . sn . sn"], F: [1, "k . k ."] }] },
    { id: "semis", name: "Semiquavers", idea: "Four even notes a beat", bpm: 88, bars: [{ stick: 1, R: [4, "sn . sn . sn . sn . sn . sn . sn . sn ."], L: [4, ". sn . sn . sn . sn . sn . sn . sn . sn"], F: [1, "k . k ."] }] },
    { id: "semifill", name: "Semiquaver fill", idea: "Quick notes to end the fill", bpm: 88, bars: [beat(C8), beat(), beat(), { say: { 3: "Fill" }, R: [4, "hh . hh . hh . hh . hh . hh . sn . sn ."], L: [4, ". . . . sn . . . . . . . . sn . sn"], F: K13 }] },
    { id: "ghosts", name: "Ghost notes", idea: "Tiny snares you almost can't hear", bpm: 88, bars: [{ R: [2, X8], L: [4, ". . . . sn . . sng . sng . . sn . . ."], F: [2, "k . . . k k . ."] }] },
    { id: "cross", name: "Cross-stick", idea: "Lay the stick across the rim", bpm: 104, bars: [{ R: [2, X8], L: [2, "snx . . snx . . snx ."], F: [2, "k . . k k . . k"] }, { R: [2, X8], L: [2, ". . snx . snx . . ."], F: [2, "k . . k k . . k"] }] } ] },
  { name: "Rudiments on the kit", idea: "Doubles, paradiddles, flams, drags", grooves: [
    { id: "doubles", name: "Double strokes", idea: "Two taps from each hand", bpm: 84, bars: [{ stick: 1, say: { 0: "Double strokes" }, R: [4, "sn sn2 . . sn sn2 . . sn sn2 . . sn sn2 . ."], L: [4, ". . sn sn2 . . sn sn2 . . sn sn2 . . sn sn2"], F: [1, "k . k ."] }] },
    { id: "paradiddle", name: "Paradiddle", idea: "Right left right right, then swap", bpm: 84, bars: [{ stick: 1, soft: 1, say: { 0: "Paradiddle" }, R: [4, "sn> . sn sn . sn . . sn> . sn sn . sn . ."], L: [4, ". sn . . sn> . sn sn . sn . . sn> . sn sn"], F: [1, "k . k ."] }] },
    { id: "parakit", name: "Paradiddle around the kit", idea: "Move the loud notes to the toms", bpm: 80, bars: [{ stick: 1, soft: 1, say: { 0: "Accents on the toms" }, R: [4, "fl> . sn sn . sn . . fl> . sn sn . sn . ."], L: [4, ". sn . . hi> . sn sn . sn . . hi> . sn sn"], F: [1, "k . k ."] }] },
    { id: "flams", name: "Flams", idea: "A tiny note just before", bpm: 88, bars: [{ stick: 1, R: [1, "snf . snf ."], L: [1, ". snf . snf"], F: [1, "k . k ."] }] },
    { id: "drags", name: "Drags", idea: "Two tiny notes just before", bpm: 80, bars: [{ stick: 1, R: [2, "snd . sn . . sn . ."], L: [2, ". sn . . snd . sn ."], F: [1, "k . k ."] }] } ] },
  { name: "New feels", idea: "Ride, open hats and new grooves", grooves: [
    { id: "half", name: "Half-time", idea: "One big snare on 3", bpm: 120, bars: [Object.assign({ say: { 0: "Ride" } }, beat(RIDE, [2, "k . . . . . . ."], [2, ". . . . sn . . ."]))] },
    { id: "four", name: "Four on the floor", idea: "Kick on every beat, hats on top", bpm: 116, bars: [beat(X8, [1, "k k k k"])] },
    { id: "offbeat", name: "Off-beats", idea: "Open hats between the beats", bpm: 112, bars: [beat(". hho . hho . hho . hho", [1, "k k k k"])] },
    { id: "dotted", name: "Dotted kick", idea: "The kick skips ahead", bpm: 100, bars: [beat(X8, [2, "k . . k . . k ."])] },
    { id: "shuffle", name: "Shuffle", idea: "A long-short bounce on the ride", bpm: 104, bars: [{ R: [3, "rd . rd rd . rd rd . rd rd . rd"], L: [1, ". sn . sn"], F: [1, "k . k ."] }] } ] },
  { name: "Show time", idea: "Everything you've got", grooves: [
    { id: "rim", name: "Rimshot and bell", idea: "Hit rim and head together", bpm: 100, bars: [{ R: [2, "rd rdb rd rdb rd rdb rd rdb"], L: [1, ". sn! . sn!"], F: [1, "k k k k"] }] },
    { id: "moeller", name: "Moeller accents", idea: "A whip on every beat", bpm: 88, bars: [{ stroke: 1, soft: 1, R: [3, "rdm rd rd rdm rd rd rdm rd rd rdm rd rd"], L: [1, ". sn . sn"], F: [1, "k . k ."] }] },
    { id: "buzz", name: "Buzz roll", idea: "Press for one long sound", bpm: 80, bars: [{ stick: 1, R: [2, "snz . snz . snz . snz ."], L: [2, ". snz . snz . snz . snz"], F: [1, "k . k ."] }, { R: [1, "cr . . ."], L: [1, ". . . ."], F: [1, "k . . ."] }] },
    { id: "down", name: "Down the kit", idea: "Four on every drum, going down", bpm: 88, bars: [beat(C8), { stick: 1, say: { 0: "Fill" }, R: [4, "sn . sn . hi . hi . mi . mi . fl . fl ."], L: [4, ". sn . sn . hi . hi . mi . mi . fl . fl"], F: [1, "k k k k"] }] },
    { id: "big", name: "The big one", idea: "Every trick in one groove", bpm: 92, bars: [
      { R: [2, C8], L: BACK, F: [2, "k . . . k k . ."] }, { R: [2, X8], L: [4, ". . . . sn . . sng . sng . . sn . . ."], F: [2, "k . . . k k . ."] }, { say: { 0: "Ride" }, R: [2, RIDE], L: BACK, F: [2, "k . . k k . . ."] },
      { say: { 2: "Fill" }, R: [4, "hh . hh . hh . hh . hi . hi . mi . fl ."], L: [4, ". . . . sn . . . . hi . hi . mi . fl"], F: [1, "k . k k"] } ] } ] } ];
const G = {}; SETS.forEach((s, i) => s.grooves.forEach(g => { g.set = i; G[g.id] = g; }));

// how high the stick lifts first, in metres: 3 inches soft, 9 loud, 15 loudest; ghost and grace notes just off the head
function height(e, soft){
  if(e.grace) return .038;
  const T = { ghost: .038, accent: .37, moeller: .37, rim: .37, cross: .05, flam: .26, drag: .26, double2: .12, buzz: .13, bell: .17, open: .20 }[e.tech];
  return T || (e.dr === "cr" ? .36 : soft ? .076 : e.dr === "rd" || e.dr === "hh" ? .11 : e.next2 ? .16 : .24);
}
/* bars (each { R, L, F, stick, stroke, soft, say, head }) at a speed, starting at 0 seconds, with an empty bar on the end.
   notes = what is written and marked, hits = every touch of a stick, grace notes too */
function compile(bars, bpm){
  const spb = 60 / bpm, notes = [], extra = [];
  bars.forEach((bar, bi) => ["R", "L", "F"].forEach(hand => {
    if(!bar[hand]) return; const [div, str] = bar[hand], tk = str.trim().split(/\s+/);
    if(tk.length !== div * 4) throw new Error(`bar ${bi + 1} ${hand}: ${tk.length} slots, wanted ${div * 4}`);
    tk.forEach((s, i) => { if(s === ".") return;
      const dr = s[0] === "k" ? "k" : s.slice(0, 2), m = s.slice(dr.length); if(!DRUMS[dr] || (m && !MARK[m])) throw new Error("what is " + s + "?");
      const b = bi * 4 + i / div, e = { tick: Math.round(b * TICKS), t: b * spb, dr, hand, tech: MARK[m] || "", bar: bi, next2: (tk[i + 1] || "").endsWith("2") };
      e.h = height(e, bar.soft); e.gr = e.tech === "flam" ? 1 : e.tech === "drag" ? 2 : 0; e.buzz = e.tech === "buzz" ? spb / div : 0; notes.push(e);
    });
  }));
  notes.sort((a, b) => a.t - b.t || (a.hand < b.hand ? 1 : -1));
  notes.forEach(e => { for(let k = e.gr; k; k--) extra.push({ t: e.t - (e.gr === 1 ? .034 : k * .056), dr: e.dr, hand: e.hand === "R" ? "L" : "R", tech: "grace", grace: 1, h: .038, bar: e.bar }); });
  const hats = notes.filter(e => e.dr === "hh"); hats.forEach((e, i) => { if(e.tech === "open") e.close = Math.min(e.t + spb / 2, i < hats.length - 1 ? hats[i + 1].t : Infinity); e.foot = !hats.some(q => Math.abs(q.t - e.close) < .01); });      // foot: it shuts with no hat note there, so the pedal itself is heard
  const hits = notes.concat(extra).sort((a, b) => a.t - b.t);
  // full, down, tap or up: where the stick starts, and where it has to be for the next one
  ["R", "L"].forEach(h => { const l = hits.filter(e => e.hand === h), hi = x => x.h > .15; l.forEach((e, i) => { const n = l[(i + 1) % l.length]; e.stroke = hi(e) ? (hi(n) ? "F" : "D") : hi(n) ? "U" : "T"; }); });
  return { bars, bpm, spb, TICKS, beats: bars.length * 4, end: bars.length * 4 * spb, len: (bars.length + 1) * 4 * spb, notes, hits };
}
const repeat = (g, n) => Array.from({ length: n }, () => g.bars).flat();

/* Marking the whole kit: one Rudiments.Judge for each drum, so a kick never counts for a snare, and one streak for the lot.
   on(what, note or hit): "hit", "miss", "touch" (a grace note), "extra" */
function KitJudge(notes, on, Rud){
  const lanes = {}, K = { streak: 0, best: 0, stray: 0 };
  notes.forEach(n => { (lanes[n.dr] = lanes[n.dr] || { ns: [] }).ns.push(n); });
  for(const d in lanes){ const l = lanes[d]; l.ns.forEach((n, i) => { n.win = Rud.winOf(i ? n.t - l.ns[i - 1].t : 9, i < l.ns.length - 1 ? l.ns[i + 1].t - n.t : 9); });
    l.J = Rud.Judge(l.ns, (what, x) => { if(what === "hit") K.best = Math.max(K.best, ++K.streak); if(what === "miss") K.streak = 0; on(what, x); }); }
  K.hit = h => { const l = lanes[h.dr]; if(l) l.J.hit(h); else { K.stray++; on("extra", h); } };
  K.sweep = t => { for(const d in lanes) lanes[d].J.sweep(t); };
  K.score = d => { const ls = d ? [lanes[d]] : Object.values(lanes), done = ls.flatMap(l => l.ns.filter(n => n.done)); if(!done.length) return 0;
    const extras = ls.reduce((a, l) => a + l.J.extras, 0) + (d ? 0 : K.stray), stray = Math.max(0, extras - Math.ceil(done.length * .06));
    return Math.max(0, Math.min(100, Math.round(100 * (done.reduce((a, n) => a + n.pts, 0) - stray * .5) / done.length))); };
  K.drums = Object.keys(DRUMS).filter(d => lanes[d]);
  return K;
}
/* The kit's pads, by MIDI note (the General MIDI drum map most kits send, the band room's Carlsbro too). Open and closed
   hats are one drum here, and the foot on its own (44) is left out: kits send it every time the pedal closes. */
const PADS = { 35: "k", 36: "k", 37: "sn", 38: "sn", 39: "sn", 40: "sn", 41: "fl", 43: "fl", 58: "fl", 45: "mi", 47: "mi", 48: "hi", 50: "hi", 49: "cr", 57: "cr", 52: "cr", 55: "cr", 51: "rd", 53: "rd", 59: "rd", 42: "hh", 44: "", 46: "hh", 22: "hh", 26: "hh" };

/* A student's own beat: a set of "drum:slot" (16 slots) becomes one bar, with the hands shared out the way a drummer would. */
function ownBar(cells){
  const at = Array.from({ length: 16 }, () => []), R = Array(16).fill("."), L = Array(16).fill("."), F = Array(16).fill("."), X = { sn: 0, hi: 1, mi: 2, fl: 3, cr: -1, hh: 3.5, rd: 4 };
  cells.forEach(c => { const [d, i] = c.split(":"); if(DRUMS[d] && +i >= 0 && +i < 16) at[+i].push(d); });
  const cym = at.some(a => a.includes("rd") || a.includes("hh")); let last = "L", when = -9;
  at.forEach((a, i) => { if(a.includes("k")) F[i] = "k"; const h = a.filter(d => d !== "k").slice(0, 2);
    if(h.length === 2){ h.sort((p, q) => (p === "cr" ? 9 : X[p]) - (q === "cr" ? 9 : X[q])); L[i] = h[0]; R[i] = h[1]; last = "R"; when = i; }
    else if(h.length){ const d = h[0], side = d === "rd" || d === "hh" || d === "cr" ? "R" : cym && d === "sn" && (at[i - 1] || []).concat(at[i + 1] || []).every(q => q === "k" || q === "rd" || q === "hh") ? "L" : i - when <= 2 ? (last === "R" ? "L" : "R") : "R"; (side === "R" ? R : L)[i] = d; last = side; when = i; } });
  return { R: [4, R.join(" ")], L: [4, L.join(" ")], F: [4, F.join(" ")] };
}
root.DrumAlong = { SETS, G, DRUMS, PADS, TICKS, compile, repeat, KitJudge, ownBar };
})(typeof window !== "undefined" ? window : globalThis);
