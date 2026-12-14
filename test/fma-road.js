/* The Guitar Road (Dave, 14 Dec 2026): one path through the Guitar Skills Ladder for every guitar student.
   Load after fma-student.js, player-art.js, fma-picks.js and road-ladder.js (made from the ladder by tools/build-road.py).

   The steps, their order and the "I can ..." lines all come from the ladder, whose own checks prove no step comes before
   what it needs. This file adds only how each step is shown to be done (CHECKS), which game each step opens (GAMES) and
   what finishing a stage wins (PRIZES). Change those here; change the steps in the ladder.

   How a step gets done:
     - its check is passed on the road (a picture quiz, a strum, a note, a beat, a chord change), or
     - the game it points at already shows it (a bronze Em in Chord Quest, 3 stars in a Song Pack): read straight from the
       game's own save, so a student who has already played gets placed on the road with nothing to redo, or
     - Dave types his teacher code in a lesson (one step, or everything up to it).
   A step proven by a game also counts every step before it as done: you can't have a bronze Em without what comes first.

   Nothing is ever taken away, and there are no timers or countdowns (practice-games-framework red lines). Games a player had
   already opened before the road stay open for them.

   FMARoad.steps / stages          the ladder (stage index on each step as .si, position as .i)
   FMARoad.status()                -> { done: [bool], current: index or -1 when finished, placed: index proven by games }
   FMARoad.check(id)               the check for a step (see CHECKS)
   FMARoad.complete(id)            mark a step done (picks, prizes); returns { stage: prize or null, games: [newly opened] }
   FMARoad.teacher(id, upTo)       Dave's code: this step, or everything up to and including it
   FMARoad.gameOpen(href)          is this game open for this player?
   FMARoad.featureOpen(id)         is this part of the menu open (customise, challenge, league)?
   FMARoad.fresh()                 a brand-new player (nothing done or played): the menu shows only the way in
   FMARoad.nextGame()              the next game to open: { game, step } or null
   FMARoad.prize(si)               a stage's prize, with its label
   FMARoad.TEACHER_CODE            the code Dave types (change it here) */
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
    semibreves: { type: "beat", bpm: 80, bars: 4, hits: [0], say: "Strum on beat 1 and let it ring while you count 2 3 4." },
    strings:    { type: "cards", qs: "strings", need: 4 },
    pickone:    { type: "note", targets: [40, 45, 50, 55, 59, 64], n: 4, show: "string", say: "Pick just the string you see named. Only that one!" },
    roots:      { type: "note", targets: ["E:Em", "A:Am", "D:D", "G:G", "E:E", "A:A"], n: 4, show: "root", say: "Play the root note of each chord on its open string." },
    highlow:    { type: "cards", qs: "highlow", need: 3 },
    alphabet:   { type: "cards", qs: "alphabet", need: 4 },
    tune:       { type: "game", href: "tuner.html?road", game: "Tune Up", test: tuned, say: "Tune all six strings in Tune Up." },
    hearchange: { type: "cards", qs: "hearchange", need: 3 },
    chart:      { type: "cards", qs: "chart", need: 3 },
    minims:     { type: "beat", bpm: 80, bars: 4, hits: [0, 2], say: "Play on beats 1 and 3. Count 1 2 3 4." },
    crotchets:  { type: "beat", bpm: 90, bars: 4, hits: [0, 1, 2, 3], say: "Play on every beat: 1 2 3 4. Keep it steady." },
    keepgoing:  { type: "beat", bpm: 80, bars: 6, hits: [0], hide: [2, 3], say: "Play on beat 1. The beat will disappear for two bars: keep counting and come back in on beat 1." },
    // 2. Frets and First Tunes
    fingers:    { type: "cards", qs: "fingers", need: 3 },
    fret:       { type: "note", targets: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50], n: 4, show: "fret", strings: [40, 45], say: "Press just behind the fret and pick a clean note." },
    frettedroots: { type: "note", targets: ["G:G", "C:C", "F:F"], n: 4, show: "fretroot", say: "Play the fretted root of each chord: G on the low E (fret 3), C on the A (fret 3), F on the low E (fret 1)." },
    byear:      { type: "note", targets: [40, 41, 43, 45, 47, 48], n: 3, hear: true, show: "ear", say: "Listen, then find the note on your low E string." },
    onestring:  { type: "game", href: "songs.html#first", game: "Song Packs", test: () => packStars("first") >= 3, say: "Get 3 stars in the First Notes song pack." },
    tab:        { type: "cards", qs: "tab", need: 3 },
    fpf:        { type: "note", targets: [46, 47, 48, 49], seq: true, rounds: 2, show: "fpf", say: "On the A string, play frets 1, 2, 3, 4 with fingers 1, 2, 3, 4. Twice." },
    // 3. Two-Finger Chords
    diagram:    { type: "cards", qs: "diagram", need: 3 },
    curved:     { type: "chords", seq: ["D2G"], beats: 4, bpm: 60, rounds: 3, say: "Finger 2 on fret 2 of the D string, curved. Pick the D and the open G: both must ring." },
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
    palmmute:   { type: "game", href: "songs.html?lab#lab2", game: "Riff Lab", test: () => labStars(2) >= 3, say: "Get 3 stars in Riff Lab 2: Palm Mutes." },
    upstrum:    { type: "beat", bpm: 70, bars: 4, hits: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], say: "Down on the numbers, up on the &s. Swing like a pendulum." },
    missup:     { type: "beat", bpm: 70, bars: 4, hits: [0, 1, 1.5, 2, 3, 3.5], say: "Down, Down-Up, Down, Down-Up. Keep swinging, just miss some up-strums." },
    missdown:   { type: "beat", bpm: 70, bars: 4, hits: [0, 1, 1.5, 2.5, 3, 3.5], say: "Down, Down-Up, Up-Down-Up. Miss the down-strum on beat 3." },
    copystrum:  { type: "beat", bpm: 70, bars: 2, hits: "copy", hear: true, rounds: 3, say: "Listen to the strum pattern, then play it back." },
    twoperbar:  { type: "chords", seq: ["Em", "G", "Em", "G", "G", "C", "G", "C"], beats: 2, bpm: 60, rounds: 1, say: "Two chords in a bar, two beats each. Change on beat 3." },
    leaveearly: { type: "chords", seq: ["G", "C", "Em", "C"], beats: 4, bpm: 72, rounds: 2, early: true, say: "Let your fingers leave on the last & so the next chord lands right on beat 1." },
    fhmute:     { type: "cards", qs: "fhmute", need: 2 },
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
    slides:     { type: "game", href: "songs.html?lab#lab3", game: "Riff Lab", test: () => labStars(3) >= 3, say: "Get 3 stars in Riff Lab 3: Slides." },
    hammer:     { type: "game", href: "songs.html?lab#lab4", game: "Riff Lab", test: () => labStars(4) >= 3, say: "Get 3 stars in Riff Lab 4: Hammer-ons." },
    pulloff:    { type: "game", href: "songs.html?lab#lab5", game: "Riff Lab", test: () => labStars(5) >= 3, say: "Get 3 stars in Riff Lab 5: Pull-offs." },
    smallstrum: { type: "chords", seq: ["EA"], beats: 4, bpm: 60, rounds: 3, say: "Strum just the low E and A strings, open. Stop before the others ring." },
    openpower:  { type: "chords", seq: ["E5", "A5", "D5"], beats: 4, bpm: 60, rounds: 1, say: "Play E5, A5 and D5: the open root, and finger 1 on fret 2 of the next string." },
    power:      { type: "chords", seq: ["G5", "C5", "F5"], beats: 4, bpm: 60, rounds: 1, say: "Play G5, C5 and F5: finger 1 on the root, finger 3 two frets higher on the next string." },
    // 7. Across the Strings
    crossing:   { type: "game", href: "songs.html#crossing", game: "Song Packs", test: () => packStars("crossing") >= 3, say: "Get 3 stars in the Crossing Over song pack." },
    backforth:  { type: "game", href: "songs.html#backforth", game: "Song Packs", test: () => packStars("backforth") >= 3, say: "Get 3 stars in the Back and Forth song pack." },
    threestrings: { type: "game", href: "songs.html#three", game: "Song Packs", test: () => packStars("three") >= 3, say: "Get 3 stars in the Three Strings song pack." },
    dots:       { type: "beat", bpm: 90, bars: 4, beats: 3, hits: [0], say: "Strum on beat 1 and hold it for all 3 beats: 1 2 3." },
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
    sharps:     { type: "cards", qs: "sharps", need: 4 },
    // 10. Blues and Beyond
    blues:      { type: "chords", seq: ["A", "A", "A", "A", "D", "D", "A", "A", "E", "D", "A", "E"], beats: 4, bpm: 80, rounds: 1, say: "The 12-bar blues in A, one chord a bar. Count the bars!" },
    sevenths:   { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("E7") && chord("A7"), say: "Win bronze trophies for E7 and A7 in Chord Quest." },
    D7:         { type: "game", href: "chords.html", game: "Chord Quest", test: () => chord("D7"), say: "Win a bronze trophy for D7 in Chord Quest." },
    shuffle:    { type: "beat", bpm: 70, bars: 4, hits: [0, .667, 1, 1.667, 2, 2.667, 3, 3.667], say: "Shuffle feel: long-short, long-short, on every beat." },
    arpeggio:   { type: "note", targets: [40, 47, 52, 55, 59, 64], seq: true, rounds: 2, show: "arp", say: "Hold Em and pick its strings one at a time from the low E up. Let them ring." }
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

  /* ---------------- which step opens each game ----------------
     A game shows on the menu once the road reaches its step, or if the player had already played it before the road. */
  const GAMES = [
    { href: "quiz.html", name: "Note Quiz", at: "pickone", save: "fma-note-quiz-v1" },
    { href: "tuner.html", name: "Tune Up", at: "tune", save: "fma-tuner-v1" },
    { href: "notes.html", name: "Note Finder", at: "fret", save: "fma-note-finder-guitar-v1" },
    { href: "songs.html", name: "Song Packs", at: "onestring", save: "fma-tabs-v2" },
    { href: "chords.html", name: "Chord Quest", at: "diagram", save: "fma-home-chords-v1" },
    { href: "boss.html", name: "Boss Battle", at: "change", save: "fma-boss-v1" },
    { href: "songs.html?lab", name: "Riff Lab", at: "palmmute", save: "fma-riffs-v1" }
  ];
  /* ---------------- which step opens each part of the menu (Dave, 14 Dec 2026: a new player sees one step, nothing else) ----
     A player who'd already played any game before the road keeps everything. */
  const FEATURES = [
    { id: "customise", name: "Customise your player", what: "Change your look any time from the games menu.", at: "hold" },
    { id: "challenge", name: "Academy Challenge", what: "Everyone's practice added together, towards one prize.", at: "pickone" },
    { id: "league", name: "Band League", what: "Your class is a band. Practise to help it climb.", at: "fingers" }
  ];
  const playedBefore = () => GAMES.some(g => has(g.save));
  /* ---------------- what each stage wins: a character item, given free (picks instead if they already own it) -------- */
  const PRIZES = [
    { part: "acc", value: "band" }, { part: "shoes", value: "boots" }, { part: "neck", value: "chain" }, { part: "top", value: "flannel" },
    { part: "acc", value: "hippy" }, { part: "extra", value: "belt" }, { part: "bottom", value: "stage" }, { part: "top", value: "fringe" },
    { part: "extra", value: "cape" }, { part: "gear", value: "flyingv" }
  ];
  const STEP_PICKS = 20;          // every step done on the road
  const LISTS = { acc: "acc", shoes: "shoes", neck: "neck", top: "tops", extra: "extras", bottom: "bottoms", gear: "gear" };
  function prize(si){
    const p = PRIZES[si]; if(!p) return null;
    const list = (window.PlayerArt && PlayerArt.options && PlayerArt.options[LISTS[p.part]]) || [];
    const hit = list.find(o => (Array.isArray(o) ? o[0] : o) === p.value);
    return Object.assign({ label: hit && Array.isArray(hit) ? hit[1] : p.value }, p);
  }

  /* ---------------- this player's road ---------------- */
  const KEY = "fma-road-guitar-v1";
  const fresh = () => ({ done: {}, prizes: {}, seen: {} });
  const load = () => Object.assign(fresh(), read(KEY) || {});
  const save = S => { try{ localStorage.setItem(k(KEY), JSON.stringify(S)); }catch(e){} };

  function status(){
    const S = load(), done = STEPS.map(s => !!S.done[s.id]);
    let placed = -1;
    STEPS.forEach(s => { const c = CHECKS[s.id]; if(c && c.type === "game" && c.test()) placed = Math.max(placed, s.i); });
    for(let i = 0; i <= placed; i++) done[i] = true;
    const current = done.indexOf(false);
    return { done, current, placed, S };
  }
  function opened(st, at){ const i = BY[at] ? BY[at].i : 0; return st.current < 0 || st.current >= i || st.done[i]; }
  function gameOpen(href){
    const g = GAMES.find(x => x.href === href); if(!g) return true;
    return has(g.save) || opened(status(), g.at);
  }
  function featureOpen(id){
    const f = FEATURES.find(x => x.id === id); if(!f) return true;
    return playedBefore() || opened(status(), f.at);
  }
  // a brand-new player: nothing done, nothing played. The menu shows only the way in.
  function fresh0(){ const st = status(); return st.current === 0 && !playedBefore(); }
  function nextGame(){
    const st = status();
    const g = GAMES.filter(x => !has(x.save) && !opened(st, x.at)).sort((a, b) => BY[a.at].i - BY[b.at].i)[0];
    return g ? { game: g, step: BY[g.at] } : null;
  }
  // stages finished but not yet given their prize: give them now (once each)
  function payPrizes(S, st){
    const won = [];
    STAGES.forEach(sg => {
      if(S.prizes[sg.id]) return;
      if(!STEPS.filter(s => s.si === sg.i).every(s => st.done[s.i])) return;
      S.prizes[sg.id] = Date.now();
      const p = prize(sg.i);
      if(p && window.FMAPicks) FMAPicks.grant(p.part, p.value, "road:" + sg.id, "finishing " + sg.name, 300);
      won.push({ stage: sg, prize: p });
    });
    return won;
  }
  function complete(id, how){
    const st0 = status(), S = load();
    const before = GAMES.filter(g => opened(st0, g.at)).map(g => g.href), fBefore = FEATURES.filter(f => opened(st0, f.at)).map(f => f.id), old = playedBefore();
    if(!S.done[id]) S.done[id] = { at: Date.now(), how: how || "road" };
    save(S);
    if(window.FMAPicks && how !== "teacher") FMAPicks.milestone("road:" + id, STEP_PICKS, "a step on your Guitar Road");
    const st = status(); const won = payPrizes(S, st); save(S);
    const games = GAMES.filter(g => opened(st, g.at) && !before.includes(g.href) && !has(g.save));
    const features = old ? [] : FEATURES.filter(f => opened(st, f.at) && !fBefore.includes(f.id));
    return { stages: won, games, features };
  }
  function teacher(id, upTo){
    const S = load(), s = BY[id]; if(!s) return;
    (upTo ? STEPS.slice(0, s.i + 1) : [s]).forEach(x => { if(!S.done[x.id]) S.done[x.id] = { at: Date.now(), how: "teacher" }; });
    save(S);
    const st = status(); const won = payPrizes(S, st); save(S);
    return { stages: won };
  }
  // anything the road has already handed out (prizes for stages a game placed them past) is paid on the first look
  function settle(){ const S = load(), st = status(), won = payPrizes(S, st); if(won.length) save(S); return won; }

  window.FMARoad = { steps: STEPS, stages: STAGES, by: BY, CHECKS, SHAPES, GAMES, PRIZES, TEACHER_CODE, STEP_PICKS,
    FEATURES, status, check: id => CHECKS[id] || { type: "teacher" }, complete, teacher, gameOpen, featureOpen, fresh: fresh0, nextGame, prize, settle, load, save, KEY };
})();
