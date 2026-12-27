/* Your place (24 Dec 2026): Chord Quest and Boss Battle are one story. Learn a chord, use it to beat a boss, win a piece of
   your stage. This file works out what a player has from what the two games already save (nothing extra is stored about the
   stage, so a prize can't get lost between devices). Load after fma-student.js, fma-chords.js and fma-boss-songs.js, and
   wait for FMAChords.load() before calling it.

   FMATour.bosses()          the eight bosses in order: { kind, name, piece, songs, open, won, need, beaten }
                             open = songs their chords have opened, won = different songs won, need = wins to beat the boss
   FMATour.pieces()          the pieces of the stage they've won, e.g. [1, 2]: goes straight into FMAWorld.stage
   FMATour.next()            the one next thing to do: { game, href, label }
   FMATour.usedInBoss(name)  has this chord been used in a boss win, or in two honest tries?
   FMATour.tried(songId)     Boss Battle calls this after a lost fight where the player really played */
(function(){
  const NEED = 3, TRIES = 2, inst = () => fmaInstrument.get() === "piano" ? "piano" : "guitar";
  const read = k => { try{ return JSON.parse(localStorage.getItem(k)) || {}; }catch(e){ return {}; } };
  const bossKey = () => fmaKey(inst() === "piano" ? "fma-boss-piano-v1" : "fma-boss-v1");
  const chordKey = () => fmaKey(FMAChords.storeKey);
  const unlocked = () => Math.max(2, Number(read(chordKey()).unlocked) || 0);
  const openSet = () => new Set(FMAChords.list.slice(0, unlocked()).flatMap(c => [c.name, c.base]));
  function bosses(){
    const won = read(bossKey()).won || {}, open = openSet();
    return FMABoss.ROSTER.map((kind, i) => {
      const songs = FMABoss.order().filter(s => FMABoss.bossOf(s) === kind), w = songs.filter(s => won[s.id] && won[s.id].any).length, need = Math.min(NEED, songs.length);
      return { kind, name: FMABoss.name(kind), piece: i + 1, songs, open: songs.filter(s => window.FMA_UNLOCK_ALL || FMABoss.isOpen(s, open)), won: w, need, beaten: w >= need };
    });
  }
  /* Drums and bass have no Boss Battle, so their stage grows from the games they do have: a piece for each Rudiment Rush gig
     won (eight gigs), or for each Rhythm Hop world crossed (seven, and the last piece once every Crossing has its Medium badge). */
  function pieces(){
    const who = fmaInstrument.get(), boss = bosses().filter(b => b.beaten).map(b => b.piece);
    const upto = n => [...new Set(boss.concat(Array.from({ length: Math.min(8, n) }, (_, i) => i + 1)))].sort();      // and anything already won
    if(who === "drums") return upto(Object.values(read(fmaKey("fma-rudiments-v1")).g || {}).filter(Boolean).length);
    if(who === "bass"){ const s = read(fmaKey("fma-rhythm-hop-v1")).s || {}, bd = [1, 2, 3, 4, 5, 6, 7].map(w => (s[w + "-5"] || {}).bd || 0);
      return upto(bd.filter(b => b > 0).length + (bd.every(b => b > 1) ? 1 : 0)); }
    return boss;
  }
  function usedInBoss(name){
    const st = read(bossKey()), won = st.won || {}, tries = st.tries || {}, songs = window.FMABossSongs.filter(s => s.c.includes(name));
    return songs.some(s => won[s.id] && won[s.id].any) || songs.reduce((n, s) => n + (tries[s.id] || 0), 0) >= TRIES;
  }
  function tried(id){ const st = read(bossKey()); st.tries = st.tries || {}; st.tries[id] = Math.min(9, (st.tries[id] || 0) + 1); try{ localStorage.setItem(bossKey(), JSON.stringify(st)); }catch(e){} }
  function next(){
    const save = read(chordKey()), n = unlocked(), newest = FMAChords.list[n - 1], cards = save.cards || {}, card = newest && cards[newest.name];
    const learned = FMAChords.list.slice(0, n).filter(c => cards[c.name] && cards[c.name].grad).length;
    if(newest && !(card && card.grad)) return { game: "chords", href: "chords.html", label: learned ? "Learn " + FMAChords.label(newest.name) : "Learn your first chord" };
    const b = bosses().find(x => !x.beaten && x.open.length);
    if(b) return { game: "boss", href: "boss.html?boss=" + b.kind, label: "Beat " + b.name, boss: b.kind };
    return { game: "chords", href: "chords.html", label: "Keep playing Chord Quest" };
  }
  window.FMATour = { NEED, bosses, pieces, usedInBoss, tried, next, unlocked };
})();
