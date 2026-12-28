/* Piano Along (28 Dec 2026): the piano parts and how they become a round. The songs, chords, drums, bass and gig speeds are Bass Along's own
   (bass-along-data.js, song-levels.js), in the same keys, so a class can play the same gig together. Load it after those two.
   Checked by: node tools/check-piano-along.js

   The path (projects/piano-along/README.md): the student plays the tune, not pumped chords, and it follows FMA's Beginner Keyboard guide.
     Beginner      one key at a time. One new skill a song: two keys, five fingers and a black key, left hand takes turns, the hand moves, quavers, the whole tune
     Intermediate  hands together (the left holds or keeps a slow beat), then two keys at once
     Advanced      three-key chords with the tune on top, and a left hand with a rhythm of its own
   Everyone plays all six Beginner gigs before any Intermediate opens, the same as Guitar Along.

   A bar is the right hand, then the left after a slash. One token a note: keys + ":" + length, or r:<length> for a rest. C4 = middle C.
     w=4 h=2 q=1 e=.5 s=.25, and a dot for half as long again. Keys joined with + go down together. In a swung song quavers are written even.
   own = the student has the song's real tune in this part, so the band leaves it out. From Intermediate the student always has the tune. */
(function(root){
"use strict";
const B = root.BassAlong, T = (id, name, idea, ...bars) => ({ id, name, idea, bars }), own = t => Object.assign(t, { own: 1 });
const LEN = { w: 4, h: 2, q: 1, e: .5, s: .25 }, STEP = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 }, SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
// one entry a song, by its set in Bass Along: [Beginner, Intermediate, Advanced], each { name, idea, lines }
const S = [
[ { name: "Two keys", idea: "D and E, by the two black keys", lines: [
    T("tb1", "Stomp", "E: just right of the two black keys", "E4:h E4:h", "E4:h E4:h", "E4:h E4:h", "E4:h r:h"),
    T("tb2", "Next Door", "D sits between the two black keys", "E4:h E4:h", "D4:h D4:h", "E4:h E4:h", "D4:h r:h"),
    T("tb3", "Play and Rest", "Play, play, rest, rest", "D4:q D4:q r:h", "E4:q E4:q r:h", "D4:q D4:q r:h", "E4:q E4:q r:h"),
    T("tb4", "Short Short Long", "The same two keys: short, short, long", "E4:q E4:q E4:h", "D4:q D4:q D4:h", "D4:q D4:q D4:h", "E4:w"),
    T("tb5", "Big Finish", "Nothing new. Hold the last one down", "E4:h E4:h", "E4:h E4:h", "E4:h D4:h", "E4:w") ] },
  { name: "Hands together", idea: "The left hand holds, the right hand plays", lines: [
    T("ti1", "Road Train", "Left hand holds one key under a riff", "E4:q G4:e E4:e A4:q r:q / E3:w", "E4:q G4:e E4:e D4:q r:q / E3:w", "E4:q G4:e E4:e A4:q r:q / E3:w", "E4:q G4:e A4:e B4:h / E3:w"),
    T("ti2", "Off the Beat", "The tune starts on the and, not on 1", "r:e B4:q B4:e r:e A4:e G4:q / E3:w", "A4:h r:h / D3:w", "r:e G4:q G4:e A4:e B4:e r:q / A3:w", "A4:h r:h / D3:w"),
    T("ti3", "Two at Once", "Two keys go down as one", "B4+D5:h. D5+G5:q", "C5+E5:w", "A4+D5:h. D5+F#5:q", "C5+E5:w"),
    T("ti4", "Bounce", "Quick notes bounce over one long one", "G5:q E5:e G5:e r:q D5:e E5:e / E3:w", "G5:h. r:q / G3:w", "F#5:q D5:e F#5:e r:q D5:e F#5:e / D3:w", "E5:h r:h / E3:w"),
    T("ti5", "Riff and Ring", "The riff, then both hands land together", "E4:q G4:e E4:e A4:q r:q / E3:w", "E4:q G4:e E4:e A4:q r:q / E3:w", "C5+E5:h A4+D5:h / A3:h D3:h", "B4+E5:w / E3:w") ] },
  { name: "Gallop and chords", idea: "A driving left hand under big chords", lines: [
    T("ta1", "Gallop and Punch", "Left hand gallops, right hand punches", "r:h r:e G4+B4+E5:e r:q / E3:e E3:s E3:s E3:e G3:e r:e E3:e r:q", "r:h r:e B4+E5+G5:e r:q / E3:e E3:s E3:s E3:e G3:e r:e E3:e r:q", "r:h r:e G4+B4+E5:e r:q / E3:e E3:s E3:s E3:e G3:e r:e E3:e r:q", "r:h r:e B4:e D5:e E5:e / E3:e E3:s E3:s E3:e G3:e E3:h"),
    T("ta2", "Tune on Top", "Chords with the tune as the top key", "r:e E4+G4+B4:q E4+G4+B4:e r:e A4:e G4:q / E3:w", "D4+F#4+A4:h r:h / D3:h D3:q D3:q", "r:e C4+E4+G4:q C4+E4+G4:e A4:e B4:e r:q / A2:w", "D4+F#4+A4:q. F#4:e r:h / D3:h D3:h"),
    T("ta3", "Push It", "Chords that climb, ahead of the beat", "r:q. G4+B4+D5:q. B4+D5+G5:q / G3:q. G3:q. G3:q", "A4+C5+E5:h. r:q / A2:q. A2:q. A2:q", "r:q. F#4+A4+D5:q. A4+D5+F#5:q / D3:q. D3:q. D3:q", "A4+C5+E5:h. r:q / A2:q. A2:q. A2:q"),
    T("ta4", "Twin Engines", "The tune in twos over a steady left hand", "E5+G5:q B4+E5:e E5+G5:e r:h / E3:q B3:q E3:q B3:q", "D5+G5:h. r:q / G3:q D4:q G3:q D4:q", "D5+F#5:q A4+D5:e D5+F#5:e r:h / D3:q A3:q D3:q A3:q", "E5+G5:q B4+E5:h r:q / E3:q B3:q E3:h"),
    T("ta5", "Full Thunder", "Gallop, punch, then the big chords", "r:h r:e G4+B4+E5:e r:q / E3:e E3:s E3:s E3:e G3:e r:e E3:e r:q", "r:h r:e B4+E5+G5:e r:q / E3:e E3:s E3:s E3:e G3:e r:e E3:e r:q", "A4+C5+E5:q. A4+C5+E5:e A4+D5+F#5:q. A4+D5+F#5:e / A2:h D3:h", "G4+B4+E5:w / E3:w") ] } ],
[ { name: "Five fingers", idea: "One hand stays put, a finger for each key", lines: [
    T("kb1", "Tiptoe", "Thumb on E, a finger on each key", "E4:h G4:h", "B4:h r:h", "E4:h G4:h", "A4:h r:h"),
    T("kb2", "The Black Key", "Finger 2 lands on F#, a black key", "E4:q F#4:q G4:h", "F#4:h A4:h", "E4:q F#4:q G4:h", "B4:h r:h"),
    T("kb3", "Creep Down", "Start at the top and creep down", "B4:q A4:q F#4:h", "B4:h G4:h", "B4:q A4:q F#4:h", "A4:h r:h"),
    T("kb4", "The March", "Four keys in a row: E, F#, G, A", "E4:q F#4:q G4:q A4:q", "F#4:h A4:h", "E4:q F#4:q G4:q A4:q", "B4:h r:h"),
    T("kb5", "Crash!", "March up, then hit it with the band", "E4:q F#4:q G4:q A4:q", "B4:q r:q B4:q r:q", "E4:q F#4:q G4:q A4:q", "B4:q r:q E4:h") ] },
  { name: "The king's tune", idea: "The real tune, in both hands", lines: [
    T("ki1", "Quiet Answer", "Left hand creeps, right hand answers", "r:w / E3:q r:q E3:q r:q", "r:h B4:e G4:e B4:q / E3:q r:q E3:q r:q", "r:w / E3:q r:q E3:q r:q", "r:h A4:e F#4:e A4:q / D3:q r:q D3:q r:q"),
    T("ki2", "The King's Tune", "The famous tune, in quavers", "E4:e F#4:e G4:e A4:e B4:e G4:e B4:q", "A#4:e F#4:e A#4:q A4:e F4:e A4:q", "E4:e F#4:e G4:e A4:e B4:e G4:e B4:e E5:e", "D5:e B4:e G4:e B4:e D5:h"),
    T("ki3", "Down in the Cave", "Now the left hand has the tune", "r:w / B2:e C#3:e D3:e E3:e F#3:e D3:e F#3:q", "r:w / F3:e C#3:e F3:q E3:e C3:e E3:q", "r:w / B2:e C#3:e D3:e E3:e F#3:e D3:e F#3:e B3:e", "r:w / A3:e F#3:e D3:e F#3:e A3:h"),
    T("ki4", "Long Shadows", "Two-key shapes that slide by one key", "B4+E5:h G4+B4:h / E3:w", "F#4+A#4:h F4+A4:h / F#3:h F3:h", "E4+G4:h G4+B4:h / E3:w", "B4+D5:w / G3:w"),
    T("ki5", "Crash Landing", "The tune, then both hands hit", "E4:e F#4:e G4:e A4:e B4:e G4:e B4:q", "B4+E5:q r:q B4+E5:q r:q / E3:q r:q E3:q r:q", "E4:e F#4:e G4:e A4:e B4:e G4:e B4:e E5:e", "B4+E5:q r:q E4+G4:h / E3:q r:q E3:h") ] },
  { name: "Mountain giant", idea: "Both hands march, then the chords land", lines: [
    T("ka1", "Sneaky Thirds", "Answer the left hand in two-key shapes", "r:w / E3:q. E3:e r:h", "r:h G4+B4:e E4+G4:e G4+B4:q / E3:q. E3:e r:h", "r:w / E3:q. E3:e r:h", "r:h F#4+A4:e D4+F#4:e F#4+A4:q / D3:q. D3:e r:h"),
    T("ka2", "Squeeze", "Fit two quick notes inside the tune", "E4:e F#4:s G4:s A4:e B4:e r:e G4:e B4:q / E3:q r:q E3:q r:q", "A#4:e F#4:e A#4:q A4:e F4:e A4:q / F#3:q r:q F3:q r:q", "E4:e F#4:s G4:s A4:e B4:e G4:e B4:e E5:q / E3:q r:q E3:q r:q", "D5:e B4:e G4:e B4:e D5:h / G3:q r:q G3:h"),
    T("ka3", "Two Giants", "The same tune in both hands at once", "B4:e C#5:e D5:e E5:e F#5:e D5:e F#5:q / B3:e C#4:e D4:e E4:e F#4:e D4:e F#4:q", "F5:e C#5:e F5:q E5:e C5:e E5:q / F4:e C#4:e F4:q E4:e C4:e E4:q", "B4:e C#5:e D5:e E5:e F#5:e D5:e F#5:q / B3:e C#4:e D4:e E4:e F#4:e D4:e F#4:q", "A5:e F#5:e D5:e F#5:e A5:h / A4:e F#4:e D4:e F#4:e A4:h"),
    T("ka4", "Giant Steps", "Whole chords, with the tune on top", "G4+B4+E5:h E4+G4+B4:h / E3:w", "C#4+F#4+A#4:h C4+F4+A4:h / F#3:h F3:h", "B3+E4+G4:h E4+G4+B4:h / E3:w", "G4+B4+D5:q. G4+B4+D5:e r:q G4+B4+D5:q / G3:h G3:h"),
    T("ka5", "The Mountain Falls", "Quick notes, big hits, one last chord", "E4:e F#4:s G4:s A4:e B4:e r:e G4:e B4:q / E3:q r:q E3:q r:q", "G4+B4+E5:q r:q G4+B4+E5:q r:q / E3:q r:q E3:q r:q", "E4:e F#4:s G4:s A4:e B4:e G4:e B4:e E5:q / E3:q r:q E3:q r:q", "G4+B4+E5:q r:q E4+G4+B4:h / E3:q r:q E3:h") ] } ],
[ { name: "A real tune", idea: "Move your hand along the keys", lines: [
    own(T("cb1", "Two Bells", "Thumb on G. Stretch up for the E", "D5:h B4:h", "G4:h r:h", "E5:h C5:h", "G4:h r:h")),
    own(T("cb2", "The Famous Tune", "Walk down six keys, then two back up", "E5:h D5:h", "C5:h B4:h", "A4:h G4:h", "A4:h B4:h")),
    own(T("cb3", "Double It", "The same tune, every note twice", "E5:q E5:q D5:q D5:q", "C5:q C5:q B4:q B4:q", "A4:q A4:q G4:q G4:q", "A4:q A4:q B4:h")),
    T("cb4", "The Low Voice", "The same walk, starting down on C", "C5:h B4:h", "A4:h G4:h", "F4:h E4:h", "F4:h G4:h"),
    own(T("cb5", "Lift Off", "The tune jumps up. New black key: C#", "F#5:h E5:h", "D5:h C#5:h", "B4:h C#5:h", "D5:w")) ] },
  { name: "Tune in two", idea: "A second part under the tune", lines: [
    T("ci1", "Rocking Bells", "The left hand rocks while the tune rings", "D5:h B4:h / G3:q B3:q D4:q B3:q", "G4:h. r:q / G3:q B3:q D4:q B3:q", "E5:h C5:h / G3:q C4:q E4:q C4:q", "G4:h. r:q / G3:q C4:q E4:q C4:q"),
    T("ci2", "Harmony", "The famous tune with a key under it", "C5+E5:h B4+D5:h", "A4+C5:h G4+B4:h", "F4+A4:h E4+G4:h", "F4+A4:h G4+B4:h"),
    T("ci3", "Long and Short", "The left hand moves twice in a bar", "E4:q. G4:e D5:q B4:q / C3:h G3:h", "C5:q. B4:e G4:h / A3:h E3:h", "A4:q. C5:e G4:q E4:q / F3:h C3:h", "F4:q A4:q B4:h / F3:h G3:h"),
    T("ci4", "Running Water", "One pattern that follows the chords", "C5:e E5:e G5:e E5:e D5:e B4:e D5:q", "C5:e A4:e C5:q B4:e G4:e B4:q", "A4:e F4:e A4:q G4:e E4:e G4:q", "A4:e F4:e A4:q B4:e G4:e B4:q"),
    T("ci5", "New Key", "Two-key shapes over a moving left hand", "D5+F#5:h C#5+E5:h / D3:h A3:h", "B4+D5:h A4+C#5:h / B3:h F#3:h", "G4+B4:h A4+C#5:h / G3:h A3:h", "A4+D5:w / D3:w") ] },
  { name: "Cathedral", idea: "Rolling left hand, full chords", lines: [
    T("ca1", "Music Box", "The left hand picks the chord apart", "D5:h B4:h / G3:e D4:e B3:e D4:e G3:e D4:e B3:e D4:e", "G4:h. r:q / G3:e D4:e B3:e D4:e G3:e D4:e B3:e D4:e", "E5:h C5:h / G3:e E4:e C4:e E4:e G3:e E4:e C4:e E4:e", "G4:h. r:q / G3:e E4:e C4:e E4:e G3:e E4:e C4:e E4:e"),
    T("ca2", "Cathedral", "A chord under every note of the tune", "G4+C5+E5:h G4+B4+D5:h / C3:h G3:h", "E4+A4+C5:h E4+G4+B4:h / A3:h E3:h", "C4+F4+A4:h C4+E4+G4:h / F3:h C3:h", "C4+F4+A4:h D4+G4+B4:h / F3:h G3:h"),
    T("ca3", "Two Voices", "Harmony that moves with the tune", "C4+E4:q. G4:e G4+D5:q G4+B4:q / C3:h G3:h", "A4+C5:q. B4:e E4+G4:h / A3:h E3:h", "F4+A4:q. C5:e E4+G4:q C4+E4:q / F3:h C3:h", "C4+F4:q F4+A4:q G4+B4:h / F3:h G3:h"),
    T("ca4", "Waterfall", "Four quick notes, then land on one", "C5:s E5:s G5:s E5:s C5:q B4:s D5:s G5:s D5:s B4:q / C3:h G3:h", "A4:s C5:s E5:s C5:s A4:q G4:s B4:s E5:s B4:s G4:q / A3:h E3:h", "F4:s A4:s C5:s A4:s F4:q E4:s G4:s C5:s G4:s E4:q / F3:h C3:h", "F4:s A4:s C5:s A4:s F4:q G4:s B4:s D5:s B4:s G4:q / F3:h G3:h"),
    T("ca5", "Grand Finale", "Big chords in the new key", "A4+D5+F#5:h A4+C#5+E5:h / D3:h A3:h", "F#4+B4+D5:h F#4+A4+C#5:h / B2:h F#3:h", "D4+G4+B4:h E4+A4+C#5:h / G3:h A3:h", "F#4+A4+D5:w / D3:w") ] } ],
[ { name: "The whole tune", idea: "Quavers and jumps, five keys", lines: [
    T("ob1", "Wind-Up", "Thumb on A, little finger on E", "A4:q C5:q E5:h", "A4:h r:h", "B4:q D5:q E5:h", "B4:h r:h"),
    own(T("ob2", "Falling Blocks", "The famous tune, one quick pair in a bar", "E5:q B4:e C5:e D5:h", "A4:q A4:e C5:e E5:h", "B4:h D5:q E5:q", "C5:q A4:q A4:h")),
    own(T("ob3", "Breather", "Long notes. Reach up one key for F", "D5:h F5:h", "E5:h C5:h", "B4:h D5:q E5:q", "C5:q A4:q A4:h")),
    own(T("ob4", "Full Speed", "The whole tune, two quick pairs in a bar", "E5:q B4:e C5:e D5:q C5:e B4:e", "A4:q A4:e C5:e E5:q D5:e C5:e", "B4:h D5:q E5:q", "C5:q A4:q A4:h")),
    own(T("ob5", "Last Block", "Long notes, then hold the last one", "D5:h F5:h", "E5:h C5:h", "B4:h D5:q E5:q", "A4:w")) ] },
  { name: "Level two", idea: "A steady left hand under the tune", lines: [
    T("oi1", "Loading", "Short, jumpy notes. Lift off each one", "A4:e r:e C5:e r:e E5:q C5:q / A3:w", "A4:q r:q r:h / A3:h r:h", "G#4:e r:e B4:e r:e E5:q B4:q / E3:w", "G#4:q r:q r:h / E3:h r:h"),
    T("oi2", "Steady Hand", "The dotted tune, over a steady left hand", "E5:q B4:e C5:e D5:q C5:e B4:e / E3:h E3:h", "A4:q A4:e C5:e E5:q D5:e C5:e / A3:h A3:h", "B4:q. C5:e D5:q E5:q / E3:h E3:h", "C5:q A4:q A4:h / A3:h A3:h"),
    T("oi3", "Long Drop", "Climb up to the high A, then fall", "r:e D5:q F5:e A5:q G5:e F5:e / D3:w", "E5:q. C5:e E5:q D5:e C5:e / C3:w", "B4:q B4:e C5:e D5:q E5:q / E3:w", "C5:q A4:q A4:h / A3:w"),
    T("oi4", "Two Player", "Two keys together on the strong beats", "B4+E5:q B4:e C5:e B4+D5:q C5:e B4:e", "A4+C5:q A4:e C5:e C5+E5:q D5:e C5:e", "G#4+B4:q. C5:e B4+D5:q B4+E5:q", "A4+C5:q A4:q A4:h"),
    T("oi5", "Game Over", "Climb, stack up, and let it ring", "r:e D5:q F5:e A5:q G5:e F5:e / D3:h D3:h", "C5+E5:q. C5:e C5+E5:q D5:e C5:e / C3:h C3:h", "B4:q B4:e C5:e D5:q E5:q / E3:h E3:h", "A4+C5:w / A3:w") ] },
  { name: "Final boss", idea: "A bouncing left hand and full chords", lines: [
    T("oa1", "Boot Sequence", "Chords that jump in ahead of the beat", "A4+C5+E5:e r:e r:e A4+C5+E5:e r:q C5:e A4:e / A3:q r:q A3:q r:q", "A4+C5+E5:q r:q r:h / A3:q r:q A3:q A3:q", "G#4+B4+E5:e r:e r:e G#4+B4+E5:e r:q B4:e G#4:e / E3:q r:q E3:q r:q", "G#4+B4+E5:q r:q r:h / E3:q r:q E3:q E3:q"),
    T("oa2", "Speed Run", "Left hand bounces while the tune flies", "E5:q B4:e C5:e D5:q C5:e B4:e / E3:e B3:e E3:e B3:e E3:e B3:e E3:e B3:e", "A4:q A4:e C5:e E5:q D5:e C5:e / A2:e E3:e A2:e E3:e A2:e E3:e A2:e E3:e", "B4:q. C5:e D5:q E5:q / E3:e B3:e E3:e B3:e E3:e B3:e E3:e B3:e", "C5:q A4:q A4:h / A2:e E3:e A2:e E3:e A2:h"),
    T("oa3", "High Score", "The climb, in two-key shapes", "r:e A4+D5:q D5+F5:e F5+A5:q G5:e F5:e / D3:h D3:h", "C5+E5:q. C5:e C5+E5:q D5:e C5:e / C3:h C3:h", "G#4+B4:q B4:e C5:e B4+D5:q B4+E5:q / E3:h E3:h", "A4+C5:q A4:q A4:h / A3:h A3:h"),
    T("oa4", "Full Stack", "Whole chords on the strong beats", "G#4+B4+E5:q B4:e C5:e G#4+B4+D5:q C5:e B4:e / E3:q B3:q E3:q B3:q", "E4+A4:q A4:e C5:e A4+C5+E5:q D5:e C5:e / A2:q E3:q A2:q E3:q", "E4+G#4+B4:q. C5:e G#4+B4+D5:q G#4+B4+E5:q / E3:q B3:q E3:q B3:q", "E4+A4+C5:q E4+A4:q E4+A4:h / A2:q E3:q A2:h"),
    T("oa5", "Final Boss", "The climb, the chords, the last word", "r:e A4+D5:q D5+F5:e F5+A5:q G5:e F5:e / D3:q A3:q D3:q A3:q", "G4+C5+E5:q. C5:e G4+C5+E5:q D5:e C5:e / C3:q G3:q C3:q G3:q", "E4+G#4+B4:q B4:e C5:e G#4+B4+D5:q G#4+B4+E5:q / E3:q B3:q E3:q B3:q", "A4+C5+E5:w / A2:w") ] } ],
[ { name: "Two quick notes", idea: "One blues riff that moves", lines: [
    T("bb1", "Blue Note", "Thumb on A. C is the blue note", "A4:q A4:q C5:q A4:q", "A4:h r:h", "A4:q A4:q C5:q A4:q", "A4:h r:h"),
    T("bb2", "Quick Quick", "Your first quavers, on one key", "A4:e A4:e A4:q C5:h", "A4:e A4:e A4:q A4:h", "A4:e A4:e A4:q C5:h", "A4:e A4:e A4:q A4:h"),
    T("bb3", "Up to D", "The same quick notes on D, then back", "D5:e D5:e D5:q C5:h", "D5:e D5:e D5:q D5:h", "A4:e A4:e A4:q C5:h", "A4:e A4:e A4:q A4:h"),
    T("bb4", "Three Homes", "One riff, three keys: E, D, A", "E5:q E5:q D5:h", "D5:q D5:q C5:h", "A4:q A4:q C5:h", "E5:h r:h"),
    T("bb5", "Walk It Home", "Three keys, quick notes back in", "E5:e E5:e E5:q D5:h", "D5:e D5:e D5:q C5:h", "A4:e A4:e A4:q C5:h", "E5:h A4:h") ] },
  { name: "Call and answer", idea: "Swing the quavers, slide a shape", lines: [
    T("bi1", "Ask and Answer", "The hands talk to each other", "A4:e C5:e r:q r:h / r:h A3:q G3:q", "r:q E4:e G4:e A4:q G4:q / A3:q r:q r:h", "A4:e C5:e r:q E4:q G4:q / r:q A3:q r:h", "A4:h r:h / r:h A3:h"),
    T("bi2", "Late to the Party", "Start on the and, and swing it", "r:e E4:e G4:q A4:q C5:e A4:e / A3:w", "A4:h r:h / A3:w", "r:q C5:e A4:e G4:q E4:q / A3:w", "r:h r:e E4:e G4:e A4:e / A3:w"),
    T("bi3", "Slide the Shape", "One shape. Up one key for the A chord", "F#4+C5:q. F#4+C5:e r:h / D3:w", "F#4+C5:q F#4+C5:q r:h / D3:w", "G4+C#5:q. G4+C#5:e r:h / A3:w", "G4+C#5:q G4+C#5:q r:q D5:q / A3:w"),
    T("bi4", "Turn It Round", "The tune walks down with the chords", "E5:q D5:e B4:e r:q D5:q / E3:w", "C5:q A4:e F#4:e r:h / D3:w", "r:q C5:e A4:e G4:q E4:q / A3:w", "E4:h r:h / E3:w"),
    T("bi5", "Last Call", "The swung tune, ending on two shapes", "r:e B4:e D5:q E5:q D5:e B4:e / E3:w", "C5:q. A4:e A4:h / D3:w", "r:q A4:e C5:e E5:q C5:q / A3:w", "G#4+B4:h A4+C#5:h / E3:h A3:h") ] },
  { name: "Midnight blues", idea: "The left hand walks, the right hand talks", lines: [
    T("ba1", "Smoky Chords", "A chord on 1, and one just before 3", "G4+C#5+E5:q. G4+C#5+E5:e r:h / A2:w", "r:q E4:e G4:e A4:q G4:q / A2:w", "G4+C#5+E5:q. G4+C#5+E5:e r:h / A2:w", "r:h r:e E4:e G4:e E4:e / A2:w"),
    T("ba2", "Night Walk", "The left hand walks up and back", "r:e E4:e G4:q A4:q C5:e A4:e / A2:q C#3:q E3:q F#3:q", "A4:h r:h / G3:q F#3:q E3:q C#3:q", "r:q C5:e A4:e G4:q E4:q / A2:q C#3:q E3:q F#3:q", "r:h r:e E4:e G4:e A4:e / G3:q F#3:q E3:q C#3:q"),
    T("ba3", "Dodge the Beat", "Chords in the gaps, off the beat", "F#4+A4+C5:q. F#4+A4+C5:e r:e F#4+A4+C5:e r:q / D3:w", "r:q F#4+A4+C5:q r:q F#4+A4+C5:e r:e / D3:w", "G4+C#5+E5:q. G4+C#5+E5:e r:e G4+C#5+E5:e r:q / A2:w", "r:q G4+C#5+E5:q r:h / A2:w"),
    T("ba4", "Chord and Run", "Hit the chord, then run out of it", "G#4+B4+E5:q D5:e B4:e r:q D5:q / E3:h E3:h", "F#4+A4+C5:q A4:e F#4:e r:h / D3:h D3:h", "r:q C5:e A4:e G4:q E4:q / A2:h A2:h", "G#4+B4+E5:q. G#4+B4+E5:e r:h / E3:h r:h"),
    T("ba5", "Lights Out", "Runs, chords, and a walking left hand", "r:e B4:e D5:q G#4+B4+E5:q D5:e B4:e / E3:q G#3:q B3:q G#3:q", "F#4+A4+C5:q. A4:e A4:h / D3:q F#3:q A3:q F#3:q", "r:q A4:e C5:e G4+C#5+E5:q C5:q / A2:q C#3:q E3:q C#3:q", "G#4+B4+E5:h E4+A4+C#5:h / E3:h A2:h") ] } ],
[ { name: "Two hands", idea: "Left and right take turns", lines: [
    T("rb1", "Left Hand Answers", "Right hand plays E, left hand answers", "E4:h r:h / r:h E3:h", "E4:h r:h / r:h E3:h", "E4:h r:h / r:h E3:h", "E4:h r:h / r:h E3:h"),
    T("rb2", "Low Then High", "Now the left hand starts", "r:h G4:h / E3:q E3:q r:h", "r:h E4:h / E3:q E3:q r:h", "r:h G4:h / E3:q E3:q r:h", "r:h E4:h / E3:q E3:q r:h"),
    T("rb3", "New Low Note", "The left hand finds A, then E", "r:h E4:h / A3:q A3:q r:h", "r:h E4:h / A3:q A3:q r:h", "r:h A4:h / A3:q A3:q r:h", "r:h G4:h / E3:q E3:q r:h"),
    T("rb4", "Quick Swap", "Two keys right, one key left", "E4:q G4:q r:h / r:h E3:h", "A4:q G4:q r:h / r:h E3:h", "E4:q G4:q r:h / r:h E3:h", "E4:h r:h / r:h E3:h"),
    T("rb5", "Snap Back", "The left hand has the last word", "E4:q G4:q A4:q G4:q", "E4:h r:h / r:h E3:h", "E4:q G4:q A4:q B4:q", "B4:h r:h / r:h E3:h") ] },
  { name: "Funky gaps", idea: "The holes matter as much as the notes", lines: [
    T("ri1", "Pop Pop", "One low note, then answer on the and", "r:w / E3:q r:q r:h", "r:h r:e D5:e E5:q / E3:q r:q r:h", "r:w / E3:q r:q r:h", "r:q B4:e D5:e r:e D5:e E5:q / E3:q r:q r:h"),
    T("ri2", "Talk Back", "The funk tune, with a hole in the middle", "r:q E4:e G4:e r:e A4:e G4:e E4:e / E3:q r:q r:h", "D4:q E4:q r:h / r:h E3:h", "r:q E4:e G4:e r:e A4:e B4:e D5:e / E3:q r:q r:h", "B4:h r:h / r:h E3:h"),
    T("ri3", "Smooth Talk", "Long notes in twos, short ones alone", "A4+C5:h. B4:e A4:e / A3:w", "C5+E5:h r:h / A3:w", "r:q D5:q C5:q A4:q / A3:w", "G4+B4:q r:q r:h / E3:w"),
    T("ri4", "Stab It", "Quick notes with holes between them", "E5:e r:e E5:e D5:e r:e B4:e r:q / E3:q r:q r:h", "r:h G4+B4:e r:e G4+B4:q / E3:q r:q r:h", "E5:e r:e E5:e D5:e r:e B4:e D5:e E5:e / E3:q r:q r:h", "G5:q. E5:e D5:q B4:q / E3:w"),
    T("ri5", "Rubber Riff", "Both tunes, then ring out", "r:q E4:e G4:e r:e A4:e G4:e E4:e / E3:q r:q r:h", "E5:e r:e E5:e D5:e r:e B4:e r:q / E3:q r:q r:h", "G4+B4:e r:e G4+B4:q r:h / r:h E3:h", "B4+E5:w / E3:w") ] },
  { name: "Elastic funk", idea: "Chops that land just off the beat", lines: [
    T("ra1", "Chop Shop", "Chop a chord just after the beat", "E4+G4+B4:e r:e r:s E4+G4+B4:s r:e r:h / E3:q r:q r:h", "r:h r:e D5:e E5:q / E3:q r:q E3:q r:q", "E4+G4+B4:e r:e r:s E4+G4+B4:s r:e r:h / E3:q r:q r:h", "r:q B4:e D5:e r:e D5:e E5:q / E3:q r:q E3:q r:q"),
    T("ra2", "Sliding Fours", "The tune in one shape, four keys wide", "r:q B3+E4:e D4+G4:e r:e E4+A4:e D4+G4:e B3+E4:e / E3:q r:q r:h", "A3+D4:q B3+E4:q r:h / r:h E3:h", "r:q B3+E4:e D4+G4:e r:e E4+A4:e F#4+B4:e r:e / E3:q r:q r:h", "G4+B4:h r:h / r:h E3:h"),
    T("ra3", "Slow Stretch", "Full chords breathe under the tune", "E4+A4+C5:h. B4:e A4:e / A2:h A2:h", "A4+C5+E5:h r:h / A2:h E3:h", "r:q A4+D5:q A4+C5:q E4+A4:q / A2:h A2:h", "E4+G4+B4:q r:q r:h / E3:q r:q r:h"),
    T("ra4", "Elastic", "A quick echo right after the chord", "G4+B4+E5:e r:s E5:s r:e D5:e r:e B4:e r:q / E3:q r:q r:h", "r:h r:s G4+B4:s r:e G4+B4:q / E3:q E3:q r:h", "G4+B4+E5:e r:s E5:s r:e D5:e r:e B4:e D5:e E5:e / E3:q r:q r:h", "D5+G5:q. B4+E5:e G4+D5:q G4+B4:q / E3:h E3:h"),
    T("ra5", "Snap!", "Slides, chops, and one last chord", "r:q B3+E4:e D4+G4:e r:e E4+A4:e D4+G4:e B3+E4:e / E3:q r:q r:h", "G4+B4+E5:e r:s E5:s r:e D5:e r:e B4:e r:q / E3:q r:q r:h", "E4+G4+B4:e r:e r:s E4+G4+B4:s r:e r:h / E3:q r:q r:h", "G4+B4+E5:w / E3:w") ] } ]
];
// sets 0 to 5 are the songs at Beginner, 6 to 11 at Intermediate, 12 to 17 at Advanced, the same numbers as Bass Along
const SETS = [0, 1, 2].flatMap(l => S.map((s, k) => Object.assign(s[l], { song: B.SETS[k].song }))), L = {}, LIST = [];
SETS.forEach((s, si) => s.lines.forEach((l, i) => { l.set = si; l.i = i; l.part = B.PARTS[i]; L[l.id] = l; LIST.push(l.id); }));

// a key by name: m = its MIDI number, at = its place on the staff (steps above middle C), sharp
const key = w => { const x = /^([A-G])(#?)(\d)$/.exec(w); if(!x) throw new Error("what key is " + w); const o = +x[3]; return { m: SEMI[x[1]] + (x[2] ? 1 : 0) + 12 * (o + 1), at: STEP[x[1]] + 7 * (o - 4), sharp: !!x[2], name: x[1] }; };
function hand(text, h){ let t = 0; const hits = [], rests = []; for(const w of text.trim().split(/\s+/)){ const [what, d] = w.split(":"), len = LEN[d && d[0]] * (d && d[1] === "." ? 1.5 : 1); if(!len) throw new Error("what length is " + w);
  if(what === "r") rests.push({ beat: t, len }); else hits.push({ beat: t, len, hand: h, ns: what.split("+").map(x => Object.assign(key(x), { hand: h, len })).sort((a, b) => b.m - a.m) }); t += len; } return { hits, rests, beats: t }; }
// hands = [right, left], left missing when it has the bar off
const read = bar => { const [r, l] = bar.split("/"), hands = [hand(r, "R"), l ? hand(l, "L") : null]; return { hands, beats: hands.filter(Boolean).map(h => h.beats) }; };
const swing = (b, on) => { const k = Math.floor(b + 1e-6), f = b - k; return on ? k + (f <= .5 ? f * 4 / 3 : 2 / 3 + (f - .5) * 2 / 3) : b; };
// the band's bars for a part or the gig, each with the piano's own bar on it (pno) and whether the tune is the student's (mine)
const dress = (bars, pno, mine) => bars.map(b => Object.assign({}, b, { pno: pno(b), mine: mine(b) }));
const line = (id, bars) => { const l = L[id]; return dress(B.line(B.SETS[l.set].lines[l.i].id, bars), b => l.bars[b.k], () => l.set >= 6 || !!l.own); };
const gig = i => dress(B.gig(i), b => SETS[i].lines[b.part].bars[b.k], b => i >= 6 || !!SETS[i].lines[b.part].own);

/* bars at a speed. The band's round comes from BassAlong.compile (low = what its bass player plays); notes = what the student plays and is marked on.
   A note is everything that goes down at one moment, in both hands: t, beat, len, ns = its keys from the top down, m = the top one.
   voices = [right, left]: the same keys hand by hand, with the rests, for the staff (piano-staff.js); each item's n is the note it belongs to.
   easy: just the tune. The top key of the right hand, or the left hand where that has the tune */
function compile(bars, bpm, easy){
  const c = B.compile(bars, bpm), s = c.spb, low = c.notes, at = new Map(), voices = [[], []], right = bars.some(b => read(b.pno).hands[0].hits.length);
  bars.forEach((bar, bi) => { const r = read(bar.pno); if(r.beats.some(b => Math.abs(b - 4) > 1e-6)) throw new Error(bar.line + " piano bar " + (bi + 1) + " is " + r.beats + " beats");
    r.hands.forEach((h, k) => { if(!h || easy && k && right) return; const bars4 = bi * 4, put = (q, x) => voices[k].push(Object.assign({ bar: bi, beat: bars4 + swing(q.beat, bar.swing), on: q.beat, len: q.len }, x));
      h.rests.forEach(q => put(q, { rest: true })); h.hits.forEach(q => { const a = bars4 + swing(q.beat, bar.swing), z = bars4 + swing(q.beat + q.len, bar.swing), ns = (easy ? q.ns.slice(0, 1) : q.ns).map(x => Object.assign({}, x, { len: z - a })), id = Math.round(a * 1000); if(!at.has(id)) at.set(id, { beat: a, t: a * s, spb: s, bar: bi, ns: [] }); const n = at.get(id); n.ns.push(...ns); put(q, { ns, n }); }); }); });
  const notes = [...at.values()].sort((a, b) => a.beat - b.beat); voices.forEach(v => v.sort((a, b) => a.beat - b.beat));
  notes.forEach((n, i) => { n.ns.sort((a, b) => b.m - a.m); const top = n.ns[0], b = n.beat % 4, bar = bars[n.bar]; n.m = top.m; n.s = n.f = 0; n.len = Math.min(top.len, i < notes.length - 1 ? notes[i + 1].beat - n.beat : 9); n.chord = bar.chords.filter(q => q.beat <= b + 1e-6).pop().name; n.kick = bar.drums.k.some(x => Math.abs(x - b) < .01); });
  notes.forEach((n, i) => { n.near = Math.min(.1, .45 * Math.min(i ? n.t - notes[i - 1].t : 9, i < notes.length - 1 ? notes[i + 1].t - n.t : 9)); });
  // where the student has the tune the band leaves it out, and only answers where the student's right hand rests
  const busy = (i, x, d) => voices[right ? 0 : 1].some(q => !q.rest && q.bar === i && q.beat - i * 4 < x + d && q.beat - i * 4 + q.len > x);
  c.bars = bars.map((b, i) => !b.mine ? b : Object.assign({}, b, { tune: [], reply: (b.reply || []).filter(([x, d]) => !busy(i, x, d)) }));
  return Object.assign(c, { notes, voices, low, dead: [], two: voices[1].length > 0 && voices[1].some(q => !q.rest), top: Math.max(...notes.map(n => n.m)), bottom: Math.min(...notes.map(n => n.ns[n.ns.length - 1].m)) });
}
/* everything the band plays for a round, and the student's own part too when mine is set (Hear it, and watching), on piano = PianoSound's player.
   loud = out loud, near a microphone: no bass or chords, and the tune goes up by octaves until it's clear of every note the student has */
function events(band, piece, o){
  const top = piece.top + 2, tune = piece.bars.flatMap(b => b.tune.map(x => x[2])); let up = 12; while(tune.length && Math.min(...tune) + up <= top) up += 12;
  const ev = band.events(Object.assign({}, piece, { notes: piece.low }), { set: o.set, loud: o.loud ? up : false, bass: () => !o.loud && !o.warm });
  if(o.mine && o.piano) piece.notes.forEach(n => n.ns.forEach((k, i) => ev.push({ t: n.t, go: at => o.piano.play(at, k.m, k.len * piece.spb * .96, (i ? .62 : .8) * (n.beat % 1 ? .92 : 1) * (.96 + Math.random() * .08)) })));
  return ev.sort((a, b) => a.t - b.t);
}
root.PianoAlong = { SETS, L, LIST, key, line, gig, compile, events, read, swing, nameOf: B.nameOf, pc: B.pc };
})(typeof window !== "undefined" ? window : globalThis);
