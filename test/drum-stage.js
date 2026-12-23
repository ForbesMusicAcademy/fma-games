/* The gig, from the drummer's seat (Drum Along, 23 Dec 2026): the band in front of the kit and a crowd past the edge of the stage.
   Everybody is a games character (player-art.js), drawn once to a picture and stood up in the kit's 3D scene.
     const s = DrumStage.make(kit.scene, set)   set 0 to 5: each gig has a bigger crowd than the last
     s.show(on)
     s.update({ beat, on, hype, clap })         beat = song position in beats, on = a round is playing, hype 0 to 1 (how well it's
                                                going: more hands go up; nobody ever boos), clap = seconds since the song ended, or null */
(function(){
"use strict";
const T = THREE, CELL = 256, FIG = 400;
const pickr = seed => { let s = seed; return l => { s = (s * 16807) % 2147483647; return l[s % l.length]; }; };
const SKIN = ["#ffe2c9", "#f6c9a2", "#e5ab7f", "#c98c5e", "#9b6a45", "#6d4730"], COL = ["#e8433f", "#ff6fa3", "#ff8a1c", "#ffc42b", "#4fb86a", "#4fd0c0", "#4aa8ff", "#5470f0", "#a070e8", "#f7f4ee"], HC = ["#2b2623", "#5b3a1e", "#8b5a2b", "#8e3b1f", "#c8761f", "#e3a35a", "#ffd34d", "#ff6fa3", "#4aa8ff"];
const HAIR = ["crop", "sweep", "quiff", "mop", "curly", "afro", "spiky", "mohawk", "bun", "spacebuns", "ponytail", "pigtails", "bob", "long", "wavy"];
// everyone different, everyone happy
function fans(n){ const p = pickr(4242), out = []; for(let i = 0; i < n; i++){ const body = ["kid", "teen", "adult", "teen", "kid", "adult"][i % 6];
  out.push({ body, skin: p(SKIN), hair: HAIR[(i * 4 + (i / 15 | 0)) % HAIR.length], hairColor: p(HC), beard: body === "adult" && i % 4 === 1 ? p(["full", "goatee", "moustache"]) : "none", eyes: i % 5 === 3 ? "wink" : "happy", mouth: p(["smile", "grin", "smile", "open"]),
    eyewear: i % 7 === 2 ? "glasses" : i % 11 === 5 ? "starshades" : "none", top: p(["tee", "hoodie", "stripes", "tiedye", "flannel", "bolt", "jersey"]), color: COL[(i * 3) % COL.length], bottom: "pants", pants: p(["#3a3a3d", "#5470f0", "#a8723c"]),
    acc: i % 9 === 4 ? "fmacap" : i % 13 === 7 ? "party" : i % 11 === 1 ? "beanie" : "none", accColor: p(COL), gear: "none" }); } return out; }
const BAND = {
  sing: { body: "teen", skin: "#c98c5e", hair: "spacebuns", hairColor: "#ff8a1c", eyes: "happy", mouth: "open", top: "sequin", color: "#cd499d", bottom: "flares", pants: "#3a3a3d", shoes: "platforms", accent: "#ffc42b", gear: "none" },
  gtr:  { body: "adult", skin: "#f6c9a2", hair: "mohawk", hairColor: "#ff6fa3", eyes: "sly", mouth: "grin", top: "leather", color: "#3a3a3d", bottom: "ripped", pants: "#5470f0", shoes: "boots", accent: "#3a3a3d", gear: "guitar", gearColor: "#e8433f" },
  bass: { body: "teen", skin: "#6d4730", hair: "ponytail", hairColor: "#2b2623", eyes: "happy", mouth: "smile", eyewear: "glasses", top: "stripes", color: "#ffc42b", bottom: "pants", pants: "#3a3a3d", shoes: "hightops", accent: "#e8433f", gear: "bass", gearColor: "#8ecae6" },
  keys: { body: "adult", skin: "#e5ab7f", hair: "sweep", hairColor: "#c8761f", beard: "full", eyes: "happy", mouth: "smile", top: "tiedye", color: "#4fb86a", bottom: "pants", pants: "#3a3a3d", shoes: "sneakers", accent: "#f7f4ee", acc: "bucket", accColor: "#feaa00", gear: "none" } };
const CROWD = [24, 28, 32, 36, 40, 44];

function make(scene, set){
  const S = new T.Group(); scene.add(S); S.visible = false; let live = true;
  const flat = (c, o) => new T.MeshBasicMaterial(Object.assign({ color: c }, o)), put = (g, m, x, y, z, p) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); (p || S).add(q); return q; };
  const paint = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };

  /* ---------- the place: an outdoor stage at sunset ---------- */
  const sky = put(new T.PlaneGeometry(90, 17), flat(0xffffff, { map: paint(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5b5fb0"); g.addColorStop(.3, "#a873c0"); g.addColorStop(.5, "#f08fa6"); g.addColorStop(.66, "#ffc27a"); g.addColorStop(1, "#ffe0a0"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "#fff3c8"; x.beginPath(); x.arc(w * .57, h * .555, 26, 0, 7); x.fill();
    const hill = (c, y, a, k) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for(let i = 0; i <= w; i += 8) x.lineTo(i, y - a * Math.sin(i / k) - a * .4 * Math.sin(i / k * 2.7 + 1)); x.lineTo(w, h); x.fill(); };
    hill("#9a78b4", h * .585, 13, 120); hill("#6d8f7c", h * .62, 8, 74); x.fillStyle = "#6f9b62"; x.fillRect(0, h * .645, w, h); }) }), .3, .2, -17);
  sky.renderOrder = -10; put(new T.PlaneGeometry(120, 40), flat(0x5b5fb0), 0, 20, -17.5);      // more sky above, for tall phone screens
  const planks = paint(512, 512, (x, w) => { for(let i = 0; i < 16; i++){ x.fillStyle = ["#d9a066", "#d2985d", "#dfa86f"][i * 7 % 3]; x.fillRect(i * 32, 0, 32, w); x.fillStyle = "#a8723c"; x.fillRect(i * 32, 0, 2, w); } });
  const floor = put(new T.PlaneGeometry(11, 6), flat(0xffffff, { map: planks }), 0, -.012, -.7); floor.rotation.x = -Math.PI / 2;
  put(new T.BoxGeometry(11, .1, .09), flat(0x2b2626), 0, -.05, -3.72);
  const grass = put(new T.PlaneGeometry(90, 26), flat(0x7fae6c), 0, -1.05, -7); grass.rotation.x = -Math.PI / 2;
  // amps and floor wedges, from behind; festoon lights over the top
  const ink = flat(0x2b2626), box = (w, h, d, c, x, y, z, ry) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; S.add(g); const e = new T.Mesh(new T.BoxGeometry(w + .035, h + .035, d + .035), new T.MeshBasicMaterial({ color: 0x2b2626, side: T.BackSide })); g.add(e); g.add(new T.Mesh(new T.BoxGeometry(w, h, d), flat(c))); return g; };
  box(.62, .95, .34, 0x4b4644, -3.3, .48, -2.9, .3); box(.62, .26, .3, 0xcd499d, -3.3, 1.1, -2.9, .3); box(.7, .98, .36, 0x4b4644, 2.45, .5, -3.3, -.2); box(.62, .26, .3, 0x8ecae6, 2.45, 1.13, -3.3, -.2);
  [-1, 1].forEach(q => { for(let i = 0; i < 3; i++) box(.95, .8, .7, i % 2 ? 0x5a5452 : 0x4b4644, q * 5.7, .42 + i * .83, -3.3, q * -.15); });
  [-1.5, .1, 1.6].forEach(x => { const w = box(.5, .24, .26, 0x4b4644, x, .12, -3.45); w.rotation.x = -.5; });
  const bulbs = []; { const pts = []; for(let k = 0; k < 2; k++) for(let i = 0; i <= 16; i++){ const u = i / 16, x = -5 + u * 10, y = 2.28 + k * .3 - .5 * Math.sin(Math.PI * ((u * 2) % 1)) * .6, z = -4.6 - k * 1.6; pts.push([x, y, z, k]); }
    for(let k = 0; k < 2; k++){ const l = pts.filter(p => p[3] === k).map(p => new T.Vector3(p[0], p[1], p[2])); S.add(new T.Line(new T.BufferGeometry().setFromPoints(l), new T.LineBasicMaterial({ color: 0x3f3737 }))); }
    pts.forEach((p, i) => bulbs.push(put(new T.SphereGeometry(.05, 10, 8), flat(0xffd76a), p[0], p[1] - .05, p[2]))); }
  // coloured lights swinging over the crowd
  const beams = [0xcd499d, 0xfeaa00, 0x8ecae6, 0xcd499d].map((c, i) => { const g = new T.Group(), m = new T.Mesh(new T.ConeGeometry(1.9, 8, 28, 1, true), flat(c, { transparent: true, opacity: .17, depthWrite: false, side: T.DoubleSide })); m.position.y = -4; g.add(m); g.position.set(-6 + i * 4, 5.2, -8.5); S.add(g); m.renderOrder = -5; return g; });

  /* ---------- people ---------- */
  // each picture is drawn once from the character's own SVG; until it's ready that person just isn't there
  const photo = (svg, size) => { const c = document.createElement("canvas"); c.width = c.height = size; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4;
    const img = new Image(); t.userData = { ok: false }; img.onload = () => { if(!live) return; c.getContext("2d").drawImage(img, 0, 0, size, size); t.needsUpdate = true; t.userData.ok = true; };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/<svg [^>]*>/, m => m.replace(/ (width|height)="[^"]*"/g, "").replace("<svg ", `<svg width="${size}" height="${size}" `))); return t; };
  const quad = new T.PlaneGeometry(1, 1); quad.translate(0, .5 - 30 / FIG, 0);                 // feet at the origin
  function person(frames, tall, x, y, z, tint, size){                                         // frames = { name: svg }
    const g = new T.Group(), f = {}; g.position.set(x, y, z); S.add(g);
    for(const n in frames){ const t = photo(frames[n], size), m = new T.Mesh(quad, new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, alphaTest: .02, color: tint })); m.scale.setScalar(tall * FIG / 300); m.visible = false; g.add(m); f[n] = m; }
    return { g, x, y, z, use(n){ for(const k in f) f[k].visible = k === n && f[k].material.map.userData.ok; } };
  }
  const art = (c, pose) => PlayerArt.svg(c, "full", pose), TALL = { kid: 1.3, teen: 1.55, adult: 1.72 };
  const N = CROWD[set] || 14, rows = N <= 32 ? 3 : 4, per = Math.ceil(N / rows), UP = ["cheer", "rock", "star", "wave", "peace"];
  const crowd = fans(N).map((c, i) => { const r = i / per | 0, n = Math.min(per, N - r * per), k = i - r * per, wide = .98 + r * .2;
    const o = person({ rest: art(c, "relax"), up: art(c, UP[i % 5]) }, TALL[c.body], (k - (n - 1) / 2) * wide + (r % 2 ? .4 : -.1) + ((i * 37) % 11 - 5) * .025, -.66 + r * .36, -4.3 - r * .8, new T.Color().setScalar(1 - r * .07), CELL);
    return Object.assign(o, { i, off: ((i * 53) % 17) / 17 * .22, amp: .05 + ((i * 29) % 7) * .012, move: i % 4, keen: ((i * 31) % N) / N }); });
  const b = BAND, players = {
    sing: person({ rest: PlayerArt.back(b.sing, "hips").svg, up: PlayerArt.back(b.sing, "cheer").svg }, 1.36, .1, 0, -3.1, 0xffffff, 512),
    gtr: person({ rest: art(b.gtr), up: art(b.gtr, "rock") }, 1.5, -1.8, 0, -2.8, 0xffffff, 512),
    bass: person({ rest: art(b.bass), up: art(b.bass, "rock") }, 1.4, 1.5, 0, -2.9, 0xffffff, 512),
    keys: person({ rest: art(b.keys, "relax"), up: art(b.keys, "cheer") }, 1.5, 3.4, 0, -2.85, 0xffffff, 512) };
  // the singer's mic stand, just past them; the keyboard, its back to us
  put(new T.CylinderGeometry(.012, .012, 1.12, 8), ink, .33, .56, -3.2); const mic = put(new T.SphereGeometry(.05, 12, 10), flat(0x6a6664), .3, 1.15, -3.18); mic.scale.y = 1.3;
  const kb = box(1.0, .13, .3, 0xcd499d, 3.22, .76, -2.52, -.3); [-.36, .36].forEach(x => { const l = new T.Mesh(new T.BoxGeometry(.04, .8, .04), ink); l.position.set(x, -.44, 0); kb.add(l); });

  const hop = x => { const u = x - Math.floor(x); return 4 * u * (1 - u); }, turn = (o, a) => { o.g.rotation.z = a; };
  return { show(on){ S.visible = on; }, free(){ live = false; scene.remove(S); },
    ready: () => crowd.every(o => o.g.children.every(m => m.material.map.userData.ok)),
    update({ beat, on, hype, clap, calm }){
      const wild = clap != null && clap < 6, k = calm ? .25 : 1, B = on ? beat : performance.now() / 900, h = wild ? 1 : on ? hype : 0, bar = Math.floor(B / 4);
      for(const o of crowd){ const p = B + o.off, up = wild || (on && o.keen < .12 + h * .7 && (o.move !== 3 || Math.floor(p / 2) % 2 === 0));
        const a = o.amp * (on || wild ? .7 + h : .2) * k; let y = 0, x = 0, z = 0;
        if(o.move === 0) y = a * hop(p); else if(o.move === 1){ z = .05 * Math.sin(p * Math.PI) * k * (.5 + h); y = a * .4 * hop(p); } else if(o.move === 2) y = a * 1.3 * hop(p / 2 + .25); else { x = .05 * Math.sin(p * Math.PI) * k; y = a * .5 * hop(p); }
        o.g.position.set(o.x + x, o.y + y, o.z); turn(o, z); o.use(up ? "up" : "rest"); }
      const P = players, go = on || wild ? 1 : .25, big = wild || (on && bar % 8 === 7);
      P.sing.g.position.set(P.sing.x + (on ? .1 * Math.sin(B * Math.PI / 8) * k : 0), .03 * go * k * hop(B), P.sing.z); turn(P.sing, .035 * Math.sin(B * Math.PI / 2) * go * k); P.sing.use(wild || (on && bar % 4 === 3) ? "up" : "rest");
      P.gtr.g.position.set(P.gtr.x + .05 * Math.sin(B * Math.PI / 4) * k * go, .05 * go * k * hop(B / 2) * (big ? 2 : 1), P.gtr.z); turn(P.gtr, .07 * Math.sin(B * Math.PI + .5) * go * k); P.gtr.use(big ? "up" : "rest");
      P.bass.g.position.set(P.bass.x, .025 * go * k * hop(B + .5), P.bass.z); turn(P.bass, .05 * Math.sin(B * Math.PI / 2 + 1) * go * k); P.bass.use(wild ? "up" : "rest");
      P.keys.g.position.set(P.keys.x, .03 * go * k * hop(B + .15), P.keys.z); turn(P.keys, .04 * Math.sin(B * Math.PI / 2 + 2.4) * go * k); P.keys.use(wild ? "up" : "rest");
      beams.forEach((g, i) => { g.rotation.z = (.3 + .1 * i) * Math.sin(B * Math.PI / 8 + i * 1.7) * k; g.rotation.x = .28 + .1 * Math.sin(B * Math.PI / 16 + i); g.children[0].material.opacity = (on || wild ? .24 + .14 * h : .14); });
      bulbs.forEach((m, i) => { m.material.color.setHex((on ? (Math.floor(B) + i) % 2 : i % 2) ? 0xffe9a8 : 0xffc531); });
    } };
}
window.DrumStage = { make, SKIN };
})();
