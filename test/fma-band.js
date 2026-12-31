/* The student's band on the main menu (28 Dec 2026, from projects/on-tour-band in Dave's workspace). Everyone starts with a full band in plain
   clothes. Tapping one shows who can take their place: the characters won at the gigs in Bass Along and Drum Along (gig-cards.js).
     const band = FMABand(boxEl, { inst, me, onMe })     me = the element holding the student's own character, moved into its place on stage
       band.draw()     draws everyone again       band.layout()     fits the stage to the box, and returns { x, top }, in px, for the space over their head
       band.wave()     one of them waves or gives a thumbs up, or the cymbals shimmer. They take turns, one at a time
   Who's in the band is saved on this device under fma-band-v1: { sing: "marlo" }. Whether they've been won is always worked out from the scores. */
(function(){
"use strict";
const NS = 'xmlns="http://www.w3.org/2000/svg"', st = w => `stroke="#26211f" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
// where everybody stands, [x, feet, size] on the 1200 x 675 stage. "tall" pulls them in for a phone
const SPOT = { wide: { front: [430, 577, 300], drums: [600, 436, 270], right: [748, 577, 290], left: [212, 556, 292], far: [972, 558, 276] },
  tall: { front: [506, 580, 276], drums: [600, 436, 258], right: [712, 580, 264], left: [330, 562, 262], far: [872, 562, 250] } };
// who stands where, for each instrument the student plays
const LINE = { bass: { me: "front", drums: "drums", gtr: "left", sing: "right", keys: "far" }, drums: { me: "drums", bass: "front", gtr: "left", sing: "right", keys: "far" },
  guitar: { me: "front", drums: "drums", bass: "left", sing: "right", keys: "far" }, piano: { me: "front", drums: "drums", gtr: "left", sing: "right", bass: "far" } };
const Z = { drums: 2, left: 4, far: 4, right: 5, front: 6 };
window.FMABand = function(box, o){
  const KEY = () => fmaKey("fma-band-v1"), read = () => { try{ return JSON.parse(localStorage.getItem(KEY())) || {}; }catch(e){ return {}; } }, line = LINE[o.inst] || LINE.guitar, live = {};
  const rest = a => { if(a && a.idle) a.idle(false); }, who = role => { const id = read()[role]; return id && GigCards.CARDS[id] && GigCards.has(id) && GigCards.roleOf(id) === role ? id : role; };
  box.innerHTML = '<div class="world"><div class="beam"></div></div>'; const world = box.firstChild, beam = world.firstChild; let shape = "";
  const full = (z, s) => { const d = document.createElement("div"); d.className = "full"; d.style.zIndex = z; d.innerHTML = `<svg viewBox="0 0 1200 675" ${NS} aria-hidden="true">${s}</svg>`; world.append(d); };
  const stand = (d, spot) => { const [x, y, s] = SPOT[shape][spot]; d.style.cssText = `left:${x - s / 2}px;top:${y - s * .965}px;width:${s}px;height:${s}px;z-index:${Z[spot]}`; };
  function draw(){
    world.querySelectorAll(".who,.full").forEach(e => { if(e !== o.me) e.remove(); });
    full(1, `<path d="M424 452H776L800 482H400z" fill="#5A4A58" ${st(5)}/><path d="M400 482H800V506H400z" fill="#43363F" ${st(5)}/>`);
    full(3, FMAWorld.kit(600, 474, 1.12, line.drums ? GigCards.KIT(who("drums")) : "#CD499D"));
    for(const role in line){ if(role === "me") continue; const id = who(role), d = document.createElement("button"); d.type = "button"; d.className = "who"; d.dataset.role = role; stand(d, line[role]);
      d.setAttribute("aria-label", GigCards.info(id).name + ", your " + GigCards.JOB[role] + ". Change"); d.onclick = () => GigCards.choose(role, who(role), next => put(role, next)); live[role] = GigCards.person(d, id, "calm"); rest(live[role]); world.append(d); }
    o.me.classList.add("who"); stand(o.me, line.me); if(o.me.parentNode !== world) world.append(o.me);
  }
  function put(role, id){ const b = read(); if(id === role) delete b[role]; else b[role] = id; try{ localStorage.setItem(KEY(), JSON.stringify(b)); }catch(e){} draw();
    const el = world.querySelector(`[data-role=${role}]`); el.focus({ preventScroll: true }); if(matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    el.style.setProperty("--from", (["left", "front", "drums"].includes(line[role]) ? -1 : 1) * 620 + "px"); el.classList.add("walk"); beam.style.left = el.offsetLeft + el.offsetWidth / 2 + "px"; beam.classList.add("on"); if(o.onNew) o.onNew();
    setTimeout(() => { el.classList.remove("walk"); live[role].pose(["gtr", "bass"].includes(role) ? "star" : "cheer", 1600); }, 1500); setTimeout(() => beam.classList.remove("on"), 3000); }
  function layout(){ const w = box.clientWidth, h = box.clientHeight; if(!w) return null; const K = Math.max(w / 1200, h / 675), k = Math.min(K, (h - 95 * K) / 425), up = 95 * (K - k), s = w / h < 1.3 ? "tall" : "wide"; world.style.transform = `translate(-50%,${-up}px) scale(${k})`;      // a phone on its side: smaller, so no heads are cut off, with the feet still on the boards
    if(s !== shape){ shape = s; draw(); }
    const [x, y, z] = SPOT[shape][line.me]; return { x: w / 2 + (x - 600) * k, top: h - up - (675 - y + z * .93) * k }; }
  /* waiting to go on. The small moves are the characters' own (idle "calm" in player-art.js: a glance, a check of the tuning, a nod). Here they
     only take turns: one of them has the go for a moment while the others keep still, and now and then it's the cymbals */
  const RM = matchMedia("(prefers-reduced-motion:reduce)"); let busy = 0, turn = 0, who1 = null;
  // a light tap: each cymbal tips and settles, the second one a moment after the first
  const shimmer = () => world.querySelectorAll(".cym").forEach((c, i) => c.animate && c.animate([0, 5, -4, 3, -2, 1, 0].map(a => ({ transform: `rotate(${i ? -a : a}deg)` })), { duration: 1500, delay: i * 420, easing: "ease-in-out" }));
  const quiet = () => RM.matches || document.hidden || performance.now() < busy || box.getBoundingClientRect().bottom < 80 || world.querySelector(".walk");
  const next = () => { if(quiet()) return; rest(who1); who1 = null; const l = Object.keys(live), n = turn++ % (l.length + 1); if(n === l.length) return shimmer(); who1 = live[l[n * 3 % l.length]]; if(who1 && who1.idle) who1.idle(true); };
  setInterval(next, 2800);
  const wave = () => { if(quiet()) return; rest(who1); busy = performance.now() + 2600; const l = Object.keys(live).filter(r => r !== "drums"), a = live[l[Math.floor(Math.random() * l.length)]]; if(a) a.pose(Math.random() < .7 ? "wave" : "thumbs", 1800); };
  return { draw, layout, wave };
};
})();
