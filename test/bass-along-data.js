/* Bass Along (27 Dec 2026): the bass lines, the songs they make, and the marking.
   Checked by: node tools/check-bass-along.js

   The idea (Dave, 27 Dec 2026): a series of bass lines and grooves that come together for the gig. So every set is ONE song of 20 bars,
   and its five lines are the song's five parts in order: Intro, Verse, Lift, Chorus, Ending, four bars each. A line is always practised
   over its own four bars of the song, and the gig is all five parts joined up, with nothing new in it.
   Order and ideas follow the Beginner Bass guide (curriculum/beginner-bass-curriculum.pdf): one new idea a line.

   A line's bars are tab, one note per token: "<string><fret>:<length>", or r:<length> for a rest.
     strings G D A E (thinnest to thickest)    lengths w=4 h=2 dq=1.5 q=1 e=.5 s=.25, and for a shuffle l=2/3 t=1/3
   drums = one bar in beats: k kick, s snare, h hi-hat. The kick is written to sit with the bass: it's drawn under the tab.
   Tunes come from FMA's royalty-free song bank (curriculum/royalty-free-song-bank/source/songs.js), all out of copyright, in our own
   arrangements; "Red Dirt Thunder", "Twelve-Bar Walk" and "Rubber Band" are FMA originals. All six are open from the start and get harder in the order
   ORDER gives, so fast quavers and lots of string changes wait for songs 5 and 6 (Dave, 28 Dec 2026). The lines are the ones real players use: rock eighth-note chugs,
   country root-five, a shuffle, and funk with gaps. Beginner stays beginner (Dave, 28 Dec 2026): walking, off-beat funk and quaver octaves are in song-levels.js. lead = 20 bars in the bank's notation, up = semitones to move it.
   answer = 20 bars for a second player, who fills the gaps the tune leaves (reference/game-composition-guide.md: write the singer first, then
   the player who answers). Neither may crowd a bar where the student has a fill. A swung song is written in even quavers and swung by the band. */
(function(root){
"use strict";
const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"], OPENS = { G: 43, D: 38, A: 33, E: 28 }, STR = ["G", "D", "A", "E"];
const LEN = { w: 4, h: 2, dq: 1.5, q: 1, e: .5, s: .25, l: 2 / 3, t: 1 / 3 }, PARTS = ["Intro", "Verse", "Lift", "Chorus", "Ending"];
const H8 = [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], H4 = [0, 1, 2, 3], x4 = s => Array(4).fill(s).join(" "), x8 = s => Array(8).fill(s).join(" ");
const kit = (k, h, s) => ({ k, s: s || [1, 3], h: h || H8 });
// the walk every blues player knows: root, 3rd, 5th, 6th, flat 7 and back
const SHUF = { k: [0, 2], s: [1, 3], h: [0, 2 / 3, 1, 5 / 3, 2, 8 / 3, 3, 11 / 3] }, WALK_A = "A0:q A4:q D2:q D4:q", DOWN_A = "D5:q D4:q D2:q A4:q", WALK_D = "D0:q D4:q G2:q G4:q", DOWN_D = "G5:q G4:q G2:q D4:q", WALK_E = "E0:q E4:q A2:q A4:q";
const CANON = "E5:2 D5 | C5 B4 | A4 G4 | A4 B4";
// Red Dirt Thunder (FMA original): a riff, then a tune that starts just after the beat. In E minor so a beginner can play every root on an open string
const ROAD = ["r:1 | r:1 | r:1 | r:2 r:8 F#4:8 A4 B4", "r:8 F#4:4 F#4:8 r E4 D4:4 | E4:2 r:2 | r:8 D4:4 D4:8 E4 F#4 r:4 | E4:4. C#4:8 r:2", "r:4 r:8 A4:4. D5:4 | B4:2. r:4 | r:4 r:8 A4:4. E5:4 | D5:2. r:8 D5",
  "D5:4 B4:8 D5 r:4 r:8 F#5 | r:8 F#5:4. D5:4 r:8 E5 | r:8 E5:4. C#5:4 r:8 F#5 | r:8 F#5:8 D5:4 B4:2", "r:2 r:8 F#4:8 A4 B4 | r:1 | B4:4 D5 C#5 E5 | B4:1"], REST = "r:1 | r:1 | r:1 | r:1";
// In the Hall of the Mountain King (Grieg, 1875), in E minor. The tune creeps in low, comes back higher, then higher again
const KING = "E4:8 F#4 G4 A4 B4 G4 B4:4 | A#4:8 F#4 A#4:4 A4:8 F4 A4:4 | E4:8 F#4 G4 A4 B4 G4 B4 E5 | D5:8 B4 G4 B4 D5:2", KINGUP = "B4:8 C#5 D5 E5 F#5 D5 F#5:4 | F5:8 C#5 F5:4 E5:8 C5 E5:4 | B4:8 C#5 D5 E5 F#5 D5 F#5 B5 | A5:8 F#5 D5 F#5 A5:2";
const KORO = "E5:4 B4:8 C5 D5:4 C5:8 B4 | A4:4 A4:8 C5 E5:4 D5:8 C5 | B4:4. C5:8 D5:4 E5 | C5:4 A4 A4:2 | r:8 D5:4 F5:8 A5:4 G5:8 F5 | E5:4. C5:8 E5:4 D5:8 C5 | B4:4 B4:8 C5 D5:4 E5 | C5:4 A4 A4:2";
const bars20 = (...l) => l.join(" | ");

// the order students see the songs in, easiest first. A set keeps its number, because its place, films, cards and saves go by it
const ORDER = [0, 1, 5, 2, 4, 3];
// line: id, name, idea (the one new thing), bars, drums
const SETS = [
  { name: "Open strings", idea: "One note at a time, with a loud band", song: { name: "Red Dirt Thunder", bpm: 116, up: 5, lead: bars20(...ROAD),
      answer: bars20(REST, "r:1 | r:2 r:8 E4:8 G4 A4 | r:1 | r:2 E4:8 F#4 A4:4", REST, "r:2 A4:8 B4 r:4 | r:1 | r:1 | r:1", REST),
      chords: "Em | Em | Em | Em | Em | D | Am | D | G | Am | D | Am | Em | G | D | Em | Em | Em | Am D | Em" }, lines: [
    { id: "ring", name: "Let It Ring", idea: "One note, four beats", drums: kit([0, 1.5, 2]), bars: Array(4).fill("E0:w") },
    { id: "change", name: "One Big Change", idea: "A new string every bar", drums: kit([0, 2]), bars: ["E0:w", "D0:w", "A0:w", "D0:w"] },
    { id: "kick", name: "On the Kick", idea: "Play when the kick plays: 1 and 3", drums: kit([0, 2]), bars: ["G0:h G0:h", "A0:h A0:h", "D0:h D0:h", "A0:h A0:h"] },
    { id: "beat", name: "Every Beat", idea: "A note on every beat", drums: kit([0, 2]), bars: [x4("E0:q"), x4("G0:q"), x4("D0:q"), x4("E0:q")] },
    { id: "home", name: "Bring It Home", idea: "End together, and hold it", drums: kit([0, 1.5, 2]), bars: [x4("E0:q"), x4("E0:q"), "A0:h D0:h", "E0:w"] } ] },
  { name: "First frets", idea: "Creep along one string", song: { name: "In the Hall of the Mountain King", gig: 96, bpm: 112, up: 0, lead: bars20("r:1 | r:2 B4:8 G4 B4:4 | r:1 | r:2 A4:8 F#4 A4:4", KING, KINGUP, "E5:2 B4:2 | A#4:2 A4:2 | G4:2 B4:2 | D5:1", "E4:8 F#4 G4 A4 B4 G4 B4:4 | E5:4 r E5 r | E4:8 F#4 G4 A4 B4 G4 B4 E5 | E5:4 r E4:2"),
      answer: bars20(REST, REST, REST, REST, REST), chords: "Em | Em | Em | D | Em | F#7 F | Em | G | Bm | C#7 C | Bm | D | Em | F#7 F | Em | G | Em | Em | Em | Em" }, lines: [
    { id: "tiptoe", name: "Tiptoe", idea: "Play it, then silence", drums: kit([0, 2], H4, []), bars: ["E0:q r:q E0:q r:q", "E0:q r:q E0:q r:q", "E0:q r:q E0:q r:q", "D0:q r:q D0:q r:q"] },
    { id: "creep", name: "Creep Down", idea: "Fret 2, then fret 1. G is fret 3", drums: kit([0, 2], H4), bars: ["E0:h E0:h", "E2:h E1:h", "E0:h E0:h", "E3:h E3:h"] },
    { id: "upstairs", name: "One String Over", idea: "The same creep on the A string", drums: kit([0, 2]), bars: ["A2:h A2:h", "A4:h A3:h", "A2:h A2:h", "D0:h D0:h"] },
    { id: "march", name: "The March", idea: "The creep again, on every beat", drums: kit([0, 1, 2, 3]), bars: [x4("E0:q"), "E2:q E2:q E1:q E1:q", x4("E0:q"), x4("E3:q")] },
    { id: "crash", name: "Crash!", idea: "Count the silence between the hits", drums: kit([0, 2], [0, 2], []), bars: [x4("E0:q"), "E0:q r:q E0:q r:q", x4("E0:q"), "E0:q r:q E0:h"] } ] },
  { name: "Fretted roots", idea: "Find any root", song: { name: "Pachelbel's Canon", bpm: 88, up: 0, lead: bars20("D5:2 B4 | G4:2. r:4 | E5:2 C5 | G4:2. r:4", CANON, "E4:4. G4:8 D5:4 B4 | C5:4. B4:8 G4:2 | A4:4. C5:8 G4:4 E4 | F4:4 A4 B4:2", "C4:4 E4 G4 F4 | E4 C4 E4 D4 | C4 A3 C4 G4 | F4 A4 G4 F4", "F#5:2 E5 | D5 C#5 | B4 C#5 | D5:1"),
      answer: bars20("r:1 | r:4 B4 D5 G5 | r:1 | r:4 C5 E5 G5", "r:1 | r | r | r:4 A4:8 C5 r:4 D5:8 B4", "r:1 | r:2 r:4 B4:4 | r:1 | r:2 r:8 G4:8 A4 B4", "r:1 | r | r | r", "r:4 A4 r C#5 | r:4 F#4 r A4 | r:4 D5 r E5 | r:1"),
      chords: "G | G | C | C | C G | Am Em | F C | F G | C G | Am Em | F C | F G | C G | Am Em | F C | F G | D A | Bm F#m | G A | D" }, lines: [
    { id: "three", name: "Fret 3, Fret 3", idea: "Press a clean G and C", drums: kit([0, 2], H4), bars: ["E3:h E3:h", "E3:h E3:h", "A3:h A3:h", "A3:h A3:h"] },
    { id: "f", name: "Here Comes F", idea: "F is fret 1", drums: kit([0, 2], H4), bars: ["A3:h E3:h", "A0:h E0:h", "E1:h A3:h", "E1:h E3:h"] },
    { id: "garage", name: "Garage Door", idea: "Hold one, then play two", drums: kit([0, 2]), bars: ["A3:h E3:q E3:q", "A0:h E0:q E0:q", "E1:h A3:q A3:q", "E1:h E3:q E3:q"] },
    { id: "loop", name: "Every Root", idea: "Every beat, with a new root every two", drums: kit([0, 2]), bars: ["A3:q A3:q E3:q E3:q", "A0:q A0:q E0:q E0:q", "E1:q E1:q A3:q A3:q", "E1:q E1:q E3:q E3:q"] },
    { id: "up2", name: "Two Frets Up", idea: "The same shape, moved up two", drums: kit([0, 2]), bars: ["A5:h E5:h", "A2:h E2:h", "E3:h E5:h", "A5:w"] } ] },
  { name: "Two-note shapes", idea: "Octaves and fives", song: { name: "Korobeiniki", gig: 72, bpm: 112, up: 0, lead: bars20("A4:8 r C5 r E5:4 C5 | A4:4 r r:2 | G#4:8 r B4 r E5:4 B4 | G#4:4 r r:2", KORO, KORO.replace(/C5:4 A4 A4:2$/, "A4:1")),
      answer: bars20("r:1 | r:4 E5:8 D5 C5 B4 A4:4 | r:1 | r:4 E5:8 D5 B4 G#4 E4:4", "r:1 | r | r | r:2 r:8 E5:8 D5 C5", "r:1 | r | r | r:2 r:8 A4:8 G#4 A4", "r:1 | r | r | r:2 r:8 E5:8 D5 C5", "r:1 | r | r | r"),
      chords: "Am | Am | E | E | E | Am | E | Am | Dm | C | E | Am | E | Am | E | Am | Dm | C | E | Am" }, lines: [
    { id: "octave", name: "Octave Bounce", idea: "Two strings over, two frets up", drums: kit([0, 1, 2, 3]), bars: ["A0:q G2:q A0:q G2:q", "A0:q G2:q A0:q G2:q", "E0:q D2:q E0:q D2:q", "E0:q D2:q E0:q D2:q"] },
    { id: "five", name: "Root and Five", idea: "One string over, two frets up", drums: kit([0, 2]), bars: ["E0:q A2:q E0:q A2:q", "A0:q D2:q A0:q D2:q", "E0:q A2:q E0:q A2:q", "A0:q D2:q A0:q D2:q"] },
    { id: "below", name: "Five Downstairs", idea: "The five is one string down, same fret", drums: kit([0, 2]), bars: ["D0:q A0:q D0:q A0:q", "A3:q E3:q A3:q E3:q", "E0:q A2:q E0:q A2:q", "A0:q E0:q A0:q E0:q"] },
    { id: "engine", name: "Engine Room", idea: "Two notes a beat", drums: kit([0, 1, 2, 3]), bars: [x8("E0:e"), x8("A0:e"), x8("E0:e"), x8("A0:e")] },
    { id: "bow", name: "Take a Bow", idea: "Slow down, then hold the last note", drums: kit([0, 2]), bars: ["D0:h A0:h", "A3:h E3:h", "E0:q E0:q E0:q E0:q", "A0:w"] } ] },
  { name: "Easy blues", idea: "Shuffle, and one shape that moves", song: { name: "Twelve-Bar Walk", bpm: 108, up: 0, swing: 1, lead: bars20("A4:8 C5 r:4 r:2 | r:1 | A4:8 C5 r:4 E4:4 G4 | A4:2 r:2", "r:8 E4 G4:4 A4 C5:8 A4 | A4:2 r:2 | r:1 | r:2 r:8 E4:8 G4 A4", "C5:4. A4:8 C5:4 D5 | A4:2 r:2 | r:1 | r:2 r:4 D5", "E5:4 D5:8 B4 r:4 D5 | C5:4 A4:8 F#4 r:2 | r:4 C5:8 A4 G4:4 E4 | E4:2 r:2", "r:8 B4 D5:4 E5 D5:8 B4 | C5:4. A4:8 A4:2 | r:4 A4:8 C5 E5:4 C5 | B4:4 G#4 A4:2"),
      answer: bars20("r:1 | r:4 E4:8 G4 A4:4 G4 | r:1 | r:2 r:8 E4:8 G4 E4", "r:1 | r:2 r:4 A4:8 C5 | E5:4 C5:8 A4 G4:4 A4 | r:1", "r:1 | r:2 r:8 D4:8 F#4 A4 | C5:4 A4:8 G4 E4:2 | r:1", "r:1 | r:2 r:8 F#4:8 A4 C5 | r:1 | r:2 E4:8 G#4 B4 D5", "r:1 | r | r | r"),
      chords: "A7 | A7 | A7 | A7 | A7 | A7 | A7 | A7 | D7 | D7 | A7 | A7 | E7 | D7 | A7 | E7 | E7 | D7 | A7 | E7 A7" }, lines: [
    { id: "shuffle", name: "Shuffle", idea: "Long, short, long, short", drums: SHUF, bars: Array(4).fill(x4("A0:l A0:t")) },
    { id: "twotwo", name: "Out and Back", idea: "Go out to the five, then come home", drums: SHUF, bars: ["A0:q A0:q D2:q D2:q", "A0:q A0:q D2:q A0:q", "A0:q A0:q D2:q D2:q", "A0:q A0:q D2:q A0:q"] },
    { id: "four", name: "Move to the Four", idea: "The same shape, one string over", drums: SHUF, bars: ["D0:q D0:q G2:q G2:q", "D0:q D0:q G2:q D0:q", "A0:q A0:q D2:q D2:q", "A0:q A0:q D2:q A0:q"] },
    { id: "turn", name: "The Turnaround", idea: "A new chord every bar, then round again", drums: SHUF, bars: ["E0:q E0:q A2:q E0:q", "D0:q D0:q G2:q D0:q", "A0:q A0:q D2:q A0:q", x4("E0:q")] },
    { id: "last", name: "Last Time Round", idea: "E, then home to A, and hold it", drums: SHUF, bars: ["E0:q E0:q A2:q E0:q", "D0:q D0:q G2:q D0:q", x4("A0:q"), "E0:h A0:h"] } ] },
  { name: "First funk", idea: "Big notes and gaps", song: { name: "Rubber Band", bpm: 88, up: 0, lead: bars20("r:1 | r:2 r:8 D5:8 E5:4 | r:1 | r:4 B4:8 D5 r:8 D5:8 E5:4", "r:4 E4:8 G4 r A4 G4 E4 | D4:4 E4 r:2 | r:4 E4:8 G4 r A4 B4 D5 | B4:2 r:2", "C5:2. B4:8 A4 | E5:2 r:2 | r:4 D5 C5 A4 | B4:4 r r:2", "E5:8 r E5 D5 r B4 r:4 | r:1 | E5:8 r E5 D5 r B4 D5 E5 | G5:4. E5:8 D5:4 B4", "r:4 E4:8 G4 r A4 G4 E4 | E5:8 r E5 D5 r B4 r:4 | r:1 | E5:1"),
      answer: bars20("r:1 | r | r | r", "r:1 | r:2 r:8 B4:8 D5 B4 | r:1 | r:2 B4:8 A4 G4 E4", "r:1 | r:2 E4:8 A4 C5 A4 | r:1 | r", "r:1 | r:4 G4:8 A4 B4:4 D5 | r:1 | r", "r:1 | r | r | r"),
      chords: "Em | Em | Em | Em | Em | Em | Em | Em | Am | Am | Am | Em | Em | Em | Em | Em | Em | Em | Em | Em" }, lines: [
    { id: "pocket", name: "Deep Pocket", idea: "One big note, a gap, then one more", drums: kit([0, 3]), bars: Array(4).fill("E0:h r:q E0:q") },
    { id: "gap", name: "Mind the Gap", idea: "Leave beat 3 empty", drums: kit([0, 1, 3]), bars: Array(4).fill("E0:q E0:q r:q E0:q") },
    { id: "fill", name: "First Fill", idea: "Three bars of groove, one bar of fill", drums: kit([0, 2]), bars: ["A0:q r:q A0:q r:q", "A0:q r:q A0:q r:q", "A0:q r:q A0:q r:q", "E0:q E3:q A0:q r:q"] },
    { id: "twoquick", name: "Two Quick, One Long", idea: "Quick, quick, long, then wait", drums: kit([0, 1]), bars: Array(4).fill("E0:e E0:e E0:q r:q E0:q") },
    { id: "final", name: "Final Groove", idea: "Groove, fill, finish", drums: kit([0, 1, 3]), bars: ["E0:h r:q E0:q", "E0:e E0:e E0:q r:q E0:q", "E0:q E3:q A0:q r:q", "E0:w"] } ] } ];

// Intermediate and Advanced (song-levels.js): sets 6 to 11 and 12 to 17, the same six songs again. song = i % 6, level = levelOf(i)
if(root.SongLevels) SETS.push(...root.SongLevels.sets(0, (s, lines, i) => Object.assign(s, { song: Object.assign({}, SETS[i].song), lines })));
const levelOf = i => Math.floor(i / 6), LEVELS = ["Beginner", "Intermediate", "Advanced"];

/* ---------- reading it ---------- */
const pc = m => ((m % 12) + 12) % 12, nameOf = m => NAMES[pc(m)];
function chord(c){ const m = /^([A-G]#?)(m|7)?$/.exec(c); if(!m) throw new Error("what chord is " + c); return { name: c, root: NAMES.indexOf(m[1]), kind: m[2] || "" }; }
// the bank's notation: a length carries on until the next one. Gives [beat, length, MIDI] for one bar
let carry = 1; function tune(bar, up){
  let t = 0; const out = []; for(const k of bar.trim().split(/\s+/)){ const [a, d] = k.split(":"); if(d) carry = 4 / parseInt(d) * (d.endsWith(".") ? 1.5 : 1);
    if(a !== "r"){ const m = /^([A-G]#?)(\d)$/.exec(a); out.push([t, carry, NAMES.indexOf(m[1]) + 12 * (+m[2] + 1) + up]); } t += carry; }
  if(Math.abs(t - 4) > 1e-6) throw new Error("tune bar is " + t + " beats: " + bar); return out;
}
const L = {}, LIST = [];
SETS.forEach((s, si) => { const S = s.song; carry = 1;
  S.bars = S.chords.split("|").map(b => { const l = b.trim().split(/\s+/).map(chord); return l.map((c, i) => Object.assign(c, { beat: i * 4 / l.length, len: 4 / l.length })); }); S.tune = S.lead.split("|").map(b => tune(b, S.up)); carry = 1; S.reply = S.answer.split("|").map(b => tune(b, S.up));
  s.lines.forEach((l, i) => { l.set = si; l.i = i; l.part = PARTS[i]; L[l.id] = l; LIST.push(l.id);
    l.song = l.bars.map((b, k) => ({ tab: b, chords: S.bars[i * 4 + k], tune: S.tune[i * 4 + k], reply: S.reply[i * 4 + k], drums: l.drums, line: l.id, first: k === 0, set: si, part: i, k, swing: S.swing })); }); });
const line = (id, bars) => Array.from({ length: Math.max(1, Math.round(bars / 4)) }, (_, go) => L[id].song.map(b => Object.assign({ go }, b))).flat();      // go = which time round
// the gig: the five parts in order, once through, each with its name on its first bar
const gig = i => SETS[i].lines.flatMap(l => l.song.map((b, k) => k ? b : Object.assign({ head: l.part }, b)));

/* bars at a speed, starting at 0 seconds. notes = what's written and marked; kicks, snares, hats = the drummer, in seconds */
function compile(bars, bpm){
  const spb = 60 / bpm, notes = [], drums = [], dead = [];
  bars.forEach((bar, bi) => { let b = 0; const from = notes.length, stop = bi === bars.length - 1 && bar.part === 4, D = stop ? { k: [], s: [], h: [] } : bar.drums; let hits = [];
    for(const k of bar.tab.trim().split(/\s+/)){ const [a, d] = k.split(":"), len = LEN[d]; if(!len) throw new Error("what length is " + k);
      if(/x$/.test(a)) dead.push({ beat: bi * 4 + b, t: (bi * 4 + b) * spb, s: STR.indexOf(a[0]), m: OPENS[a[0]] + 5, bar: bi });      // a click, never marked
      else if(a !== "r"){ const s = a[0], tech = /[hs]$/.test(a) ? a.slice(-1) : "", f = +a.slice(1).replace(/[hs]$/, ""); if(!(s in OPENS) || !(f >= 0 && f <= 12)) throw new Error("what is " + k);
        const at = bi * 4 + b, ch = bar.chords.filter(c => c.beat <= b + 1e-6).pop(), m = OPENS[s] + f; notes.push({ tech, from: tech ? notes[notes.length - 1] : null, spb, beat: at, t: at * spb, len, bar: bi, s: STR.indexOf(s), f, m, kick: stop || bar.drums.k.some(x => Math.abs(x - b) < .01), chord: ch.name, root: pc(m) === ch.root, first: !notes.slice(from).some(n => n.beat - bi * 4 >= ch.beat) }); hits.push(b); }
      b += len; }
    if(stop){ D.k = hits; drums.push({ d: "c", beat: bi * 4 + hits[hits.length - 1], t: (bi * 4 + hits[hits.length - 1]) * spb }); }
    if(Math.abs(b - 4) > 1e-6) throw new Error(bar.line + " bar " + (bi + 1) + " is " + b + " beats");
    // a finger for each fret: the hand sits at fret 1 until the bar goes past fret 4
    const mine = notes.slice(from).filter(n => n.f), hi = Math.max(0, ...mine.map(n => n.f)), pos = hi > 4 ? Math.min(...mine.map(n => n.f)) : 1; notes.slice(from).forEach(n => { n.finger = n.f ? n.f - pos + 1 : 0; });
    ["k", "s", "h"].forEach(d => D[d].forEach(x => drums.push({ d, beat: bi * 4 + x, t: (bi * 4 + x) * spb }))); if(bar.first) drums.push({ d: "c", beat: bi * 4, t: bi * 4 * spb }); });
  // near = how far from its beat a quick pluck may be and still belong to this note: under half way to whatever comes before or after it, dead notes too
  const all = [...notes, ...dead].sort((a, b) => a.t - b.t); all.forEach((n, i) => { n.near = Math.min(.1, .45 * Math.min(i ? n.t - all[i - 1].t : 9, i < all.length - 1 ? all[i + 1].t - n.t : 9)); });
  drums.sort((a, b) => a.t - b.t); return { bars, bpm, spb, notes, dead, drums, beats: bars.length * 4, end: bars.length * 4 * spb };
}

/* Marking. A note counts when the right letter (any octave: a microphone can mistake it) starts close enough to its beat. Credit for how close
   comes from the drum games (Rudiments.BANDS), so the three games feel the same. A note played at the right time on the wrong fret counts as that note, missed.
   on(what, note or hit): "hit", "miss", "wrong", "extra", "dead", "string" (the wrong string, see below)
   dead = the dead notes. They're never marked, so a click where one is written costs nothing (Dave, 28 Dec 2026). If the click reads as the note next to
   it, it's kept, and only counts for that note if nothing better turns up.
   "string" is only said when it's sure: a real pluck, not an overtone of the right note, and the right note hasn't followed within WAIT. */
const NEAR = .2, RING = .65, WAIT = .12, PART = .75;                  // PART: a guitar's double stop or triad with a string missing (h.missing)
function Judge(notes, on, Rud, dead, whichString){                    // whichString: Guitar Along has six
  const stringFor = whichString || stringOf;
  const J = { streak: 0, best: 0, extras: 0 }, D = (dead || []).map(n => ({ t: n.t })), doubt = [], strays = []; let next = 0;
  /* A long note is still ringing after its beat has gone, so a late one counts while there's plenty of it left (Dave, 27 Dec 2026): up to a beat
     late on a note of two beats or more, up to half a beat on a crotchet. Such a note is worth RING, just short of a pass, so a line played late
     all the way through isn't learned yet, but a few late ones don't sink it. Long notes also get a wider "close enough", early and late (NEAR). */
  notes.forEach((n, i) => { const gap = i ? n.t - notes[i - 1].t : 9; n.win = n.early = Rud.winOf(gap, i < notes.length - 1 ? notes[i + 1].t - n.t : 9);
    if(n.len >= 1){ const b = n.spb || .6; n.early = Math.max(n.win, Math.min(NEAR, gap * .4)); n.win = Math.max(n.win, b * (n.len >= 2 ? 1.1 : .5)); } });
  const band = (d, n) => Rud.BANDS.slice(0, n.len >= 1 ? 3 : 4).find(b => Math.abs(d) <= b[0]) || (n.len < 1 ? Rud.BANDS[Rud.BANDS.length - 1] : Math.abs(d) <= NEAR ? [NEAR, "near", .8] : [n.win, "ring", RING]);
  const count = (n, h) => { n.d = h.t - n.t; const b = band(n.d, n); n.g = b[1]; n.pts = b[2] * (h.missing ? PART : 1); n.missing = h.missing || 0; n.done = true; J.streak++; J.best = Math.max(J.best, J.streak); on("hit", n); };
  J.sweep = t => { while(doubt.length && t > doubt[0].t + WAIT){ const q = doubt.shift(); if(!q.n.done || q.n.g === "miss") on("string", q); }
    while(next < notes.length){ const n = notes[next]; if(!n.done && t > n.t + n.win && n.held) count(n, n.held); if(!n.done){ if(t <= n.t + n.win) break; n.done = true; n.g = "miss"; n.pts = 0; J.streak = 0; on("miss", n); } next++; } };
  /* A finger settling on the string just before it's plucked makes a small sound of its own (from Dave's own takes, 28 Dec 2026). The ear says so with
     h.touch, the time of that small sound: if it was counted as the note, the note moves to the real pluck; if it was a stray, it's taken back. */
  const touched = h => { const n = notes.find(n => n.done && n.g !== "miss" && Math.abs(n.t + n.d - h.touch) < .002);
    if(n){ const d = h.t - n.t; if(d > n.win) return false; n.d = d; const b = band(d, n); n.g = b[1]; n.pts = b[2]; on("moved", n); return true; }
    const i = strays.findIndex(t => Math.abs(t - h.touch) < .002); if(i >= 0){ strays.splice(i, 1); J.extras--; } return false; };
  J.hit = h => {
    if(over(h.t)) return; if(h.touch != null && touched(h)) return; J.sweep(h.t); let best = null, near = null; const off = n => Math.abs(h.t - n.t);
    for(let i = next; i < notes.length && notes[i].t - notes[i].early <= h.t; i++){ const n = notes[i]; if(n.done || off(n) > (h.t < n.t ? n.early : n.win)) continue; if(pc(n.m) === pc(h.m)){ if(!best || off(n) < off(best)) best = n; } else if(!near || off(n) < off(near)) near = n; }
    const click = D.reduce((a, q) => off(q) <= .1 && (!a || off(q) < off(a)) ? q : a, null);
    if(click && (best ? !click.used && off(click) < off(best) : !near || off(click) < off(near))){ click.used = true; if(best && !best.held) best.held = h; return on("dead", h); }
    if(best) return count(best, h);
    const due = near || J.near(h.t); if(h.soft || (due && h.m > due.m && (h.m - due.m) % 12 === 7)) return;      // a string humming after another was plucked, or an overtone of the right note: not something they played
    if(near && !near.wrong){ near.wrong = h.m; on("wrong", near); const s = stringFor(h.m, near); if(s !== near.s) doubt.push({ n: near, s, t: h.t }); }                     // still open: the right note can follow it
    else { J.extras++; strays.push(h.t); on("extra", h); } };
  // the song's over: whatever they play after the last note, over the end film too, costs nothing (Dave, 28 Dec 2026: the result came out lower than the score he'd just seen)
  const end = notes[notes.length - 1], over = t => !!end && t > end.t + .3 && (end.done || t > end.t + end.win);
  J.near = t => notes.reduce((a, n) => !a || Math.abs(n.t - t) < Math.abs(a.t - t) ? n : a, null);
  const done = () => notes.filter(n => n.done), pct = (a, b) => b ? Math.max(0, Math.min(100, Math.round(100 * a / b))) : 0, sum = l => l.reduce((a, n) => a + n.pts, 0);
  J.notes = () => notes;
  J.score = () => { const l = done(); return pct(sum(l) - Math.max(0, J.extras - Math.ceil(l.length * .06)) * .5, l.length); };
  J.right = () => { const l = done(); return pct(l.filter(n => n.g !== "miss").length, l.length); };
  J.kick = () => { const l = done().filter(n => n.kick); return l.length ? pct(sum(l), l.length) : null; };
  return J;
}

/* Which string they played (0 = G, 3 = E), from the note heard and the note that was due. An open string is taken at its word; anything else is the string
   that reaches it lowest on the neck, unless the string it was due on reaches it within a few frets: then it's the right string, wrong fret. */
const ONTIME = .05;                                                 // seconds either side that count as on the beat, in the colours and on the timing line
function stringOf(m, n){ const open = STR.findIndex(s => pc(OPENS[s]) === pc(m)); if(open >= 0) return open; const f = m - OPENS[STR[n.s]], low = STR.findIndex(s => m >= OPENS[s]); return f > 0 && f <= Math.max(4, n.f + 2) ? n.s : low < 0 ? 3 : low; }

/* The ear: the games' shared note listener, plus one more rule for a bass. A beginner lets notes run into each other, so a new note may have no
   clear pluck. A clean change of pitch counts too, unless a pluck for the same note turns up around it. Call step() about every 12 ms;
   note({ m, t }) comes up to LATE seconds after the note was played, so the marking waits that long. */
const TOUCH = .17, LEAP = 6, LATE = .34, SLOW = .018;                                      // SLOW: how far behind a pluck the listener usually is
/* A string left ringing (Dave, 27 Dec 2026): with a loud open A still going, the listener hears the A and misses the low E just plucked. Muting
   comes later than playing the right string in time, so the note counts, and the game can give a tip about the ringing afterwards. How: the game
   knows which note is due, so it looks at that note's own overtones, leaving out any it shares with the string that's ringing. If they've
   just jumped up, and stand clear of the semitones either side, it was played. It's only asked when the listener heard nothing new, or heard a
   note that was ringing already. A different wrong note is still wrong.
   want(when) gives the notes that are due: [{ m }]. rung = the MIDI note that was ringing over a note counted this way. */
function ear(det, listen, note, onLevel, want){
  const now = () => det.ctx ? det.ctx.currentTime : 0, N = 8192, D = 8, hz = m => 440 * Math.pow(2, (m - 69) / 12), hist = [], buf = new Float32Array(16384), win = Float32Array.from({ length: N / D }, (_, i) => .5 - .5 * Math.cos(6.28318 * (i + .5) / (N / D))), x = new Float32Array(N / D);
  let slid = [], out = [], tick = 0, sent = []; const used = new WeakSet(), open = t => want(t).filter(n => !used.has(n));
  const level = f => { const w = 6.28318 * f * D / det.ctx.sampleRate, c = 2 * Math.cos(w); let a = 0, b = 0; for(let i = 0; i < x.length; i++){ const y = x[i] + c * a - b; b = a; a = y; } return Math.sqrt(Math.max(0, a * a + b * b - c * a * b)) / x.length * 4; };
  const send = (m, t, rung, soft) => { if(want && sent.some(q => pc(q.m) === pc(m) && Math.abs(q.t - t) < .09)) return;      // one pluck, heard two ways
    const touch = want && !soft && rung == null ? [...sent].reverse().find(q => pc(q.m) === pc(m) && t - q.t >= .09 && t - q.t < TOUCH) : null, real = touch && !(open(t).some(n => pc(n.m) === pc(m) && Math.abs(n.at - t) < n.near)) ? leap(touch.t + .015, t + .012) : null;
    sent = sent.filter(q => t - q.t < 2.5); sent.push({ m, t, over: rung != null }); if(want){ const n = open(t).filter(n => pc(n.m) === pc(m)).sort((a, b) => Math.abs((a.at || t) - t) - Math.abs((b.at || t) - t))[0]; if(n && !(n.at - t > n.near)) used.add(n); } const h = { m, t }; if(rung != null) h.rung = rung; if(soft) h.soft = true; if(real != null){ h.t = real; h.touch = touch.t; } note(h); };
  const ringing = (m, t) => sent.filter(q => t - q.t > .1 && pc(q.m) === pc(m)).length > 0;
  function look(){                                                 // the overtones of every note that's due soon, and of the semitones beside it
    const due = want(now()); if(!due.length || !det.an || !det.an.getFloatTimeDomainData) return; det.an.getFloatTimeDomainData(buf); const L = buf.length - N; for(let i = 0; i < x.length; i++) x[i] = buf[L + i * D] * win[i];
    const f = {}, of = m => f[m] || (f[m] = [1, 2, 3, 4, 5, 6].map(k => level(hz(m) * k))); due.forEach(n => { of(n.m); of(n.m - 1); of(n.m + 1); }); sent.slice(-3).forEach(q => of(q.m)); hist.push({ t: now(), f }); while(hist[0].t < now() - .9) hist.shift(); }
  // how far note m has jumped up since `since`. over = the note ringing over it
  function jump(m, over, since, h){
    const own = [1, 2, 3, 4, 5, 6].filter(k => ![1, 2, 3, 4, 5, 6, 7, 8].some(j => Math.abs(hz(m) * k - hz(over) * j) < 9)), sum = l => own.reduce((a, k) => a + l[k - 1], 0), was = hist.filter(q => q.t <= since && q.t > since - .3 && q.f[m]); if(!was.length || !h.f[m] || own.length < 2) return 0;
    const before = Math.min(...was.map(q => sum(q.f[m]))), at = sum(h.f[m]), old = was[was.length - 1].f[m], up = own.filter(k => h.f[m][k - 1] > old[k - 1] * 1.15 && h.f[m][k - 1] > at * .08).length, high = own.filter(k => k * hz(m) > 75), side = q => high.reduce((a, k) => a + h.f[q][k - 1], 0);
    if(up < 2 || at < .0015 || !h.f[m - 1] || !h.f[m + 1] || side(m) < 1.15 * Math.max(side(m - 1), side(m + 1)) || (h.f[over] && at < .08 * Math.max(...h.f[over]))) return 0; return at / (before + 1e-6); }
  function rescue(){                                               // nothing new was heard: did a note that's due start anyway?
    const h = hist[hist.length - 1]; if(!h || !sent.length) return;
    for(const n of open(h.t - .12)){ const again = sent[sent.length - 1].m === n.m, over = [...sent].reverse().find(q => q.m !== n.m); if(!over || sent.some(q => pc(q.m) === pc(n.m) && h.t - q.t < .36) || slid.some(q => pc(q.m) === pc(n.m)) || out.some(q => q.m === n.m)) continue;
      if(jump(n.m, over.m, h.t - .2, h) > (again ? 1.3 : 1.7)){ const l = hist.filter(q => q.t > h.t - .3 && q.f[n.m]).map(q => [q.t, q.f[n.m].reduce((a, b) => a + b, 0)]), lo = Math.min(...l.map(q => q[1])), half = (lo + l[l.length - 1][1]) / 2; const t = l.find(q => q[1] >= half)[0] - .085; if(open(t).includes(n)) out.push({ m: n.m, t, over: over.m, at: h.t }); } } }
  /* When was it really plucked? The listener notices a note once it has got loud, about 20 ms after the pluck and later for a soft finger, which
     marked steady players late (Dave, 27 Dec 2026). So look back through the sound for the moment the string's brightness jumps. */
  function pluckedAt(t){
    if(!det.an || !det.an.getFloatTimeDomainData) return t - SLOW; const sr = det.ctx.sampleRate, end = now(); det.an.getFloatTimeDomainData(buf); const H = Math.round(sr / 1000), from = Math.round(buf.length - (end - t + .1) * sr), n = 135; if(from < 1) return t - SLOW;
    const e = []; for(let k = 0; k < n; k++){ let q = 0; for(let i = from + k * H; i < from + (k + 1) * H && i < buf.length; i++){ const d = buf[i] - buf[i - 1]; q += d * d; } e.push(q / H); }
    const mean = (i, j) => { let q = 0; for(let k = i; k < j; k++) q += e[k]; return q / (j - i); }, top = Math.max(...e) * .002 + 1e-12; let best = 0, at = -1;
    for(let k = 26; k < 104; k++){ const r = mean(k, k + 12) / (mean(k - 24, k) + top); if(r > best){ best = r; at = k; } }
    return best > 1.6 ? t - .1 + at / 1000 : t - SLOW; }
  /* Quick notes (Dave, 28 Dec 2026): a semiquaver on a string that's still ringing hardly gets any louder, so the listener misses it. So watch for the
     string's brightness jumping, and if that happens where a note is due (n.at) and the due note is what's sounding, it was played. */
  let en = [], enTo = 0, ticks = [];
  // the moment between two times when the string leapt from near silence to sounding, or null if it never did (it was ringing all along)
  function leap(a, b){ const o = enTo - en.length + 1, mean = (i, j) => { let q = 0; for(let k = i; k < j; k++) q += en[k]; return q / (j - i); }; const l = []; let best = 0;
    for(let i = Math.max(15, Math.round(a * 1000) - o), e = Math.min(en.length - 12, Math.round(b * 1000) - o); i <= e; i++){ const up = mean(i, i + 12); if(up / (mean(i - 15, i) + 1e-12) > LEAP){ l.push([i, up]); best = Math.max(best, up); } }
    const f = l.find(q => q[1] > .3 * best); if(!f) return null; let k = f[0]; while(k < f[0] + 12 && en[k] < .15 * best) k++; return (k + o) / 1000; }
  function brighten(){
    if(!det.an || !det.an.getFloatTimeDomainData) return; const sr = det.ctx.sampleRate, n = now(), to = Math.floor(n * 1000) - 1; if(enTo < to - 200){ enTo = to - 200; en = []; } if(to <= enTo) return; det.an.getFloatTimeDomainData(buf); const H = Math.floor(sr / 1000);
    for(let k = enTo + 1; k <= to; k++){ const i0 = Math.max(1, Math.round(buf.length - (n - k / 1000) * sr)); let q = 0; for(let i = i0; i < i0 + H && i < buf.length; i++){ const d = buf[i] - buf[i - 1]; q += d * d; } en.push(q / H); } enTo = to; if(en.length > 700) en = en.slice(-500);
    const base = enTo - en.length + 1, mean = (a, b) => { let q = 0; for(let i = a; i < b; i++) q += en[i]; return q / (b - a); }, top = Math.max(...en) * .002 + 1e-12, last = ticks.length ? ticks[ticks.length - 1].k : -1e9;
    let best = 0, at = -1; for(let i = Math.max(24, en.length - 90); i < en.length - 24; i++){ const r = mean(i, i + 24) / (mean(i - 24, i) + top); if(r > best){ best = r; at = i; } }
    if(best > 1.6 && at < en.length - 45 && base + at - last > 60) ticks.push({ k: base + at, t: (base + at) / 1000 }); ticks = ticks.filter(q => n - q.t < 1); }
  function quick(){ for(const q of ticks){ const age = now() - q.t; if(q.done || age < .235) continue; q.done = true;
    const near = sent.filter(y => Math.abs(y.t - q.t) < .06), n = want(q.t).filter(n => !used.has(n) && n.at != null && Math.abs(n.at - q.t) < n.near).sort((a, b) => Math.abs(a.at - q.t) - Math.abs(b.at - q.t))[0]; if(!n || near.some(y => pc(y.m) === pc(n.m))) continue;
    const h = hist.filter(y => y.f[n.m] && y.f[n.m - 1] && y.f[n.m + 1]).sort((a, b) => Math.abs(a.t - q.t - .15) - Math.abs(b.t - q.t - .15))[0]; if(!h || Math.abs(h.t - q.t - .15) > .06) continue;
    const over = near[0] && near[0].m, own = [1, 2, 3, 4, 5, 6].filter(k => k * hz(n.m) > 75 && (over == null || ![1, 2, 3, 4, 5, 6, 7, 8].some(j => Math.abs(hz(n.m) * k - hz(over) * j) < 9))), sum = m => own.reduce((a, k) => a + h.f[m][k - 1], 0);
    if(own.length >= 2 && sum(n.m) > .0015 && sum(n.m) > 1.15 * Math.max(sum(n.m - 1), sum(n.m + 1)) && (over == null || !h.f[over] || sum(n.m) > .25 * Math.max(...h.f[over]))) send(n.m, q.t); } }
  const T = listen.notes(det, { onLevel, legato: () => true, split: true, onNote(m, t, legato){ if(!legato) t = pluckedAt(t); if(legato) return void slid.push({ m, t }); slid = slid.filter(q => Math.abs(q.t - t) > .2 || pc(q.m) !== pc(m)); out = out.filter(q => pc(q.m) !== pc(m));
    if(want && sent.some(q => q.over && pc(q.m) === pc(m) && Math.abs(q.t - t) < .2)) return;
    if(want && ringing(m, t) && sent.some(q => pc(q.m) !== pc(m) && Math.abs(q.t - t) < .2)) return;      // the same pluck, already counted as the note that was due
    if(want && ringing(m, t) && hist.length){ const due = open(t).filter(n => pc(n.m) !== pc(m)), same = open(t).some(n => pc(n.m) === pc(m)); if(due.length && !same) for(const n of due) if(jump(n.m, m, t - .01, hist[hist.length - 1]) > 1.25){ out = out.filter(q => q.m !== n.m); return send(n.m, t, m); } }
    send(m, t); } });
  return { step(){ if(want && det.ready && tick++ % 2 === 0) look(); T.step(); if(want){ brighten(); quick(); } const n = now(); slid = slid.filter(q => n < q.t + .2 || void (want && ringing(q.m, q.t) && !open(q.t).some(y => pc(y.m) === pc(q.m)) || send(q.m, q.t - .03, null, true))); if(want){ rescue(); out = out.filter(q => n < Math.max(q.at + .06, q.t + .27) || void (sent.some(y => pc(y.m) === pc(q.m) && Math.abs(y.t - q.t) < .25) || send(q.m, q.t, q.over))); } } };
}

/* The warm-up's answer: how much delay to allow this device (Dave, 27 Dec 2026). A warm-up can't tell a slow device from a player who drags, and an
   allowance that's 60 ms out marks a student who plays in time early. So: close to what the device should need (guess) is kept straight away;
   further out needs a second warm-up that agrees; over MAX is never kept. All in seconds. before = the last far-out answer, if there was one. */
const NORMAL = .06, AGREE = .035, MAX = .3;
function allow(v, guess, before){
  if(v > MAX) return { say: "long" }; if(Math.abs(v - guess) <= NORMAL) return { say: "ok", lat: Math.max(-.03, v) };
  return before != null && Math.abs(v - before) <= AGREE ? { say: "far", lat: Math.max(-.03, (v + before) / 2) } : { say: "again", before: v }; }

/* Progress. One number for each speed, the best score there: r[id].b = [Slow, Medium, Fast]. Everything else is worked out from it, so
   there's no second count to go stale: 70% at any speed is learned. Stars are only a picture of a score. */
const PASS = 70, DIAMOND = 97, stars = p => p >= DIAMOND ? 4 : p >= 85 ? 3 : p >= PASS ? 2 : p >= 50 ? 1 : 0;       // 4 is the diamond
const fastest = r => { const b = (r && r.b) || []; return b[2] >= PASS ? 3 : b[1] >= PASS ? 2 : b[0] >= PASS ? 1 : 0; };        // how many speeds are beaten
/* How fast each gig goes: the same in Bass Along and Drum Along, so a bass player and a drummer can practise it apart and play it together
   (Dave, 27 Dec 2026). Korobeiniki has its own slower speed, because the drummer's part is paradiddles and drags. */
const gigBpm = i => SETS[i].song.gig || Math.round(SETS[i].song.bpm * .8);
root.BassAlong = { SETS, ORDER, LEVELS, levelOf, gigBpm, L, LIST, PARTS, STR, OPENS, NAMES, nameOf, pc, line, gig, compile, Judge, PASS, DIAMOND, stars, fastest, ear, LATE, allow, stringOf, ONTIME };
})(typeof window !== "undefined" ? window : globalThis);
