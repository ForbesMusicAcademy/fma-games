/* The first minute, the same in every game that listens (24 Dec 2026): say what's about to happen, then prove the game can
   hear them, before anything counts. And if a round goes quiet, say so instead of letting them lose.

   await FMAHear.start(det, { inst, start })     det = the page's FMAListen listener
        1. "Tap Allow so we can hear you" (only when the browser is going to ask)
        2. opens the microphone (start() if given, else det.start())
        3. a two-second listen to the room, then "Strum any strings" with a big meter that fills. Any sound over the room does.
        Resolves true when they've been heard (or skipped after 12 s). Throws what the microphone threw, so the page can say why.
        Once per visit: later calls on the same page resolve straight away.
   const w = FMAHear.watch(det, { quiet: 8, onPause, onResume, inst })   call w.heard() whenever something right or wrong lands,
        w.on() when a round starts and w.off() when it ends. After `quiet` seconds of true silence it calls onPause, shows
        "I can't hear you" with a Listen again button, then calls onResume. */
(function(){
  const css = `.fhr{position:fixed;inset:0;z-index:80;background:rgba(38,33,31,.62);display:grid;place-items:center;padding:16px}
.fhr .in{width:100%;max-width:420px;background:#FBF7EF;border:4px solid #26211f;border-radius:26px;padding:26px 22px 22px;text-align:center;color:#26211f;font-family:Nunito,ui-rounded,system-ui,sans-serif}
.fhr h2{margin:0;font-weight:900;font-size:32px;line-height:1.1}.fhr p{margin:10px 0 0;font-size:18px;font-weight:700;color:#6B6558}
.fhr .m{display:flex;gap:7px;justify-content:center;align-items:flex-end;height:110px;margin:22px 0 6px}.fhr .m i{width:20px;border-radius:10px;border:3px solid #26211f;background:#E4DACA;transition:background .15s}.fhr .m i.on{background:#4FA04A}
.fhr button{display:block;width:100%;min-height:60px;margin-top:20px;border-radius:18px;border:4px solid #26211f;background:#FFB805;color:#26211f;font:900 22px Nunito,ui-rounded,system-ui,sans-serif;box-shadow:0 5px 0 #26211f;cursor:pointer}
.fhr button.q{min-height:46px;margin-top:12px;background:none;border:0;box-shadow:none;font-size:17px;text-decoration:underline}
.fhr button:focus-visible{outline:4px solid #CD499D;outline-offset:3px}`;
  let styled = false, done = false;
  const DO = { guitar: "Strum any strings", bass: "Pluck any string", piano: "Play any keys", drums: "Hit your drum" };
  const word = o => (o && o.inst) || (window.fmaInstrument && fmaInstrument.get()) || "guitar";
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function box(html){ if(!styled){ styled = true; const s = document.createElement("style"); s.textContent = css; document.head.append(s); }
    const w = document.createElement("div"); w.className = "fhr"; w.innerHTML = `<div class="in" role="dialog" aria-modal="true">${html}</div>`; document.body.append(w); const b = w.querySelector("button"); if(b) b.focus(); return w; }
  async function asks(){ try{ return (await navigator.permissions.query({ name: "microphone" })).state === "prompt"; }catch(e){ return true; } }
  const H = [26, 40, 56, 74, 92, 74, 56, 40, 26];
  // fills with sound over the room's own noise; true once it's been well over for about a third of a second
  function listen(det, w, secs){ return new Promise(res => { const bars = [...w.querySelectorAll(".m i")]; let got = 0, t0 = performance.now();
    const id = setInterval(() => { const over = det.level() - det.gateDb, n = Math.max(0, Math.min(9, Math.round(over / 2.5))); bars.forEach((b, i) => b.classList.toggle("on", i < n));
      got = over > 8 ? got + 1 : Math.max(0, got - .25); const late = performance.now() - t0;
      if(got >= 5){ clearInterval(id); bars.forEach(b => b.classList.add("on")); res(true); } else if(secs && late > secs * 1000){ clearInterval(id); res(false); } }, 70);
    w.stop = v => { clearInterval(id); res(v); }; }); }
  const meter = `<div class="m">${H.map(h => `<i style="height:${h}px"></i>`).join("")}</div>`;
  async function start(det, opt){
    opt = opt || {}; if(done && det.ready) return true;
    if(!det.ready && await asks()){ const w = box(`<h2>Tap Allow so we can hear you</h2><p>We listen while you play. We never record.</p><button>Got it</button>`); await new Promise(r => w.querySelector("button").onclick = r); w.remove(); }
    await (opt.start ? opt.start() : det.start());
    const w = box(`<h2>Shh, listening to the room</h2>${meter}<p>Just for a moment</p>`); await det.calibrate(1600); w.remove();
    await strum(det, opt); done = true; return true;
  }
  async function strum(det, opt){
    const w = box(`<h2>${DO[word(opt)]}</h2>${meter}<p class="t">Fill it up</p>`), p = w.querySelector(".t");
    const slow = setTimeout(() => { p.textContent = "Not hearing much yet. Move closer, or play louder."; const b = document.createElement("button"); b.className = "q"; b.textContent = "Skip this"; b.onclick = () => w.stop(false); w.querySelector(".in").append(b); }, 8000);
    const ok = await listen(det, w, 0); clearTimeout(slow); if(ok){ p.textContent = "We can hear you!"; await wait(800); } w.remove(); return ok;
  }
  function watch(det, opt){
    opt = Object.assign({ quiet: 8 }, opt || {}); let on = false, last = 0, busy = false;
    const id = setInterval(async () => { if(!on || busy || document.hidden){ last = performance.now(); return; }
      if(det.level() > det.gateDb + 4) last = performance.now();
      if(performance.now() - last < opt.quiet * 1000) return;
      busy = true; if(opt.onPause) opt.onPause();
      const w = box(`<h2>I can't hear you</h2><p>Check your volume, move closer, then try again.</p><button>Listen again</button>`); await new Promise(r => w.querySelector("button").onclick = r); w.remove();
      await det.calibrate(1200); await strum(det, opt); last = performance.now(); busy = false; if(on && opt.onResume) opt.onResume(); }, 250);
    return { on(){ on = true; last = performance.now(); }, off(){ on = false; }, heard(){ last = performance.now(); }, stop(){ clearInterval(id); } };
  }
  window.FMAHear = { start, watch };
})();
