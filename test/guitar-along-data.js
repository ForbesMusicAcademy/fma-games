/* Guitar Along (28 Dec 2026): the guitar parts and how they become a round. The songs, chords, drums, bass and gig speeds are Bass Along's own
   (bass-along-data.js, song-levels.js), so a guitarist, a bass player and a drummer can play the same gig together. Load it after those two.
   Checked by: node tools/check-guitar-along.js

   Dave's path (28 Dec 2026): the guitarist plays the tune, not strummed chords. One string, then two, then double stops and triads inside the tune.
   Beginner climbs one new skill a song (LIMIT in the check keeps it that way), and the first song is for a brand-new 8 year old: open strings and one
   fretted note. Everyone plays all six Beginner gigs before any Intermediate opens, so the first song's Intermediate can be a real step up.

   A bar is tab, one token a note: string + fret + ":" + length, or r:<length> for a rest. E A D G B e = the thickest string to the thinnest.
     w=4 h=2 q=1 e=.5 s=.25, and a dot for half as long again. Strings joined with + sound together. In a swung song quavers are written even.
   own = the student has the song's real tune in this part, so the band leaves it out. From Intermediate the student always has the tune. */
(function(root){
"use strict";
const B = root.BassAlong, T = (id, name, idea, ...bars) => ({ id, name, idea, bars }), own = t => Object.assign(t, { own: 1 });
const OPENS = { e: 64, B: 59, G: 55, D: 50, A: 45, E: 40 }, STR = ["e", "B", "G", "D", "A", "E"], LEN = { w: 4, h: 2, q: 1, e: .5, s: .25 };
// one entry a song, by its set in Bass Along: [Beginner, Intermediate, Advanced], each { name, idea, lines }
const S = [
[ { name: "Open strings", idea: "Four strings and one fret", lines: [
    T("tb1", "Stomp", "The thickest string, no frets", "E0:h E0:h", "E0:h E0:h", "E0:h E0:h", "E0:h r:h"),
    T("tb2", "Play and Rest", "Thinnest string: play, play, rest, rest", "e0:q e0:q r:h", "e0:q e0:q r:h", "e0:q e0:q r:h", "e0:q e0:q r:h"),
    T("tb3", "First Fret Note", "G string. Finger on fret 2, leave it there", "G0:w", "G2:w", "G2:w", "G2:h r:h"),
    T("tb4", "Short Short Long", "The same two notes: short, short, long", "G0:q G0:q G0:h", "G0:q G0:q G0:h", "G2:q G2:q G2:h", "G0:w"),
    T("tb5", "Big Finish", "Nothing new. Let the last note ring", "G0:h G0:h", "G0:h G0:h", "G2:h G2:h", "G0:w") ] },
  { name: "Riffs and rests", idea: "Two strings, then two at once", lines: [
    T("ti1", "Road Train", "A riff across the two lowest strings", "E0:q E3:e E0:e A0:q r:q", "E0:q E3:e E0:e A2:e A0:e E3:q", "E0:q E3:e E0:e A0:q r:q", "E0:q E3:e E0:e A2:e A0:e E3:q"),
    T("ti2", "Off the Beat", "The tune starts on the and, not on 1", "r:e B0:q B0:e r:e G2:e G0:q", "G2:h r:h", "r:e G0:q G0:e G2:e B0:e r:q", "B3:h r:h"),
    T("ti3", "Two at Once", "Double stops: two strings together", "B3+e3:h. B3+e3:q", "B1+e0:w", "B3+e2:h. B3+e2:q", "B1+e0:w"),
    T("ti4", "Bounce", "Quavers that bounce between two strings", "e3:q e0:e e3:e r:q B3:e e0:e", "e3:h. r:q", "e2:q B3:e e2:e r:q B3:e e2:e", "e0:h r:h"),
    T("ti5", "Riff and Ring", "The low riff, then double stops to finish", "E0:q E3:e E0:e A0:q r:q", "E0:q E3:e E0:e A0:q r:q", "B1+e0:h B3+e2:h", "B0+e0:w") ] },
  { name: "Gallop and triads", idea: "A driving low string under big chords", lines: [
    T("ta1", "Gallop and Punch", "Gallop on the low string, punch a triad", "E0:e E0:s E0:s E0:e E3:e r:e D2+G0+B0:e r:q", "E0:e E0:s E0:s E0:e E3:e r:e D4+G2+B3:e r:q", "E0:e E0:s E0:s E0:e E3:e r:e D2+G0+B0:e r:q", "E0:e E0:s E0:s E0:e E3:e r:e D4+G2+B3:e r:q"),
    T("ta2", "Tune on Top", "Triads with the tune as the top note", "r:e D2+G0+B0:q D2+G0+B0:e r:e G2:e G0:q", "D4+G2+B3:h r:h", "r:e G0:q G2:e D2+G2+B1:h", "D4+G2+B3:q. G2:e r:h"),
    T("ta3", "Up the Neck", "Triads that climb, and push the beat", "G4+B3+e3:q. G4+B3+e3:q. r:q", "G5+B5+e5:h. r:q", "G7+B7+e5:q. G7+B7+e5:q. r:q", "G5+B5+e5:h. r:q"),
    T("ta4", "Twin Guitars", "One tune in double stops, sliding along", "G9+B8:q G7+B7:e G9+B8:e r:q G4+B3:e G7+B7:e", "G4+B3:h. r:q", "G7+B7:q G4+B3:e G7+B7:e r:q G4+B3:e G7+B7:e", "G9+B8:h r:h"),
    T("ta5", "Full Thunder", "Gallop, punch, then the big triads", "E0:e E0:s E0:s E0:e E3:e r:e D2+G0+B0:e r:q", "E0:e E0:s E0:s E0:e E3:e r:e D4+G2+B3:e r:q", "D2+G2+B1:q. D2+G2+B1:e D4+G2+B3:q. D4+G2+B3:e", "G0+B0+e0:w") ] } ],
[ { name: "First frets", idea: "Creep along one string", lines: [
    T("kb1", "Tiptoe", "Low string. A new note: fret 3", "E0:h E3:h", "E0:h E3:h", "E0:h E3:h", "E2:h r:h"),
    T("kb2", "Creep Down", "Down a fret at a time: 3, 2, 1, open", "E0:q E0:q E3:h", "E2:h E1:h", "E0:q E0:q E3:h", "E3:h r:h"),
    T("kb3", "Same on the B", "The same creep on the B string", "B0:q B0:q B3:h", "B2:h B1:h", "B0:q B0:q B3:h", "B3:h r:h"),
    T("kb4", "The March", "Three different notes in a row: 0, 2, 3", "E0:q E2:q E3:h", "E2:h E1:h", "E0:q E2:q E3:h", "E3:h r:h"),
    T("kb5", "Crash!", "Creep up, then hit it with the band", "E0:q E2:q E3:h", "E0:q r:q E0:q r:q", "E0:q E2:q E3:h", "E0:q r:q E0:h") ] },
  { name: "The king's tune", idea: "The real tune, down low", lines: [
    T("ki1", "Quiet Answer", "Wait, then answer on two strings", "E0:q r:q E0:q r:q", "r:h A2:e E3:e A2:q", "E0:q r:q E0:q r:q", "r:h A0:e E2:e A0:q"),
    T("ki2", "The King's Tune", "The famous tune, in quavers", "E0:e E2:e E3:e A0:e A2:e E3:e A2:q", "A1:e E2:e A1:q A0:e E1:e A0:q", "E0:e E2:e E3:e A0:e A2:e E3:e A2:e D2:e", "D0:e A2:e E3:e A2:e D0:h"),
    T("ki3", "One String Higher", "The same tune, starting on the A string", "A2:e A4:e D0:e D2:e D4:e D0:e D4:q", "D3:e A4:e D3:q D2:e A3:e D2:q", "A2:e A4:e D0:e D2:e D4:e D0:e D4:e G4:e", "G2:e D4:e D0:e D4:e G2:h"),
    T("ki4", "Long Shadows", "Slide a two-note shape down one fret", "B0+e0:h G0+B0:h", "D4+G3:h D3+G2:h", "D2+G0:h G0+B0:h", "G4+B3:w"),
    T("ki5", "Crash Landing", "The tune, then hits on two strings", "E0:e E2:e E3:e A0:e A2:e E3:e A2:q", "D2+G0:q r:q D2+G0:q r:q", "E0:e E2:e E3:e A0:e A2:e E3:e A2:e D2:e", "D2+G0:q r:q E0+A2:h") ] },
  { name: "Mountain giant", idea: "The tune in twos and threes", lines: [
    T("ka1", "Sneaky Thirds", "Answer the band in two-note shapes", "E0:q. E0:e r:h", "r:h G0+B0:e D2+G0:e G0+B0:q", "E0:q. E0:e r:h", "r:h D4+G2:e A5+D4:e D4+G2:q"),
    T("ka2", "Squeeze", "Fit two quick notes inside the tune", "E0:e E2:s E3:s A0:e A2:e r:e E3:e A2:q", "A1:e E2:e A1:q A0:e E1:e A0:q", "E0:e E2:s E3:s A0:e A2:e E3:e A2:e D2:q", "D0:e A2:e E3:e A2:e D0:h"),
    T("ka3", "Mountain Climb", "Climb the neck, land on two strings", "G4:e G6:e G7:e B5:e G7+B7:e r:e G7+B7:q", "G6+B6:e r:e G6+B6:q G5+B5:e r:e G5+B5:q", "G4:e G6:e G7:e B5:e G7+B7:e r:e B7+e7:q", "B7+e5:e G7+B7:e r:e G7+B7:e B7+e5:h"),
    T("ka4", "Giant Steps", "Whole chords, with the tune on top", "G0+B0+e0:h D2+G0+B0:h", "A4+D4+G3:h A3+D3+G2:h", "A2+D2+G0:h D2+G0+B0:h", "D5+G4+B3:q. D5+G4+B3:e r:q D5+G4+B3:q"),
    T("ka5", "The Mountain Falls", "Quick notes, big hits, one last chord", "E0:e E2:s E3:s A0:e A2:e r:e E3:e A2:q", "D2+G0+B0:q r:q D2+G0+B0:q r:q", "E0:e E2:s E3:s A0:e A2:e E3:e A2:e D2:q", "G0+B0+e0:q r:q E0+A2+D2:h") ] } ],
[ { name: "A real tune", idea: "Walk a tune across the strings", lines: [
    T("cb1", "Two Bells", "A new note every two beats", "B3:h B0:h", "B0:h r:h", "e0:h B1:h", "B1:h r:h"),
    own(T("cb2", "The Famous Tune", "Walk down three strings, note by note", "e0:h B3:h", "B1:h B0:h", "G2:h G0:h", "G2:h B0:h")),
    own(T("cb3", "Double It", "The same tune, every note twice", "e0:q e0:q B3:q B3:q", "B1:q B1:q B0:q B0:q", "G2:q G2:q G0:q G0:q", "G2:q G2:q B0:h")),
    T("cb4", "The Low Voice", "Start lower, and reach the D string", "B1:h B0:h", "G2:h G0:h", "D3:h D2:h", "D3:h G0:h"),
    own(T("cb5", "Lift Off", "The tune jumps up to a new key", "e2:h e0:h", "B3:h B2:h", "B0:h B2:h", "B3:w")) ] },
  { name: "Tune in two", idea: "A second note under the tune", lines: [
    T("ci1", "Rocking Bells", "Rock between two strings", "B3:e G0:e B3:q B0:e G0:e B0:q", "G0:h. r:q", "e0:e B1:e e0:q B1:e G0:e B1:q", "G0:h. r:q"),
    T("ci2", "Harmony", "The famous tune with a note under it", "B1+e0:h G4+B3:h", "G2+B1:h G0+B0:h", "D3+G2:h D2+G0:h", "D3+G2:h G0+B0:h"),
    T("ci3", "Long and Short", "Hold one, then slip a quick one in", "D2:q. G0:e B3:q B0:q", "B1:q. B0:e G0:h", "G2:q. B1:e G0:q D2:q", "D3:q G2:q B0:h"),
    T("ci4", "Running Water", "One pattern that follows the chords", "B1:e e0:e e3:e e0:e B3:e B0:e B3:q", "B1:e G2:e B1:q B0:e G0:e B0:q", "G2:e D3:e G2:q G0:e D2:e G0:q", "G2:e D3:e G2:q B0:e G0:e B0:q"),
    T("ci5", "New Key", "Two-note shapes in the new key", "B3+e2:h B2+e0:h", "G4+B3:h G2+B2:h", "G0+B0:h G2+B2:h", "B3+e2:w") ] },
  { name: "Cathedral", idea: "Ringing strings and full chords", lines: [
    T("ca1", "Music Box", "Pick across three strings, let them ring", "G0:e B0:e e3:e B0:e G0:e B0:e e3:q", "G0:e B0:e e3:e B0:e G0:h", "G0:e B1:e e0:e B1:e G0:e B1:e e0:q", "G0:e B1:e e0:e B1:e G0:h"),
    T("ca2", "Cathedral", "A chord under every note of the tune", "G0+B1+e0:h D5+G4+B3:h", "D2+G2+B1:h D2+G0+B0:h", "A3+D3+G2:h A3+D2+G0:h", "A3+D3+G2:h D0+G0+B0:h"),
    T("ca3", "Two Voices", "Harmony that moves with the tune", "A3+D2:q. G0:e G0+B3:q B0:q", "G2+B1:q. B0:e D2+G0:h", "D3+G2:q. B1:e D2+G0:q A3+D2:q", "A3+D3:q D3+G2:q G0+B0:h"),
    T("ca4", "Waterfall", "Four quick notes, then rest on one", "B1:s e0:s e3:s e0:s B1:q G0:s B0:s B3:s B0:s G0:q", "G2:s B1:s e0:s B1:s G2:q D2:s G0:s B0:s G0:s D2:q", "D3:s G2:s B1:s G2:s D3:q A3:s D2:s G0:s D2:s A3:q", "D3:s G2:s B1:s G2:s D3:q G0:s B0:s B3:s B0:s G0:q"),
    T("ca5", "Grand Finale", "Big chords in the new key", "G2+B3+e2:h G2+B2+e0:h", "D4+G4+B3:h D4+G2+B2:h", "D0+G0+B0:h D2+G2+B2:h", "G2+B3+e2:w") ] } ],
[ { name: "The whole tune", idea: "Quavers and string changes together", lines: [
    T("ob1", "Wind-Up", "Frets 1 and 2 on the G string", "G2:q G2:q B1:h", "G2:h r:h", "G1:q G1:q B0:h", "G1:h r:h"),
    own(T("ob2", "Falling Blocks", "The famous tune, one quick pair in a bar", "e0:q B0:e B1:e B3:h", "G2:q G2:e B1:e e0:h", "B0:h B3:q e0:q", "B1:q G2:q G2:h")),
    own(T("ob3", "Breather", "Long notes, and fret 1 on the thinnest", "B3:h e1:h", "e0:h B1:h", "B0:h B3:q e0:q", "B1:q G2:q G2:h")),
    own(T("ob4", "Full Speed", "The whole tune, two quick pairs in a bar", "e0:q B0:e B1:e B3:q B1:e B0:e", "G2:q G2:e B1:e e0:q B3:e B1:e", "B0:h B3:q e0:q", "B1:q G2:q G2:h")),
    own(T("ob5", "Last Block", "Long notes, then let the last one ring", "B3:h e1:h", "e0:h B1:h", "B0:h B3:q e0:q", "G2:w")) ] },
  { name: "Level two", idea: "Stack a second note on the tune", lines: [
    T("oi1", "Loading", "Short, jumpy notes. Cut each one off", "G2:e r:e B1:e r:e e0:q B1:q", "G2:q r:q r:h", "G1:e r:e B0:e r:e e0:q B0:q", "G1:q r:q r:h"),
    T("oi2", "Stack Up", "The dotted tune, with one stacked note", "e0:q B0:e B1:e B3:q B1:e B0:e", "G2:q G2:e B1:e e0:q B3:e B1:e", "B0:q. B1:e B3:q e0:q", "G2+B1:q G2:q G2:h"),
    T("oi3", "Long Drop", "Stretch up to fret 5, then fall", "r:e B3:q e1:e e5:q e3:e e1:e", "e0:q. B1:e e0:q B3:e B1:e", "B0:q B0:e B1:e B3:q e0:q", "B1:q G2:q G2:h"),
    T("oi4", "Two Player", "Two notes together on the strong beats", "B0+e0:q B0:e B1:e G1+B3:q B1:e B0:e", "D2+G2:q G2:e B1:e B1+e0:q B3:e B1:e", "G1+B0:q. B1:e G1+B3:q B0+e0:q", "G2+B1:q D2+G2:q D2+G2:h"),
    T("oi5", "Game Over", "Reach up, stack up, and let it ring", "r:e B3:q e1:e e5:q e3:e e1:e", "B1+e0:q. B1:e B1+e0:q B3:e B1:e", "B0:q B0:e B1:e B3:q e0:q", "G2+B1:w") ] },
  { name: "Final boss", idea: "Gallops, climbs and full chords", lines: [
    T("oa1", "Boot Sequence", "Chords that jump in ahead of the beat", "G2+B1+e0:e r:e r:e G2+B1+e0:e r:q B1:e G2:e", "G2+B1+e0:q r:q r:h", "G1+B0+e0:e r:e r:e G1+B0+e0:e r:q B0:e G1:e", "G1+B0+e0:q r:q r:h"),
    T("oa2", "Speed Run", "Gallop on the tune's long notes", "e0:e e0:s e0:s B0:e B1:e B3:e B3:s B3:s B1:e B0:e", "G2:e G2:s G2:s G2:e B1:e e0:e e0:s e0:s B3:e B1:e", "B0:q. B1:e B3:q e0:q", "B1:q G2:e G2:s G2:s G2:h"),
    T("oa3", "High Score", "Climb the neck in two-note shapes", "r:e B3:q B3+e1:e B6+e5:q B5+e3:e B3+e1:e", "B1+e0:q. B1:e B1+e0:q B3:e B1:e", "G1+B0:q B0:e B1:e G1+B3:q B0+e0:q", "G2+B1:q D2+G2:q D2+G2:h"),
    T("oa4", "Full Stack", "Whole chords on the strong beats", "G1+B0+e0:q B0:e B1:e D2+G1+B3:q B1:e B0:e", "D2+G2:q G2:e B1:e G2+B1+e0:q B3:e B1:e", "D2+G1+B0:q. B1:e D2+G1+B3:q G1+B0+e0:q", "D2+G2+B1:q D2+G2:q A0+D2+G2:h"),
    T("oa5", "Final Boss", "The climb, the chords, the last word", "r:e B3:q B3+e1:e B6+e5:q B5+e3:e B3+e1:e", "G0+B1+e0:q. B1:e B1+e0:q B3:e B1:e", "D2+G1+B0:q B0:e B1:e D2+G1+B3:q G1+B0+e0:q", "G2+B1+e0:w") ] } ],
[ { name: "Two quick notes", idea: "One blues riff that moves", lines: [
    T("bb1", "Blue Note", "A string. Fret 3 is the blue note", "A0:q A0:q A3:q A0:q", "A0:h r:h", "A0:q A0:q A3:q A0:q", "A0:h r:h"),
    T("bb2", "Quick Quick", "Your first quavers, on an open string", "A0:e A0:e A0:q A3:h", "A0:e A0:e A0:q A0:h", "A0:e A0:e A0:q A3:h", "A0:e A0:e A0:q A0:h"),
    T("bb3", "Next String Up", "The same riff on the D string, then back", "D0:e D0:e D0:q D3:h", "D0:e D0:e D0:q D0:h", "A0:e A0:e A0:q A3:h", "A0:e A0:e A0:q A0:h"),
    T("bb4", "Three Homes", "One riff, three strings: E, D, A", "E0:q E0:q E3:h", "D0:q D0:q D3:h", "A0:q A0:q A3:h", "E0:h r:h"),
    T("bb5", "Walk It Home", "Three strings, quick notes back in", "E0:e E0:e E0:q E3:h", "D0:e D0:e D0:q D3:h", "A0:e A0:e A0:q A3:h", "E0:h A0:h") ] },
  { name: "Call and answer", idea: "Swing the quavers, slide a shape", lines: [
    T("bi1", "Ask and Answer", "Ask with two notes, answer with four", "G2:e B1:e r:q r:h", "r:q D2:e G0:e G2:q G0:q", "G2:e B1:e r:q D2:q G0:q", "G2:h r:h"),
    T("bi2", "Late to the Party", "Start on the and, and swing it", "r:e D2:e G0:q G2:q B1:e G2:e", "G2:h r:h", "r:q B1:e G2:e G0:q D2:q", "r:h r:e D2:e G0:e G2:e"),
    T("bi3", "Slide the Shape", "One shape. Up a fret for the A chord", "B1+e2:q. B1+e2:e r:h", "B1+e2:q B1+e2:q r:h", "B2+e3:q. B2+e3:e r:h", "B2+e3:q B2+e3:q r:q B3:q"),
    T("bi4", "Turn It Round", "The tune walks down with the chords", "e0:q B3:e B0:e r:q B3:q", "B1:q G2:e D4:e r:h", "r:q B1:e G2:e G0:q D2:q", "D2:h r:h"),
    T("bi5", "Last Call", "The swung tune, ending on two shapes", "r:e B0:e B3:q e0:q B3:e B0:e", "B1:q. G2:e G2:h", "r:q G2:e B1:e e0:q B1:q", "G1+B0:h G2+B2:h") ] },
  { name: "Midnight blues", idea: "Smoky chords that dodge the beat", lines: [
    T("ba1", "Smoky Chords", "A chord on 1, and one just before 3", "G0+B2+e0:q. G0+B2+e0:e r:h", "r:q D2:e G0:e G2:q G0:q", "G0+B2+e0:q. G0+B2+e0:e r:h", "r:h r:e D2:e G0:e D2:e"),
    T("ba2", "Train Whistle", "Slip double stops between single notes", "r:e D2:e G0:q G2+B2:q B1:e G2:e", "B2+e3:q. B2+e3:e r:h", "r:q B5+e5:e B2+e3:e r:q G2+B2:q", "r:h r:e D2:e G0:e G2:e"),
    T("ba3", "Dodge the Beat", "Chords in the gaps, off the beat", "G2+B1+e2:q. G2+B1+e2:e r:e G2+B1+e2:e r:q", "r:q G2+B1+e2:q r:q G2+B1+e2:e r:e", "G0+B2+e0:q. G0+B2+e0:e r:e G0+B2+e0:e r:q", "r:q G0+B2+e0:q r:h"),
    T("ba4", "Chord and Run", "Hit the chord, then run out of it", "G1+B3+e0:q B3:e B0:e r:q B3:q", "G2+B1+e2:q G2:e D4:e r:h", "r:q B1:e G2:e G0:q D2:q", "G1+B3+e0:q. G1+B3+e0:e r:h"),
    T("ba5", "Lights Out", "Runs, chords, and two to finish", "r:e B0:e B3:q G1+B3+e0:q B3:e B0:e", "G2+B1+e2:q. G2:e G2:h", "r:q G2:e B1:e G2+B2+e0:q B1:q", "G1+B0+e0:h G2+B2+e0:h") ] } ],
[ { name: "String swaps", idea: "Swap between two strings", lines: [
    T("rb1", "Swap in the Gap", "Two open strings. Swap while you rest", "B0:q B0:q r:h", "e0:q e0:q r:h", "B0:q B0:q r:h", "e0:q e0:q r:h"),
    T("rb2", "Late Start", "Rest on beat 1, then come in on 2", "r:q e0:q e3:q e0:q", "e0:h r:h", "r:q e0:q e3:q e0:q", "B0:h r:h"),
    T("rb3", "Swap on the Bar", "Swap with no rest, on long notes", "B1:h B1:h", "e0:h e0:h", "B1:h B1:h", "B0:h r:h"),
    T("rb4", "Funky Three", "Swap strings in the middle of a bar", "e0:q e0:q B3:h", "B0:h r:h", "e0:q e0:q B3:h", "B0:h r:h"),
    T("rb5", "Snap Back", "The same tune, with a new ending", "e0:q e0:q B3:h", "B0:h r:h", "e0:q e0:q B3:h", "e0:w") ] },
  { name: "Funky gaps", idea: "The holes matter as much as the notes", lines: [
    T("ri1", "Pop Pop", "One low note, then answer on the and", "E0:q r:q r:h", "r:h r:e B3:e e0:q", "E0:q r:q r:h", "r:q B0:e B3:e r:e B3:e e0:q"),
    T("ri2", "Talk Back", "The funk tune, with a hole in the middle", "r:q D2:e G0:e r:e G2:e G0:e D2:e", "D0:q D2:q r:h", "r:q D2:e G0:e r:e G2:e B0:e B3:e", "B0:h r:h"),
    T("ri3", "Smooth Talk", "Long notes in twos, short ones alone", "G2+B1:h. B0:e G2:e", "B1+e0:h r:h", "r:q B3:q B1:q G2:q", "G0+B0:q r:q r:h"),
    T("ri4", "Stab It", "Quick notes with holes between them", "e0:e r:e e0:e B3:e r:e B0:e r:q", "r:h G0+B0:e r:e G0+B0:q", "e0:e r:e e0:e B3:e r:e B0:e B3:e e0:e", "e3:q. e0:e B3:q B0:q"),
    T("ri5", "Rubber Riff", "Both tunes, then ring out", "r:q D2:e G0:e r:e G2:e G0:e D2:e", "e0:e r:e e0:e B3:e r:e B0:e r:q", "B0+e0:e r:e B0+e0:q r:h", "B0+e0:w") ] },
  { name: "Elastic funk", idea: "Chops that land just off the beat", lines: [
    T("ra1", "Chop Shop", "Chop a chord just after the beat", "D2+G0+B0:e r:e r:s D2+G0+B0:s r:e r:h", "r:h r:e B3:e e0:q", "D2+G0+B0:e r:e r:s D2+G0+B0:s r:e r:h", "r:q B0:e B3:e r:e B3:e e0:q"),
    T("ra2", "Flat Finger", "One finger flat across two strings", "r:q B0+e0:e B3+e3:e r:e B5+e5:e B3+e3:e B0+e0:e", "G0+B3:q B0+e0:q r:h", "r:q B0+e0:e B3+e3:e r:e B5+e5:e B7+e7:e r:e", "B8+e7:h r:h"),
    T("ra3", "Slow Stretch", "Full chords breathe under the tune", "D2+G2+B1:h. B0:e G2:e", "G2+B1+e0:h r:h", "r:q G2+B3:q G2+B1:q D2+G2:q", "D2+G0+B0:q r:q r:h"),
    T("ra4", "Elastic", "A quick echo right after the chord", "G0+B0+e0:e r:s e0:s r:e B3:e r:e B0:e r:q", "r:h r:s G0+B0:s r:e G0+B0:q", "G0+B0+e0:e r:s e0:s r:e B3:e r:e B0:e B3:e e0:e", "B3+e3:q. B0+e0:e G0+B3:q G0+B0:q"),
    T("ra5", "Snap!", "Slides, chops, and one last chord", "r:q B0+e0:e B3+e3:e r:e B5+e5:e B3+e3:e B0+e0:e", "G0+B0+e0:e r:s e0:s r:e B3:e r:e B0:e r:q", "D2+G0+B0:e r:e r:s D2+G0+B0:s r:e r:h", "G0+B0+e0:w") ] } ]
];
// sets 0 to 5 are the songs at Beginner, 6 to 11 at Intermediate, 12 to 17 at Advanced, the same numbers as Bass Along
const SETS = [0, 1, 2].flatMap(l => S.map((s, k) => Object.assign(s[l], { song: B.SETS[k].song }))), L = {}, LIST = [];
SETS.forEach((s, si) => s.lines.forEach((l, i) => { l.set = si; l.i = i; l.part = B.PARTS[i]; L[l.id] = l; LIST.push(l.id); }));

function read(bar){ let t = 0; const hits = []; for(const w of bar.trim().split(/\s+/)){ const [what, d] = w.split(":"), len = LEN[d && d[0]] * (d && d[1] === "." ? 1.5 : 1); if(!len) throw new Error("what length is " + w);
  if(what !== "r") hits.push({ beat: t, len, ns: what.split("+").map(x => { const f = +x.slice(1), s = STR.indexOf(x[0]); if(s < 0 || !(f >= 0 && f <= 12)) throw new Error("what is " + w); return { s, f, m: OPENS[x[0]] + f }; }).sort((a, b) => a.s - b.s) }); t += len; } return { hits, beats: t }; }
const swing = (b, on) => { const k = Math.floor(b + 1e-6), f = b - k; return on ? k + (f <= .5 ? f * 4 / 3 : 2 / 3 + (f - .5) * 2 / 3) : b; };
// the band's bars for a part or the gig, each with the guitar's own bar on it (gtr) and whether the tune is the student's (mine)
const dress = (bars, tab, mine) => bars.map((b, i) => Object.assign({}, b, { gtr: tab(b, i), mine: mine(b) }));
const line = (id, bars) => { const l = L[id]; return dress(B.line(B.SETS[l.set].lines[l.i].id, bars), b => l.bars[b.k], () => l.set >= 6 || !!l.own); };
const gig = i => dress(B.gig(i), b => SETS[i].lines[b.part].bars[b.k], b => i >= 6 || !!SETS[i].lines[b.part].own);

/* bars at a speed. The band's round comes from BassAlong.compile (low = what its bass player plays); notes = what the student plays and is marked on.
   A note: t, beat, len, the string s and fret f of its highest string, m = that pitch (the tune), ns = every string in it, thinnest first */
function compile(bars, bpm){
  const c = B.compile(bars, bpm), s = c.spb, low = c.notes, notes = [];
  bars.forEach((bar, bi) => { const r = read(bar.gtr); if(Math.abs(r.beats - 4) > 1e-6) throw new Error(bar.line + " guitar bar " + (bi + 1) + " is " + r.beats + " beats"); let was = null;
    r.hits.forEach(h => { const a = swing(h.beat, bar.swing), z = swing(h.beat + h.len, bar.swing), ch = bar.chords.filter(q => q.beat <= h.beat + 1e-6).pop(), top = h.ns[0], n = { beat: bi * 4 + a, t: (bi * 4 + a) * s, len: z - a, spb: s, bar: bi, ns: h.ns, s: top.s, f: top.f, m: top.m, chord: ch.name, kick: bar.drums.k.some(x => Math.abs(x - a) < .01), first: ch !== was && notes.length >= 0 };
      was = ch; notes.push(n); }); });
  notes.forEach((n, i) => { n.near = Math.min(.1, .45 * Math.min(i ? n.t - notes[i - 1].t : 9, i < notes.length - 1 ? notes[i + 1].t - n.t : 9)); });
  // where the student has the tune the band leaves it out, and only answers where the student rests
  c.bars = bars.map((b, i) => !b.mine ? b : Object.assign({}, b, { tune: [], reply: (b.reply || []).filter(([x, d]) => !notes.some(n => n.bar === i && n.beat - i * 4 < x + d && n.beat - i * 4 + n.len > x)) }));
  return Object.assign(c, { notes, low, dead: [], top: Math.max(...notes.map(n => n.m)) });
}
/* everything the band plays for a round, and the student's own part too when mine is set (Hear it, and watching). loud = out loud, near a microphone:
   no bass or chords, and the tune goes up by octaves until it's clear of every note the student has */
function events(band, piece, o){
  const top = piece.top + 2, tune = piece.bars.flatMap(b => b.tune.map(x => x[2])); let up = 12; while(tune.length && Math.min(...tune) + up <= top) up += 12;
  const ev = band.events(Object.assign({}, piece, { notes: piece.low }), { set: o.set, loud: o.loud ? up : false, bass: () => !o.loud && !o.warm }), P = o.mine && root.BandSounds && root.BandSounds.loaded ? band.solo() : null;
  if(P) piece.notes.forEach(n => ev.push({ t: n.t, go: at => { const ms = n.ns.map(k => k.m).sort((a, b) => a - b), d = n.len * piece.spb * .93, up = ms[0] >= 55 ? 1.55 : 1, v = (n.beat % 1 ? .88 : 1) * (.96 + Math.random() * .08); ms.length > 1 ? P.strum("warm", at, ms, d, ms.length > 2 ? .9 : .9 * up) : P.guitar("warm", at, ms[0], d, v * up); } }));
  return ev.sort((a, b) => a.t - b.t);
}
// which string they played, from the note heard and the note due: an open string is taken at its word, then the string it was due on if that's within reach
function stringOf(m, n){ const open = STR.findIndex(s => OPENS[s] === m); if(open >= 0) return open; const f = m - OPENS[STR[n.s]]; if(f > 0 && f <= Math.max(4, n.f + 3)) return n.s; const low = STR.findIndex(s => m >= OPENS[s]); return low < 0 ? 5 : low; }
root.GuitarAlong = { SETS, L, LIST, STR, OPENS, line, gig, compile, events, read, swing, stringOf, nameOf: B.nameOf, pc: B.pc };
})(typeof window !== "undefined" ? window : globalThis);
