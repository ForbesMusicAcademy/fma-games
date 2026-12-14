// Made by tools/build-road.py from the Guitar Skills Ladder (Dave's workspace). Don't edit by hand.
window.ROAD_LADDER = {
 "stages": [
  {
   "id": "first-sounds",
   "name": "First Sounds and Root Notes",
   "goal": "I can hold, strum and stop the guitar, play a song's root notes on the open strings in time, tune up, and follow a chord chart."
  },
  {
   "id": "frets",
   "name": "Frets and First Tunes",
   "goal": "I can press a clean note at any fret, play fretted root notes, and play a tune on one string and read it in tab."
  },
  {
   "id": "two-finger",
   "name": "Two-Finger Chords",
   "goal": "I can play Em, Easy-G and Easy-C, change between any two of them in time, and sing while I strum."
  },
  {
   "id": "strumming",
   "name": "Quavers and Strumming",
   "goal": "I can play quavers and rests, strum down-up patterns with missed strums, and mute with either hand."
  },
  {
   "id": "d-am",
   "name": "D and Am",
   "goal": "I can play D and Am, follow a song's sections, play loud and soft, strum in 3 and in 6, and use a capo."
  },
  {
   "id": "riffs",
   "name": "Riffs and Power Chords",
   "goal": "I can pick down-up, play riffs with slides, hammer-ons and pull-offs, and play power chords."
  },
  {
   "id": "across",
   "name": "Across the Strings",
   "goal": "I can play tunes and riffs across two and three strings, and count dotted rhythms."
  },
  {
   "id": "more-chords",
   "name": "More Chords",
   "goal": "I can play F, A, E and Dm, and upgrade Easy-G and Easy-C to full G and full C."
  },
  {
   "id": "notes",
   "name": "Notes on the Neck",
   "goal": "I can name every note on the low E and A strings, including sharps, flats and octaves."
  },
  {
   "id": "blues",
   "name": "Blues and Beyond",
   "goal": "I can play a 12-bar blues with seventh chords and a shuffle feel, and pick through a chord."
  }
 ],
 "steps": [
  {
   "id": "meet",
   "stage": "first-sounds",
   "title": "Meet the guitar",
   "can": "I can point to the body, neck, headstock, tuning pegs, nut, frets, strings and bridge.",
   "needs": []
  },
  {
   "id": "hold",
   "stage": "first-sounds",
   "title": "Hold the guitar",
   "can": "I can sit tall with the guitar on my leg, its back against my tummy, the neck pointing a little up and my strumming arm resting over the top.",
   "needs": [
    "meet"
   ]
  },
  {
   "id": "pick",
   "stage": "first-sounds",
   "title": "Hold the pick",
   "can": "I can hold the pick between my thumb and the side of my first finger, with just the tip showing.",
   "needs": [
    "hold"
   ]
  },
  {
   "id": "strum",
   "stage": "first-sounds",
   "title": "First strum",
   "can": "I can strum down across all six open strings in one smooth movement, thickest string to thinnest.",
   "needs": [
    "pick"
   ]
  },
  {
   "id": "stop",
   "stage": "first-sounds",
   "title": "Stop the sound",
   "can": "I can stop all the strings ringing by laying my strumming hand flat on them.",
   "needs": [
    "strum"
   ]
  },
  {
   "id": "beat",
   "stage": "first-sounds",
   "title": "The beat",
   "can": "I can clap or tap a steady beat with my teacher or a track, counting 1 2 3 4.",
   "needs": []
  },
  {
   "id": "bars",
   "stage": "first-sounds",
   "title": "Bars",
   "can": "I can count 1 2 3 4 over and over, land a clap on every beat 1, and start together after a count-in.",
   "needs": [
    "beat"
   ]
  },
  {
   "id": "semibreves",
   "stage": "first-sounds",
   "title": "Semibreves: one strum a bar",
   "can": "I can strum on beat 1 and let it ring while I count 2 3 4, bar after bar.",
   "needs": [
    "bars",
    "strum"
   ]
  },
  {
   "id": "strings",
   "stage": "first-sounds",
   "title": "String names",
   "can": "I can name the open strings from thickest to thinnest: E A D G B E.",
   "needs": [
    "hold"
   ]
  },
  {
   "id": "pickone",
   "stage": "first-sounds",
   "title": "Pick one string",
   "can": "I can pick any open string my teacher names, without hitting the strings next to it.",
   "needs": [
    "pick",
    "strings"
   ]
  },
  {
   "id": "roots",
   "stage": "first-sounds",
   "title": "Root notes",
   "can": "I can play the root of each chord my teacher calls on the matching open string, as semibreves.",
   "needs": [
    "strings",
    "pickone",
    "semibreves"
   ]
  },
  {
   "id": "highlow",
   "stage": "first-sounds",
   "title": "High and low",
   "can": "I can tell which of two sounds is higher, and I know the thickest string sounds lowest.",
   "needs": [
    "strum"
   ]
  },
  {
   "id": "alphabet",
   "stage": "first-sounds",
   "title": "The musical alphabet",
   "can": "I can say the musical alphabet forwards and backwards from any letter (after G comes A again).",
   "needs": []
  },
  {
   "id": "tune",
   "stage": "first-sounds",
   "title": "Tune up",
   "can": "I can pick a string, read the tuner, and turn the right peg slowly until it's in tune.",
   "needs": [
    "meet",
    "highlow",
    "strings",
    "pickone"
   ]
  },
  {
   "id": "hearchange",
   "stage": "first-sounds",
   "title": "Hear the change",
   "can": "I can put my hand up right when the chord changes in a two-chord song.",
   "needs": [
    "roots",
    "bars"
   ]
  },
  {
   "id": "chart",
   "stage": "first-sounds",
   "title": "Chord charts",
   "can": "I can follow a chord chart bar by bar and play the root notes from it.",
   "needs": [
    "bars",
    "roots"
   ]
  },
  {
   "id": "minims",
   "stage": "first-sounds",
   "title": "Minims: two a bar",
   "can": "I can play root notes as minims, on beats 1 and 3, changing on beat 1.",
   "needs": [
    "semibreves",
    "roots",
    "chart"
   ]
  },
  {
   "id": "crotchets",
   "stage": "first-sounds",
   "title": "Crotchets: one every beat",
   "can": "I can play root notes or strums on every beat, 1 2 3 4, and keep it steady with a track.",
   "needs": [
    "beat",
    "strum",
    "minims",
    "roots"
   ]
  },
  {
   "id": "keepgoing",
   "stage": "first-sounds",
   "title": "Keep going",
   "can": "I can keep counting when I lose my place and come back in on the next beat 1.",
   "needs": [
    "bars",
    "chart"
   ]
  },
  {
   "id": "fingers",
   "stage": "frets",
   "title": "Finger numbers",
   "can": "I can show finger 1, 2, 3 or 4 when my teacher calls it (1 pointer, 2 middle, 3 ring, 4 pinky).",
   "needs": []
  },
  {
   "id": "fret",
   "stage": "frets",
   "title": "Fretting a note",
   "can": "I can press a fingertip just behind any fret my teacher names and pick a clean note with no buzz, and I know each fret towards the body sounds a little higher.",
   "needs": [
    "meet",
    "hold",
    "fingers",
    "pickone",
    "highlow"
   ]
  },
  {
   "id": "frettedroots",
   "stage": "frets",
   "title": "Fretted root notes",
   "can": "I can play the roots G (low E string, fret 3), C (A string, fret 3) and F (low E string, fret 1) in time from a chord chart.",
   "needs": [
    "roots",
    "fret",
    "chart"
   ]
  },
  {
   "id": "byear",
   "stage": "frets",
   "title": "Find it by ear",
   "can": "I can hear 2 or 3 notes played on one string and find them on my guitar.",
   "needs": [
    "highlow",
    "fret"
   ]
  },
  {
   "id": "onestring",
   "stage": "frets",
   "title": "One-string tunes",
   "can": "I can play a tune I know on one string, moving my finger up and down to any fret from 0 to 12.",
   "needs": [
    "fret",
    "crotchets",
    "minims",
    "byear"
   ]
  },
  {
   "id": "tab",
   "stage": "frets",
   "title": "Reading tab",
   "can": "I can read a line of tab: each line is a string, each number is a fret, 0 is open, left to right.",
   "needs": [
    "highlow",
    "strings",
    "fret",
    "onestring"
   ]
  },
  {
   "id": "fpf",
   "stage": "frets",
   "title": "A finger for each fret",
   "can": "I can play frets 1, 2, 3 and 4 on one string with fingers 1, 2, 3 and 4, keeping my fingers close to the strings.",
   "needs": [
    "fingers",
    "fret"
   ]
  },
  {
   "id": "diagram",
   "stage": "two-finger",
   "title": "Chord diagrams",
   "can": "I can read a chord diagram: the strings run down, the frets go across, dots show where fingers go, o means play it open, x means don't play it.",
   "needs": [
    "strings",
    "fingers",
    "fret"
   ]
  },
  {
   "id": "curved",
   "stage": "two-finger",
   "title": "Curved fingers",
   "can": "I can press fret 2 of the D string with a curved finger, then pick the D and the open G next to it and hear both ring.",
   "needs": [
    "fret",
    "pickone"
   ]
  },
  {
   "id": "Em",
   "stage": "two-finger",
   "title": "Em, my first chord",
   "can": "I can play Em (fingers 1 and 2 on fret 2 of the A and D strings) and strum all six strings so every string rings.",
   "needs": [
    "diagram",
    "strum",
    "curved"
   ]
  },
  {
   "id": "EasyG",
   "stage": "two-finger",
   "title": "Easy-G",
   "can": "I can play Easy-G (finger 2 on fret 3 of the low E, finger 1 on fret 2 of the A) and strum all six strings.",
   "needs": [
    "diagram",
    "strum",
    "curved"
   ]
  },
  {
   "id": "change",
   "stage": "two-finger",
   "title": "My first chord change",
   "can": "I can change between Em and Easy-G without stopping the count: finger 1 stays down and only finger 2 moves.",
   "needs": [
    "Em",
    "EasyG",
    "semibreves",
    "minims",
    "crotchets",
    "chart",
    "hearchange"
   ]
  },
  {
   "id": "fixit",
   "stage": "two-finger",
   "title": "Fix the hard bit",
   "can": "I can find the change that trips me up, loop just those two chords until it's easy, then play it in the song again.",
   "needs": [
    "change"
   ]
  },
  {
   "id": "majmin",
   "stage": "two-finger",
   "title": "Major and minor",
   "can": "I can tell by ear whether a chord sounds bright like G or dark like Em, and I know the little m means minor.",
   "needs": [
    "Em",
    "EasyG",
    "highlow"
   ]
  },
  {
   "id": "aim",
   "stage": "two-finger",
   "title": "Aim the strum",
   "can": "I can start a strum on the A string so the low E stays quiet.",
   "needs": [
    "strum",
    "pickone",
    "strings"
   ]
  },
  {
   "id": "EasyC",
   "stage": "two-finger",
   "title": "Easy-C",
   "can": "I can play Easy-C (finger 2 on fret 3 of the A string, finger 1 on fret 2 of the D) and strum from the A string.",
   "needs": [
    "diagram",
    "aim",
    "curved"
   ]
  },
  {
   "id": "singstrum",
   "stage": "two-finger",
   "title": "Sing and strum",
   "can": "I can sing a song I know while I strum it, starting with one strum a bar.",
   "needs": [
    "EasyC",
    "semibreves"
   ]
  },
  {
   "id": "shapeshift",
   "stage": "two-finger",
   "title": "Shape shift",
   "can": "I can change between Easy-G and Easy-C by keeping the shape and moving both fingers across one string together.",
   "needs": [
    "EasyG",
    "EasyC",
    "change"
   ]
  },
  {
   "id": "liftland",
   "stage": "two-finger",
   "title": "Lift and land",
   "can": "I can change between Em and Easy-C, lifting both fingers together and landing them together.",
   "needs": [
    "Em",
    "EasyC",
    "change"
   ]
  },
  {
   "id": "rests",
   "stage": "strumming",
   "title": "Rests",
   "can": "I can play 'strum, strum, stop, stop' patterns, stopping the strings on the rests, and come in on time when a tune starts after a rest.",
   "needs": [
    "stop",
    "crotchets"
   ]
  },
  {
   "id": "quavers",
   "stage": "strumming",
   "title": "Quavers: two every beat",
   "can": "I can count '1 & 2 & 3 & 4 &' and play two even down-strokes in every beat.",
   "needs": [
    "crotchets"
   ]
  },
  {
   "id": "palmmute",
   "stage": "strumming",
   "title": "Palm muting",
   "can": "I can rest the side of my picking hand on the strings next to the bridge and chug steady quavers.",
   "needs": [
    "stop",
    "quavers",
    "pickone",
    "pick",
    "meet"
   ]
  },
  {
   "id": "upstrum",
   "stage": "strumming",
   "title": "Up-strums",
   "can": "I can strum quavers down-up: down on the numbers, up on the '&'s, my hand swinging like a pendulum.",
   "needs": [
    "quavers",
    "strum"
   ]
  },
  {
   "id": "missup",
   "stage": "strumming",
   "title": "Miss an up-strum",
   "can": "I can keep the down-up swing going and miss some up-strums, to play patterns like 'Down, Down-Up, Down, Down-Up'.",
   "needs": [
    "upstrum"
   ]
  },
  {
   "id": "missdown",
   "stage": "strumming",
   "title": "Miss a down-strum",
   "can": "I can miss the down-strum on beat 3 to play 'Down, Down-Up, Up-Down-Up'.",
   "needs": [
    "missup"
   ]
  },
  {
   "id": "copystrum",
   "stage": "strumming",
   "title": "Copy that strum",
   "can": "I can hear a one-bar strum pattern and play it back.",
   "needs": [
    "missdown"
   ]
  },
  {
   "id": "twoperbar",
   "stage": "strumming",
   "title": "Two chords in a bar",
   "can": "I can play a bar with two chords in it, two beats each, changing on beat 3.",
   "needs": [
    "chart",
    "minims",
    "change"
   ]
  },
  {
   "id": "leaveearly",
   "stage": "strumming",
   "title": "Leave early",
   "can": "I can let my fingers leave on the last '&' of the bar so the next chord lands right on beat 1.",
   "needs": [
    "upstrum",
    "change"
   ]
  },
  {
   "id": "fhmute",
   "stage": "strumming",
   "title": "Mute with the fretting hand",
   "can": "I can stop a chord by easing my fretting fingers off (still touching the strings), and strum the muted strings for a 'chk'.",
   "needs": [
    "Em",
    "stop",
    "upstrum"
   ]
  },
  {
   "id": "D",
   "stage": "d-am",
   "title": "D",
   "can": "I can play D (fingers 1, 3 and 2 make a triangle on the G, B and high e strings) and strum from the D string.",
   "needs": [
    "diagram",
    "aim",
    "liftland",
    "EasyC"
   ]
  },
  {
   "id": "Am",
   "stage": "d-am",
   "title": "Am",
   "can": "I can play Am and change from Em to Am keeping finger 2 down on the D string.",
   "needs": [
    "diagram",
    "aim",
    "change",
    "Em"
   ]
  },
  {
   "id": "sections",
   "stage": "d-am",
   "title": "Song sections",
   "can": "I can follow a song map with an intro, verses and choruses and always know where we are.",
   "needs": [
    "chart",
    "keepgoing"
   ]
  },
  {
   "id": "dynamics",
   "stage": "d-am",
   "title": "Loud and soft",
   "can": "I can strum the same pattern softly and loudly, and build up from soft to loud when the song asks.",
   "needs": [
    "strum",
    "crotchets",
    "sections"
   ]
  },
  {
   "id": "threefour",
   "stage": "d-am",
   "title": "Three beats in a bar",
   "can": "I can count and strum in 3 (1 2 3, 1 2 3), with beat 1 the strongest.",
   "needs": [
    "bars",
    "crotchets",
    "dynamics"
   ]
  },
  {
   "id": "sixeight",
   "stage": "d-am",
   "title": "Six beats in a bar",
   "can": "I can count 1 2 3 4 5 6 with the weight on 1 and 4, and strum along in 6.",
   "needs": [
    "threefour",
    "quavers"
   ]
  },
  {
   "id": "capo",
   "stage": "d-am",
   "title": "The capo",
   "can": "I can clip a capo behind a fret, play shapes I know, and know the capo makes everything sound higher.",
   "needs": [
    "fret",
    "change",
    "highlow"
   ]
  },
  {
   "id": "altpick",
   "stage": "riffs",
   "title": "Down-up picking",
   "can": "I can pick quavers down-up on one string: down on the numbers, up on the '&'s.",
   "needs": [
    "upstrum",
    "quavers",
    "pickone"
   ]
  },
  {
   "id": "slides",
   "stage": "riffs",
   "title": "Slides",
   "can": "I can pick a note and slide the same finger along the string to another fret, keeping it pressed so the new note sounds without picking.",
   "needs": [
    "fret",
    "tab",
    "onestring"
   ]
  },
  {
   "id": "hammer",
   "stage": "riffs",
   "title": "Hammer-ons",
   "can": "I can pick a note, then tap another finger down hard on a higher fret of the same string so it sounds without picking.",
   "needs": [
    "fpf",
    "tab"
   ]
  },
  {
   "id": "pulloff",
   "stage": "riffs",
   "title": "Pull-offs",
   "can": "I can pick a fretted note and flick the finger off sideways so a lower note (or the open string) sounds.",
   "needs": [
    "hammer"
   ]
  },
  {
   "id": "smallstrum",
   "stage": "riffs",
   "title": "Two-string strums",
   "can": "I can strum just two neighbouring strings (like the low E and A) and stop before the others ring.",
   "needs": [
    "aim",
    "palmmute"
   ]
  },
  {
   "id": "openpower",
   "stage": "riffs",
   "title": "Open power chords",
   "can": "I can play E5, A5 and D5 (open root, finger 1 on fret 2 of the next string) and strum just those two strings.",
   "needs": [
    "smallstrum",
    "fret",
    "strings",
    "fhmute"
   ]
  },
  {
   "id": "power",
   "stage": "riffs",
   "title": "Moving power chords",
   "can": "I can play G5, C5 and F5 (finger 1 on a root I already know, finger 3 two frets higher on the next string).",
   "needs": [
    "openpower",
    "frettedroots",
    "fpf",
    "shapeshift"
   ]
  },
  {
   "id": "crossing",
   "stage": "across",
   "title": "Stepping across",
   "can": "I can play a tune that walks from one string onto the next without a gap.",
   "needs": [
    "onestring",
    "tab",
    "fpf"
   ]
  },
  {
   "id": "backforth",
   "stage": "across",
   "title": "Back and forth",
   "can": "I can play riffs that jump back and forth between two neighbouring strings, like bouncing back to an open string between notes.",
   "needs": [
    "crossing",
    "altpick"
   ]
  },
  {
   "id": "threestrings",
   "stage": "across",
   "title": "Three strings",
   "can": "I can play a tune across the G, B and high e strings, using a finger for each fret.",
   "needs": [
    "crossing",
    "fpf"
   ]
  },
  {
   "id": "dots",
   "stage": "across",
   "title": "Dotted minims",
   "can": "I can count and hold a dotted minim for 3 beats, in 4/4 and as a whole bar of 3/4.",
   "needs": [
    "minims",
    "crotchets",
    "threefour"
   ]
  },
  {
   "id": "dottedcrotchet",
   "stage": "across",
   "title": "Dotted crotchets",
   "can": "I can play the long-short rhythm of a dotted crotchet and a quaver, counting '1 (& 2) &'.",
   "needs": [
    "dots",
    "quavers"
   ]
  },
  {
   "id": "F",
   "stage": "more-chords",
   "title": "F (the Fmaj7 shape)",
   "can": "I can play F (finger 3 on fret 3 of the D string, finger 2 on fret 2 of the G, finger 1 on fret 1 of the B), strum from the D string, and change from Am keeping finger 1 on the B string.",
   "needs": [
    "Am",
    "D"
   ]
  },
  {
   "id": "A",
   "stage": "more-chords",
   "title": "A",
   "can": "I can play A (fingers 1, 2 and 3 side by side on fret 2 of the D, G and B strings) and strum from the A string.",
   "needs": [
    "diagram",
    "aim"
   ]
  },
  {
   "id": "E",
   "stage": "more-chords",
   "title": "E",
   "can": "I can play E by moving the whole Am shape one string over towards the low E, and strum all six strings.",
   "needs": [
    "Am",
    "shapeshift"
   ]
  },
  {
   "id": "Dm",
   "stage": "more-chords",
   "title": "Dm",
   "can": "I can play Dm and strum from the D string.",
   "needs": [
    "D",
    "diagram",
    "majmin"
   ]
  },
  {
   "id": "fullG",
   "stage": "more-chords",
   "title": "Full G",
   "can": "I can turn Easy-G into full G by adding finger 3 on fret 3 of the high e string.",
   "needs": [
    "EasyG",
    "fingers",
    "liftland"
   ]
  },
  {
   "id": "fullC",
   "stage": "more-chords",
   "title": "Full C",
   "can": "I can play full C (finger 3 on fret 3 of the A string, finger 2 on fret 2 of the D, finger 1 on fret 1 of the B) and strum from the A string.",
   "needs": [
    "diagram",
    "aim",
    "EasyC",
    "liftland"
   ]
  },
  {
   "id": "notesEA",
   "stage": "notes",
   "title": "Notes on the low E and A strings",
   "can": "I can find any note from A to G on the low E and A strings, up to fret 12, and put a power chord on any of them.",
   "needs": [
    "alphabet",
    "fret",
    "strings",
    "frettedroots",
    "power"
   ]
  },
  {
   "id": "octaves",
   "stage": "notes",
   "title": "Octaves",
   "can": "I can show that fret 12 is the same note as the open string, and hear that it sounds the same, only higher.",
   "needs": [
    "notesEA",
    "highlow"
   ]
  },
  {
   "id": "sharps",
   "stage": "notes",
   "title": "Sharps and flats",
   "can": "I can name the frets between letters: one fret up is sharp (#), one fret down is flat (b), so F# and Gb are the same fret.",
   "needs": [
    "notesEA"
   ]
  },
  {
   "id": "blues",
   "stage": "blues",
   "title": "The 12-bar blues",
   "can": "I can play the 12-bar blues in A (A A A A, D D A A, E D A E) from memory, counting the bars.",
   "needs": [
    "A",
    "D",
    "E",
    "chart",
    "bars"
   ]
  },
  {
   "id": "sevenths",
   "stage": "blues",
   "title": "Bluesy sevenths: E7 and A7",
   "can": "I can turn E into E7 and A into A7 by lifting one finger, and hear the bluesy sound.",
   "needs": [
    "E",
    "A"
   ]
  },
  {
   "id": "D7",
   "stage": "blues",
   "title": "D7",
   "can": "I can play D7 and use A7, D7 and E7 in the 12-bar blues.",
   "needs": [
    "D",
    "sevenths",
    "blues"
   ]
  },
  {
   "id": "shuffle",
   "stage": "blues",
   "title": "The shuffle feel",
   "can": "I can play the 12-bar riff with a shuffle feel (long-short, long-short) by ear.",
   "needs": [
    "blues",
    "quavers"
   ]
  },
  {
   "id": "arpeggio",
   "stage": "blues",
   "title": "Pick through a chord",
   "can": "I can hold a chord and pick its strings one at a time, starting from the root, letting them ring.",
   "needs": [
    "Am",
    "backforth"
   ]
  }
 ]
};
