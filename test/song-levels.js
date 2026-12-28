/* Every gig song at Intermediate and Advanced, for Bass Along and Drum Along (28 Dec 2026). Beginner is in bass-along-data.js and drum-along-data.js,
   and both of those read this file, so load it before them. Set number = song + 6 for Intermediate, + 12 for Advanced.
   Harder means a new rhythm or technique, never just more notes (Dave). One new idea a part. Every level shares the song's chords, speed and five parts,
   so a class can play one song at mixed levels: each bass part has every new chord's root on its beat or half a beat early, and each drummer's kick is on beat 1.
   On 28 Dec 2026 Dave asked for Beginner to be truly beginner: walking, leading notes, octaves in quavers, semiquavers, ghost notes, paradiddles and
   the shuffle came up from there to here.
   Bass tab marks, after the fret: h = hammer on, or pull off if the fret is lower   s = slide   x = dead note (heard and shown, not marked)
   A bass part: id, name, the one new idea, four bars, the band's kick, rung (starts some bars off the root, on purpose). Drums as in drum-along-data.js */
(function(root){
"use strict";
const kit = () => ({ k: [0, 2], s: [1, 3], h: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5] }), L = (id, name, idea, bars, rung) => ({ id, name, idea, bars, rung, drums: kit() });
const BASS = {
  Intermediate: [
    L("si1", "Three, Three, Two", "Count 3, 3, 2 on open strings", ["D0:dq D0:dq D0:q", "A0:dq A0:dq A0:q", "D0:dq D0:dq D0:q", "A0:dq A0:dq A0:q"]),
    L("si2", "Tuba Time", "Swap to a second note, with gaps between", ["D0:q r:q A0:q r:q", "D0:q r:q A0:q r:q", "D0:dq A0:dq D0:q", "D0:q r:q A0:q r:q"]),
    L("si3", "Stepping Out", "Walk up two frets at a time, and back", ["D0:q r:q A0:q r:q", "D0:q D2:q D4:q D2:q", "D0:dq A0:dq D0:q", "E0:q r:q E0:q r:q"]),
    L("si4", "One Fret Below", "Beat 4 leads up to the next note", ["A0:q r:q A0:q A4:q", "D0:q r:q A0:q r:q", "D0:q r:q D0:q D4:q", "G0:q r:q D0:q r:q"]),
    L("si5", "Hammer Home", "Hammer on: one pluck, two notes", ["G0:q r:q D0:q r:q", "D0:q A0:q D0:e D2h:e D4:q", "A0:q E0:q A0:e A2h:e A4:q", "D0:q A0:q D0:h"]) ],
  Advanced: [
    L("sa1", "Ghost Steps", "Dead notes: a click with no pitch", ["D0:q Dx:e A0:q Dx:e D0:q", "A0:q Ax:e E0:q Ax:e A0:q", "D0:q Dx:e A0:q Dx:e D0:q", "A0:q Ax:e E0:q Ax:e A4:q"]),
    L("sa2", "Bourbon Street Walk", "A new note on every beat, going somewhere", ["D0:q D4:q G2:q G4:q", "G5:q G4:q G2:q D4:q", "D0:q D2:q D3:q D4:q", "G2:q D4:q D0:q A0:q"], 1),
    L("sa3", "Slide Trombone", "Slide a fret, into the happy note", ["D0:q r:e D3:e D4s:q r:q", "D0:q r:e D3:e D4s:q A0:q", "D0:q r:e D3:e D4s:q r:q", "E0:q r:e E3:e E4s:q A2:q"]),
    L("sa4", "Beat Them to It", "Land early, then leave beat 1 empty", ["A0:q A4:q E0:q r:e D0:e", "r:q D4:q G2:q r:e D0:e", "r:q D4:q G5:q r:e G0:e", "r:q D0:q G0:q r:q"], 1),
    L("sa5", "Three Over Two", "Three even notes in the space of two beats", ["G0:q r:e D4:e G0:h", "D0:l D4:l G2:l D0:q r:q", "A0:l A4:l D2:l A0:q A4:q", "D0:q A0:q D0:h"]) ]
};

const Q = s => [1, s], E = s => [2, s], X8 = "hh hh hh hh hh hh hh hh", BACK = E(". . sn . . . sn ."), K13 = Q("k . k ."), G = (id, name, idea, bars) => ({ id, name, idea, bpm: 120, bars });
const BEAT = { R: E(X8), L: BACK, F: K13 }, HITS = { R: Q("sn sn cr ."), L: Q(". . . ."), F: Q("k k k .") };
// a street-parade snare: right, left, right, left. The loud ones are the pattern
const CLAVE3 = { stick: 1, soft: 1, R: E("sn> . sn . sn . sn> ."), L: E(". sn . sn> . sn . sn"), F: K13 }, CLAVE2 = { stick: 1, soft: 1, R: E("sn . sn> . sn> . sn ."), L: E(". sn . sn . sn . sn"), F: K13 };
const DRUMS = {
  Intermediate: [
    G("dotted", "Three, Three, Two", "Your kick counts 3, 3, 2", [{ R: E(X8), L: BACK, F: E("k . . k . . k .") }]),
    G("di2", "Street Parade", "Both hands on the snare, loud on 3, 3, 2", [CLAVE3]),
    G("di3", "Toms Talk Back", "Move the loud notes to the toms", [{ stick: 1, soft: 1, R: E("fl> . sn . sn . fl> ."), L: E(". sn . hi> . sn . sn"), F: K13 }]),
    G("di4", "Open and Shut", "Open the hats at the end of the bar", [{ R: E("hh hh hh hh hh hh hh hho"), L: BACK, F: K13 }]),
    G("di5", "Three Hits", "Fill, then stop with the band", [BEAT, BEAT, { say: { 2: "Fill" }, stick: 1, R: E("hh hh hh hh sn . hi ."), L: E(". . sn . . sn . fl"), F: K13 }, HITS]) ],
  Advanced: [
    G("da1", "The Clave", "Loud notes over two bars: three, then two", [CLAVE3, CLAVE2]),
    G("da2", "The Big Four", "Everything leans on beat 4", [CLAVE3, { stick: 1, soft: 1, R: E("sn . sn . sn . cr ."), L: E(". sn . sn . sn . ."), F: Q("k . k k") }]),
    G("da3", "Press Roll", "Buzz between the loud notes", [{ stick: 1, soft: 1, R: E("sn> . sn . sn . sn> ."), L: E(". sn . sn> . snz . ."), F: K13 }]),
    G("da4", "Two Conversations", "The ride stays, your left hand chatters", [{ R: E("rd rd rd rd rd rd rd rd"), L: E(". . sn . . sng sn sng"), F: E("k . . k . . k .") }]),
    G("da5", "Rolling Threes", "Three notes a beat, all round the kit", [CLAVE3, CLAVE2, { stick: 1, say: { 0: "Triplets" }, R: [3, "sn . sn . hi . mi . mi . fl ."], L: [3, ". sn . hi . hi . mi . fl . fl"], F: K13 }, HITS]) ]
};
root.SongLevels = { NAMES: ["Beginner", "Intermediate", "Advanced"], BASS, DRUMS };
})(typeof window !== "undefined" ? window : globalThis);

(function(root){
"use strict";
const H8 = [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], SW = [0, 2 / 3, 1, 5 / 3, 2, 8 / 3, 3, 11 / 3];
const L = (id, name, idea, bars, k, rung) => ({ id, name, idea, bars, rung, drums: { k: k || [0, 2], s: [1, 3], h: id[1] === "4" || id === "walk" ? SW : H8 } }), two = (a, b) => [a, b, a, b];
const Q = s => [1, s], E = s => [2, s], T = s => [3, s], S = s => [4, s], X8 = "hh hh hh hh hh hh hh hh", BACK = E(". . sn . . . sn ."), K13 = Q("k . k ."), K4 = Q("k k k k");
const G = (id, name, idea, bars) => ({ id, name, idea, bpm: 100, bars }), hat = (F, L, R) => ({ R: R || E(X8), L: L || BACK, F: F || K13 });
const END = { R: Q("cr . . ."), L: Q(". . . ."), F: Q("k . . .") }, HITS = { R: Q("sn sn cr ."), L: Q(". . . ."), F: Q("k k k .") };

/* ---------- 1 Drunken Sailor: E minor and D. A rock band on a boat ---------- */
const sailor = { BASS: {
  Intermediate: [
    L("i11", "High Sails", "Jump up to the same note, higher", two("E0:q r:q D2:q r:q", "E0:q r:q D2:q r:q").slice(0, 2).concat(["A5:q r:q G7:q r:q", "A5:q r:q G7:q r:q"])),
    L("i12", "Spell the Chord", "One, three, five: the chord's own notes", ["E0:q E0:e E3:e A2:q r:q", "E0:q E0:e E3:e A2:q r:q", "D0:q D0:e D4:e G2:q r:q", "D0:q D0:e D4:e G2:q r:q"]),
    L("i13", "Rest, Then Push", "Miss beats 2 and 3, and play just after them", ["E0:q r:e E0:e r:e E0:e E0:q", "E0:q r:e E0:e r:e E0:e E0:q", "D0:q r:e D0:e r:e D0:e D0:q", "E0:q r:e E0:e r:e E0:e E0:q"], [0, 1.5, 2.5]),
    L("i14", "Walk the Plank", "Climb up to the D, then back down", ["E0:q r:q A2:q r:q", "E0:q E3:q A2:q A4:q", "D0:q r:q A0:q r:q", "D0:q A0:q A2:q E2:q"]),
    L("i15", "Flick It Off", "Pull off: your finger plucks as it leaves", ["E0:h E3:e E0h:e r:q", "E0:h E3:e E0h:e E0:q", "D0:h D2:e D0h:e E2:q", "E0:w"]) ],
  Advanced: [
    L("a11", "The Gallop", "Long, short-short, like a horse", ["E0:e Ex:s E0:s E0:e Ex:s E0:s E0:q r:q", "E0:e Ex:s E0:s E0:e Ex:s E0:s E0:q r:q", "D0:e Dx:s D0:s D0:e Dx:s D0:s D0:q r:q", "D0:e Dx:s D0:s D0:e Dx:s D0:s D0:q r:q"], [0, 1, 2]),
    L("a12", "Anchor Note", "A low note, with a tune moving on top", ["E0:e A2:e E0:e D0:e E0:e D2:e E0:e D0:e", "E0:e A2:e E0:e D0:e E0:e D2:e E0:e D0:e", "D0:e D4:e D0:e G2:e D0:e G4:e D0:e G2:e", "D0:e D4:e D0:e G2:e D0:e G4:e D0:e G2:e"]),
    L("a13", "Over the Bar Line", "Every third quaver, over the bar line", ["E0:dq A2:dq E0:q", "r:e E0:dq A2:dq E0:e", "D0:dq A0:dq D0:e E0:e", "r:e E0:dq A2:dq E0:e"], [0, 1.5, 3]),
    L("a14", "Heave Ho", "Slide up into the high note", ["E0:q r:e A5:e A7s:q r:q", "E0:q r:e A5:e A7s:h", "D0:q r:e G6:e G7s:q r:q", "D0:q r:e G6:e G7s:q G4:q"]),
    L("a15", "Mind the Hole", "A fill with a gap in it. The silence counts", ["E0:q E3:e A0:e r:e A2:e D0:q", "D2:q D0:e A2:e r:e A0:e E3:q", "D0:q D4:e G2:e r:e G4:e D4:q", "E0:w"], [0, 1, 2.5]) ] }, DRUMS: {
  Intermediate: [
    G("di11", "Stomp the Deck", "Your right hand moves to the floor tom", [{ R: E("fl fl fl fl fl fl fl fl"), L: BACK, F: K13 }]),
    G("di12", "Between the Beats", "Two kicks land between the beats", [hat(E("k . . k . k . ."))]),
    G("di13", "Fat Snare", "A flam on every backbeat", [hat(E("k . . . k k . ."), E(". . snf . . . snf ."), E("hh hh . hh hh hh . hh"))]),
    G("di14", "Loose Hats", "One big open hat on every beat", [hat(E("k . . k k . . ."), 0, Q("hho hho hho hho"))]),
    G("di15", "Quick Way Down", "A semiquaver fill down the drums", [hat(), hat(), { say: { 2: "Fill" }, R: S("hh . hh . hh . hh . sn . sn . hi . . ."), L: S(". . . . sn . . . . sn . sn . hi . fl"), F: K13 }, END]) ],
  Advanced: [
    G("da11", "Galloping Foot", "Quick double kicks from one foot", [hat(S("k . . k k . . . k . . k k . . ."))]),
    G("da12", "Early Snare", "The second snare comes in early", [hat(E("k . . k . . k ."), E(". . sn . . sn . ."))]),
    G("da13", "Every Third Note", "Loud ones every three, over the bar line", [{ stick: 1, soft: 1, R: E("fl> . sn . sn . fl> ."), L: E(". sn . hi> . sn . sn"), F: K13 }, { stick: 1, soft: 1, R: E("sn . sn . fl> . sn ."), L: E(". hi> . sn . sn . hi>"), F: K13 }]),
    G("da14", "Crash Early", "Crash on the and of 4, a bit early", [hat(E("k . . k k . . k"), 0, E("hh hh hh hh hh hh . cr")), hat(E("k . k . k . . ."), 0, E(". hh hh hh hh hh hh hh"))]),
    G("da15", "With the Bass", "Take the bass rhythm round the drums", [hat(), { R: E("sn . hi . . . fl ."), L: E(". . . hi . fl . ."), F: Q("k . . .") }, { R: E("snf . hi . . . fl ."), L: E(". . . mi . fl . ."), F: Q("k . . .") }, END]) ] } };

/* ---------- 2 Pachelbel's Canon: two chords a bar. A gentle band ---------- */
const canon = { BASS: {
  Intermediate: [
    L("i21", "Open It Up", "Root, five, octave, and let it ring", ["E3:q D0:q D5:h", "E3:q D0:q D5:h", "A3:q D5:q G5:h", "A3:q D5:q G5:h"]),
    L("i22", "Heartbeat", "Long, short, long, short", ["A3:dq A3:e E3:dq E3:e", "A0:dq A0:e E0:dq E0:e", "E1:dq E1:e A3:dq A3:e", "E1:dq E1:e E3:dq E3:e"], [0, 1.5, 2, 3.5]),
    L("i23", "Happy or Sad", "The third makes it major or minor", ["A3:q D2:q E3:q A2:q", "A0:q A3:q E0:q E3:q", "E1:q A0:q A3:q D2:q", "E1:q A0:q E3:q A2:q"]),
    L("i24", "Drop in the Five", "One quaver in four is the fifth", ["A3:e A3:e E3:e A3:e E3:e E3:e D0:e E3:e", "A0:e A0:e D2:e A0:e E0:e E0:e A2:e E0:e", "E1:e E1:e A3:e E1:e A3:e A3:e E3:e A3:e", "E1:e E1:e A3:e E1:e E3:e E3:e D0:e E3:e"]),
    L("i25", "Hammer Steps", "Hammer up towards the next chord", ["D0:q D2:e D4h:e A0:q A2:e A4h:e", "A2:q A2:e A4h:e E2:q E2:e E4h:e", "E3:q E3:e E5h:e A0:q A2:e A4h:e", "D0:w"]) ],
  Advanced: [
    L("a21", "Slide and Sing", "Slide to the top of the shape", ["E3:q D0:q D3:e D5s:dq", "E3:q D0:q D3:e D5s:dq", "A3:q D5:q G3:e G5s:dq", "A3:q D5:q G3:e G5s:dq"]),
    L("a22", "Down the Staircase", "The bass falls one step at a time", ["A3:q G0:q A2:q G0:q", "A0:q D2:q E3:q D2:q", "E1:q A0:q E0:q A3:q", "E1:q A0:q E3:q A2:q"], 0, 1),
    L("a23", "Always Early", "Every chord lands half a beat early", ["A3:dq E3:e r:e D0:e E3:e A0:e", "r:e D2:e A0:e E0:e r:e D2:e E0:e E1:e", "r:e A0:e E1:e A3:e r:e D2:e A3:e E1:e", "r:e A0:e E1:e E3:e r:e D0:e E3:q"], 0, 1),
    L("a24", "Quick Threes", "3, 3, 2 inside two beats", ["A3:e r:s A3:s r:e E3:e E3:e r:s E3:s r:e D0:e", "A0:e r:s A0:s r:e D2:e E0:e r:s E0:s r:e A2:e", "E1:e r:s E1:s r:e A3:e A3:e r:s A3:s r:e E3:e", "E1:e r:s E1:s r:e A3:e E3:e r:s E3:s r:e D0:e"], [0, 1.5, 2, 3.5]),
    L("a25", "Little Runs", "Quick notes lead into the next chord", ["D0:dq A4:s A2:s A0:q r:e A0:e", "A2:dq A0:s E4:s E2:q r:e E2:e", "E3:q r:e E3:e A0:dq A2:s A4:s", "D0:w"]) ] }, DRUMS: {
  Intermediate: [
    G("semis", "Semiquavers", "Four even notes a beat", [{ stick: 1, R: S("sn . sn . sn . sn . sn . sn . sn . sn ."), L: S(". sn . sn . sn . sn . sn . sn . sn . sn"), F: K13 }]),
    G("semifill", "Semiquaver fill", "Quick notes to end the fill", [hat(0, 0, E("cr hh hh hh hh hh hh hh")), hat(), hat(), { say: { 3: "Fill" }, R: S("hh . hh . hh . hh . hh . hh . sn . sn ."), L: S(". . . . sn . . . . . . . . sn . sn"), F: K13 }]),
    G("ghosts", "Ghost notes", "Tiny snares you almost can't hear", [hat(E("k . . . k k . ."), S(". . . . sn . . sng . sng . . sn . . ."))]),
    G("cross", "Cross-stick", "Lay the stick across the rim", [hat(E("k . . k k . . k"), E("snx . . snx . . snx .")), hat(E("k . . k k . . k"), E(". . snx . snx . . ."))]),
    G("di25", "Whisper to Shout", "A roll that starts quiet and grows", [hat(), hat(), { stick: 1, soft: 1, say: { 0: "Getting louder" }, R: S("sng . sng . sng . sn . sn . sn . sn> . sn> ."), L: S(". sng . sng . sng . sn . sn . sn . sn> . sn>"), F: K13 }, END]) ],
  Advanced: [
    G("da21", "Ride in Threes", "The ride plays 3, 3, 2 over a steady rim", [{ R: S("rd . . rd . . rd . rd . . rd . . rd ."), L: Q(". snx . snx"), F: K13 }]),
    G("da22", "Paradiddle Groove", "Paradiddles between ride and snare", [{ stick: 1, R: S("rd . rd rd . rd . . rd . rd rd . rd . ."), L: S(". sng . . sn . sng sng . sng . . sn . sng sng"), F: S("k . . k . . . . k . . . . . . .") }]),
    G("da23", "Whispers", "Ghost notes on both sides of the loud snares", [hat(S("k . . k . . . . k . k . . . . ."), S(". . sng . sn . . sng . sng . . sn . . sng"))]),
    G("da24", "Breathing Hats", "Open and shut the hats on every and", [hat(S("k . . k . . k . k . . k . . k ."), 0, E("hh hho hh hho hh hho hh hho"))]),
    G("da25", "Drag It Down", "A drag on every drum, going down", [hat(), hat(S("k . . k . . . . k . k . . . . .")), { say: { 0: "Drags" }, R: Q("snd . mid ."), L: Q(". hid . fld"), F: K13 }, END]) ] } };

/* ---------- 3 Korobeiniki: A minor and E. A dance that keeps getting wilder ---------- */
const koro = { BASS: {
  Intermediate: [
    L("i31", "Skipping Octaves", "The high note jumps in between the beats", ["A0:q r:e G2:e A0:q r:e G2:e", "A0:q r:e G2:e A0:q r:e G2:e", "E0:q r:e D2:e E0:q r:e D2:e", "E0:q r:e D2:e E0:q r:e D2:e"], [0, 1, 2, 3]),
    L("i32", "Up the Ladder", "Climb the whole chord, then drop home", two("E0:q E4:e A2:e D2:q E0:q", "A0:q A3:e D2:e G2:q A0:q")),
    L("i33", "Hammer Dance", "Hammer up to the third", ["D0:q D2:e D3h:e D0:q r:q", "A3:q D0:e D2h:e A3:q r:q", "E0:q E2:e E4h:e E0:q r:q", "A0:q A2:e A3h:e A0:q r:q"]),
    L("sneaky", "Sneaky Step", "Step into the next root", ["E0:q E0:q E0:q E4:q", "A0:q A0:q A0:q E1:q", "E0:q E0:q E0:q E4:q", "A0:q A0:q A0:q A4:q"], [0, 2, 3]),
    L("mirror", "Mirror Ball", "Octaves in quavers", ["A5:e G7:e A5:e G7:e A5:e G7:e A5:e G7:e", "A3:e G5:e A3:e G5:e A3:e G5:e A3:e G5:e", "E0:e D2:e E0:e D2:e E0:e D2:e E0:e D2:e", "A0:w"], [0, 1, 2, 3]) ],
  Advanced: [
    L("a31", "Muted Engine", "Dead notes drive the octaves along", ["A0:e Ax:s Ax:s G2:e Ax:e A0:e Ax:s Ax:s G2:e Ax:e", "A0:e Ax:s Ax:s G2:e Ax:e A0:e Ax:s Ax:s G2:e Ax:e", "E0:e Ex:s Ex:s D2:e Ex:e E0:e Ex:s Ex:s D2:e Ex:e", "E0:e Ex:s Ex:s D2:e Ex:e E0:e Ex:s Ex:s D2:e Ex:e"], [0, 1, 2, 3]),
    L("a32", "The Spicy Gap", "F to G sharp gives it the folk sound", two("E0:e E1:e E4:e A0:e A2:q r:q", "A0:e A2:e A3:e D0:e D2:q r:q")),
    L("a33", "Threes in Fours", "A three-note shape that keeps moving", ["D0:e D3:e G2:e D0:e D3:e G2:e D0:e D3:e", "A3:e D2:e G0:e A3:e D2:e G0:e A3:e D2:e", "E0:e E4:e A2:e E0:e E4:e A2:e E0:e E4:e", "A0:e A3:e D2:e A0:e A3:e D2:e A0:e E4:e"], [0, 1.5, 3]),
    L("a34", "Slide on the Move", "Slide into the third without stopping", two("E0:q E3:e E4s:e A2:q r:q", "A0:q A2:e A3s:e D2:q r:q")),
    L("a35", "No Gaps", "One long run with nowhere to hide", ["D0:e D0:e D3:e D2:e D0:e A3:e A2:e A0:e", "A3:e A3:e D2:e D0:e A3:e A0:e E3:e E0:e", "E0:e E2:e E4:e A0:e A2:q E4:q", "A0:w"]) ] }, DRUMS: {
  Intermediate: [
    G("doubles", "Double strokes", "Two taps from each hand", [{ stick: 1, say: { 0: "Double strokes" }, R: S("sn sn2 . . sn sn2 . . sn sn2 . . sn sn2 . ."), L: S(". . sn sn2 . . sn sn2 . . sn sn2 . . sn sn2"), F: K13 }]),
    G("paradiddle", "Paradiddle", "Right left right right, then swap", [{ stick: 1, soft: 1, say: { 0: "Paradiddle" }, R: S("sn> . sn sn . sn . . sn> . sn sn . sn . ."), L: S(". sn . . sn> . sn sn . sn . . sn> . sn sn"), F: K13 }]),
    G("parakit", "Paradiddle around the kit", "Move the loud notes to the toms", [{ stick: 1, soft: 1, say: { 0: "Accents on the toms" }, R: S("fl> . sn sn . sn . . fl> . sn sn . sn . ."), L: S(". sn . . hi> . sn sn . sn . . hi> . sn sn"), F: K13 }]),
    G("offbeat", "Off-beats", "Open hats between the beats", [hat(K4, 0, E(". hho . hho . hho . hho"))]),
    G("di35", "Flams Going Down", "A flam on every drum", [hat(K4), hat(K4), { say: { 0: "Flams" }, R: Q("snf . mif ."), L: Q(". hif . flf"), F: K13 }, END]) ],
  Advanced: [
    G("da31", "Disco Hands", "Two hands on the hats, opening on every and", [{ stick: 1, R: S("hh . hho . sn . hho . hh . hho . sn . hho ."), L: S(". hh . hh . hh . hh . hh . hh . hh . hh"), F: K4 }]),
    G("da32", "Sixes", "A six-note sticking inside four beats", [{ stick: 1, R: S("rd . rd rd . . rd . rd rd . . rd . rd ."), L: S(". sn . . sng sng . sn . . sng sng . sn . sn"), F: K13 }]),
    G("da33", "Crash in Threes", "Crash every three quavers", [hat(E("k . . k . . k ."), 0, E("cr hh hh cr hh hh cr hh"))]),
    G("da34", "Ghost Dance", "Quiet snares squeezed in after the hats", [hat(S("k . k . . . k . . . k . . . . ."), S(". sng . . sn . . sng . sng . . sn . . sng"))]),
    G("da35", "Hands, Hands, Foot, Foot", "The kick finishes every beat of the fill", [hat(K4), hat(K4), { stick: 1, say: { 0: "Fill" }, R: S("sn . . . hi . . . mi . . . fl . . ."), L: S(". sn . . . hi . . . mi . . . fl . ."), F: S("k . k k . . k k . . k k . . k k") }, END]) ] } };

/* ---------- 4 Twelve-Bar Walk: a shuffle in A. Everything swings: beats split in three ---------- */
const SHF = "hh . hh hh . hh hh . hh hh . hh", SHR = "rd . rd rd . rd rd . rd rd . rd", JAZZ = "rd . . rd . rd rd . . rd . rd", TEX = { soft: 0, R: T(SHR), L: T("sng . sng sn> . sng sng . sng sn> . sng"), F: K4 }, B24 = Q(". sn . sn"), STOP = { R: T("cr . . . . . . . . sn . ."), L: T(". . . . . . . . sn . . ."), F: T("k . . . . . . . k k . .") };
const blues = { BASS: {
  Intermediate: [
    L("walk", "Up the Chord", "Walk up the chord and back down", two("A0:q A4:q D2:q D4:q", "D5:q D4:q D2:q A4:q"), 0, 1),
    L("i42", "The Box", "Four notes in a square on the neck", two("A0:q G2:q G0:q D2:q", "A0:q G2:q G0:l D2:t r:q")),
    L("i43", "One Fret at a Time", "Creep up to the next chord", ["D0:q D2:q D3:q D4:q", "D0:q D4:q G2:q A1:q", "A0:q A2:q A3:q A4:q", "A0:q A4:q A0:q E1:q"]),
    L("i44", "Stop!", "One hit, then silence. Count through it", ["E0:q r:q r:l E0:t E0:q", "D0:q r:q r:l D0:t D0:q", "A0:q r:q r:l A0:t A0:q", "E0:q E4:q A2:q E4:q"], [0, 8 / 3]),
    L("i45", "The Way Home", "Fall one step at a time to the last chord", ["E0:l E0:t E4:q A2:l A2:t A4:q", "D0:l D0:t D4:q G2:q A1:q", "A0:q G0:q D4:q D3:q", "D2:q E0:q A0:h"]) ],
  Advanced: [
    L("a41", "Skip Notes", "A muted skip between the walking notes", ["A0:l Ax:t A4:l Dx:t D2:l Dx:t D4:q", "D5:l Dx:t D4:l Dx:t D2:l Dx:t A4:q", "A0:l Ax:t A4:l Dx:t D2:l Dx:t D4:q", "D5:l Dx:t D4:l Dx:t D2:l Dx:t A4:q"], 0, 1),
    L("a42", "The Long Walk", "One line, four bars long, up and back", ["A0:q A4:q D2:q D4:q", "D5:q G2:q D5:q G4:q", "G6:q G4:q D7:q D4:q", "D2:q D4:q D2:q A4:q"], 0, 1),
    L("a43", "Surround It", "One fret below, one fret above, then land", ["D0:q D4:q G2:q A4:l D1:t", "D0:q D4:q G2:q E4:l A1:t", "A0:q A4:q D2:q E4:l A1:t", "A0:q A4:q D2:q D1:l E1:t"]),
    L("a44", "Falling Threes", "Three notes in one beat, with a pull-off", ["E0:q r:q D2:t E0:t D2:t E0:q", "D0:q r:q G7:t D0:t G7:t D0:q", "A0:q r:q G2:t A0:t G2:t A0:q", "E0:q r:q D2:t E0:t D2:t E4:q"]),
    L("a45", "Climb to the End", "Triplets climb to the last chord", ["E0:l Ex:t E4:l Ax:t A2:q A4:q", "D0:l Dx:t D4:q G2:q A1:q", "A0:q A4:q D0:t D0:t D0:t D1:t D1:t D1:t", "D2:q E0:q A0:h"]) ] }, DRUMS: {
  Intermediate: [
    G("shuffle", "Shuffle", "A long-short bounce on the ride", [{ R: T(SHR), L: B24, F: K13 }]),
    G("di42", "Jazz Ride", "The ride pattern every jazz drummer plays", [{ R: T(JAZZ), L: Q(". . . snx"), F: K4 }]),
    G("di43", "Slow Dance Threes", "Three ride notes in every beat", [{ R: T("rd rd rd rd rd rd rd rd rd rd rd rd"), L: B24, F: T("k . . . . k k . . . . .") }]),
    G("di44", "Stop!", "Hit, leave it empty, come back together", [STOP, STOP, STOP, { R: T("hh . hh hh . hh hh . hh hh . ."), L: B24, F: K13 }]),
    G("di45", "Triplet Finish", "Three notes a beat, then hits with the band", [{ R: T(SHR), L: B24, F: K13 }, { R: T(SHR), L: B24, F: K13 }, { say: { 2: "Fill" }, R: T("rd . rd rd . rd sn . sn . fl ."), L: T(". . . sn . . . sn . hi . fl"), F: K13 }, HITS]) ],
  Advanced: [
    G("da41", "Double Shuffle", "Both hands shuffle, with 2 and 4 loud", [TEX]),
    G("da42", "Talking Back", "The ride stays, your left hand chats", [{ R: T(JAZZ), L: T(". . . . . sn . . . . . ."), F: T("k . . . . . . . k . . .") }, { R: T(JAZZ), L: T(". . sn . . . . . . . . sn"), F: T("k . . . . . k . . . . .") }]),
    G("da43", "Half-Time Shuffle", "Ghost notes hide in the middle of every beat", [{ R: T(SHF), L: T(". sng . . sng . sn sng . . sng ."), F: T("k . . . . k . . . . . k") }]),
    G("moeller", "Moeller accents", "A whip on every beat", [{ stroke: 1, soft: 1, R: T("rdm rd rd rdm rd rd rdm rd rd rdm rd rd"), L: B24, F: K13 }]),
    G("da45", "Hand, Hand, Foot", "Two hands and a kick share every triplet", [TEX, TEX, { stick: 1, say: { 0: "Fill" }, R: T("sn . . hi . . mi . . fl . ."), L: T(". sn . . hi . . mi . . fl ."), F: T("k . k . . k . . k . . k") }, HITS]) ] } };

/* ---------- 5 Rubber Band: funk in E minor. The gaps are the groove ---------- */
const FK = S("k . . . . . . k . . k . . . . ."), BARK = { R: S("hh . hh . hh . hh hho . . hh . hh . hh ."), L: S(". . . . sn . . . . sng . . sn . . ."), F: FK }, GH2 = hat(S("k . k . . . . . . . k . . . . ."), S(". . . . sn . . sng . sng . . sn . . ."));
const GHA = hat(S("k . k . . . k . . . k . . k . ."), S(". sng . . sn . . sng . sng . sng sn . . sng"));
const funk = { BASS: {
  Intermediate: [
    L("i51", "Click Click", "Two muted clicks after the big note", two("E0:e Ex:s Ex:s r:q r:e E0:e E3:e A0:e", "E0:e Ex:s Ex:s r:q r:q D0:e D2:e"), [0, 2.5]),
    L("rubber", "Between the Beats", "Play off the beat, then pop the octave", two("E0:q r:e E0:e r:e D0:e D2:q", "E0:q r:e E0:e r:e D2:e D0:e A2:e"), [0, 1.5, 2.5]),
    L("i53", "Slide and Answer", "Slide up high, then answer it down low", ["A0:q r:q D5:e D7s:q r:e", "A0:q r:q G0:e G2:e D2:q", "A0:q r:q D5:e D7s:q r:e", "E0:q D2:e D0:e A2:q E3:q"]),
    L("quick", "Quick Feet", "Four notes in a beat", two("E0:s E0:s E0:e E0:q E0:e E3:e A0:q", "E0:s E0:s E0:e E0:q r:q D0:e D2:e"), [0, .5, 2]),
    L("i55", "Two Bars, One Fill", "Groove twice, then fall all the way down", ["E0:q r:e E3:e A0:q r:q", "E0:q r:e E3:e A0:e A2h:e r:q", "D2:e D0h:e A2:e A0:e E3:q E0:q", "E0:w"], [0, 1.5]) ],
  Advanced: [
    L("a51", "Pop the Top", "Pop the high note, with dead notes round it", two("E0:e Ex:s D2:s r:e Ex:e r:e E0:e E3:e A0:e", "E0:e Ex:s D2:s r:e Ex:e r:q D0:e D2:e"), [0, 2.5]),
    L("a52", "One Semiquaver Early", "Start the run a tiny bit before the beat", two("E0:e r:s E3:s A0:s r:s A2:e r:e D0:e D2:q", "E0:e r:s E3:s A0:s r:s A2:e r:q D0:e A2:e"), [0, .75, 2.5]),
    L("a53", "Three in a Row", "Three frets in a row, climbing into place", ["A0:e r:s A0:s r:q r:e G0:s G1:s G2:q", "A0:e r:s A0:s r:q r:e D2:e G0:e D2:e", "A0:e r:s A0:s r:q r:e G0:s G1:s G2:q", "E0:q D2:s D0:s A2:e r:e A0:e E3:q"], [0, .75, 2.5]),
    L("a54", "Leave the One", "Beat 1 belongs to the drummer", two("r:e E0:e r:s E0:s r:e E3:e A0:e r:q", "r:e E0:e r:s E0:s r:e r:e D0:e D2:q")),
    L("a55", "Say It Twice", "Say it, flip it, then let go", ["E0:e r:s E3:s A0:e A2:e r:h", "D2:e r:s D0:s A2:e A0:e r:h", "E0:e E3:e A0:e A2:e D0:q A2:e E3:e", "E0:w"], [0, .75, 1.5]) ] }, DRUMS: {
  Intermediate: [
    G("rim", "Rimshot and bell", "Hit rim and head together", [{ R: E("rd rdb rd rdb rd rdb rd rdb"), L: Q(". sn! . sn!"), F: K4 }]),
    G("di52", "Two Whispers", "Two ghost notes between the loud snares", [GH2]),
    G("di53", "One at a Time", "Only one drum at a time, never two together", [{ R: S(". . hh . . . . . hh . . . . . hh ."), L: S(". . . . sn . . sng . . . . sn . . ."), F: S("k . . k . . k . . . k . . . . .") }]),
    G("down", "Down the kit", "Four on every drum, going down", [hat(0, 0, E("cr hh hh hh hh hh hh hh")), { stick: 1, say: { 0: "Fill" }, R: S("sn . sn . hi . hi . mi . mi . fl . fl ."), L: S(". sn . sn . hi . hi . mi . mi . fl . fl"), F: K4 }]),
    G("di55", "Pairs and Gaps", "Two notes, a gap, two notes", [GH2, GH2, { say: { 2: "Fill" }, R: S("hh . hh . hh . hh . sn . . hi . . fl ."), L: S(". . . . sn . . . . sn . . hi . . fl"), F: K13 }, END]) ],
  Advanced: [
    G("da51", "Hat Bark", "A quick open hat, right on the kick", [BARK]),
    G("da52", "Ghost Town", "Ghost notes all round the loud ones", [GHA]),
    G("da53", "The Weave", "A new hand or foot fills every gap", [{ R: S(". hh . . . hh . hh . . hh . . hh . ."), L: S(". . sng . sn . . . sng . . . sn . . sng"), F: S("k . . k . . . . . k . . . . k .") }]),
    G("da54", "Slip and Snap", "The backbeat slips, then snaps back", [hat(S("k . . . . . . . k . k . . . . .")), hat(S("k . k . . . . . k . k . . . . ."), E(". . . sn . . . sn"))]),
    G("da55", "Flam Everything", "Four quick notes, then a flam on every drum", [BARK, GHA, { stick: 1, say: { 0: "Fill" }, R: S("sn . sn . snf . . . hif . . . flf . . ."), L: S(". sn . sn . . hif . . . mif . . . flf ."), F: K13 }, END]) ] } };

const A = root.SongLevels; A.SONGS = [{ BASS: A.BASS, DRUMS: A.DRUMS }, sailor, canon, koro, blues, funk];
// full speed for practising each drum part: the gig plays at 80% of it, as in the bass game
[null, 116, 88, 90, 108, 88].forEach((b, i) => { if(b) for(const l in A.SONGS[i].DRUMS) A.SONGS[i].DRUMS[l].forEach(g => { g.bpm = b; }); });
})(typeof window !== "undefined" ? window : globalThis);

/* ---------- what each set is called: [bass, drums] ---------- */
(function(root){
root.SongLevels.WORDS = { Intermediate: [
  [["Street parade", "Threes, steps and a hammer-on"], ["Street parade", "Kicks in threes, loud toms"]],
  [["On deck", "Octaves, chord notes and pull-offs"], ["On deck", "Flams, open hats, new kicks"]],
  [["Opening up", "Big shapes and chord notes"], ["Quick and quiet", "Semiquavers and ghost notes"]],
  [["Dance lines", "Octaves and leading notes"], ["Rudiments on the kit", "Doubles, paradiddles and flams"]],
  [["Walking blues", "Walk, stop and turn around"], ["Shuffle and swing", "Three notes hide in every beat"]],
  [["Fills and funk", "Off-beats, dead notes and slides"], ["Getting funky", "Rimshots, ghosts and gaps"]] ], Advanced: [
  [["Bourbon Street", "Dead notes, slides, landing early"], ["Bourbon Street", "The clave, rolls and the Big Four"]],
  [["Full sail", "Gallops, slides and gaps"], ["Full sail", "Fast feet and loud threes"]],
  [["Grand hall", "Slides, runs and early notes"], ["Grand hall", "Breathing hats, drags and threes"]],
  [["Wild dance", "Dead notes, threes and long runs"], ["Wild dance", "Disco hands, sixes and ghosts"]],
  [["Late set", "Skips, triplets and long walks"], ["Late set", "Ghosted shuffles, a busy left hand"]],
  [["Deep funk", "Pops, pushes and no beat 1"], ["Deep funk", "Barks, ghosts and a late backbeat"]] ] };
// the 12 sets above Beginner, in order. k = 0 bass, 1 drums
root.SongLevels.sets = (k, make) => ["Intermediate", "Advanced"].flatMap(n => root.SongLevels.SONGS.map((s, i) => make({ name: root.SongLevels.WORDS[n][i][k][0], idea: root.SongLevels.WORDS[n][i][k][1] }, s[k ? "DRUMS" : "BASS"][n], i)));
})(typeof window !== "undefined" ? window : globalThis);
