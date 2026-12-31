/* The device's own back button (31 Dec 2026). On a phone or iPad, "back" (the button, the swipe from the edge, or the browser's arrow)
   used to throw a student straight out to the menu, whatever screen they were on. Now it does what the Back button on the page does:
     on a game's first screen   it leaves the game, as before
     anywhere deeper            it goes up one screen
     in the middle of a round   it asks first, in a strip over the header (never over the notes), and the round carries on meanwhile
     over a pop-up              it closes the pop-up
   Nothing to call. It reads the page's own .bk button: "Games" means the first screen, "Stop" means a round is on, anything else is a
   screen deeper. While they're deeper there's one extra step in the browser's history, and going back lands on it.
   A page that a teacher's list opened sets window.FMA_LEAVE = true: its Back leaves the page, so the browser can do that by itself.
   Load it last. A page that changes its own address has to keep history.state when it does (replaceState(history.state, ...)). */
(function(){
"use strict";
const seen = e => !!e && !e.disabled && e.getClientRects().length > 0, find = s => [...document.querySelectorAll(s)].find(seen);
// pop-ups, newest kind of thing first: what to press to close each one
const POPS = [".gc .go", ".tunebox", "#eNo", "#yeditor #edone", ".pick .back", "#won .q", ".chordpop .lk", "#pOk", "#qs [data-close]", "#pop [data-close]", "[data-up]"];
const word = e => e.textContent.trim();
function up(){
  const l = [...document.querySelectorAll(".bk")].filter(seen), stop = l.find(e => word(e) === "Stop"); if(stop) return stop;
  for(const s of POPS){ const e = find(s); if(e) return e; }
  return l.find(e => word(e) !== "Games" && !(e.tagName === "A" && !["./", "#"].includes(e.getAttribute("href"))) && !window.FMA_LEAVE) || null;
}
const inside = () => !!(history.state && history.state.fmaUp);
let deeper = inside(), going = false, strip = null, timer = 0;
function sync(){
  if(going) return; const u = up();
  if(strip && !(u && word(u) === "Stop")) shut();
  if(u && !inside()){ history.pushState({ fmaUp: 1 }, ""); deeper = true; }
  else if(!u && inside()){ going = true; deeper = false; history.back(); setTimeout(() => { going = false; }, 600); }      // they used the page's own button: take the extra step away again
}
addEventListener("popstate", () => {
  if(going){ going = false; return; }
  if(inside()){ deeper = true; return; }
  if(!deeper) return; deeper = false;
  const u = up(); if(!u) return;
  if(word(u) !== "Stop" || strip){ shut(); u.click(); } else ask();
  sync();
});
function shut(){ clearTimeout(timer); if(strip) strip.remove(); strip = null; }
function ask(){
  shut(); strip = document.createElement("div"); strip.className = "fmaup"; strip.setAttribute("role", "alertdialog"); strip.setAttribute("aria-label", "Stop this round?");
  strip.innerHTML = '<b>Stop this round?</b><button type="button">Keep playing</button><button type="button">Stop</button>';
  const [keep, stop] = strip.querySelectorAll("button"); keep.onclick = shut; stop.onclick = () => { const u = up(); shut(); if(u) u.click(); sync(); };
  document.body.append(strip); timer = setTimeout(shut, 7000);
}
const css = document.createElement("style"); css.textContent = `.fmaup{position:fixed;z-index:90;top:0;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;min-height:62px;padding:max(6px,env(safe-area-inset-top)) 10px 6px;background:#FBF7EF;border-bottom:4px solid #26211f;color:#26211f;font:900 17px/1.1 Nunito,ui-rounded,system-ui,sans-serif}
.fmaup b{margin-right:4px}.fmaup button{min-height:46px;padding:0 14px;border:3px solid #26211f;border-radius:99px;background:#fff;color:#26211f;font:inherit;cursor:pointer;white-space:nowrap}
.fmaup button:focus-visible{outline:4px solid #CD499D;outline-offset:2px}
@media (max-width:420px){.fmaup{font-size:16px;gap:6px}.fmaup button{padding:0 11px}}`; document.head.append(css);
addEventListener("click", () => setTimeout(sync, 0), true); setInterval(sync, 350); sync();
})();
