/* Streaks and scoring, the way the guitar games on consoles do it (24 Dec 2026, Dave: "the classic Guitar Hero scoring system").
   One file, so a streak looks and counts the same in every game.

   How it counts
     - every right note is worth 50 points
     - 10 in a row: 2x. 20: 3x. 30: 4x. A miss drops it back to 1x, quietly. (steps can be shorter for games with fewer notes)
     - Encore: some phrases are marked as star phrases. Play every note of one to fill half the Encore bar. When it's full it
       starts by itself (hands are busy), and points count double for encoreSecs. A miss ends the streak, never the Encore.
     - points only ever race your own best. Stars still say how well you played, never how many points you got.

   const st = FMAStreak(el, { steps: [10, 20, 30], encoreSecs: 8, onMult(m), onEncore(on) })     el gets the meter
     st.hit(n = 1)  st.miss()  st.phrase()   (a star phrase, played whole)   st.reset()   st.remove()
     st.score  st.streak  st.best  st.mult   (mult includes the Encore)
   FMAStreak.phrases(total, len = 8, every = 24) -> [[from, to], ...]   which notes are star phrases

   Effects: a soft glow round the meter, one short word at each step, and page scenery can follow with onMult (FMAWorld's
   lift). Nothing flashes, there's no sound for each hit, and with less movement asked for the numbers just change. */
(function(){
  const css = `.fst{display:inline-flex;align-items:center;gap:10px;background:#26211f;color:#FBF7EF;border-radius:999px;padding:6px 16px 6px 6px;font-family:Nunito,ui-rounded,system-ui,sans-serif;font-weight:900;position:relative;--c:#8b7f7b;box-shadow:0 0 0 0 transparent;transition:box-shadow .6s}
.fst[data-m="2"]{--c:#8ECAE6}.fst[data-m="3"]{--c:#7FD48A}.fst[data-m="4"]{--c:#FFB805}.fst.enc{--c:#F39BD3}
.fst[data-m="3"]{box-shadow:0 0 18px 0 rgba(127,212,138,.45)}.fst[data-m="4"]{box-shadow:0 0 26px 2px rgba(255,184,5,.5)}.fst.enc{box-shadow:0 0 34px 5px rgba(243,155,211,.65)}
.fst .x{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center;font-size:21px;line-height:1}
.fst .x svg{position:absolute;inset:0;transform:rotate(-90deg)}.fst .x circle{fill:none;stroke-width:5}.fst .x .bg{stroke:#4b4340}.fst .x .fg{stroke:var(--c);stroke-linecap:round;transition:stroke-dashoffset .18s,stroke .4s}
.fst .n{display:flex;flex-direction:column;min-width:86px;text-align:left}.fst .n b{font-size:24px;line-height:1.05;font-variant-numeric:tabular-nums}.fst .n span{font-size:14px;line-height:1.2;color:#d8cfc6;font-weight:800;white-space:nowrap}
.fst .e{width:64px;height:12px;border-radius:9px;background:#4b4340;overflow:hidden}.fst .e i{display:block;height:100%;width:0;background:#F39BD3;transition:width .4s}
.fst .say{position:absolute;left:50%;top:-10px;transform:translate(-50%,-100%);white-space:nowrap;background:#FBF7EF;color:#26211f;border:3px solid #26211f;border-radius:14px;padding:3px 14px;font-size:20px;pointer-events:none;animation:fstsay 1.5s ease-out forwards}
.fst .say.under{top:auto;bottom:-10px;transform:translate(-50%,100%)}
.fst.pop .x{animation:fstpop .4s ease-out}@keyframes fstpop{40%{transform:scale(1.22)}}@keyframes fstsay{0%{opacity:0;margin-top:10px}15%{opacity:1;margin-top:0}75%{opacity:1}100%{opacity:0}}
@media(max-width:480px){.fst{gap:8px;padding-right:12px}.fst .x{width:44px;height:44px;font-size:18px}.fst .n{min-width:70px}.fst .n b{font-size:20px}.fst .e{width:44px}}
@media(prefers-reduced-motion:reduce){.fst,.fst *{transition:none!important}.fst.pop .x{animation:none}.fst .say{animation-name:fststill}@keyframes fststill{0%,85%{opacity:1}100%{opacity:0}}}`;
  let styled = false; const R = 22, C = 2 * Math.PI * R;
  function FMAStreak(el, opt){
    opt = Object.assign({ steps: [10, 20, 30], encoreSecs: 8, points: 50, under: false }, opt || {});
    if(!styled){ styled = true; const s = document.createElement("style"); s.textContent = css; document.head.append(s); }
    const box = document.createElement("div"); box.className = "fst"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<div class="x"><svg viewBox="0 0 52 52"><circle class="bg" cx="26" cy="26" r="${R}"/><circle class="fg" cx="26" cy="26" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><em style="font-style:normal"></em></div><div class="n"><b>0</b><span></span></div><div class="e"><i></i></div>`;
    if(el) el.append(box);
    const q = s => box.querySelector(s), [em, num, sub, fg, bar] = [q("em"), q(".n b"), q(".n span"), q(".fg"), q(".e i")];
    let timer = 0, said = null;
    const st = { el: box, score: 0, streak: 0, best: 0, power: 0, encore: false,
      get base(){ return 1 + opt.steps.filter(n => this.streak >= n).length; }, get mult(){ return this.base * (this.encore ? 2 : 1); },
      hit(n){ const was = this.base; for(let i = 0; i < (n || 1); i++){ this.streak++; this.score += opt.points * this.mult; } this.best = Math.max(this.best, this.streak);
        if(this.base > was){ say(this.base === 4 ? "On fire! 4x" : this.streak + " in a row! " + this.base + "x"); pop(); changed(); } draw(); return this; },
      miss(){ const was = this.base; this.streak = 0; if(was > 1) changed(); draw(); return this; },
      phrase(){ if(this.encore) return this; this.power = Math.min(1, this.power + .5); if(this.power >= 1) start(); draw(); return this; },
      reset(){ clearTimeout(timer); Object.assign(this, { score: 0, streak: 0, best: 0, power: 0, encore: false }); if(said) said.remove(); changed(); draw(); return this; },
      remove(){ clearTimeout(timer); box.remove(); } };
    function start(){ st.encore = true; say("Encore! Double points"); pop(); changed(); if(opt.onEncore) opt.onEncore(true);
      bar.style.transition = "none"; bar.style.width = "100%"; void bar.offsetWidth; bar.style.transition = `width ${opt.encoreSecs}s linear`;
      timer = setTimeout(() => { st.encore = false; st.power = 0; bar.style.transition = ""; changed(); draw(); if(opt.onEncore) opt.onEncore(false); }, opt.encoreSecs * 1000); }
    function changed(){ box.dataset.m = st.base; box.classList.toggle("enc", st.encore); if(opt.onMult) opt.onMult(st.mult, st.base); }
    function pop(){ box.classList.remove("pop"); void box.offsetWidth; box.classList.add("pop"); }
    function say(t){ if(said) said.remove(); said = document.createElement("div"); said.className = "say" + (opt.under ? " under" : ""); said.textContent = t; box.append(said); const me = said; setTimeout(() => me.remove(), 1500); }
    function draw(){ const i = st.base - 1, from = i ? opt.steps[i - 1] : 0, to = opt.steps[i], f = to ? (st.streak - from) / (to - from) : 1;
      em.textContent = st.mult + "x"; num.textContent = st.score.toLocaleString("en-AU"); sub.textContent = st.streak + " in a row"; fg.style.strokeDashoffset = C * (1 - f);
      if(!st.encore) bar.style.width = st.power * 100 + "%"; }
    changed(); draw(); return st;
  }
  FMAStreak.phrases = (total, len, every) => { len = len || 8; every = every || 24; const out = []; for(let i = Math.min(8, Math.max(0, total - len)); i + len <= total; i += every) out.push([i, i + len - 1]); return out; };
  window.FMAStreak = FMAStreak;
})();
