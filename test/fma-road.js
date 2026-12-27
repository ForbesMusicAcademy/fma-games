/* The guitar skill map (Dave, 14 Dec 2026): the Guitar Skills Ladder as a skill tree. Load after fma-student.js,
   player-art.js, fma-picks.js and road-ladder.js (made from the ladder by tools/build-road.py).

   The skills, their titles, "I can" lines and what each one NEEDS all come from the ladder, whose check.py proves no skill
   needs something taught after it. A skill opens the moment everything it needs is done, so several are always open: a
   player chooses, and can leave a hard one for later and go down another path. This file adds how each skill is shown to
   be done (CHECKS), which of the four paths it sits on (PATHS), which skill opens each game and menu part (GAMES, FEATURES)
   and the rewards (stars, levels, treasure chests).

   How a skill gets done:
     - its check is passed on the map (picture quiz, strum, note, beat, chord change), earning 1 to 3 stars, or
     - the game it points at already shows it (a bronze Em in Chord Quest, 3 stars in a Song Pack): read straight from the
       game's save, and everything that skill needs counts as done too, or
     - Dave types his teacher code in a lesson (one skill, or it and everything it needs).
   Listening checks hear attacks (a strum, a picked note, a chord as it's struck), never how long something is held: the
   listener is good at the first and poor at the second.

   Hand-holding: below level GUIDE_UNTIL an arrow suggests a skill and only the next ring of locked skills shows; the fog
   lifts as the player levels up. Nothing is ever taken away, no timers (practice-games-framework red lines).

   FMARoad.status()          -> { done, open, stars (per skill), total, level, current (suggested), all, next, from }
   FMARoad.complete(id, how, stars) -> { stars, was, chests, games, features, unlocked, levelUp }
   FMARoad.tried(id)         a "try a different skill" (2 or more marks the skill as one to come back to)
   FMARoad.teacher(id, all)  Dave's code
   FMARoad.gameOpen(href) / featureOpen(id) / fresh() / nextGame()
   FMARoad.TEACHER_CODE      the code Dave types (change it here) */
(function(){
  const L = window.ROAD_LADDER || { stages: [], steps: [] };
  const STAGES = L.stages.map((s, i) => Object.assign({ i }, s));
  const SI = {}; STAGES.forEach(s => SI[s.id] = s.i);
  const STEPS = L.steps.map((s, i) => Object.assign({ i, si: SI[s.stage] }, s));
  const BY = {}; STEPS.forEach(s => BY[s.id] = s);
  const TEACHER_CODE = "2580";

  /* ---------------- reading the games' own saves ---------------- */
  const k = n => window.fmaKey ? fmaKey(n) : n;
  const read = n => { try{ return JSON.parse(localStorage.getItem(k(n))) || null; }catch(e){ return null; } };
  const has = n => { try{ return localStorage.getItem(k(n)) != null; }catch(e){ return false; } };
  // Chord Quest: bronze (learned) or better on a chord
  const chord = name => { const P = read("fma-home-chords-v1"), c = P && P.cards && P.cards[name]; return !!(c && (c.grad || c.everGrad)); };
  // stars in a Song Pack (guitar), counting every song in the pack
  const packStars = id => { const P = read("fma-tabs-v2"); if(!P || !P.songs) return 0;
    return Object.entries(P.songs).filter(([key]) => key.startsWith(id + ":")).reduce((a, [, r]) => a + (Number(r.stars) || 0), 0); };
  // stars in a Riff Lab lab (riff ids start "lab3-")
  const labStars = n => { const P = read("fma-riffs-v1"); if(!P || !P.songs) return 0;
    return Object.entries(P.songs).filter(([key]) => key.startsWith("lab" + n + "-")).reduce((a, [, r]) => a + (Number(r.stars) || 0), 0); };
  const tuned = () => { const P = read("fma-tuner-v1"); return !!(P && P.runs > 0); };

  /* ---------------- the checks, one per step ----------------
     cards   a picture quiz: three cards, pick the right one (tap it, then strum or tap to lock it in). qs: the questions
             (built in road.html's QUIZ, by name); need: how many right answers pass
     strum   strum n times
     stop    strum, then stop the strings, n times
     note    play each target (a note name or MIDI number; the octave doesn't matter unless exact); hear: the road plays it
             first and hides the name; seq: in order
     beat    keep time: one bar counted in out loud, then the beat is shown, not heard. hits = beats in the bar to play on
             (0 = beat 1, 1.5 = the "&" of beat 2); bpm; bars; beats per bar; hide: bars where the beat disappears (keep
             counting); dyn: "soft"/"loud" per bar; hear: the road plays the pattern first
     chords  play each chord in turn, `beats` beats each (a chord counts when it rings at any point in its bars)
     game    done in a game; test() reads the game's save. Placing a student uses these.
     teacher only Dave can tick it off (none at the moment: every step has a check of its own) */
  const CHECKS = {
    // 1. First Sounds and Root Notes
    meet:       { type: "cards", qs: "parts", need: 4 },
    hold:       { type: "cards", qs: "hold", need: 3 },
    pick:       { type: "cards", qs: "pick", need: 2 },
    strum:      { type: "strum", n: 4, say: "Strum down across all six strings, thickest to thinnest. Do it 4 times." },
    stop:       { type: "stop", n: 3, say: "Strum, then lay your strumming hand flat on the strings to stop the sound. Do it 3 times." },
    beat:       { type: "beat", bpm: 80, bars: 4, hits: [0, 1, 2, 3], say: "Clap or strum on every beat. Count 1 2 3 4 out loud." },
    bars:       { type: "beat", bpm: 80, bars: 4, hits: [0], say: "Count 1 2 3 4 out loud and clap or strum only on beat 1." },
    semibreves: { type: "beat", bpm: 80, bars: 4, hits: [0], say: "Strum on beat 1, then count 2 3 4 before the next strum." },
    // play-it checks in place of picture quizzes wherever the mic can hear it (16 Dec 2026, Dave: "challenges playable by an
    // instrument where possible"). What's left as a quiz (holding the guitar, ear and theory ideas) earns at most 1 star.
    strings:    { type: "note", targets: [40, 45, 50, 55, 59, 64], n: 4, show: "sname", say: "Each string has a name. Play the string you see." },
    pickone:    { type: "note", targets: [40, 45, 50, 55, 59, 64], n: 4, show: "string", say: "Pick just the string you see named. Only that one!" },
    roots:      { type: "note", targets: ["E:Em", "A:Am", "D:D", "G:G", "E:E", "A:A"], n: 4, show: "root", say: "Play the root note of each chord on its open string." },
    highlow:    { type: "note", targets: [40, 64], seq: true, rounds: 2, octave: true, show: "highlow", say: "Play the lowest-sounding string, then the highest. Twice." },
    alphabet:   { type: "note", targets: [45, 59, 50, 40, 55], seq: true, rounds: 1, show: "alpha", say: "The musical alphabet goes A B C D E F G. Play the open strings in alphabet order." },
    tune:       { type: "game", href: "tuner.html?road", game: "Tune Up", test: tuned, say: "Tune all six strings in Tune Up." },
    hearchange: { type: "cards", qs: "hearchange", need: 3 },
    chart:      { type: "note", targets: ["E:Em", "G:G", "A:Am", "D:D"], seq: true, rounds: 2, show: "chart", say: "Read the chart left to right: play each chord's root note on its open string." },
    minims:     { type: "beat", bpm: 80, bars: 4, hits: [0, 2], say: "Play on beats 1 and 3. Count 1 2 3 4." },
    crotchets:  { type: "beat", bpm: 90, bars: 4, hits: [0, 1, 2, 3], say: "Play on every beat: 1 2 3 4. Keep it steady." },
    keepgoing:  { type: "beat", bpm: 80, bars: 6, hits: [0], hide: [2, 3], say: "Play on beat 1. The beat will disappear for two bars: keep counting and come back in on beat 1." },
    // 2. Frets and First Tunes
    fingers:    { type: "cards", qs: "fingers", need: 3 },
    fret:       { type: "note", targets: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50], n: 4, show: "fret", strings: [40, 45], say: "Press just behind the fret and pick a clean note." },
    frettedroots: { type: "note", targets: ["G:G", "C:C", "F:F"], n: 4, show: "fretroot", say: "Play the fretted root of each chord: G on the low E (fret 3), C on the A (fret 3), F on the low E (fret 1)." },
    byear:      { type: "note", targets: [40, 41, 43, 45, 47, 48], n: 3, hear: true, show: "ear", say: "Listen, then find the note on your low E string." },
    onestring:  { type: "game", href: "songs.html#first", game: "Song Packs", test: () => packStars("first") >= 3, say: "Win 3 badges in the First Notes song pack." },
    tab:        { type: "note", targets: [{ s: 40, f: 3 }, { s: 45, f: 2 }, { s: 40, f: 0 }, { s: 45, f: 3 }, { s: 50, f: 2 }, { s: 40, f: 1 }], n: 4, show: "tab", say: "Read the tab: the line is the string, the number is the fret. Play it." },
    fpf:        { type: "note", targets: [46, 47, 48, 49], seq: true, rounds: 2, show: "fpf", say: "On the A string, play frets 1, 2, 3, 4 with fingers 1, 2, 3, 4. Twice." },
    // 3. Two-Finger Chords
    diagram:    { type: "chords", seq: ["Em"], beats: 4, bpm: 60, rounds: 3, nolabel: true, say: "Read the chord diagram: dots are your fingers, numbers say which finger. Play the chord it shows." },
    curved:     { type: "chords", seq: ["D2G"], beats: 4, bpm: 60, rounds: 3, say: "Finger 2 on fret 2 of the D string, curved. Strum the D and the open G together." },
    Em:         { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("Em"), say: "Win a bronze trophy for Em in Chord Quest." },
    EasyG:      { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("G"), say: "Win a bronze trophy for Easy-G in Chord Quest." },
    change:     { type: "chords", seq: ["Em", "G"], beats: 4, bpm: 60, rounds: 2, say: "Change between Em and Easy-G. Keep finger 1 down, only finger 2 moves." },
    fixit:      { type: "cards", qs: "fixit", need: 2 },
    majmin:     { type: "cards", qs: "majmin", need: 4 },
    aim:        { type: "cards", qs: "aim", need: 2 },
    EasyC:      { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("C"), say: "Win a bronze trophy for Easy-C in Chord Quest." },
    singstrum:  { type: "beat", bpm: 70, bars: 8, hits: [0], say: "Sing a song you know while you strum, one strum a bar. Keep the strums on beat 1." },
    shapeshift: { type: "chords", seq: ["G", "C"], beats: 4, bpm: 60, rounds: 2, say: "Change between Easy-G and Easy-C: keep the shape and move both fingers across one string." },
    liftland:   { type: "chords", seq: ["Em", "C"], beats: 4, bpm: 60, rounds: 2, say: "Change between Em and Easy-C: lift both fingers together, land them together." },
    // 4. Quavers and Strumming
    rests:      { type: "beat", bpm: 80, bars: 4, hits: [0, 1], rest: true, say: "Strum, strum, stop, stop. Stop the strings on beats 3 and 4." },
    quavers:    { type: "beat", bpm: 66, bars: 4, hits: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], say: "Two even strums in every beat: 1 & 2 & 3 & 4 &." },
    palmmute:   { type: "game", href: "songs.html?lab#lab2", game: "Riff Lab", test: () => labStars(2) >= 3, say: "Win 3 badges in Riff Lab 2: Palm Mutes." },
    upstrum:    { type: "beat", bpm: 70, bars: 4, hits: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], say: "Down on the numbers, up on the &s. Swing like a pendulum." },
    missup:     { type: "beat", bpm: 70, bars: 4, hits: [0, 1, 1.5, 2, 3, 3.5], say: "Down, Down-Up, Down, Down-Up. Keep swinging, just miss some up-strums." },
    missdown:   { type: "beat", bpm: 70, bars: 4, hits: [0, 1, 1.5, 2.5, 3, 3.5], say: "Down, Down-Up, Up-Down-Up. Miss the down-strum on beat 3." },
    copystrum:  { type: "beat", bpm: 70, bars: 2, hits: "copy", hear: true, rounds: 3, say: "Listen to the strum pattern, then play it back." },
    twoperbar:  { type: "chords", seq: ["Em", "G", "Em", "G", "G", "C", "G", "C"], beats: 2, bpm: 60, rounds: 1, say: "Two chords in a bar, two beats each. Change on beat 3." },
    leaveearly: { type: "chords", seq: ["G", "C", "Em", "C"], beats: 4, bpm: 72, rounds: 2, early: true, say: "Let your fingers leave on the last & so the next chord lands right on beat 1." },
    fhmute:     { type: "stop", n: 3, say: "Strum, then relax your fretting hand fingers across the strings to stop the sound. Do it 3 times." },
    // 5. D and Am
    D:          { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("D"), say: "Win a bronze trophy for D in Chord Quest." },
    Am:         { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("Am"), say: "Win a bronze trophy for Am in Chord Quest." },
    sections:   { type: "cards", qs: "sections", need: 3 },
    dynamics:   { type: "beat", bpm: 80, bars: 4, hits: [0, 1, 2, 3], dyn: ["soft", "soft", "loud", "loud"], say: "Strum on every beat: soft for two bars, then loud for two." },
    threefour:  { type: "beat", bpm: 90, bars: 4, beats: 3, hits: [0, 1, 2], say: "Count 1 2 3, 1 2 3 and strum on every beat. Beat 1 is the strongest." },
    sixeight:   { type: "beat", bpm: 100, bars: 4, beats: 6, hits: [0, 3], say: "Count 1 2 3 4 5 6. Strum on 1 and 4." },
    capo:       { type: "cards", qs: "capo", need: 2 },
    // 6. Riffs and Power Chords
    altpick:    { type: "beat", bpm: 66, bars: 4, hits: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], say: "Pick the open D string down-up: down on the numbers, up on the &s." },
    slides:     { type: "game", href: "songs.html?lab#lab3", game: "Riff Lab", test: () => labStars(3) >= 3, say: "Win 3 badges in Riff Lab 3: Slides." },
    hammer:     { type: "game", href: "songs.html?lab#lab4", game: "Riff Lab", test: () => labStars(4) >= 3, say: "Win 3 badges in Riff Lab 4: Hammer-ons." },
    pulloff:    { type: "game", href: "songs.html?lab#lab5", game: "Riff Lab", test: () => labStars(5) >= 3, say: "Win 3 badges in Riff Lab 5: Pull-offs." },
    smallstrum: { type: "chords", seq: ["EA"], beats: 4, bpm: 60, rounds: 3, say: "Strum just the low E and A strings, open. Stop before the others ring." },
    openpower:  { type: "chords", seq: ["E5", "A5", "D5"], beats: 4, bpm: 60, rounds: 1, say: "Play E5, A5 and D5: the open root, and finger 1 on fret 2 of the next string." },
    power:      { type: "chords", seq: ["G5", "C5", "F5"], beats: 4, bpm: 60, rounds: 1, say: "Play G5, C5 and F5: finger 1 on the root, finger 3 two frets higher on the next string." },
    // 7. Across the Strings
    crossing:   { type: "game", href: "songs.html#crossing", game: "Song Packs", test: () => packStars("crossing") >= 3, say: "Win 3 badges in the Crossing Over song pack." },
    backforth:  { type: "game", href: "songs.html#backforth", game: "Song Packs", test: () => packStars("backforth") >= 3, say: "Win 3 badges in the Back and Forth song pack." },
    threestrings: { type: "game", href: "songs.html#three", game: "Song Packs", test: () => packStars("three") >= 3, say: "Win 3 badges in the Three Strings song pack." },
    dots:       { type: "beat", bpm: 90, bars: 4, beats: 3, hits: [0], say: "Strum on beat 1 only, then count 2 3 before the next one." },
    dottedcrotchet: { type: "beat", bpm: 70, bars: 4, hits: [0, 1.5, 2, 3.5], say: "Long-short, long-short: 1 (& 2) &, 3 (& 4) &." },
    // 8. More Chords
    F:          { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("F"), say: "Win a bronze trophy for F in Chord Quest." },
    A:          { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("A"), say: "Win a bronze trophy for A in Chord Quest." },
    E:          { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("E"), say: "Win a bronze trophy for E in Chord Quest." },
    Dm:         { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("Dm"), say: "Win a bronze trophy for Dm in Chord Quest." },
    fullG:      { type: "chords", seq: ["fullG"], beats: 4, bpm: 60, rounds: 3, say: "Full G: Easy-G plus finger 3 on fret 3 of the high e string." },
    fullC:      { type: "chords", seq: ["fullC"], beats: 4, bpm: 60, rounds: 3, say: "Full C: finger 3 on fret 3 of the A, finger 2 on fret 2 of the D, finger 1 on fret 1 of the B." },
    // 9. Notes on the Neck
    notesEA:    { type: "note", targets: ["C", "D", "F", "G", "B", "C", "D"], n: 4, show: "name", say: "Find each note on the low E or A string." },
    octaves:    { type: "note", targets: [45, 57], seq: true, rounds: 2, octave: true, show: "octave", say: "Pick the open A string, then fret 12 on the A string: the same note, only higher." },
    sharps:     { type: "note", targets: ["F#", "G#", "A#", "C#", "D#"], n: 4, show: "name", say: "A sharp is one fret higher. Find each one on the low E or A string." },
    // 10. Blues and Beyond
    blues:      { type: "chords", seq: ["A", "A", "A", "A", "D", "D", "A", "A", "E", "D", "A", "E"], beats: 4, bpm: 80, rounds: 1, say: "The 12-bar blues in A, one chord a bar. Count the bars!" },
    sevenths:   { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("E7") && chord("A7"), say: "Win bronze trophies for E7 and A7 in Chord Quest." },
    D7:         { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("D7"), say: "Win a bronze trophy for D7 in Chord Quest." },
    shuffle:    { type: "beat", bpm: 70, bars: 4, hits: [0, .667, 1, 1.667, 2, 2.667, 3, 3.667], say: "Shuffle feel: long-short, long-short, on every beat." },
    arpeggio:   { type: "note", targets: [40, 47, 52, 55, 59, 64], seq: true, rounds: 2, show: "arp", say: "Hold Em and pick its strings one at a time, from the low E up to the high e." }
  };
  // extra chords the road listens for that aren't in Chord Quest's ladder (pitch classes, C = 0)
  const SHAPES = {
    D2G: { label: "D + G", pcs: [4, 7] },             // fret 2 of the D string (E) with the open G
    EA: { label: "E + A", pcs: [4, 9] },
    E5: { label: "E5", pcs: [4, 11] }, A5: { label: "A5", pcs: [9, 4] }, D5: { label: "D5", pcs: [2, 9] },
    G5: { label: "G5", pcs: [7, 2] }, C5: { label: "C5", pcs: [0, 7] }, F5: { label: "F5", pcs: [5, 0] },
    // forbid: notes that mustn't ring. The chord matcher forgives a note a fifth above a chord note (it's usually an overtone),
    // and an open B is a fifth above E, so without this an Easy-C passes as full C.
    fullG: { label: "G", pcs: [7, 11, 2], forbid: [4] },     // no open high e: an E here means it's still Easy-G
    fullC: { label: "C", pcs: [0, 4, 7], forbid: [11] }      // the B string fretted: an open B means it's still Easy-C
  };

  /* ---------------- the four paths on the skill map ----------------
     Every skill sits on one path. The map lays them out from the ladder's own "needs", so a skill opens the moment
     everything it needs is done: several are always open, and a player who finds one too hard can go down another path. */
  const PATHS = [
    { id: "rhythm", name: "Rhythm Ridge", icon: "drum", color: "#E8553A" },
    { id: "smarts", name: "Guitar Smarts", icon: "brain", color: "#4E86E4" },
    { id: "chords", name: "Chord Castle", icon: "guitar", color: "#E9A400" },
    { id: "riffs", name: "Riff River", icon: "note", color: "#2FA36B" }
  ];
  const ON = {
    smarts: "meet hold pick strings highlow alphabet chart fingers tab diagram fixit majmin aim sections capo hearchange fhmute tune",
    rhythm: "beat bars semibreves minims crotchets keepgoing strum stop singstrum rests quavers upstrum missup missdown copystrum dynamics threefour sixeight dots dottedcrotchet shuffle",
    chords: "curved Em EasyG EasyC change shapeshift liftland twoperbar leaveearly D Am F A E Dm fullG fullC sevenths D7 blues openpower power smallstrum",
    riffs: "pickone roots fret frettedroots byear onestring fpf notesEA octaves sharps altpick slides hammer pulloff palmmute crossing backforth threestrings arpeggio"
  };
  const PATH_OF = {}; Object.entries(ON).forEach(([p, ids]) => ids.split(" ").forEach(id => PATH_OF[id] = p));
  STEPS.forEach(s => { s.path = PATH_OF[s.id] || "smarts"; s.needs = (s.needs || []).filter(n => BY[n]); });
  // every skill a skill relies on, all the way back
  const ANC = {}; STEPS.forEach(s => { const a = new Set(); s.needs.forEach(n => { a.add(n); (ANC[n] || []).forEach(x => a.add(x)); }); ANC[s.id] = [...a]; });

  /* ---------------- which skill opens each game, and each part of the menu ----------------
     A game shows on the menu once its skill is open (or if the player had already played it before the road). */
  const GAMES = [
    { href: "quiz.html", name: "Note Quiz", at: "pickone", save: "fma-note-quiz-v1" },
    { href: "tuner.html", name: "Tune Up", at: "tune", save: "fma-tuner-v1" },
    { href: "notes.html", name: "Note Finder", at: "fret", save: "fma-note-finder-guitar-v1" },
    { href: "songs.html", name: "Song Packs", at: "onestring", save: "fma-tabs-v2" },
    { href: "chords.html", name: "Chord Quest", at: "Em", save: "fma-home-chords-v1" },
    { href: "boss.html", name: "Boss Battle", at: "change", save: "fma-boss-v1" },
    { href: "songs.html?lab", name: "Riff Lab", at: "palmmute", save: "fma-riffs-v1" }
  ];
  const FEATURES = [
    { id: "customise", name: "Customise your player", what: "Change your look any time from the games menu.", at: "hold" },
    { id: "challenge", name: "Academy Challenge", what: "Everyone's practice added together, towards one prize.", at: "pickone" },
    { id: "league", name: "Band League", what: "Your class is a band. Practise to help it climb.", at: "keepgoing" }
  ];
  const playedBefore = () => GAMES.some(g => has(g.save));

  /* ---------------- rewards: stars, levels, treasure chests ----------------
     Each skill earns 1 to 3 stars (play it again for more). Stars raise your level and open treasure chests. */
  const LEVELS = [0, 3, 8, 14, 21, 30, 40, 52, 66, 82, 100, 120, 145, 170, 200, 230];
  const CHESTS = [4, 10, 18, 28, 40, 54, 70, 88, 108, 130, 155, 180, 210, 240];
  const PRIZES = [
    { part: "acc", value: "band" }, { part: "shoes", value: "boots" }, { part: "neck", value: "chain" }, { part: "top", value: "flannel" },
    { part: "acc", value: "hippy" }, { part: "extra", value: "belt" }, { part: "bottom", value: "stage" }, { part: "top", value: "fringe" },
    { part: "extra", value: "cape" }, { part: "gear", value: "flyingv" }
  ];
  /* ring prizes (16 Dec 2026, Dave): finishing every skill in one of the ladder's stages (a ring on the tree) wins a
     character item, so every path pays off, not just the chord skills. One per ring, getting flashier as you go. */
  // none of these is a chest prize, a Song Pack prize or Adventure gear, and each still costs picks in the shop
  const RINGS = [
    { part: "top", value: "bolt" }, { part: "neck", value: "peace" }, { part: "shoes", value: "chelsea" }, { part: "top", value: "tiedye" },
    { part: "acc", value: "horns" }, { part: "top", value: "sequin" }, { part: "extra", value: "wings" }, { part: "top", value: "pepper" },
    { part: "gear", value: "goldv" }, { part: "acc", value: "diamondcrown" }
  ];
  const STEP_PICKS = 20, STAR_PICKS = 10, CHEST_PICKS = 150;
  const GUIDE_UNTIL = 4;          // below this level an arrow shows the way and the map ahead stays foggy (hand-holding)
  const LISTS = { acc: "acc", shoes: "shoes", neck: "neck", top: "tops", extra: "extras", bottom: "bottoms", gear: "gear", eyewear: "eyewear" };
  function prize(ci, from){
    const p = (from || PRIZES)[ci]; if(!p) return null;
    const list = (window.PlayerArt && PlayerArt.options && PlayerArt.options[LISTS[p.part]]) || [];
    const hit = list.find(o => (Array.isArray(o) ? o[0] : o) === p.value);
    return Object.assign({ label: hit && Array.isArray(hit) ? hit[1] : p.value }, p);
  }
  const levelOf = n => { let l = 1; LEVELS.forEach((t, i) => { if(n >= t) l = i + 1; }); return l; };

  /* ---------------- this player's map ---------------- */
  const KEY = "fma-road-guitar-v1";
  const fresh = () => ({ done: {}, chests: {}, tries: {}, seen: {}, rings: {} });
  const load = () => { const S = Object.assign(fresh(), read(KEY) || {}); S.chests = S.chests || {}; S.tries = S.tries || {}; S.rings = S.rings || {}; return S; };
  const save = S => { try{ localStorage.setItem(k(KEY), JSON.stringify(S)); }catch(e){} };

  // done: passed here, ticked by Dave, or shown by a game (which also counts everything that skill needs)
  function status(){
    const S = load(), done = STEPS.map(s => !!S.done[s.id]), stars = STEPS.map(s => S.done[s.id] ? (S.done[s.id].stars || 2) : 0);
    STEPS.forEach(s => { const c = CHECKS[s.id]; if(c && c.type === "game" && c.test()){
      [s.id].concat(ANC[s.id]).forEach(id => { const j = BY[id].i; if(!done[j]){ done[j] = true; stars[j] = 2; } });
      stars[s.i] = Math.max(stars[s.i], 3); } });
    const open = STEPS.map(s => !done[s.i] && (window.FMA_UNLOCK_ALL || s.needs.every(n => done[BY[n].i])));
    const total = stars.reduce((a, b) => a + b, 0), level = levelOf(total);
    const current = open.indexOf(true);           // the suggested next skill: the first open one in the ladder's order
    return { done, open, stars, total, level, current, all: done.every(Boolean), S,
      next: LEVELS[level] != null ? LEVELS[level] : null, from: LEVELS[level - 1] };
  }
  const opened = (st, at) => { const s = BY[at]; return !s || st.done[s.i] || st.open[s.i]; };
  function gameOpen(href){ if(window.FMA_UNLOCK_ALL) return true; const g = GAMES.find(x => x.href === href); return !g || has(g.save) || opened(status(), g.at); }
  function featureOpen(id){ if(window.FMA_UNLOCK_ALL) return true; const f = FEATURES.find(x => x.id === id); return !f || playedBefore() || opened(status(), f.at); }
  function fresh0(){ if(window.FMA_UNLOCK_ALL) return false; const st = status(); return !st.done.some(Boolean) && !playedBefore(); }
  // the next game to open, and the skill that opens it (the locked one with the fewest skills still to do)
  function nextGame(){
    if(window.FMA_UNLOCK_ALL) return null;
    const st = status(), left = s => [s.id].concat(ANC[s.id]).filter(id => !st.done[BY[id].i]).length;
    const g = GAMES.filter(x => !has(x.save) && !opened(st, x.at)).sort((a, b) => left(BY[a.at]) - left(BY[b.at]))[0];
    return g ? { game: g, step: BY[g.at] } : null;
  }
  // chests whose stars have been reached but not yet opened: open them now (once each)
  function payChests(S, st){
    const won = [];
    CHESTS.forEach((n, ci) => {
      if(S.chests[ci] || st.total < n) return;
      S.chests[ci] = Date.now();
      const p = prize(ci);
      if(window.FMAPicks){ if(p) FMAPicks.grant(p.part, p.value, "chest:" + ci, "a treasure chest on your skill map", 300); else FMAPicks.milestone("chest:" + ci, CHEST_PICKS, "a treasure chest on your skill map"); }
      won.push({ ci, prize: p, picks: p ? 0 : CHEST_PICKS });
    });
    // a finished ring: every skill in that stage done
    STAGES.forEach((g, gi) => {
      if(S.rings[gi]) return;
      const mine = STEPS.filter(s => s.si === gi); if(!mine.length || mine.some(s => !st.done[s.i])) return;
      S.rings[gi] = Date.now();
      const p = prize(gi, RINGS);
      if(window.FMAPicks && p) FMAPicks.grant(p.part, p.value, "ring:" + gi, "finishing ring " + (gi + 1) + " of your skill map", 300);
      won.push({ ring: gi + 1, name: g.name, prize: p, picks: 0 });
    });
    return won;
  }
  function complete(id, how, stars){
    stars = Math.max(1, Math.min(3, stars || (how === "game" ? 3 : 2)));
    const st0 = status(), S = load(), old = S.done[id], was = st0.stars[BY[id].i] || 0;
    const before = GAMES.filter(g => opened(st0, g.at)).map(g => g.href), fBefore = FEATURES.filter(f => opened(st0, f.at)).map(f => f.id), oldPlayer = playedBefore();
    S.done[id] = { at: old ? old.at : Date.now(), how: old ? old.how : (how || "road"), stars: Math.max(stars, old ? (old.stars || 0) : 0) };
    delete S.tries[id];
    save(S);
    if(window.FMAPicks && how !== "teacher"){
      FMAPicks.milestone("road:" + id, STEP_PICKS, "a skill on your skill map");
      for(let n = 2; n <= S.done[id].stars; n++) FMAPicks.milestone("road:" + id + ":" + n, STAR_PICKS, n + " stars on " + BY[id].title);
    }
    const st = status(), chests = payChests(S, st); save(S);
    const games = GAMES.filter(g => opened(st, g.at) && !before.includes(g.href) && !has(g.save));
    const features = oldPlayer ? [] : FEATURES.filter(f => opened(st, f.at) && !fBefore.includes(f.id));
    const unlocked = STEPS.filter(s => st.open[s.i] && !st0.open[s.i] && !st0.done[s.i]);
    return { stars: st.stars[BY[id].i], was, chests, games, features, unlocked, level: st.level, levelUp: st.level > st0.level ? st.level : 0 };
  }
  function tried(id){ const S = load(); S.tries[id] = (S.tries[id] || 0) + 1; save(S); return S.tries[id]; }
  function teacher(id, upTo){
    const S = load(), s = BY[id]; if(!s) return;
    (upTo ? [id].concat(ANC[id]) : [id]).forEach(x => { if(!S.done[x]) S.done[x] = { at: Date.now(), how: "teacher", stars: 2 }; });
    save(S);
    const st = status(), chests = payChests(S, st); save(S);
    return { chests };
  }
  // anything the map has already earned (chests for stars from games a player had already played) is paid on the first look
  function settle(){ const S = load(), st = status(), won = payChests(S, st); if(won.length) save(S); return won; }

  window.FMARoad = { steps: STEPS, stages: STAGES, by: BY, paths: PATHS, anc: ANC, CHECKS, SHAPES, GAMES, FEATURES, PRIZES, CHESTS, LEVELS, RINGS, ringPrize: gi => prize(gi, RINGS),
    TEACHER_CODE, STEP_PICKS, GUIDE_UNTIL, status, check: id => CHECKS[id] || { type: "teacher" }, complete, tried, teacher, gameOpen,
    featureOpen, fresh: fresh0, nextGame, prize, settle, load, save, KEY };
})();
