/* A crowd where nobody is a copy (28 Dec 2026). drum-stage.js uses it for the crowd facing the stage and gig-film.js for the crowd from behind.
   Each LOOK (hair, hat, glasses, top, face) is drawn once in stand-in colours: red skin, green hair, blue top, magenta hat, cyan pants. The graphics chip
   then swaps in each person's own five colours, and turns half of them round, so 224 looks make thousands of different people.
     const s = CrowdArt.sheet("front" | "back")   the picture: { t, n, rows, looks, done }. Look i has two cells: arms down, arms up
     const d = CrowdArt.dress(s, seed)            d(count) = the next people, no two alike: { look, tall, flip, col } (col = 5 colours each)
     CrowdArt.wear(geometry, people)              their colours as attributes. Shaders: CrowdArt.V in the vertex shader, CrowdArt.PASS in its main, CrowdArt.F in the fragment shader, then dress(rgb) */
(function(){
"use strict";
const T = THREE, CELL = 128, COLS = 16, TALL = { kid: 1.3, teen: 1.55, adult: 1.74 };
const HAIR = ["crop", "wavy", "curly", "afro", "bob", "spiky", "ponytail", "mop", "bun", "quiff", "long", "mohawk", "pigtails", "sweep", "plait", "buzz", "spacebuns", "shortsides", "bowl", "grunge", "balding"];
const HAT = ["beanie", "cap", "party", "bucket", "bow", "bunny", "visor", "hippy", "cat", "flower", "band", "crown", "phones", "fmacap", "flowers", "sidecap"], TOP = ["tee", "hoodie", "stripes", "jersey", "tee", "flannel", "track", "tiedye", "overalls", "puffer", "bolt", "jacket"];
const EYE = ["glasses", "round", "starshades", "shutter"], UP = ["cheer", "rock", "star", "wave", "peace", "cheer"], BEARD = ["full", "goatee", "moustache", "bushy", "stubble"];
const SKIN = ["#ffe2c9", "#fad4b4", "#f6c9a2", "#eebb90", "#e5ab7f", "#d79c6d", "#c98c5e", "#b57b50", "#9b6a45", "#845839", "#6d4730", "#573826"];
const HC = ["#2b2623", "#3b2a20", "#5b3a1e", "#7a4a26", "#8b5a2b", "#a6774a", "#8e3b1f", "#c8761f", "#e3a35a", "#ffd34d", "#efe3b8", "#9a958e"], FUN = ["#e8433f", "#ff6fa3", "#ff8a1c", "#4fb86a", "#4fd0c0", "#4aa8ff", "#a070e8"];
const COL = ["#e8433f", "#c22f4c", "#ff6fa3", "#cd499d", "#ff8a1c", "#feaa00", "#ffd34d", "#9be04a", "#4fb86a", "#2f8a63", "#4fd0c0", "#8ecae6", "#4aa8ff", "#5470f0", "#3a4aa8", "#a070e8", "#7a4fc0", "#f7f4ee", "#d8cdb8", "#a8723c", "#55505a"], PANTS = ["#3a3a3d", "#34507e", "#5470f0", "#a8723c", "#6d6a72", "#2f5d50", "#7a4058", "#d8cdb8"];
const random = seed => { let s = seed % 2147483646 + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const load = (svg, then) => { const i = new Image(); i.onload = () => then(i); i.onerror = () => then(null); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/<svg [^>]*>/, m => m.replace(/ (width|height)="[^"]*"/g, "").replace("<svg ", `<svg width="${CELL}" height="${CELL}" `))); };
function look(i, r){ const body = ["teen", "adult", "teen", "kid", "adult", "teen", "adult"][i % 7], pick = l => l[Math.floor(r() * l.length)];
  return { body, skin: "#ff0000", hair: HAIR[i % HAIR.length], hairColor: "#00ff00", beard: body === "adult" && r() < .3 ? pick(BEARD) : "none", eyes: r() < .16 ? "wink" : r() < .22 ? "calm" : "happy", mouth: pick(["smile", "grin", "smile", "open", "kitty"]), mark: r() < .14 ? pick(["freckles", "starpaint", "glam"]) : "none",
    eyewear: r() < .2 ? pick(EYE) : "none", top: TOP[(i * 5 + (i / 12 | 0)) % TOP.length], color: "#0000ff", accent: "#00ffff", bottom: "pants", pants: "#00ffff", acc: r() < .42 ? HAT[(i * 7 + (i >> 4)) % HAT.length] : "none", accColor: "#ff00ff", neck: r() < .12 ? pick(["scarf", "beads", "bandana"]) : "none", gear: "none" }; }
const sheets = {};
function sheet(kind){
  if(sheets[kind]) return sheets[kind]; const n = Math.min(innerWidth, innerHeight) < 600 ? 128 : 224, rows = Math.ceil(n * 2 / COLS), c = document.createElement("canvas"); c.width = COLS * CELL; c.height = rows * CELL;
  const x = c.getContext("2d"), t = new T.CanvasTexture(c), r = random(kind === "back" ? 90210 : 4242), looks = Array.from({ length: n }, (_, i) => look(i, r)); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4;
  const s = sheets[kind] = { t, n, rows, looks, done: 0, ready: () => s.done >= n * 2 }; let next = 0, live = 0;
  const go = () => { while(live < 6 && next < n * 2){ const k = next++, f = looks[k >> 1], pose = k % 2 ? UP[(k >> 1) % UP.length] : kind === "back" ? "hips" : "relax"; live++;
    load(kind === "back" ? PlayerArt.back(f, pose).svg : PlayerArt.svg(f, "full", pose), i => { if(i) x.drawImage(i, k % COLS * CELL, (k / COLS | 0) * CELL, CELL, CELL); live--; s.done++; if(s.done % 64 === 0 || s.done === n * 2) t.needsUpdate = true; setTimeout(go, 0); }); } };
  go(); return s;
}
// people to order. A look comes round again only after most of the others have been used, and never in the same colours
function dress(s, seed){
  const r = random(seed), queue = s.looks.map((_, i) => i).sort(() => r() - .5), used = new Set(), pick = l => Math.floor(r() * l.length);
  return count => { const p = { look: new Float32Array(count), tall: new Float32Array(count), flip: new Float32Array(count), high: new Float32Array(count), col: Array.from({ length: 5 }, () => new Float32Array(count * 3)) }, c = new T.Color();
    for(let i = 0; i < count; i++){ const k = queue.splice(Math.floor(r() * queue.length * .4), 1)[0]; queue.push(k); let a, key; do { a = [pick(SKIN), r() < .8 ? pick(HC) : HC.length + pick(FUN), pick(COL), pick(COL), pick(PANTS)]; key = k + "," + a.slice(0, 3); } while(used.has(key) || a[2] === a[3]); used.add(key);
      [SKIN[a[0]], a[1] < HC.length ? HC[a[1]] : FUN[a[1] - HC.length], COL[a[2]], COL[a[3]], PANTS[a[4]]].forEach((h, j) => { c.set(h); const v = j ? .86 + r() * .26 : .95 + r() * .1; p.col[j].set([Math.min(1, c.r * v), Math.min(1, c.g * v), Math.min(1, c.b * v)], i * 3); });
      p.look[i] = k; p.high[i] = TALL[s.looks[k].body] * (.93 + r() * .14); p.tall[i] = p.high[i] * 400 / 300; p.flip[i] = r() < .5 ? -1 : 1; }
    return p; };
}
const wear = (g, p) => { p.col.forEach((a, i) => g.setAttribute("aC" + i, new T.InstancedBufferAttribute(a, 3))); g.setAttribute("aFlip", new T.InstancedBufferAttribute(p.flip, 1)); };
const five = f => [0, 1, 2, 3, 4].map(f).join("");
const V = five(i => `attribute vec3 aC${i}; varying vec3 vC${i};`) + " attribute float aFlip;\n", PASS = five(i => `vC${i} = aC${i};`);
const F = five(i => `varying vec3 vC${i};`) + `
vec3 dress(vec3 c){                                                  // white and grey stay; a pure stand-in colour becomes this person's own; anything mixed (a gold crown) is left alone
  float w = min(c.r, min(c.g, c.b)); vec3 r = c - w; float a = max(r.r, max(r.g, r.b)), b = r.r + r.g + r.b - a, q = b / max(a, .0001);
  vec3 one = r.r >= a ? vC0 : r.g >= a ? vC1 : vC2, two = r.g <= .0001 ? vC3 : r.r <= .0001 ? vC4 : c / max(a, .0001);
  float k1 = 1. - smoothstep(.12, .25, q), k2 = r.b <= .0001 ? 0. : smoothstep(.6, .8, q);
  vec3 o = mix(mix(c, w + a * two, k2), w + a * one, k1);
  return r.b <= .0001 && a > .0001 ? mix(w + r.r * vC0 + r.g * vC1, o, smoothstep(.008, .02, w / a)) : o;      // cropped hair is see-through: some skin, some hair
}
`;
window.CrowdArt = { sheet, dress, wear, V, PASS, F, CELL, COLS };
})();
