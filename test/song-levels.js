/* Every gig song at Intermediate and Advanced, for Bass Along and Drum Along (28 Dec 2026). Beginner is in bass-along-data.js and drum-along-data.js,
   and both of those read this file, so load it before them. Set number = song + 6 for Intermediate, + 12 for Advanced.
   Harder means a new rhythm or technique, never just more notes (Dave). One new idea a part. Every level shares the song's chords, speed and five parts,
   so a class can play one song at mixed levels: each bass part has every new chord's root on its beat or half a beat early, and each drummer's kick is on beat 1.
   On 28 Dec 2026 Dave asked for Beginner to be truly beginner: walking, leading notes, octaves in quavers, semiquavers, ghost notes, paradiddles and
   the shuffle came up from there to here.
   Bass tab marks, after the fret: h = hammer on, or pull off if the fret is lower   s = slide   x = dead note (heard and shown, not marked)
   A bass part: id, name, the one new idea, four bars, the band's kick, rung (starts some bars off the root, on purpose),
   tune (the bass has the song's own tune, so the roots are left to the others). Drums as in drum-along-data.js */
(function(root){
"use strict";
root.SongLevels = { NAMES: ["Beginner", "Intermediate", "Advanced"] };
})(typeof window !== "undefined" ? window : globalThis);

(function(root){
"use strict";
const H8 = [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], SW = [0, 2 / 3, 1, 5 / 3, 2, 8 / 3, 3, 11 / 3];
const L = (id, name, idea, bars, k, rung) => ({ id, name, idea, bars, rung, drums: { k: k || [0, 2], s: [1, 3], h: id[1] === "4" || id === "walk" ? SW : H8 } }), two = (a, b) => [a, b, a, b];
const Q = s => [1, s], E = s => [2, s], T = s => [3, s], S = s => [4, s], X8 = "hh hh hh hh hh hh hh hh", BACK = E(". . sn . . . sn ."), K13 = Q("k . k ."), K4 = Q("k k k k");
const G = (id, name, idea, bars) => ({ id, name, idea, bpm: 100, bars }), hat = (F, L, R) => ({ R: R || E(X8), L: L || BACK, F: F || K13 });
const END = { R: Q("cr . . ."), L: Q(". . . ."), F: Q("k . . .") }, HITS = { R: Q("sn sn cr ."), L: Q(". . . ."), F: Q("k k k .") };

/* ---------- 0 Red Dirt Thunder: riff rock in E minor. A guitar band with the amps up ---------- */
const DEAD = (a, n) => `${a}0:e ${a}x:s ${a}0:s`, GAL = a => `${DEAD(a)} ${DEAD(a)} ${a}0:q r:q`, RIFF = ["D2:e D2:e r:e D0:e D2:q r:q", "D2:e D2:e r:e D0:e D2:e G0:e G2:q"], KR = [0, .5, 1.5, 2];
const road = { BASS: {
  Intermediate: [
    L("r11", "Riff and a Gap", "A riff. The gap is part of it", [...RIFF, ...RIFF], KR),
    L("r12", "Slip Into It", "The last quaver is one fret below home", ["E0:e E0:e E0:e E0:e E0:e E0:e E0:e A4:e", "D0:e D0:e D0:e D0:e D0:e D0:e D0:e E4:e", "A0:e A0:e A0:e A0:e A0:e A0:e A0:e A4:e", "D0:e D0:e D0:e D0:e D0:e D0:e D0:e E2:e"]),
    L("r13", "Spell the Chord", "One, three, five: the chord's own notes", ["E3:q E3:e A2:e D0:q r:q", "A0:q A0:e A3:e D2:q r:q", "D0:q D0:e D4:e G2:q r:q", "A0:q A0:e A3:e D2:q r:q"]),
    L("r14", "Push!", "Change chord half a beat early", ["E0:q E0:q E0:q E0:e E3:e", "r:e E3:e E3:q E3:q E3:e D0:e", "r:e D0:e D0:q D0:q D0:e E0:e", "r:e E0:e E0:q E0:h"], [0, 2, 3.5]),
    L("r15", "Thunder", "The riff, then climb by frets to the end", [...RIFF, "A0:q A2:q D0:q D1:q", "D2:w"], KR) ],
  Advanced: [
    L("r21", "The Gallop", "Long, short-short, like a horse", [GAL("E"), GAL("E").replace("E0:q r:q", "D0:e D2:e r:q"), GAL("E"), GAL("E").replace("E0:q r:q", "D0:e D2:e r:q")], [0, 1, 2]),
    L("r22", "Anchor Note", "A low note, with a tune moving on top", ["E0:e A2:e E0:e D0:e E0:e D2:e E0:e A2:e", "D0:e D4:e D0:e G2:e D0:e G4:e D0:e D4:e", "A0:e D2:e A0:e G0:e A0:e G2:e A0:e G0:e", "D0:e D4:e D0:e G2:e D0:e G4:e D0:e G2:e"]),
    L("r23", "Slide to the Top", "Slide up two frets, into the high note", ["E3:q r:e D3:e D5s:q r:q", "A0:q r:e D5:e D7s:q r:q", "D0:q r:e G5:e G7s:q r:q", "A0:q r:e D5:e D7s:q r:q"]),
    L("r24", "Iron Engine", "Dead notes between the low and the high", ["E0:e Ex:s E0:s D2:e Ex:e E0:e Ex:s E0:s D2:e Ex:e", "E3:e Ex:s E3:s D5:e Dx:e E3:e Ex:s E3:s D5:e Dx:e", "D0:e Dx:s D0:s G7:e Gx:e D0:e Dx:s D0:s G7:e Gx:e", "E0:e Ex:s E0:s D2:e Ex:e E0:e Ex:s E0:s D2:e Ex:e"]),
    L("r25", "Flick It Off", "Pull off: your finger plucks as it leaves", [GAL("E"), "E0:q D2:e D0h:e A2:e A0h:e E3:e E0h:e", "A0:e A0:e A2:e A3:e D0:e D0:e D1:e D1:e", "D2:w"], [0, 1, 2]) ] }, DRUMS: {
  Intermediate: [
    G("dr11", "Kick the Riff", "Your foot copies the bass riff", [hat(E("k k . k k . . ."))]),
    G("dr12", "Between the Beats", "Two kicks land between the beats", [hat(E("k . . k . k . ."))]),
    G("dr13", "Loose Hats", "One big open hat on every beat", [hat(E("k . . k k . . ."), 0, Q("hho hho hho hho"))]),
    G("dr14", "Push!", "Crash on the and of 4, a bit early", [hat(E("k . . . k . . k"), 0, E("hh hh hh hh hh hh . cr")), hat(E("k . . . k . . k"), 0, E(". hh hh hh hh hh . cr"))]),
    G("dr15", "Quick Way Down", "A semiquaver fill down the drums", [hat(E("k k . k k . . .")), hat(E("k k . k k . . .")), { say: { 2: "Fill" }, R: S("hh . hh . hh . hh . sn . sn . hi . . ."), L: S(". . . . sn . . . . sn . sn . hi . fl"), F: K13 }, END]) ],
  Advanced: [
    G("dr21", "Galloping Foot", "Quick double kicks from one foot", [hat(S("k . . k k . . . k . . k k . . ."))]),
    G("dr22", "Early Snare", "The second snare comes in early", [hat(E("k . . k . . k ."), E(". . sn . . sn . ."))]),
    G("dr23", "Every Third Note", "Loud ones every three, over the bar line", [{ stick: 1, soft: 1, R: E("fl> . sn . sn . fl> ."), L: E(". sn . hi> . sn . sn"), F: K13 }, { stick: 1, soft: 1, R: E("sn . sn . fl> . sn ."), L: E(". hi> . sn . sn . hi>"), F: K13 }]),
    G("dr24", "Ghosts in the Thunder", "Quiet snares hiding round the loud ones", [hat(S("k . . k . . . . k . k . . . . ."), S(". . sng . sn . . sng . sng . . sn . . sng"))]),
    G("dr25", "With the Band", "Take the band's rhythm round the drums", [hat(E("k k . k k . . .")), { R: E("sn . hi . . . fl ."), L: E(". . . hi . fl . ."), F: Q("k . . .") }, { R: E("snf . hi . . . fl ."), L: E(". . . mi . fl . ."), F: Q("k . . .") }, END]) ] } };

/* ---------- 1 In the Hall of the Mountain King: E minor, and a creep down by frets. Quiet, then louder and louder ---------- */
const LOW = { R: E("fl fl fl fl fl fl fl fl"), L: BACK, F: K13 }, TUNE1 = { stick: 1, R: E("sn . sn . sn . sn ."), L: E(". sn . sn . sn . ."), F: K4 }, TUNE2 = { stick: 1, R: E("sn . sn . fl . fl ."), L: E(". sn . . . fl . ."), F: K4 }, SLAM = { R: Q("cr . cr ."), L: Q(". . . ."), F: K13 };
const climb = { stick: 1, soft: 1, R: S("fl> . sn . mi> . sn . hi> . sn . sn> . sn ."), L: S(". sn . sn . sn . sn . sn . sn . sn . sn"), F: K4 }, dark = { stick: 1, soft: 1, R: S("sng . sng . sn> . sng . sng . sng . sn> . sng ."), L: S(". sng . sng . sng . sng . sng . sng . sng . sng"), F: K13 };
const tune = (id, name, idea, bars) => Object.assign(L(id, name, idea, bars, [0, 1, 2, 3], 1), { tune: 1 });
const king = { BASS: {
  Intermediate: [
    L("k11", "Long Shadows", "Root, then the five, with silence between", ["E0:q r:q A2:q r:q", "E0:q r:q A2:q r:q", "E0:q r:q A2:q r:q", "D0:q r:q G2:q r:q"]),
    L("k12", "Jumping Shadows", "The high note jumps in between the beats", ["E0:q r:e D2:e E0:q r:e D2:e", "E2:q r:e D4:e E1:q r:e D3:e", "E0:q r:e D2:e E0:q r:e D2:e", "E3:q r:e D5:e E3:q r:e D5:e"]),
    L("k13", "Up the Mountain", "Quavers, then one step to the next chord", ["A2:e A2:e A2:e A2:e A2:e A2:e A2:e A3:e", "A4:e A4:e A4:e A4:e A3:e A3:e A3:e A3:e", "A2:e A2:e A2:e A2:e A2:e A2:e A2:e A4:e", "D0:e D0:e D0:e D0:e D0:e D0:e D0:e E3:e"], [0, 1, 2, 3]),
    tune("k14", "The King's Tune", "Now the bass plays the tune", ["E0:e E2:e E3:e A0:e A2:e E3:e A2:q", "A1:e E2:e A1:q A0:e E1:e A0:q", "E0:e E2:e E3:e A0:e A2:e E3:e A2:e D2:e", "D0:e A2:e E3:e A2:e D0:h"]),
    L("k15", "Run and Hide", "The tune, then stop dead with the band", ["E0:e E2:e E3:e A0:e A2:e E3:e A2:q", "E0:q r:q E0:q r:q", "E0:e E2:e E3:e A0:e A2:e E3:e A2:e D2:e", "E0:q r:q E0:h"]) ],
  Advanced: [
    L("k21", "Ghost Steps", "Dead notes: a click with no pitch", ["E0:q Ex:e A2:q Ex:e E0:q", "E0:q Ex:e A2:q Ex:e E0:q", "E0:q Ex:e A2:q Ex:e E0:q", "D0:q Dx:e G2:q Dx:e D0:q"]),
    L("k22", "Surround It", "One fret below, one fret above, then land", ["E0:q r:q E0:q E1:e E3:e", "E2:q r:e E0:e E1:q r:e E1:e", "E0:q r:q E0:q E2:e E4:e", "E3:q r:q E3:q A1:e A3:e"]),
    L("k23", "The Chase", "Quick, quick, long, like running feet", ["A2:s A2:s A2:e A2:q A2:s A2:s A2:e A2:q", "A4:s A4:s A4:e A4:q A3:s A3:s A3:e A3:q", "A2:s A2:s A2:e A2:q A2:s A2:s A2:e A2:q", "D0:s D0:s D0:e D0:q D0:s D0:s D0:e D0:q"], [0, 1, 2, 3]),
    tune("k24", "On the Peak", "The tune again, high up the neck", ["D2:e D4:e D5:e G2:e G4:e D5:e G4:q", "G3:e D4:e G3:q G2:e D3:e G2:q", "D2:e D4:e D5:e G2:e G4:e D5:e G4:e D2:e", "G7:e G4:e D5:e G4:e G7:h"]),
    L("k25", "The Way Out", "A stop, then a quick fall down the strings", ["E0:s E0:s E0:e r:q E0:s E0:s E0:e r:q", "E0:q r:q D2:s D0:s A2:e E3:q", "E0:s E0:s E0:e r:q E0:s E0:s E0:e r:q", "E0:q r:q E0:h"]) ] }, DRUMS: {
  Intermediate: [
    G("dk11", "Tiptoe", "Keep it quiet: rim, not drum", [{ R: Q("hh hh hh hh"), L: Q(". snx . snx"), F: K13 }]),
    G("dk12", "Low Rumble", "Your hat hand moves to the floor tom", [LOW]),
    G("dk13", "Up the Mountain", "A snare on every beat, over the rumble", [{ R: LOW.R, L: Q("sn sn sn sn"), F: K13 }]),
    G("dk14", "The King's Tune", "Play the rhythm of the tune", [TUNE1, TUNE2]),
    G("dk15", "Hit and Hide", "Count the silence between the hits", [TUNE1, SLAM, TUNE1, SLAM]) ],
  Advanced: [
    G("dk21", "Whispers", "Quick quiet notes, loud on 2 and 4", [dark]),
    G("dk22", "Giant Steps", "A flam on every backbeat, over the toms", [{ R: E("fl fl . fl fl fl . fl"), L: E(". . snf . . . snf ."), F: E("k . . k k . . k") }]),
    G("dk23", "Climb the Toms", "The loud notes climb, drum by drum", [climb]),
    G("dk24", "The Chase", "Snare between every beat, foot on it", [{ R: Q("rd rd rd rd"), L: E(". sn . sn . sn . sn"), F: K4 }, { R: E("rd . rd . rd . rd rd"), L: E(". sn . sn . sn . sn"), F: E("k . k . k k k .") }]),
    G("dk25", "Hands, Hands, Foot, Foot", "The kick finishes every beat of the fill", [climb, SLAM, { stick: 1, say: { 0: "Fill" }, R: S("sn . . . hi . . . mi . . . fl . . ."), L: S(". sn . . . hi . . . mi . . . fl . ."), F: S("k . k k . . k k . . k k . . k k") }, END]) ] } };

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

const A = root.SongLevels; A.SONGS = [road, king, canon, koro, blues, funk];
// full speed for practising each drum part: the gig plays at 80% of it, as in the bass game
[116, 112, 88, 90, 108, 88].forEach((b, i) => { if(b) for(const l in A.SONGS[i].DRUMS) A.SONGS[i].DRUMS[l].forEach(g => { g.bpm = { dk23: 92, dk25: 92 }[g.id] || b; }); });
})(typeof window !== "undefined" ? window : globalThis);

/* ---------- what each set is called: [bass, drums] ---------- */
(function(root){
root.SongLevels.WORDS = { Intermediate: [
  [["Riff rock", "Riffs, pushes and chord notes"], ["Riff rock", "Kick the riff, crash early"]],
  [["The King's tune", "Shadows, steps, then the tune itself"], ["The King's tune", "Rims, rumbles and hits"]],
  [["Opening up", "Big shapes and chord notes"], ["Quick and quiet", "Semiquavers and ghost notes"]],
  [["Dance lines", "Octaves and leading notes"], ["Rudiments on the kit", "Doubles, paradiddles and flams"]],
  [["Walking blues", "Walk, stop and turn around"], ["Shuffle and swing", "Three notes hide in every beat"]],
  [["Fills and funk", "Off-beats, dead notes and slides"], ["Getting funky", "Rimshots, ghosts and gaps"]] ], Advanced: [
  [["Full thunder", "Gallops, slides and pull-offs"], ["Full thunder", "Fast feet, ghosts and loud threes"]],
  [["The great escape", "Dead notes, and the tune up high"], ["The great escape", "Whispers, flams and climbing toms"]],
  [["Grand hall", "Slides, runs and early notes"], ["Grand hall", "Breathing hats, drags and threes"]],
  [["Wild dance", "Dead notes, threes and long runs"], ["Wild dance", "Disco hands, sixes and ghosts"]],
  [["Late set", "Skips, triplets and long walks"], ["Late set", "Ghosted shuffles, a busy left hand"]],
  [["Deep funk", "Pops, pushes and no beat 1"], ["Deep funk", "Barks, ghosts and a late backbeat"]] ] };
// the 12 sets above Beginner, in order. k = 0 bass, 1 drums
root.SongLevels.sets = (k, make) => ["Intermediate", "Advanced"].flatMap(n => root.SongLevels.SONGS.map((s, i) => make({ name: root.SongLevels.WORDS[n][i][k][0], idea: root.SongLevels.WORDS[n][i][k][1] }, s[k ? "DRUMS" : "BASS"][n], i)));
})(typeof window !== "undefined" ? window : globalThis);
