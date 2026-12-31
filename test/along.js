/* What Bass Along and Drum Along share, so the two can't drift apart (Dave, 27 Dec 2026: "the exact same", not close enough):
   the menu, the speeds, the progress rules, the result screen and the next step. The look is along.css; the places, pictures and characters are
   bass-world.js, bass-hero.js and bass-diamond.js. Change something here and both games change. Checked by: node tools/check-along-match.js

   window.ALONG = "drums", "guitar" or "piano" before the scripts load gives the art its drum version (a drumstick for the rod, a bass player in the band).

   Along.make(h) -> A.   h is the game:
     name, key      "bass-along", and where progress is kept
     sets           [{ name, idea, song: { name }, items: [{ id, name, idea }] }]: five items a set, one for each part of the song. The first six are
                    the songs at Beginner, then the same six at Intermediate (6 to 11) and Advanced (12 to 17). One card a song, with a level switch:
                    3 stars on a song's gig opens its next level (Dave, 28 Dec 2026)
                    All six songs are open at Beginner from the start,
                    every part and the gig, so when one gets hard there's always another to play (Dave, 28 Dec 2026)
     noun, all30, unheard, warm      words: "line", "bass lines", "We didn't hear your bass", the line under Warm-up
     sel, plan, src                  what's chosen, the round being played, and what's listening ("watch" = nothing is marked)
     bpmOf(s), isPart(s), partText(s), hard(s, res)     hard -> [label, selection]: the easier piece to offer when it's too hard, or null
     begin(demo), open(keep), load(), size(), ready(then), show(view), fanfare(), check()
     ownAlt         the quieter choice after a piece the student wrote themself (kind "own")
     hint, home     a line above Play when testing; home = where "next" goes when a teacher set this one
   Kept: r[id] = { b: best % at each speed, n: rounds, w: 1 played along with no score }, sp = the last speed picked, gb[set] = best % at the gig,
   gw[set] = 1 gig played along with no score, gt = the taste of the gig has been offered, last = the song last played (its set), o = not used any more. Learned, and which speeds are beaten, are always worked out from b, never stored. */
(function(){
"use strict";
const PARTS = ["Intro", "Verse", "Lift", "Chorus", "Ending"], SPEEDS = ["Slow", "Medium", "Fast"], RATE = [.62, .8, 1], LEVELS = ["Beginner", "Intermediate", "Advanced"], N = 6, UP = 85, STUCK = 3;      // UP = 3 stars. STUCK = misses in a row before it offers to move on
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), cl = (v, a, b) => Math.max(a, Math.min(b, v));
const starRow = n => n > 3 ? '<img src="diamond.svg" alt="diamond">' : [1, 2, 3].map(k => `<img src="${k <= n ? "star-on.png" : "star-off.png"}" alt="">`).join("");
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch(e){ return {}; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
/* Two songs were swapped on 28 Dec 2026 (sets 0 and 1, at every level). A gig score for an old song mustn't count for the new one, so it moves to p.old, once */
function newSongs(p){ if(p.songs === 2) return p; for(const k of ["gb", "gw", "film"]) for(const i of [0, 1, 6, 7, 12, 13]) if(p[k] && p[k][i] != null){ p.old = p.old || {}; (p.old[k] = p.old[k] || {})[i] = p[k][i]; delete p[k][i]; } p.songs = 2; return p; }
const stand = n => window.FMAStage ? FMAStage.html(n) : "";                // the student's character on the result's stage (fma-icons.js)
const word = med => Math.abs(med) < .015 ? "Right on the beat" : Math.abs(med) < .035 ? "A touch " + (med < 0 ? "early" : "late") : med < 0 ? "Early" : "Late";
const bar = (n, p) => `<div><b><span>${n}</span><span>${p}%</span></b><div class="bar"><i style="width:${p}%"></i></div></div>`;
function timeStrip(l){                                             // every note on one line: the middle is right on the beat
  const X = d => 300 + cl(d / .13, -1, 1) * 270, T = (x, a, s) => `<text x="${x}" y="61" ${a} font-family="Work Sans" font-weight="700" font-size="15" fill="#6B6558">${s}</text>`; return `<svg class="time" viewBox="0 0 600 66" role="img" aria-label="Your timing"><rect x="${X(-.05)}" y="4" width="${X(.05) - X(-.05)}" height="38" rx="8" fill="#CFE9D3"/><path d="M30 23H570" stroke="#E8E1D2" stroke-width="4"/><path d="M300 4v38" stroke="#26211f" stroke-width="3"/>`
    + l.slice(-200).map((n, i) => `<circle cx="${X(n.d).toFixed(1)}" cy="${23 + ((i * 7) % 5 - 2) * 5}" r="5" fill="${Math.abs(n.d) <= .05 ? "#3E7D4C" : n.d < 0 ? "#1F6F96" : "#C25E00"}" stroke="#26211f" stroke-width="1.5"/>`).join("") + T(30, "", "Early") + T(570, 'text-anchor="end"', "Late") + "</svg>";
}
function make(h){
  const { PASS, DIAMOND, ORDER, stars: starsOf, fastest } = BassAlong, Q = new URLSearchParams(location.search), TRY = Q.has("try"), OPEN = (!Q.has("locks") || Q.get("locks") === "0") && (TRY || Q.has("teacher") || !!window.FMA_UNLOCK_ALL), SETS = h.sets, FIRST = N * 5;      // ?locks = see it the way a student does
  const L = {}, LIST = []; SETS.forEach((s, i) => s.items.forEach((l, k) => { L[l.id] = { id: l.id, name: l.name, idea: l.idea, part: PARTS[k], set: i }; LIST.push(l.id); }));

  /* ---------- progress ---------- */
  const KEY = fmaKey(h.key), P = Object.assign({ r: {}, gb: {}, gw: {} }, TRY ? {} : newSongs(read(KEY))), save = () => { if(!TRY) write(KEY, P); }, fails = {};
  const rec = id => Object.assign({ b: [0, 0, 0], n: 0 }, P.r[id]), beaten = id => fastest(P.r[id]), learned = id => beaten(id) > 0, did = id => learned(id) || !!rec(id).w;
  const ids = i => SETS[i].items.map(l => l.id), won = i => (P.gb[i] || 0) >= PASS, gigDone = i => won(i) || !!P.gw[i];
  const lvl = i => Math.floor(i / N), six = () => ORDER.every(k => (P.gb[k] || 0) >= PASS), lvlOpen = i => i < N || OPEN || (h.tour && lvl(i) === 1 ? six() : (P.gb[i - N] || 0) >= UP);      // h.tour: every Beginner gig is won before any Intermediate opens (Guitar Along)
  const setOpen = lvlOpen;      // everything in it opens together
  const count = () => LIST.slice(0, FIRST).filter(did).length, pick = (id, sp) => ({ kind: "line", id, sp: sp != null ? sp : P.sp || 0 });
  // the one next thing: carry on with the song they last played (its next new part, then its gig), then the others at that level, then the rest. A
  // song is finished with its gig, learned or not. If they've just missed something three times running, a different song comes first. When it's all
  // played: a gig that would open another level with 3 stars, then any speed not beaten yet
  const stuck = i => (fails["gig" + i] || 0) >= STUCK || ids(i).some(x => (fails[x] || 0) >= STUCK);
  let just = null;                                                   // the last round finished on this visit: { key, id, set, pass }
  const keyOf = s => s.taste ? "" : s.kind === "gig" ? "gig" + s.set : s.kind === "line" ? s.id : "";
  // a song's parts in the order to offer them: from the one after the part just played, then round to the start
  const inTurn = i => { const l = ids(i), k = just && just.set === i ? l.indexOf(just.id) + 1 : 0; return l.slice(k).concat(l.slice(0, k)); };
  function suggest(){
    const c = P.last || 0, l = lvl(c) * N, near = Array.from({ length: N }, (_, k) => l + ORDER[(ORDER.indexOf(c - l) + k) % N]), todo = near.concat([0, 1, 2].flatMap(q => ORDER.map(k => k + q * N)).filter(i => !near.includes(i))).filter(i => setOpen(i) && !gigDone(i)), i = todo.find(x => !stuck(x)) ?? todo[0];
    if(i != null){ const id = inTurn(i).find(x => !did(x) && (fails[x] || 0) < STUCK); return id ? pick(id) : { kind: "gig", set: i }; }
    const g = SETS.findIndex((_, i) => !(h.tour && i < N) && i + N < SETS.length && lvlOpen(i) && won(i) && !lvlOpen(i + N)); if(g >= 0) return { kind: "gig", set: g };
    const id = LIST.find(x => setOpen(L[x].set) && beaten(x) < 3 && (fails[x] || 0) < STUCK) || LIST[LIST.length - 1]; return pick(id, Math.max(0, SPEEDS.findIndex((_, i) => rec(id).b[i] < PASS)));
  }
  const setOf = s => s.kind === "gig" ? s.set : s.id ? L[s.id].set : 0, songOf = s => SETS[setOf(s)].song, inLevel = s => lvl(setOf(s)) ? ", " + LEVELS[lvl(setOf(s))] : "";
  const nameOf = s => s.taste ? "A taste of the gig" : s.kind === "gig" ? SETS[s.set].name + " gig" : s.kind === "warm" ? "Warm-up" : s.kind === "own" ? "My beat" : L[s.id].name;
  const goTo = s => { h.sel = s; h.open(); }, start = s => { goTo(s); h.begin(); }, forward = (s, was) => h.home ? ["My practice", h.home] : [(was != null && setOf(s) !== was && s.kind === "line" && !did(s.id) ? "New song: " + songOf(s).name : "Next: " + nameOf(s)), () => goTo(s)];      // was = the song they've just played: moving to a different one says so

  /* ---------- the menu ---------- */
  const NEXT = '<span class="nxt">Next</span>', LOCK = '<svg viewBox="0 0 20 22" aria-hidden="true"><path d="M5 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="3"/><rect x="2" y="10" width="16" height="11" rx="3" fill="currentColor"/></svg>', at = {};
  // which level a song's card shows: the one just played or picked, or else the first one open that isn't finished
  const showing = (k, s) => { const a = setOf(s || {}); if(at[k] == null) at[k] = s && s.kind !== "warm" && s.kind !== "own" && a % N === k && lvlOpen(a) ? a : [0, 1, 2].map(l => k + l * N).filter(lvlOpen).find((i, n, l) => !gigDone(i) || n === l.length - 1); return at[k]; };
  function card(i, s){
    const top = id => Math.max(...rec(id).b.map(starsOf)), st = SETS[i], k = i % N, n = ids(i).filter(did).length, open = setOpen(i), pct = P.gb[i] || 0, wonIt = gigDone(i), can = n === 5, more = LEVELS[lvl(i) + 1];
    return `<div class="set ${open ? "" : "shut"}" data-song="${k}" style="--tint:${BassWorld.TINT[k]}"><div class="place" data-room="${i}"></div><div class="sh"><div><b>${st.name}</b><i>${st.idea}</i></div>${open ? `<span class="${n === 5 ? "full" : ""}">${n === 5 ? "\u2713 " : ""}${n} / 5</span>` : ""}</div>` + (open ? `<div class="lv" role="group" aria-label="Level">${LEVELS.map((x, l) => { const q = k + l * N, on = lvlOpen(q); return `<button data-lv="${q}" aria-pressed="${q === i}" ${on ? "" : "disabled"} aria-label="${x}${on ? "" : (h.tour && l === 1 ? ". Opens when all six Beginner gigs are won" : ". Opens with 3 stars on the " + LEVELS[l - 1] + " gig")}">${on ? "" : LOCK}${x}</button>`; }).join("")}</div><div class="gs">`
      + ids(i).map(id => { const l = L[id], d = did(id); return `<button class="g ${s.id === id ? "here" : ""} ${s.id === id && s.glow ? "glow" : ""} ${d ? "done" : ""}" data-id="${id}" aria-label="${esc(l.name)}, the ${l.part}. ${d ? "Learned" : "Not learned yet"}"><div class="pic">${BassWorld.icon(id)}${s.id === id && s.glow ? NEXT : ""}</div><div class="n"><div>${esc(l.name)}<small>${l.part}</small></div><span>${top(id) || !rec(id).w ? starRow(top(id)) : "<em>Played</em>"}</span></div></button>`; }).join("")
      + `<button class="g gig ${s.kind === "gig" && s.set === i ? "here" : ""} ${s.kind === "gig" && s.set === i && s.glow ? "glow" : ""} ${wonIt ? "won" : can ? "can" : ""}" data-gig="${i}" aria-label="The gig, ${esc(st.song.name)}. ${won(i) ? "Won, best " + pct + "%" : wonIt ? "Played" : can ? "Ready to play" : n + " of 5 parts learned"}"><div class="pic">${BassWorld.gig(n, wonIt)}${won(i) ? `<strong>${pct}%</strong>` : ""}${s.kind === "gig" && s.set === i && s.glow ? NEXT : ""}</div><div class="n"><div>${won(i) ? "\u2713 Gig won" : wonIt ? "\u2713 Gig played" : can ? "Play the gig" : "The gig"}<small>${esc(st.song.name)}</small></div><span>${won(i) ? starRow(starsOf(pct)) : wonIt || can ? "" : `<u>${n} / 5</u>`}</span></div></button></div>${more && won(i) && !lvlOpen(i + N) ? `<p class="hint">${h.tour && i < N ? `Win all six Beginner gigs to open ${more}` : `3 stars on this gig opens ${more}`}</p>` : ""}` : "") + "</div>";
  }
  /* Coming back to the menu from a part or a gig (Dave, 28 Dec 2026: with every song open it was easy to get lost). It opens at the one they were on, or if
     they've just passed it, at the next one, glowing. Only the top of the page is offered on a fresh visit. */
  function snap(){
    const g = $("sets").querySelector(".g.here"); if(!g) return; const set = g.closest(".set"), y = e => e.getBoundingClientRect().top + scrollY - 8, end = g.getBoundingClientRect().bottom + scrollY + 12;
    const from = [set, set.querySelector(".sh"), g].find(e => end - y(e) <= innerHeight) || g; window.scrollTo(0, y(from)); g.focus({ preventScroll: true });      // as much of the song above it as fits
  }
  const html = s => ORDER.map(k => card(showing(k, s), s)).join("");
  function wire(root, s){
    root.querySelectorAll("[data-room]").forEach(e => { const i = +e.dataset.room; BassHero.banner(e, i, setOpen(i) ? ids(i).filter(did).length : -1); });
    root.querySelectorAll(".g[data-id]").forEach(b => { b.onclick = () => { h.sel = pick(b.dataset.id); at[L[b.dataset.id].set % N] = null; h.ready(h.open); }; });
    root.querySelectorAll("[data-gig]").forEach(b => { b.onclick = () => { h.sel = { kind: "gig", set: +b.dataset.gig }; at[b.dataset.gig % N] = null; h.ready(h.open); }; });
    root.querySelectorAll("[data-lv]").forEach(b => { b.onclick = () => { const i = +b.dataset.lv, k = i % N; if(at[k] === i) return; at[k] = i; const old = $("sets").querySelector(`[data-song="${k}"]`), box = document.createElement("div"); box.innerHTML = card(i, s); const el = box.firstChild; old.replaceWith(el); wire(el, s); el.querySelector(`[data-lv="${i}"]`).focus({ preventScroll: true }); }; });
  }
  function map(){
    const back = !$("playView").hidden, a = back && keyOf(h.sel || {}) ? h.sel : null; h.show("mapView");
    const passed = !!a && !!just && just.pass && just.key === keyOf(a), stay = a && !passed && lvlOpen(setOf(a)), t = stay ? a : suggest(), s = stay && !stuck(setOf(a)) ? (a.kind === "gig" ? { kind: "gig", set: a.set } : pick(a.id, a.sp)) : suggest();      // t = the tile to open at, s = what the big button plays
    const m = { kind: t.kind, id: t.id, set: t.set, glow: passed }; if(a && lvlOpen(setOf(a))) at[setOf(a) % N] = setOf(a); at[setOf(t) % N] = setOf(t);
    $("nextName").textContent = nameOf(s); $("nextSub").textContent = (s.kind === "gig" ? songOf(s).name : `${L[s.id].part} of ${songOf(s).name}`) + inLevel(s); $("of").textContent = count() + " of " + FIRST;
    $("playNext").onclick = () => { h.sel = s; h.ready(h.open); }; PlayerArt($("me"), Player.get()); $("sets").innerHTML = html(m); wire($("sets"), m); cards.button(); if(back) snap();
  }
  // the characters they've won: one for each gig, at each level (gig-cards.js)
  const cards = window.GigCards && $("cardsBtn") ? GigCards.make({ gb: () => TRY ? P.gb : GigCards.both(...["fma-bass-along-v1", "fma-drum-along-v1", "fma-guitar-along-v1", "fma-piano-along-v1"].map(k => k === h.key ? P.gb : newSongs(read(fmaKey(k))).gb)), places: BassWorld.PLACES.map(p => p.name), button: $("cardsBtn"), all: Q.has("cards") }) : { button(){}, after: () => Promise.resolve() };

  /* ---------- before and after a round ---------- */
  const face = st => { $("playView").dataset.st = st; };
  function title(){
    const s = h.sel, st = $("playView").dataset.st, playing = st === "play" || st === "ready"; $("title").innerHTML = s.kind === "warm" ? `Warm-up<small>${h.warm}</small>` : s.kind === "own" ? "My beat" : s.kind === "gig" ? `${esc(nameOf(s))}<small>${esc(songOf(s).name)}${inLevel(s)}</small>`
      : `${esc(L[s.id].name)}<small>${h.isPart(s) ? h.partText(s) : st === "ready" && !s.bpm ? esc(L[s.id].idea) : playing ? (s.easy ? "Extra slow" : s.bpm ? "Your teacher's speed" : SPEEDS[s.sp]) + ", " + h.bpmOf(s) + " bpm" : `${L[s.id].part} of ${esc(songOf(s).name)}${inLevel(s)}`}</small>`;
  }
  // Slow, Medium or Fast, with the stars each one has. Picking one gets it ready; Play starts it
  const speeds = () => `<div class="spd" role="group" aria-label="Speed">${SPEEDS.map((n, i) => { const p = rec(h.sel.id).b[i]; return `<button data-sp="${i}" aria-pressed="${i === h.sel.sp}" aria-label="${n}. ${p ? "Best " + p + "%" : "Not played yet"}">${n}<span>${h.src === "watch" ? "" : starRow(starsOf(p))}</span></button>`; }).join("")}</div>`;
  function under(top, label, next, alt, more, st){
    const u = $("under"), mark = h.sel.kind === "line" && !h.sel.bpm ? speeds() : ""; face(st || "done"); title();
    u.innerHTML = `<div class="res">${top}</div><div class="act">${mark}<button class="big play" id="nx">${esc(label)}</button><div class="row" id="alts"></div></div><div class="more">${more || ""}</div>`; u.hidden = false; $("nx").onclick = next; if(window.FMAStage) FMAStage.go(u);
    if(alt){ const b = document.createElement("button"); b.className = "ghost"; b.textContent = alt[0]; b.onclick = alt[1]; $("alts").append(b); } else $("alts").remove();
    u.querySelectorAll(".spd button").forEach(b => { b.onclick = () => { if(h.plan) return; const sp = +b.dataset.sp; P.sp = sp; save(); h.sel = pick(h.sel.id, sp); if($("playView").dataset.st === "ready"){ h.load(); idle(); $("under").querySelector(`[data-sp="${sp}"]`).focus({ preventScroll: true }); } else h.open(); }; }); window.scrollTo(0, 0);
  }
  // before a round: pick a speed, then one Play
  function idle(){
    const hear = h.sel.kind === "warm" || h.src === "watch" ? null : ["Hear it", () => h.begin(true)];
    under(h.src === "keys" ? `<p style="margin:0 0 8px;font-size:15px">${h.hint}</p>` : "", "Play", () => h.ready(() => { if($("playView").hidden) h.open(true); h.begin(); }), hear, "", "ready"); h.size();
  }
  const songBar = i => `<div class="song" role="img" aria-label="${ids(i).filter(did).length} of 5 parts learned">${ids(i).map(id => `<i class="${did(id) ? "on" : ""}"></i>`).join("")}</div>`;
  // a short go on the stage, offered once, after the first one is learned. Nothing counts
  function taste(s){ if(P.gt || TRY || h.home || s.kind !== "line" || count() > 1) return null; P.gt = 1; save(); return ["Taste the gig", () => start({ kind: "gig", set: L[s.id].set, taste: s.id })]; }
  function tasted(){ const set = h.sel.set, now = Object.assign({}, h.sel), f = forward(suggest()); under(`${stand(1)}<h2 style="margin:10px 0 4px">That's the first part!</h2><p style="margin:0 0 12px">Learn the others, then play the whole song</p>${songBar(set)}<div style="height:14px"></div>`, f[0], f[1], ["Play it again", () => { h.sel = now; h.begin(); }]); }
  // played right through with nothing listening: no marks, but it's done
  function watched(){
    const s = h.sel; if(s.taste) return tasted(); const now = Object.assign({}, s); if(s.kind === "line" && !h.isPart(s)){ const r = P.r[s.id] = rec(s.id); r.n++; if(!s.easy || s.bpm) r.w = 1; } else if(s.kind === "gig") P.gw[s.set] = 1; else return idle();
    P.last = setOf(s); just = { key: keyOf(s), id: s.id, set: setOf(s), pass: true }; save(); const f = forward(suggest()), t = taste(now);
    under(`${stand(1)}<h2 style="margin:10px 0 12px">${s.kind === "gig" ? "You played the whole gig" : "You played it right through"}</h2>`, f[0], f[1], t || ["Play it again", () => { h.sel = now; h.begin(); }]);
  }
  /* A round is over. res = { ns, hits, pct, med, bpm, heard, better?: facts, tip }: facts and tip are the game's own lines for the result */
  function finished(res){
    const sel = h.sel, k = sel.kind, pct = res.pct, pass = pct >= PASS, was = k === "gig" ? P.gb[sel.set] || 0 : 0, wasLearned = k === "line" && learned(sel.id), wasFast = k === "line" ? beaten(sel.id) : 0; let first = false, better = false, dia = false;
    if(k === "line"){ const r = P.r[sel.id] = rec(sel.id); r.b = r.b.slice(); r.n++;
      if(!sel.easy && !h.isPart(sel)){ better = pct > r.b[sel.sp]; dia = pct >= DIAMOND && r.b[sel.sp] < DIAMOND; r.b[sel.sp] = Math.max(r.b[sel.sp], pct); first = beaten(sel.id) > wasFast; fails[sel.id] = pass ? 0 : (fails[sel.id] || 0) + 1; } }
    else if(k === "gig"){ better = pct > was; dia = pct >= DIAMOND && was < DIAMOND; first = pass && was < PASS; if(better) P.gb[sel.set] = pct; fails["gig" + sel.set] = pass ? 0 : (fails["gig" + sel.set] || 0) + 1; }
    if(k === "line" || k === "gig"){ P.last = setOf(sel); just = { key: keyOf(sel), id: sel.id, set: setOf(sel), pass: pass && !sel.easy && !h.isPart(sel) }; }
    save(); if(first && !dia) h.fanfare();                          // one sound, for a milestone only
    if(!TRY && res.heard){
      if(first && window.FMAPicks){ if(k === "gig") FMAPicks.milestone(h.name + ":gig" + sel.set, 100, "the " + SETS[sel.set].name + " gig"); if(k === "line" && !wasLearned && L[sel.id].set < N && LIST.slice(0, FIRST).every(learned)) FMAPicks.milestone(h.name + ":all30", 500, "learning all 30 " + h.all30); }
      FMAStudent.send(h.name, { detail: nameOf(sel).slice(0, 60), level: (k === "line" ? (sel.easy ? "Easy" : SPEEDS[sel.sp]) + " " : "") + res.bpm + " bpm", mode: h.modeOf(sel), score: pct, right: res.hits.length, total: res.ns.length, improved: better }); }
    const up = h.tour && k === "gig" && sel.set < N ? (first && six() ? 2 : 0) : k === "gig" && sel.set + N < SETS.length ? (pct >= UP && was < UP ? 2 : pass && Math.max(was, pct) < UP ? 1 : 0) : 0;      // 2 = they've just opened the next level, 1 = 3 stars would
    result(res, { pass, was, wasLearned, first, better, up });
    // the diamond first, then the card they've won, over the result and never over the playing
    const now = $("under").firstChild, still = () => $("under").firstChild === now && !$("playView").hidden, won_ = () => { if(k === "gig" && res.heard && still()) cards.after(sel.set, was, pct); };
    if(dia) setTimeout(() => BassDiamond.play(k === "gig" ? sel.set : L[sel.id].set, () => h.fanfare()).then(() => { const e = $("under").querySelector(".stars"); const f = $("under").querySelector(".fs"); if(e) e.innerHTML = e.innerHTML; if(f && e){ f.outerHTML = stand(4); FMAStage.go($("under")); } won_(); }), 250);
    else if(first) setTimeout(won_, 1400);
  }
  function result(res, o){
    const now = Object.assign({}, h.sel), k = now.kind, part = h.isPart(now), practice = !!(now.easy || part || k === "own"); let top = "", facts = "";
    if(!res.heard) top = `<h2 style='margin-bottom:12px'>${h.unheard}</h2>`;
    else {
      const st = starsOf(res.pct); top += stand(practice ? (o.pass ? 1 : 0) : st);
      if(!practice) top += `<div class="stars">${st > 3 ? '<img class="new dia" src="diamond.svg" alt="Diamond">' : [1, 2, 3].map(i => `<img src="${i <= st ? "star-on.png" : "star-off.png"}" class="${i <= st ? "new" : "off"}" style="animation-delay:${.35 + (i - 1) * .3}s" alt="${i <= st ? "star" : "no star yet"}">`).join("")}</div>`;
      top += `<div class="score ${o.pass ? "won" : ""}">${res.pct}%</div>${o.first ? `<p class="what badge">${k === "gig" ? "Gig won" : o.wasLearned ? SPEEDS[now.sp] + " beaten" : "You've learned it!"}</p>` : o.pass ? (o.better && (o.was || o.wasLearned) ? '<p class="what">New best</p>' : "") : practice ? "" : `<p class="what">${PASS}% ${k === "gig" ? "wins the gig" : "and you've learned it"}</p>`}${o.up ? `<p class="what">${o.up > 1 ? `${LEVELS[lvl(now.set) + 1]} is open` : `3 stars opens ${LEVELS[lvl(now.set) + 1]}`}</p>` : ""}`;
      facts = (res.tip || "") + `<div class="facts"><div class="wide"><b><span>Timing</span><span>${word(res.med)}</span></b>${timeStrip(res.hits)}</div>${res.facts}<div><b><span>Best streak</span><span>${res.best}</span></b></div></div>` + (res.after || "");
    }
    // one next step, and at most one quieter choice beside it
    const again = () => { h.sel = now; h.begin(); }, at = sp => ["Try " + SPEEDS[sp], () => start(pick(now.id, sp))], full = h.full(now), next = forward(suggest(), setOf(now)), more = ["Play it again", again], hard = res.heard ? h.hard(now, res) : null, slow = ["Slow it down", () => start(Object.assign({}, now, { easy: 1 }))]; let big, alt = null;
    const go = l => [l[0], () => start(l[1])], left = k === "gig" && ids(now.set).find(x => !did(x) && (fails[x] || 0) < STUCK), other = setOf(suggest()) !== setOf(now) ? ["Try another song", next[1]] : next;      // left = a part they haven't tried, not one they're stuck on
    if(!res.heard) big = h.check ? [h.checkText, h.check] : ["Try again", again], alt = h.check ? ["Try again", again] : null;
    else if(k === "own") big = more, alt = h.ownAlt;
    else if(practice && now.easy !== 2) big = o.pass ? [part ? "Now the whole " + h.noun : "Now a bit faster", () => start(full)] : ["Try again", again], alt = o.pass ? more : part ? ["The whole " + h.noun, () => start(full)] : hard && go(hard);
    else if(k === "gig") big = o.pass ? next : ["Try again", again], alt = !o.pass ? (stuck(now.set) ? other : left ? ["Learn " + L[left].name, () => goTo(pick(left))] : null) : o.up > 1 ? ["Play " + LEVELS[lvl(now.set) + 1], () => start(pick(ids(now.set + N)[0]))] : more;
    else if(!o.pass) big = ["Try again", again], alt = (fails[now.id] || 0) >= STUCK && !h.home ? other : (fails[now.id] || 0) > 1 && hard ? go(hard) : now.sp && !now.bpm ? at(now.sp - 1) : slow;
    else big = next, alt = (o.first && taste(now)) || (now.sp < 2 && !now.bpm ? at(now.sp + 1) : more);
    under(top, big[0], big[1], alt, facts);
  }
  return { P, L, LIST, OPEN, TRY, save, rec, beaten, learned, did, ids, setOpen, gigDone, count, pick, suggest, setOf, songOf, nameOf, html, map, face, title, under, idle, tasted, watched, finished, bar };
}
window.Along = { make, LEVELS, PARTS, SPEEDS, RATE, esc, cl, read, write, bar };
})();
