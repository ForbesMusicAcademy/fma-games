/* Gig cutscenes for Bass Along and Drum Along (28 Dec 2026): each of the six gigs has its own start and end, starring the student's character.
     const f = GigFilm.make({ canvas, over, game: "bass" | "drums" | "guitar" | "piano", set: 0-5, ac })     over = an empty element on top of the canvas, for titles
     await f.ready;  f.play(film, "start" | "end", done, from);  f.stop();  f.frame(film, part, seconds)  one still.   film = GigFilm.OF[set]
     const g = GigFilm.show({ game, audio, pose })    the whole thing for a game page, full screen with a Skip button (at the bottom of this file)
   Three sets: FIELD (drum-stage.js: the crowd, seen from the stage), HOUSE (the stage, seen from the crowd) and BACK (backstage).
   People are flat pictures facing the camera, so a camera never swings more than about 40 degrees round anybody: cut or whip instead.
   Every start ends looking through the student's own eyes, exactly where the game's camera is, so the gig carries straight on.
   Nothing strobes: cuts are a second apart or more, lights come up once and stay up. */
(function(){
"use strict";
const T = THREE, INK = "#26211f", PINK = "#CD499D", GOLD = "#FEAA00", SKY = "#8ECAE6", FMA = [0xcd499d, 0xfeaa00, 0x8ecae6], TALL = { kid: 1.3, teen: 1.55, adult: 1.74 };
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, hop = x => { const u = x - Math.floor(x); return 4 * u * (1 - u); };
const EASE = { s: u => u * u * (3 - 2 * u), l: u => u, i: u => u * u * u, q: u => 1 - (1 - u) ** 3, o: u => 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2 };
const E = (t, k) => { if(t <= k[0][0]) return k[0][1]; for(let i = 1; i < k.length; i++) if(t < k[i][0]){ const [a, v] = k[i - 1], [b, w, how] = k[i], u = EASE[how || "s"]((t - a) / (b - a)); return Array.isArray(v) ? v.map((q, j) => mix(q, w[j], u)) : mix(v, w, u); } return k[k.length - 1][1]; };
const seeded = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const loadImg = (svg, w, h) => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/<svg [^>]*>/, m => m.replace(/ (width|height)="[^"]*"/g, "").replace("<svg ", `<svg width="${w}" height="${h}" `))); });
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const NS = 'xmlns="http://www.w3.org/2000/svg"';

const M = x => Object.assign({ eyes: "calm", mouth: "smile", gear: "none", acc: "none" }, x);
const GTR = window.ALONG === "guitar", PNO = window.ALONG === "piano";
const MATES = {
  sing: M({ body: "teen", skin: "#c98c5e", hair: "pigtails", hairColor: "#ff8a1c", top: "tee", color: "#cd499d", bottom: "tutu", pants: "#ffc42b", shoes: "platforms", accent: "#ffc42b" }),
  gtr: M({ body: "adult", skin: "#f6c9a2", hair: "mohawk", hairColor: "#ff6fa3", top: "tee", color: "#8ecae6", bottom: "ripped", pants: "#5470f0", shoes: "boots", accent: "#3a3a3d", gear: "guitar", gearColor: "#e8433f" }),
  bass: M({ body: "teen", skin: "#6d4730", hair: "ponytail", hairColor: "#2b2623", top: "stripes", color: "#ffc42b", bottom: "pants", pants: "#3a3a3d", shoes: "hightops", accent: "#e8433f", gear: "bass", gearColor: "#8ecae6" }),
  keys: M({ body: "adult", skin: "#e5ab7f", hair: "sweep", hairColor: "#c8761f", top: "tiedye", color: "#4fb86a", bottom: "pants", pants: "#3a3a3d", shoes: "sneakers", accent: "#f7f4ee", acc: "bucket", accColor: "#feaa00" }),
  drums: M({ body: "kid", skin: "#6d4730", hair: "afro", hairColor: "#2b211d", top: "tee", color: "#ffc42b", bottom: "pants", pants: "#4d6fe0", shoes: "sneakers", accent: "#e8433f" }) };
if(PNO) MATES.keys = MATES.bass;                                       // and for a piano student, the keys player's
if(GTR) MATES.gtr = MATES.bass;                                        // the student plays guitar, so the bass player has the guitarist's spot
const CREW = M({ body: "adult", skin: "#9b6a45", hair: "buzz", hairColor: "#2b2623", top: "tee", color: "#3f3737", bottom: "cargo", pants: "#3a3a3d", shoes: "boots", accent: "#2b2623", acc: "phones", accColor: "#feaa00" });

function make(o){
  const cv = o.canvas, drums = o.game === "drums", set = (o.set || 0) % 6, over = o.over, wait = [], bin = [], SONG = BassAlong.SETS[set].song.name, PLACE = BassWorld.PLACES[set].name;
  const gl = new T.WebGLRenderer({ canvas: o.canvas, antialias: true, preserveDrawingBuffer: !!o.still }); gl.setPixelRatio(Math.min(2, devicePixelRatio || 1)); const cam = new T.PerspectiveCamera(50, 1, .05, 90);
  const me = Object.assign({}, o.hero || Player.get(), { gear: BassWorld.GEAR(o.hero || Player.get()) }), tall = TALL[me.body] || 1.55, joy = { eyes: "happy", mouth: "grin" };

  /* ---------- the pieces every set is made from ---------- */
  const flat = (c, x) => new T.MeshBasicMaterial(Object.assign({ color: c }, x)), ADD = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
  const pic = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; bin.push(t); if(f) f(c.getContext("2d"), w, h); return t; };
  const from = (t, svg, x = 0, y = 0, w, h) => wait.push(loadImg(svg, w || t.image.width, h || t.image.height).then(i => { if(i){ t.image.getContext("2d").drawImage(i, x, y, w || t.image.width, h || t.image.height); t.needsUpdate = true; } }));
  const put = (S, g, m, x, y, z, ord) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); if(ord != null) q.renderOrder = ord; S.add(q); return q; };
  const box = (S, w, h, d, c, x, y, z, line = 0x17131c) => { const g = new T.Group(); g.position.set(x, y, z); S.add(g); g.add(new T.Mesh(new T.BoxGeometry(w + .04, h + .04, d + .04), flat(line, { side: T.BackSide })), new T.Mesh(new T.BoxGeometry(w, h, d), flat(c))); return g; };
  const halo = pic(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.25, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const glow = (S, c, w, h, x, y, z, a, ord) => { const q = put(S, new T.PlaneGeometry(1, 1), flat(c, Object.assign({ map: halo }, ADD)), x, y, z, ord == null ? z : ord); q.scale.set(w, h, 1); q.material.opacity = a; return q; };
  const quad = new T.PlaneGeometry(1, 1); quad.translate(0, .5 - 30 / 400, 0);
  // a person: { name: svg }. lit 0 = a dark shape, 1 = in full light
  const DARK = new T.Color(0x100e24), WHITE = new T.Color(0xffffff);
  // (the drawings on the way up, a1 to a3, only show for a moment, so they're half the size; the same drawing is only ever made once)
  const Fig = DrumStage.Fig, shared = new Map(), mv = (c, a, b, x, view) => Fig.between(Object.assign({}, c, x), a, b, view); let NOW = 0;
  const plain = svg => { const ids = [...new Set([...svg.matchAll(/ id="([^"]+)"/g)].map(m => m[1]))]; return ids.reduce((q, id, i) => q.split(`"${id}"`).join(`"#${i}"`).split(`(#${id})`).join(`(#${i})`), svg); };
  function person(S, frames, h, x, y, z, px, cfg){ const g = new T.Group(), f = {}, geo = Fig.geo(cfg), go = Fig.mover(); let extra = 0; bin.push(geo); g.position.set(x, y, z); S.add(g); const s = h * 400 / 300;
    for(const n in frames){ const q = /^a\d$/.test(n) ? px / 2 : px, key = q + plain(frames[n]); let t = shared.get(key); const made = !t; if(made) shared.set(key, t = pic(q, q)); const m = new T.Mesh(geo, flat(0xffffff, { map: t, transparent: true, depthWrite: false })); if(made) from(t, frames[n]); m.scale.set(s, s, 1); m.renderOrder = z; m.visible = false; g.add(m); f[n] = m; }
    const p = { g, f, x, y, z, h, use(n){ const [q, c] = go.step(n, NOW, k => !!f[k]); extra = c; for(const k in f) f[k].visible = k === q; }, lit(v, tint){ for(const k in f) f[k].material.color.copy(DARK).lerp(tint || WHITE, v); }, at(dx, dy, a, sq){ g.position.set(p.x + (dx || 0), p.y + (dy || 0), p.z); g.rotation.set(0, 0, 0); Fig.bend(geo, (1 - (sq || 1)) * 5 + extra, -.9 * (a || 0)); return g; }, step(l, r, a, c){ Fig.bend(geo, c + extra, -.9 * a, l, r); }, order(v){ for(const k in f) f[k].renderOrder = v; } }; p.use(Object.keys(frames)[0]); return p; }
  const sign = (S, svg, vb, w, x, y, z, px = 512) => { const [, , vw, vh] = vb.split(" ").map(Number), t = pic(px, Math.round(px * vh / vw)); from(t, `<svg viewBox="${vb}" ${NS}>${svg}</svg>`); const m = put(S, new T.PlaneGeometry(w, w * vh / vw), flat(0xffffff, { map: t, transparent: true, depthWrite: false }), x, y + w * vh / vw / 2, z, z); return m; };
  const A = (c, pose, x) => PlayerArt.svg(Object.assign({}, c, x), "full", pose), looks = c => { const p = c.gear === "none" ? "hips" : "relax"; return { rest: A(c, p), up: A(c, "cheer", joy), ...mv(c, p, "cheer", joy) }; };
  const heroFront = { shut: A(me, "relax", { eyes: "sleepy", mouth: "smile" }), rest: A(me, "relax"), grin: A(me, "relax", joy), up: A(me, "cheer", joy), ...mv(me, "relax", "cheer", joy) }, heroGrin = Object.assign({}, heroFront, { rest: heroFront.grin });
  const cone = new T.ConeGeometry(.16, 1, 24, 1, true); cone.translate(0, -.5, 0); { const a = [], y = cone.attributes.position; for(let i = 0; i < y.count; i++){ const v = 1 + y.getY(i); a.push(v, v, v); } cone.setAttribute("color", new T.Float32BufferAttribute(a, 3)); }
  const DOWN = new T.Vector3(0, -1, 0), v3 = new T.Vector3(), aim = (m, x, y, z, wide) => { v3.set(x - m.position.x, y - m.position.y, z - m.position.z); const l = v3.length(); m.quaternion.setFromUnitVectors(DOWN, v3.normalize()); m.scale.set(l * wide, l, l * wide); };

  /* ---------- FIELD: the gig's own stage, looking out ---------- */
  let kit = null, FS; if(drums && window.DrumKit3D){ kit = DrumKit3D.make({ skin: me.skin, top: me.color, shoe: me.accent }); kit.gig(true); FS = kit.scene; if(o.pose) o.pose(kit); } else FS = new T.Scene();
  const field = DrumStage.make(FS, set, drums ? undefined : "bass"); field.show(true); wait.push(new Promise(ok => { const go = () => field.ready() ? ok() : setTimeout(go, 60); go(); }));
  const heroBack = person(FS, drums ? { rest: PlayerArt.back(me, "hips").svg, up: PlayerArt.back(me, "cheer").svg, ...mv(me, "hips", "cheer", {}, "back") } : { rest: PlayerArt.playing(me), up: PlayerArt.playing(me, true), ...mv(me, 0, 0, {}, "playing") }, tall, 1.2, -.35, -3.1, 1024, me);
  const line = (S, y, z, gap, px) => ["keys", drums ? "bass" : "drums", "me", "sing", "gtr"].map((n, i) => person(S, n === "me" ? heroGrin : { rest: A(MATES[n], "peace", joy), up: A(MATES[n], "cheer", joy), ...mv(MATES[n], "peace", "cheer", joy) }, n === "me" ? tall : TALL[MATES[n].body], (i - 2) * gap, y, z + (i === 2 ? .12 : i % 2 ? .06 : 0), n === "me" ? 1024 : px, n === "me" ? me : MATES[n]));
  const surfer = person(FS, { rest: PlayerArt.svg(Object.assign({}, me, joy, { gear: "none" }), "full", "star") }, tall, 0, 0, -6, 1024, me); surfer.g.visible = false; surfer.order(-3.8);
  const selfie = line(FS, -.35, -3.25, .92, 512);

  /* ---------- HOUSE: the stage from the crowd. The deck is y = 0, its front edge z = 0, and the crowd is at z > 2 ---------- */
  const HS = new T.Scene(); HS.background = new T.Color(0x0b0d28);
  const sky = put(HS, new T.PlaneGeometry(190, 40), flat(0xffffff, { map: pic(1024, 512, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#090b26"); g.addColorStop(.6, "#1d1f5a"); g.addColorStop(.85, "#5a3380"); g.addColorStop(1, "#151433"); x.fillStyle = g; x.fillRect(0, 0, w, h); const r = seeded(77); for(let i = 0; i < 190; i++){ x.fillStyle = `rgba(225,232,255,${.25 + r() * .6})`; x.beginPath(); x.arc(r() * w, r() * h * .62, .6 + r() * 1.1, 0, 7); x.fill(); } }) }), 0, 12, -20, -100);
  const deck = put(HS, new T.PlaneGeometry(17, 7.5), flat(0xffffff, { map: pic(512, 512, x => { for(let i = 0; i < 16; i++){ x.fillStyle = ["#4c3548", "#463043", "#523a4e"][i * 7 % 3]; x.fillRect(0, i * 32, 512, 32); x.fillStyle = "#2b1d2b"; x.fillRect(0, i * 32, 512, 2); } }) }), 0, 0, -3.75, -50); deck.rotation.x = -Math.PI / 2;
  put(HS, new T.PlaneGeometry(17, .95), flat(0x17131c), 0, -.475, 0, -49); put(HS, new T.PlaneGeometry(90, 34), flat(0x0c0d22), 0, -.96, 17, -51).rotation.x = -Math.PI / 2;
  const bulbs = Array.from({ length: 34 }, (_, i) => put(HS, new T.SphereGeometry(.035, 8, 6), flat(0xffd76a), -8.25 + i * .5, -.04, .03, -48));
  // the big screen: the place this set belongs to
  const wallT = pic(1320, 472); from(wallT, `<svg viewBox="270 0 660 236" ${NS}>${BassWorld.PLACES[set].art("film")}</svg>`); box(HS, 10.9, 4.1, .1, 0x17131c, 0, 2.95, -5.75, 0x3a3350); const wall = put(HS, new T.PlaneGeometry(10.6, 3.79), flat(0xffffff, { map: wallT }), 0, 2.95, -5.65, -40);
  // the screens at the sides: the student's own face
  const faceS = (eyes, mouth) => { const t = pic(640, 480, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#3A2470"); g.addColorStop(1, "#B0468F"); x.fillStyle = g; x.fillRect(0, 0, w, h); }); from(t, PlayerArt.svg(Object.assign({}, me, { eyes, mouth }), "head"), 50, -28, 540, 540); return t; }, faces = { shut: faceS("sleepy", "smile"), open: faceS(me.eyes, me.mouth), grin: faceS("happy", "grin") };
  const sides = [-1, 1].map(q => { box(HS, 4.4, 3.3, .1, 0x17131c, q * 7.9, 3.75, -2.6, 0x4a4163); for(let i = 0; i < 3; i++) box(HS, 1.2, .66, .8, i % 2 ? 0x2b2634 : 0x241f2c, q * 6.9, .36 + i * .7, -2.4, 0x51475f); return put(HS, new T.PlaneGeometry(4.16, 3.12), flat(0xffffff, { map: faces.shut }), q * 7.9, 3.75, -2.52, -30); });
  [-5.9, 5.9].forEach(x => box(HS, .22, 6.4, .22, 0x3a3548, x, 2.7, -1.2, 0x17131c)); box(HS, 12.2, .24, .24, 0x3a3548, 0, 5.6, -1.2, 0x17131c); box(HS, 11, .2, .2, 0x322d40, 0, 5.35, -5.2, 0x17131c);
  const beams = Array.from({ length: 8 }, (_, i) => { const back = i > 3, k = i % 4, x = -4.5 + k * 3, z = back ? -5.1 : -1.1, y = back ? 5.25 : 5.45, m = put(HS, cone, flat(FMA[i % 3], Object.assign({ vertexColors: true, side: T.DoubleSide }, ADD)), x, y, z, back ? -20 : 1.5); return { m, lamp: glow(HS, FMA[i % 3], .9, .9, x, y, z + .15, .9, back ? -19 : 1.6), x, z, back, k }; });
  const spots = {}; // one light for each player
  const pools = {}, pool = (n, x, y, z, c) => { const q = glow(HS, c, 2, 1.1, x, y + .012, z + .1, 0, -45); q.rotation.x = -Math.PI / 2; pools[n] = q; const m = put(HS, cone, flat(c, Object.assign({ vertexColors: true, side: T.DoubleSide }, ADD)), x * .7, 5.4, z + 1.2, z - .01); aim(m, x, y, z, .95); spots[n] = m; };
  box(HS, 3.3, .5, 2.3, 0x2a2233, 0, .25, -3.6, 0x17131c); put(HS, new T.PlaneGeometry(3.3, .05), flat(0xcd499d), 0, .46, -2.43, -44);
  const kitArt = sign(HS, FMAWorld.kit(0, 0, 1), "-190 -190 380 200", 2.3, 0, .47, -2.95, 1024), amps = [-3.6, 3.5].map((x, i) => sign(HS, FMAWorld.amp(4, 4, 112, 112, i ? "#7DFF9A" : "#FF5A4A"), "0 0 120 120", 1.25, x, 0, -3.3));
  const who = {}, add = (n, x, y, z, c, px = 640) => { who[n] = person(HS, n === "me" ? heroFront : looks(MATES[n]), n === "me" ? tall : TALL[MATES[n].body], x, y, z, n === "me" ? 1024 : px, n === "me" ? me : MATES[n]); pool(n, x, y, z, c); };
  add("keys", -3.7, 0, -1.7, 0x8ecae6); add(drums ? "me" : "drums", 0, .62, -3.3, 0xfeaa00); add("gtr", 2.6, 0, -1.35, 0xcd499d); add("sing", .75, 0, -1.1, 0x8ecae6); add(drums ? "bass" : "me", -1.35, 0, -.95, 0xfeaa00);
  const keyArt = sign(HS, `<path d="M-44-46L30 4M44-46L-30 4" stroke="${INK}" stroke-width="6"/><rect x="-66" y="-62" width="132" height="20" rx="5" fill="#CD499D" stroke="${INK}" stroke-width="4"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${-58 + i * 13}" y="-59" width="10" height="9" fill="#fff"/>`).join(""), "-72 -68 144 76", 1.5, -3.7, 0, -1.4), NO_KB = PNO && (keyArt.visible = false), micArt = sign(HS, `<path d="M0 0V-84M-16 0H16" stroke="${INK}" stroke-width="5"/><circle cy="-90" r="9" fill="#b9b2a5" stroke="${INK}" stroke-width="4"/>`, "-20 -104 40 108", .42, 1.13, 0, -.95, 256);
  const hero = who.me, FACE = [hero.x, hero.y + tall * .73, hero.z];
  // the crowd from behind
  const sh = CrowdArt.sheet("back"), folk = CrowdArt.dress(sh, 3131 + set * 91), rnd = seeded(991 + set), W = [], H = [], rows = 26; wait.push(new Promise(ok => { const go = () => sh.ready() ? ok() : setTimeout(go, 60); go(); }));
  const U = { ...CrowdArt.uniforms(sh), uB: { value: 0 }, uH: { value: 0 }, uL: { value: 1 }, uTint: { value: new T.Color(0x8ecae6) } };
  { const spots = []; for(let r = 0; r < rows; r++){ const z = 2.3 + r * .72, n = Math.round((9 + r * .75) * 2 / .72); for(let i = 0; i < n; i++) spots.push([(i - (n - 1) / 2) * .72 + (r % 2 ? .36 : 0) + (rnd() - .5) * .36, -.95 + r * .012 + (rnd() - .5) * .08, z + (rnd() - .5) * .3]); }
    const p = folk(spots.length); spots.forEach(([x, y, z], i) => { W.push(x, y, z, p.look[i]); H.push(rnd() * .3, .05 + rnd() * .1, rnd(), 0); });
    const g = new T.InstancedBufferGeometry(); g.index = quad.index; g.setAttribute("position", quad.attributes.position); g.setAttribute("uv", quad.attributes.uv); g.instanceCount = spots.length; g.setAttribute("aWho", new T.InstancedBufferAttribute(new Float32Array(W), 4)); g.setAttribute("aHow", new T.InstancedBufferAttribute(new Float32Array(H), 4)); g.setAttribute("aTall", new T.InstancedBufferAttribute(p.tall, 1)); CrowdArt.wear(g, p);
    const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: CrowdArt.V + `attribute vec4 aWho; attribute vec4 aHow; attribute float aTall; uniform float uB, uH; varying vec2 vUv; varying vec3 vP; varying float vY;
void main(){ float p = fract(uB * .5 + aHow.x), up = step(aHow.z, uH), y = aHow.y * (.4 + uH) * 4. * p * (1. - p); float k = aWho.w * 2. + up; ${CrowdArt.PASS} vUv = (vec2(mod(k, ${CrowdArt.COLS}.), floor(k / ${CrowdArt.COLS}.)) + vec2(aFlip > 0. ? uv.x : 1. - uv.x, 1. - uv.y)) / vec2(${CrowdArt.COLS}., ${sh.rows}.); vUv.y = 1. - vUv.y; vY = uv.y; vP = vec3(aWho.x, aWho.y + y, aWho.z); gl_Position = projectionMatrix * viewMatrix * vec4(vP + position * aTall, 1.); }`,
      fragmentShader: CrowdArt.F + `uniform float uL; uniform vec3 uTint; varying vec3 vP; varying float vY; void main(){ vec4 c = crowd(); if(c.a < .05) discard; float near = clamp(1. - (vP.z - 2.) / 15., 0., 1.); vec3 l = mix(vec3(.05, .05, .14), vec3(.36, .3, .46), near * near) * (.35 + .65 * uL) + uTint * .2 * uL * smoothstep(.45, .95, vY) * near; gl_FragColor = vec4(dress(c.rgb) * l + vec3(.006, .006, .02), c.a);
#include <colorspace_fragment>
}` })); m.frustumCulled = false; m.renderOrder = 3; HS.add(m); }
  // the Town Hall's curtain, from the front and from behind, somebody who steps out in front of it, and roses
  const drape = back => { const L = Array.from({ length: 13 }, (_, i) => i * 50), c = back ? ["#4A1230", "#38102A", "#2B0B20"] : ["#A3264F", "#86193F", "#691130"]; return `<path d="M0 0H600V545Q575 560 550 545T500 545T450 545T400 545T350 545T300 545T250 545T200 545T150 545T100 545T50 545T0 545Z" fill="${c[1]}"/>` + L.map(x => `<path d="M${x + 6} 0V542" stroke="${c[0]}" stroke-width="15" opacity=".75"/><path d="M${x + 30} 0V550" stroke="${c[2]}" stroke-width="13"/>`).join("") + (back ? "" : `<path d="M0 524Q300 536 600 524" stroke="#FEAA00" stroke-width="11" fill="none"/><path d="M0 0H600V34H0Z" fill="#691130"/><path d="M0 38H600" stroke="#FEAA00" stroke-width="8"/>`); };
  const hang = (S, back, w, h, y, z, ord) => [-1, 1].map(q => { const t = pic(640, 640); from(t, `<svg viewBox="0 0 600 560" preserveAspectRatio="none" ${NS}>${drape(back)}</svg>`); const m = put(S, new T.PlaneGeometry(w, h), flat(0xffffff, { map: t, transparent: true, depthWrite: false }), q * w / 2, y + h / 2, z, ord); m.userData = { q, w }; m.visible = false; return m; });
  const drawn = (l, open) => l.forEach(m => { const { q, w } = m.userData, k = mix(1, .16, open); m.visible = open != null; m.scale.x = k; m.position.x = q * (w - w * k / 2); });
  const drapes = hang(HS, 0, 6.5, 5.9, -.02, -.25, 1.4), foot = [-4, -1.4, 1.4, 4].map(x => glow(HS, 0xffb25a, 3.6, 3.2, x, .5, -.2, 0, 1.45)), solo = person(HS, heroGrin, tall, 0, 0, -.1, 1024, me); solo.order(1.6); solo.g.visible = false;
  const backDrapes = hang(FS, 1, 7.4, 5.4, -.36, -3.62, -3.7), slit = glow(FS, 0xffd9a0, 1, 5, 0, 1.6, -3.6, 0, -3.65);
  const rose = pic(128, 128); from(rose, `<svg viewBox="0 0 64 64" ${NS}><path d="M32 30V60M32 48Q42 38 48 44Q42 52 32 48" stroke="${INK}" stroke-width="5" fill="#4fb86a"/><circle cx="32" cy="20" r="14" fill="#e8433f" stroke="${INK}" stroke-width="4"/><path d="M25 20Q32 10 39 20Q32 28 28 21" fill="none" stroke="${INK}" stroke-width="3"/></svg>`);
  const roses = Array.from({ length: 11 }, (_, i) => ({ m: put(HS, new T.PlaneGeometry(.34, .34), flat(0xffffff, { map: rose, transparent: true, depthWrite: false }), 0, -9, 0, 2.5), at: i * .24, x: (i * 5 % 11 - 5) * .62, r: i * 1.3 }));
  const rosesAt = t => roses.forEach(o => { const u = cl((t - o.at) / 1.05), on = t > o.at; o.m.visible = on; if(on){ o.m.position.set(o.x * mix(1.5, 1, u), mix(.4, .08, u) + 7 * u * (1 - u), mix(4.2, -.06, u)); o.m.rotation.z = o.r + 7 * (1 - u); } });
  // paper and fireworks, worked out from the time so any frame can be drawn again
  const cloud = (S, n, size, ord, add) => { const g = new T.BufferGeometry(), p = new Float32Array(n * 3), c = new Float32Array(n * 3); g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("color", new T.BufferAttribute(c, 3)); const m = new T.Points(g, new T.PointsMaterial(Object.assign({ size, vertexColors: true, transparent: true, depthWrite: false }, add ? { blending: T.AdditiveBlending, map: halo } : {}))); m.frustumCulled = false; m.renderOrder = ord; m.visible = false; S.add(m);
    if(!add){ g.setAttribute("aR", new T.BufferAttribute(Float32Array.from({ length: n }, (_, i) => i * 2.4 % 6.28), 1)); m.material.onBeforeCompile = q => { q.vertexShader = "attribute float aR; varying float vR;\n" + q.vertexShader.replace("#include <fog_vertex>", "vR = aR + position.y * (3. + aR * .5);\n#include <fog_vertex>"); q.fragmentShader = CrowdArt.PAPER + "varying float vR;\n" + q.fragmentShader.replace("#include <map_particle_fragment>", "diffuseColor.a *= paper(gl_PointCoord, vR); if(diffuseColor.a < .02) discard;"); }; }
    return { m, p, c, n, g }; };
  const paper = cloud(HS, 420, .15, 4), sparks = cloud(HS, 6 * 70, 1.15, -60, 1), PC = [PINK, GOLD, SKY, "#ffffff"].map(c => new T.Color(c)), r1 = seeded(5), PR = Array.from({ length: 420 }, () => [r1(), r1(), r1(), r1()]);
  function paperAt(t){ paper.m.visible = t > 0; if(t <= 0) return; PR.forEach(([a, b, c, d], i) => { const s = t - d * .5; paper.p.set(s < 0 ? [0, -9, 0] : [(a - .5) * 13 + Math.sin(s * 3 + a * 30) * .2, .8 + b * 2 + 3.2 * (1 - Math.exp(-s * 2.2)) - s * (.45 + c * .4), -4 + c * 9], i * 3); const k = PC[i % 4], l = .55 + .45 * Math.abs(Math.sin(s * 7 + b * 20)); paper.c.set([k.r * l, k.g * l, k.b * l], i * 3); }); paper.g.attributes.position.needsUpdate = paper.g.attributes.color.needsUpdate = true; }
  function sparksAt(t, list){ sparks.m.visible = list.length > 0; for(let b = 0; b < 6; b++) for(let j = 0; j < 70; j++){ const i = b * 70 + j, f = list[b], s = f ? t - f[0] : -1, on = s > 0 && s < 2.4; if(!on){ sparks.p.set([0, -50, 0], i * 3); continue; } const y = 1 - 2 * (j + .5) / 70, q = Math.sqrt(1 - y * y), a = j * 2.4, R = (3.3 + (j % 5) * .22) * (1 - Math.exp(-s * 2.6)), k = PC[(b + (j % 7 === 0 ? 1 : 0)) % 3], l = cl(1.25 - s / 1.9); sparks.p.set([f[1] + Math.cos(a) * q * R, f[2] + y * R - .28 * s * s, -14], i * 3); sparks.c.set([k.r * l, k.g * l, k.b * l], i * 3); } sparks.g.attributes.position.needsUpdate = sparks.g.attributes.color.needsUpdate = true; }

  /* ---------- BACK: the corridor to the stage ---------- */
  const BS = new T.Scene(); BS.background = new T.Color(0x0a0918);
  { const wallP = (x, ry) => { const m = put(BS, new T.PlaneGeometry(16, 3.4), flat(0xffffff, { map: pic(1024, 220, (c, w, h) => { c.fillStyle = "#2c2645"; c.fillRect(0, 0, w, h); for(let r = 0; r < 11; r++) for(let i = 0; i < 28; i++){ c.fillStyle = ["#30294b", "#292341", "#342d50"][(i * 5 + r * 3) % 3]; c.fillRect(i * 38 + (r % 2) * 19 - 19, r * 20, 36, 18); } c.fillStyle = "#1b1730"; c.fillRect(0, h - 26, w, 26); }) }), x, 1.7, -5, -90); m.rotation.y = ry; }; wallP(-1.75, Math.PI / 2); wallP(1.75, -Math.PI / 2); }
  const bf = put(BS, new T.PlaneGeometry(3.5, 16), flat(0x1a1629), 0, 0, -5, -91); bf.rotation.x = -Math.PI / 2; const bc = put(BS, new T.PlaneGeometry(3.5, 16), flat(0x131022), 0, 3.2, -5, -91); bc.rotation.x = Math.PI / 2;
  const doorT = pic(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#8E6BE8"); g.addColorStop(.45, "#F08AC8"); g.addColorStop(.75, "#FFE3A6"); g.addColorStop(1, "#FFF6DC"); x.fillStyle = g; x.fillRect(0, 0, w, h); }); put(BS, new T.PlaneGeometry(3.5, 3.4), flat(0xffffff, { map: doorT }), 0, 1.6, -9.5, -80);
  const curtain = [-1, 1].map(q => { const m = sign(BS, `<path d="M0 0H100V200Q86 190 74 200T48 200T22 200T0 200Z" fill="#7E1F45" stroke="${INK}" stroke-width="4"/><path d="M20 0V196M46 0V196M72 0V196" stroke="#5E1433" stroke-width="7"/>`, "0 0 100 204", 1.75, q * 1.02, 0, -9.3, 400); m.renderOrder = -79; return m; });
  const spill = glow(BS, 0xffd9a0, 3.6, 9, 0, .02, -6.6, .5, -70); spill.rotation.x = -Math.PI / 2; const doorGlow = glow(BS, 0xffc4e0, 6, 6, 0, 1.4, -9.1, .55, -69);
  [[-1.38, .4, -2.6, .62, .8], [-1.4, .32, -4.4, .6, .64], [1.4, .45, -3.7, .6, .9], [1.36, .3, -6.6, .66, .6]].forEach(([x, y, z, w, h], i) => { box(BS, w, h, 1.1, [0x3b3654, 0x4a3a5e, 0x35425c, 0x4a3a5e][i], x, y, z, 0x8f8aa5); });
  const poster = (S, x, y, z, ry) => { const t = pic(300, 420, (c, w, h) => { c.fillStyle = "#FBF7EE"; c.fillRect(0, 0, w, h); c.fillStyle = PINK; c.fillRect(14, 14, w - 28, 150); c.fillStyle = INK; c.textAlign = "center"; c.font = "900 40px Nunito, sans-serif"; c.fillText("TONIGHT", w / 2, 218); c.font = "800 25px Nunito, sans-serif"; SONG.split(" ").reduce((l, a) => { const k = l[l.length - 1]; (k + " " + a).length > 17 ? l.push(a) : l[l.length - 1] = (k + " " + a).trim(); return l; }, [""]).forEach((s, i) => c.fillText(s, w / 2, 264 + i * 32)); c.fillStyle = GOLD; c.fillRect(14, h - 44, w - 28, 30); }), m = put(S, new T.PlaneGeometry(.72, 1), flat(0xb7a9c9, { map: t }), x, y, z, -60); m.rotation.y = ry; from(t, PlayerArt.svg(me, "head"), 80, 20, 140, 140); }; poster(BS, 1.73, 1.55, -5.2, -Math.PI / 2); poster(BS, -1.73, 1.55, -6, Math.PI / 2);
  { const t = pic(256, 96, (c, w, h) => { c.fillStyle = "#1b1730"; c.fillRect(0, 0, w, h); c.strokeStyle = "#FF9BD0"; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = "#FFD9F0"; c.font = "900 50px Nunito, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("STAGE", w / 2, h / 2 + 3); }); put(BS, new T.PlaneGeometry(1.05, .4), flat(0xffffff, { map: t }), 0, 2.72, -8.2, -40); glow(BS, 0xff6fc0, 2.2, 1.2, 0, 2.72, -8.25, .5, -41); }
  const walker = person(BS, drums ? { rest: PlayerArt.back(me, "relax").svg, up: PlayerArt.back(me, "cheer").svg, ...mv(me, "relax", "cheer", {}, "back") } : { rest: PlayerArt.playing(me), up: PlayerArt.playing(me, true), ...mv(me, 0, 0, {}, "playing") }, tall, 0, 0, -1.6, 1024, me), crew = person(BS, { rest: A(CREW, "relax"), up: A(CREW, "thumbs", joy), ...mv(CREW, "relax", "thumbs", joy) }, 1.74, 1.12, 0, -7.1, 640, CREW);

  /* ---------- what each set does at a moment ---------- */
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function house(t, a){            // a: lit { name: 0-1 }, up [names], hands 0-1, face, side, beam, paper, sparks, jump, pose, bow
    const b = t * 1.6, lit = a.lit || {}, all = a.all == null ? 0 : a.all, L = n => Math.max(all, lit[n] || 0); let sum = 0;
    for(const n in who){ const p = who[n], l = L(n); sum += l; p.lit(l * .97 + .03); const up = a.up && (a.up === true || a.up.includes(n)); p.use(n === "me" ? a.pose || (up ? "up" : "rest") : up ? "up" : "rest"); const w = up ? 1 : .35; p.at(0, (up ? .06 * hop(b + p.x * .13) : 0) + (n === "me" ? a.jump || 0 : 0), .035 * (up ? 1 : .7) * Math.sin(b * Math.PI / (up ? 1 : 2) + p.x), 1 - .022 * hop(b + .5 + p.x * .13)); p.g.visible = !a.hide && !(n === "me" && a.gone); pools[n].material.opacity = l * .75; spots[n].material.opacity = l * .2; }
    sum /= 5; const dim = (m, l) => m.material.color.setScalar(.06 + .94 * l), dk = L(drums ? "me" : "drums"); dim(kitArt, dk); dim(keyArt, L("keys")); dim(micArt, L("sing")); amps.forEach(m => dim(m, Math.max(sum, a.amp || 0)));
    wall.material.color.setScalar(.05 + .5 * (a.wall == null ? sum : a.wall)); deck.material.color.setScalar(.25 + .75 * sum); sky.material.color.setScalar(.35 + .65 * Math.max(sum, a.crowd || 0)); const f = a.side || "off"; sides.forEach(m => { m.material.color.setScalar(f === "off" ? .04 : a.sideV == null ? 1 : a.sideV); const want = faces[f === "off" ? "shut" : f]; if(m.material.map !== want) m.material.map = want; });
    const B = a.beam == null ? sum : a.beam; beams.forEach(({ m, lamp, x, z, back, k }, i) => { const s = t * .5 + i * 1.7; aim(m, x + 2.6 * Math.sin(s), back ? .2 : -.9, back ? z + 6 + Math.sin(s * .7) * 2 : z + 6.5 + 2 * Math.cos(s), .8); m.material.opacity = B * (back ? .24 : .17); lamp.material.opacity = B * .95; });
    bulbs.forEach((m, i) => m.material.color.setHex(sum > .15 ? (Math.floor(b) + i) % 2 ? 0xffe9a8 : 0xb07a20 : 0x3a2c18)); U.uB.value = b; U.uH.value = a.hands == null ? .25 : a.hands; U.uL.value = Math.max(.12, a.crowd == null ? sum : a.crowd); paperAt(a.paper || 0); sparksAt(t, a.sparks || []); drawn(drapes, a.drape); foot.forEach(q => { q.material.opacity = a.drape == null ? 0 : (a.foot || 0) * (1 - a.drape); }); drapes.forEach(m => m.material.color.setScalar(.12 + .88 * (a.foot || 0))); solo.g.visible = !!a.solo; if(a.solo){ solo.use(a.solo === "up" ? "up" : "rest"); solo.lit(1); solo.at(0, .06 * hop(b), .03 * Math.sin(b * Math.PI), 1 - .022 * hop(b + .5)); } rosesAt(a.roses == null ? -1 : a.roses); return HS; }
  function out(t, a){ field.update({ beat: 18 + t * 1.6, on: true, hype: a.hype == null ? .5 : a.hype, clap: a.clap == null ? null : a.clap, calm, surf: a.surf }); surfer.g.visible = a.surf != null; if(a.surf != null){ surfer.lit(1); surfer.g.position.set(a.surf - tall * .45, DrumStage.surfAt[0] + 2.42 + .1 * hop(t * 1.6), surfer.z); surfer.g.rotation.z = -Math.PI / 2 + .12 + .1 * Math.sin(t * 2.6); }
    drawn(backDrapes, a.drape); slit.material.opacity = a.drape == null || a.drape > .9 ? 0 : .5 * cl(a.drape * 6); slit.scale.x = 1 + 9 * (a.drape || 0); heroBack.g.visible = !!a.back; if(a.back){ heroBack.use(a.back); heroBack.lit(1); heroBack.at(0, a.back === "up" ? .05 * hop(t * 1.6) : 0, .03 * Math.sin(t * 5), 1 - .022 * hop(t * 1.6 + .5)); } selfie.forEach((p, i) => { p.g.visible = !!a.line; p.use(a.line === "up" ? "up" : "rest"); p.lit(1); if(a.line) p.at((i - 2) * .92 * (cl(cv.clientWidth / cv.clientHeight / 1.3, .55, 1) - 1), .05 * hop(t * 1.6 + i * .3), .03 * Math.sin(t * 5 + i), 1 - .022 * hop(t * 1.6 + i * .3 + .5)); }); if(field.band) for(const n in field.band) field.band[n].g.visible = !a.line && !(n === "bass" && !drums); if(kit) FS.traverse(m => { if(m.userData.kitPart) m.visible = !a.line && !a.back && a.surf == null; }); return FS; }
  if(kit) FS.children.forEach(c => { if(c !== field.group && c !== heroBack.g && c !== surfer.g && !backDrapes.includes(c) && c !== slit && !selfie.some(p => p.g === c) && !c.isLight) c.userData.kitPart = 1; });
  function behind(t, a){ const s = a.walk, z = a.z, st = s * 2.1; walker.g.position.set(.05 * Math.sin(st * Math.PI), .06 * Math.abs(Math.sin(st * Math.PI)), z); walker.g.rotation.z = 0; walker.use(a.up ? "up" : "rest"); { const w = Math.sin(st * Math.PI), on = /cape|wings/.test(me.extra || "") ? 0 : .3; walker.step(on * Math.max(0, -w), on * Math.max(0, w), .05 * w, .1 * (1 - Math.abs(w))); } walker.order(z); walker.lit(cl(.28 + .5 * (-z / 8)), new T.Color(0xffe6f2)); crew.use(a.thumb ? "up" : "rest"); crew.lit(.62); crew.at(0, a.thumb ? .03 * hop(t * 2) : 0, 0); curtain.forEach((m, i) => { m.position.x = (i ? 1 : -1) * mix(.96, 2.3, a.open || 0); }); spill.material.opacity = .4 + .5 * (a.open || 0); doorGlow.material.opacity = .4 + .5 * (a.open || 0); return BS; }

  /* ---------- the films. cam: [time in the shot, where, looking at, field of view, tilt, how it eases] ---------- */
  const eyes = (d, up = 0, x = 0) => [FACE[0] + x, FACE[1] + up, FACE[2] + d], POV = drums ? [[.03, 1.62, .62], [.05, .97, -1]] : [[1.5, 1.25, 1.3], [.55, .1, -4]], hx = hero.x, lvl = (t, a, d = .25) => cl((t - a) / d);
  const seeOut = (d, first = {}) => ({ d, set: out, cam: [[0, POV[0], POV[1], 74], [d, POV[0], POV[1], 0, 0, "q"]], act: () => Object.assign({ hype: .55 }, first) });
  const into = (d, act) => ({ d, set: house, cam: [[0, eyes(2.1, .02), eyes(0), 34], [d, eyes(.42, .06), eyes(0, .06), 40, 0, "i"]], act, out: "dark" });
  const you = drums ? "ON DRUMS" : GTR ? "ON GUITAR" : PNO ? "ON KEYS" : "ON BASS", mate = drums ? "bass" : "drums";
  const thanks = `<small>${esc(SONG)}</small><b>Thank you, ${esc(PLACE)}!</b>`;
  const FILMS = {
    sweep: { name: "The Big Sweep",
      start: { shots: [
        { d: 4.3, set: out, cam: [[0, [-8.5, 3.5, -15], [-5, .4, -28], 52, -.05], [2.4, [-1.5, 2.2, -10.5], [-1, .2, -24], 50, 0, "s"], [4.3, [5.5, 1.75, -6.6], [5, .1, -20], 50, .03, "l"]], act: () => ({ hype: .65 }) },
        { d: .32, set: out, whip: 1, cam: [[0, [5.5, 1.75, -6.6], [5, .1, -20], 50, .03], [.32, [5.5, 2.1, -6.3], [20, 1.4, -14], 50, .03, "i"]], act: () => ({ hype: .65 }) },
        { d: 4.1, set: house, whipIn: 1, cam: [[0, [4.6, 3.1, 13], [-9, 1.6, 2], 48], [.4, [4.5, 3, 12.7], [.2, 1.9, -3], 48, 0, "q"], [4.1, [.7, 1.95, 5.4], [-.1, 1.45, -3], 48, 0, "s"]], act: t => ({ lit: { keys: lvl(t, .9), gtr: lvl(t, 1.6), sing: lvl(t, 2.3), [mate]: lvl(t, 3) }, hands: .35 + .1 * t, crowd: .25 + .16 * t, beam: .1 + .17 * t }) },
        { d: 2.3, set: house, cam: [[0, [hx + .4, FACE[1] - .3, FACE[2] + 3], eyes(0, -.22), 40, .02], [2.3, eyes(2.1, .02), eyes(0), 34, 0, "s"]], act: t => ({ all: .3, lit: { me: lvl(t, .55, .2) }, pose: t < 1.15 ? "shut" : t < 1.7 ? "rest" : "grin", side: "open", hands: .7, beam: .8 }) },
        into(.65, () => ({ all: .3, lit: { me: 1 }, pose: "grin", side: "grin", hands: .8, beam: .8 })), seeOut(1.3) ],
        text: [[5.1, 8.3, `<small>Tonight, ${esc(PLACE)}</small><b>${esc(SONG)}</b>`, "low"]],
        snd: [["wait", 0, 5, .3], ["bed", 0, 13, .14, .3], ["surge", 1, 3.2, .16], ["whoosh", 4.05], ["hit", 5.52], ["hit", 6.22], ["hit", 6.92], ["hit", 7.62], ["rise", 7.9, 1.35], ["slam", 9.27], ["surge", 9.3, 3, .3], ["whoosh", 11.05]] },
      end: { shots: [
        Object.assign(seeOut(1.5), { cam: [[0, ...POV, 0], [1.5, ...POV, 0, .02, "s"]], act: t => ({ hype: 1, clap: t }) }),
        { d: 6.6, set: house, cam: [[0, eyes(1.9, .02), eyes(0), 36], [1.1, eyes(2.4, .05), eyes(0, -.05), 38, 0, "s"], [5.2, [0, 3.5, 15.2], [0, 3.1, -3], 48, 0, "s"], [6.6, [0, 3.7, 16], [0, 3.3, -3], 48, 0, "l"]], act: t => ({ all: 1, up: true, side: "grin", hands: 1, paper: t + 1.1, sparks: [[2.9, -7.5, 9.4], [3.6, 6.8, 10.2], [4.3, -.6, 11.2], [4.9, 10.5, 8.8], [5.4, -10.5, 9.8]], beam: 1 }) } ],
        text: [[5.1, 8.1, thanks, "low"]], fade: 7.5,
        snd: [["slam", 0], ["bed", 0, 8.1, .3, .22], ["surge", .05, 5, .34], ["whoosh", 2.9], ["burst", 4.6], ["burst", 5.3], ["burst", 6], ["burst", 6.7], ["chord", 1.5]] } },
    walk: { name: "The Walk-On",
      start: { shots: [
        { d: 5, set: behind, cam: [[0, [.25, 1.25, 1.7], [0, .85, -3], 46], [4.2, [.1, 1.2, -4.6], [0, 1.0, -9], 46, 0, "l"], [5, [0, 1.15, -6.4], [0, 1.1, -9.4], 50, 0, "i"]], act: t => ({ walk: t, z: E(t, [[0, -1.3], [5, -9, "l"]]), thumb: t > 1.7, open: lvl(t, 3.3, 1.4) }), out: "warm" },
        { d: 3.9, in: "warm", set: out, cam: [[0, [1.45, .5, -1.1], [1.25, .5, -8], 52], [1.2, [1.45, .6, -.95], [1.2, .5, -8], 52, 0, "s"], [3.9, [1.1, 2.5, .2], [.4, .2, -9], 56, 0, "s"]], act: t => ({ back: t > 1.5 ? "up" : "rest", hype: t > 1.5 ? 1 : .3 }) },
        { d: 2.7, set: house, cam: [[0, [hx - 1.5, FACE[1] - .75, FACE[2] + 2.9], eyes(0, -.12), 40, -.05], [2.7, eyes(2.1, .02), eyes(0), 34, 0, "s"]], act: t => ({ all: .55, lit: { me: 1 }, pose: t < 1.5 ? "rest" : "grin", side: "open", hands: .9, beam: 1 }) },
        into(.65, () => ({ all: .55, lit: { me: 1 }, pose: "grin", side: "grin", hands: .9, beam: 1 })), seeOut(1.3) ],
        text: [[.5, 2.4, "<b>You learned five parts.</b>", "mid"], [2.6, 4.6, "<b>Tonight you play them all.</b>", "mid"], [9.2, 11.4, `<small>Live at ${esc(PLACE)}</small><b>${esc(SONG)}</b>`, "low"]],
        snd: [["muffle", 0, 5], ["heart", .5], ["heart", 1.4], ["heart", 2.3], ["heart", 3.2], ["heart", 4], ["rise", 3.6, 1.35], ["slam", 5], ["bed", 5.1, 8.5, .18, .28], ["surge", 5.15, 2, .15], ["surge", 6.4, 4, .34], ["whoosh", 11.5]] },
      end: { shots: [
        Object.assign(seeOut(1.4), { cam: [[0, ...POV, 0], [1.4, ...POV, 0, .02, "s"]], act: t => ({ hype: 1, clap: t }) }),
        { d: 3.4, set: house, bow: 1, cam: [[0, [-1.7, 2.75, 5.6], [0, 1.0, -.5], 46, -.02], [3.4, [.8, 2.4, 4.9], [0, .95, -.5], 46, 0, "s"]], act: t => ({ all: 1, hide: 1, side: "grin", hands: 1, paper: t + 1, beam: 1 }) },
        { d: 2, set: out, cam: [[0, [.1, .95, -.75], [0, .5, -4], 58], [2, [.05, .85, -.95], [0, .48, -4], 58, 0, "s"]], act: t => ({ line: t > .8 ? "up" : "rest", hype: 1, clap: t + 2.5 }) },
        { d: 2.6, set: out, photo: 1, hold: 1, cam: [[0, [.05, .85, -.95], [0, .48, -4], 58]], act: () => ({ line: "up", hype: 1, clap: 4.5 }) } ],
        text: [[5, 6.7, "<b>Everybody say FMA!</b>", "top"]], fade: 8.9,
        snd: [["slam", 0], ["bed", 0, 9.4, .28, .2], ["surge", .05, 4.5, .34], ["chord", 1.4], ["surge", 3, 2.5, .25], ["snap", 6.8]] } },
    beat: { name: "On the Beat",
      start: { shots: [
        { d: 1, set: out, cam: [[0, [-1, 1.35, -3.9], [-.9, .1, -7.4], 36, -.05], [1, [.7, 1.35, -3.9], [.8, .1, -7.4], 36, -.05, "l"]], act: () => ({ hype: .8 }) },
        ...[["gtr", .08], ["keys", -.08], ["sing", .06], [mate, -.06]].map(([n, r]) => { const p = who[n], y = p.y + p.h * .55, D = n === "drums" ? 1.85 : 2.95, f = n === "drums" ? 56 : 38; return { d: 1, set: house, cam: [[0, [p.x + r * 9 * D / 3, y - .1, p.z + D], [p.x, y, p.z], f, r], [1, [p.x - r * 2, y, p.z + D * .84], [p.x, y, p.z], f, r * .5, "q"]], act: t => ({ all: .12, lit: { [n]: 1 }, up: t > .5 ? [n] : [], beam: .7, wall: .5, hands: .5 }) }; }),
        { d: 1, set: out, cam: [[0, [0, .9, -4.4], [0, .7, -14], 60, 0], [1, [0, 2.6, -4.4], [0, .3, -14], 60, 0, "s"]], act: () => ({ hype: 1 }) },
        { d: 1.5, set: house, cam: [[0, [0, 2.2, 9.6], [0, 2.75, -3], 50], [1.5, [0, 2.2, 9], [0, 2.75, -3], 50, 0, "l"]], act: t => ({ all: 0, beam: 0, wall: 0, crowd: .05, hands: .06, side: t > .55 ? t > 1.1 ? "open" : "shut" : "off", sideV: lvl(t, .55, .3) }) },
        { d: 1.7, set: house, cam: [[0, eyes(3.05, -.35), eyes(0, -.3), 52], [.3, eyes(2.5, -.12), eyes(0, -.08), 37, 0, "q"], [1.7, eyes(2.1, .02), eyes(0), 34, 0, "l"]], act: t => ({ all: .6, lit: { me: 1 }, pose: t < .9 ? "rest" : "grin", side: "grin", hands: 1, beam: 1 }) },
        into(.6, () => ({ all: .6, lit: { me: 1 }, pose: "grin", side: "grin", hands: 1, beam: 1 })), seeOut(1.2) ],
        text: [[.05, 1, `<b>${esc(PLACE)}</b>`, "slab"], [1, 2, `<b>${GTR ? "Bass" : "Guitar"}</b>`, "slab"], [2, 3, `<b>${PNO ? "Bass" : "Keys"}</b>`, "slab r"], [3, 4, "<b>Vocals</b>", "slab"], [4, 5, `<b>${drums ? "Bass" : "Drums"}</b>`, "slab r"], [6.15, 7.45, `<b>And ${you.toLowerCase()}…</b>`, "mid"], [7.55, 9.2, "<b>YOU</b>", "huge"]],
        snd: [["bed", 0, 6, .2, .24], ["hit", 0], ["hit", 1], ["hit", 2], ["hit", 3], ["hit", 4], ["roll", 5, 1], ["surge", 4.6, 1.4, .25], ["heart", 6.5], ["heart", 7.1], ["slam", 7.5], ["bed", 7.5, 4, .25, .3], ["surge", 7.5, 3.2, .36], ["whoosh", 9.1]] },
      end: { shots: [
        Object.assign(seeOut(1.1), { cam: [[0, ...POV, 0], [1.1, ...POV, 0, .02, "s"]], act: t => ({ hype: 1, clap: t }) }),
        { d: 2.4, set: house, cam: [[0, [hx + .7, hero.y + .22, hero.z + 3], [hx, hero.y + .95, hero.z], 50, .05], [2.4, [hx + .2, hero.y + .15, hero.z + 2.8], [hx, hero.y + 1.6, hero.z], 52, .02, "s"]], act: t => ({ all: 1, up: true, pose: t < .45 ? "grin" : "up", jump: t < .45 ? -.05 * lvl(t, .1, .3) : .95 * Math.sin(cl((t - .45) / 2.6) * Math.PI / 1.33) , side: "grin", hands: 1, paper: t * .55 + .8, beam: 1 }) },
        { d: 4.9, set: house, poster: 1, hold: 1, cam: [[0, [hx + .2, hero.y + .15, hero.z + 2.8], [hx, hero.y + 1.6, hero.z], 52, .02]], act: () => ({ all: 1, up: true, pose: "up", jump: .9, side: "grin", hands: 1, paper: 2.1, beam: 1 }) } ],
        text: [], fade: 7.9,
        snd: [["slam", 0], ["bed", 0, 8.4, .28, .2], ["surge", .05, 4, .34], ["rise", 1.6, 1.8], ["slam", 3.5], ["chord", 3.5], ["stamp", 4.9], ["surge", 5, 2.6, .28]] } } };
  const mates = ["keys", "gtr", "sing", mate], off = (t, l) => Object.fromEntries(l.map(([n, a]) => [n, 1 - lvl(t, a, .15)]));
  Object.assign(FILMS, {
    curtain: { name: "The Curtain",
      start: { shots: [
        { d: 3.4, set: house, cam: [[0, [0, 2.5, 11.5], [0, 2.3, -1], 46], [3.4, [0, 1.9, 7.4], [0, 1.9, -1], 46, 0, "s"]], act: t => ({ all: 0, beam: 0, wall: 0, crowd: .35, hands: .04, drape: 0, foot: lvl(t, .5, 1.4) }) },
        { d: 4.4, set: out, cam: [[0, [.35, .75, -.75], [.2, .5, -8], 56], [1.6, [.3, .8, -.95], [.2, .5, -8], 56, 0, "s"], [4.4, [.1, 2.1, -.3], [.1, .2, -9], 58, 0, "s"]], act: t => ({ back: t > 2.8 ? "up" : "rest", hype: t > 1.8 ? 1 : .2, drape: E(t, [[1.5, 0], [3.2, 1, "s"]]) }) },
        { d: 2.4, set: house, cam: [[0, [hx + 1.2, FACE[1] - .15, FACE[2] + 3.1], eyes(0, -.2), 40, .03], [2.4, eyes(2.1, .02), eyes(0), 34, 0, "s"]], act: t => ({ all: .7, lit: { me: 1 }, pose: t < 1.2 ? "rest" : "grin", side: "open", hands: .9, beam: .8, drape: 1, foot: .8 }) },
        into(.65, () => ({ all: .7, lit: { me: 1 }, pose: "grin", side: "grin", hands: .9, beam: .8, drape: 1, foot: .8 })), seeOut(1.3) ],
        text: [[.9, 3.2, `<small>${esc(PLACE)} presents</small><b>${esc(SONG)}</b>`, "mid"]],
        snd: [["wait", 0, 4.6, .5], ["heart", 3.5], ["heart", 4.2], ["rise", 4.2, 1.2], ["slam", 5.3], ["surge", 5.1, 4.2, .34], ["bed", 6.6, 5.4, .24, .3], ["whoosh", 10.1]] },
      end: { shots: [
        Object.assign(seeOut(1.3), { cam: [[0, ...POV, 0], [1.3, ...POV, 0, .02, "s"]], act: t => ({ hype: 1, clap: t }) }),
        { d: 4.4, set: house, cam: [[0, [-.9, 2.1, 6.2], [0, 1.3, -1], 48], [4.4, [.3, 2.3, 7.2], [0, 1.5, -1], 48, 0, "s"]], act: t => ({ all: 1, up: true, side: "grin", hands: 1, beam: .8, roses: t - .2, drape: E(t, [[2.4, 1], [4, 0, "s"]]), foot: 1 }) },
        { d: 3.4, set: house, cam: [[0, [0, 2.5, 5.2], [0, 1.0, -.2], 42], [3.4, [0, 2.0, 3.1], [0, .9, -.2], 46, 0, "s"]], act: t => ({ all: 0, hide: 1, wall: 0, beam: .15, crowd: .7, side: "grin", hands: 1, roses: 9, drape: 0, foot: 1, solo: t > .9 ? "up" : t > .15 ? "rest" : null, paper: t > .9 ? t - .9 : 0 }) } ],
        text: [[6.7, 8.7, "<b>Encore!</b>", "top"]], fade: 8.5,
        snd: [["bed", 0, 5.8, .32, .2], ["surge", .05, 3.6, .34], ["chord", 1.3], ["slam", 6.6], ["surge", 6.5, 2.7, .4]] } },
    slow: { name: "The Slow Burn",
      start: { shots: [
        { d: 5.4, set: house, cam: [[0, [hx + .5, hero.y + .5, hero.z + 1.5], [hx, hero.y + .22, hero.z], 36, .05], [1.6, [hx + .4, hero.y + .5, hero.z + 1.5], [hx, hero.y + .22, hero.z], 36, .05, "l"], [5.4, eyes(1.75, -.05), eyes(0), 38, 0, "s"]], act: t => ({ all: 0, lit: { me: lvl(t, .5, .9) }, pose: t < 4.3 ? "shut" : "rest", wall: .18, beam: 0, amp: lvl(t, .1, .6), crowd: .1, hands: .05 }) },
        { d: 3.7, set: house, cam: [[0, [-3.4, 1.9, 4.6], [.1, 1.05, -2], 44, -.02], [3.7, [-1.6, 1.8, 4.2], [.1, 1.1, -2], 44, 0, "s"]], act: t => ({ all: 0, lit: Object.assign({ me: 1 }, Object.fromEntries(mates.map((n, i) => [n, lvl(t, .4 + i * .68, .2)]))), wall: .2 + .12 * t, beam: .1 * t, crowd: .3 + .12 * t, hands: .1 + .2 * t, amp: 1 }) },
        into(.65, () => ({ all: .5, lit: { me: 1 }, pose: "grin", side: "grin", hands: .7, beam: .5 })), seeOut(1.3) ],
        text: [[5.7, 8.8, `<small>Late, at the ${esc(PLACE)}</small><b>${esc(SONG)}</b>`, "low"]],
        snd: [["wait", 0, 6, .3], ["lamp", .5], ["tick", 1.6], ["tick", 2.4], ["tick", 3.2], ["tick", 4], ["tick", 4.8], ["lamp", 5.8], ["lamp", 6.48], ["lamp", 7.16], ["lamp", 7.84], ["surge", 7.7, 3.2, .3], ["bed", 5.6, 5.3, .06, .24], ["whoosh", 9]] },
      end: { shots: [
        Object.assign(seeOut(1.3), { cam: [[0, ...POV, 0], [1.3, ...POV, 0, .02, "s"]], act: t => ({ hype: 1, clap: t }) }),
        { d: 7.2, set: house, cam: [[0, [.4, 2.3, 6.6], [0, 1.4, -2], 46], [1.4, [.3, 2.2, 6.2], [0, 1.4, -2], 46, 0, "l"], [5.4, eyes(2.5, -.15), eyes(0, -.12), 40, 0, "s"], [7.2, eyes(2.4, -.14), eyes(0, -.12), 40, 0, "l"]], act: t => ({ all: 0, lit: Object.assign(off(t, mates.map((n, i) => [n, 1.5 + i * .75])), { me: 1 - lvl(t, 6.5, .12) }), up: t < 1.4 ? true : t > 4.9 && t < 5.9 ? ["me"] : [], pose: t > 5.9 ? "grin" : t > 1.4 && t < 4.9 ? "grin" : null, wall: mix(.8, .12, lvl(t, 1.4, 3)), beam: 1 - lvl(t, 1.3, 2.6), crowd: 1 - .75 * lvl(t, 1.4, 3), hands: 1 - .6 * lvl(t, 1.4, 3), side: t > 3.9 ? "off" : "grin", amp: 1 - lvl(t, 6.5, .12) }) } ],
        text: [[5.4, 7.7, `<b>Goodnight, ${esc(PLACE)}.</b>`, "low"]], fade: 8,
        snd: [["bed", 0, 8.4, .32, .12], ["surge", .05, 4, .32], ["chord", 1.3], ["lamp", 2.8], ["lamp", 3.55], ["lamp", 4.3], ["lamp", 5.05], ["surge", 6.1, 2.1, .16], ["lamp", 7.8]] } },
    tour: { name: "The Headliner",
      start: { shots: [
        { d: 3, set: out, cam: [[0, [3.4, 7.2, -3], [0, -1, -15], 58, .06], [3, [0, 1.5, -5.2], [0, .2, -16], 58, 0, "s"]], act: t => ({ hype: .7 + .3 * lvl(t, 1, 1) }) },
        { d: 3.3, set: house, cam: [[0, [-2.5, 8, 19], [0, 3.6, -3], 50, -.03], [3.3, [0, 2.6, 8.4], [0, 2.4, -3], 50, 0, "s"]], act: t => ({ all: 0, lit: Object.fromEntries(mates.map(n => [n, lvl(t, .3, .3)])), gone: 1, side: "open", hands: 1, beam: lvl(t, .3, .4), crowd: .9, sparks: [[.4, -7.6, 9.6], [.9, 7.4, 10.2], [1.5, -.4, 11], [2.1, 10.4, 9], [2.6, -10.4, 9.6]] }) },
        { d: 2.9, set: house, cam: [[0, [hx, hero.y + .75, hero.z + 3], [hx, hero.y + .8, hero.z], 46], [2.9, eyes(2.1, .02), eyes(0), 34, 0, "s"]], act: t => ({ all: .5, lit: { me: 1 }, jump: E(t, [[.25, -2.1], [1.7, 0, "q"]]), pose: t < 1.9 ? "up" : "grin", side: "grin", hands: 1, beam: 1, paper: t > 1.2 ? t - 1.2 : 0 }) },
        into(.65, t => ({ all: .5, lit: { me: 1 }, pose: "grin", side: "grin", hands: 1, beam: 1, paper: 1.7 + t })), seeOut(1.3) ],
        text: [[3.4, 6, `<small>The last stop</small><b>${esc(PLACE)}</b>`, "top"], [7.7, 9.4, `<b>${esc(SONG)}</b>`, "low"]],
        snd: [["bed", 0, 11, .24, .34], ["surge", .3, 3, .22], ["rise", 1.8, 1.4], ["slam", 3.2], ["burst", 3.7], ["burst", 4.2], ["burst", 4.8], ["burst", 5.4], ["roll", 5.6, .9], ["slam", 6.5], ["surge", 6.5, 4.4, .42], ["whoosh", 9.2]] },
      end: { shots: [
        Object.assign(seeOut(1.1), { cam: [[0, ...POV, 0], [1.1, ...POV, 0, .02, "s"]], act: t => ({ hype: 1, clap: t }) }),
        { d: 4.6, set: out, cam: [[0, [-3.6, 2.15, -2.7], [-3.9, 1.05, -7], 50, .03], [4.6, [2.9, 2.3, -2.5], [3.2, 1.05, -7], 50, -.03, "l"]], act: t => ({ hype: 1, clap: t + 1.1, surf: mix(-4.6, 3.9, t / 4.6) }) },
        { d: 4.2, set: house, cam: [[0, [0, 2.4, 9.5], [0, 2.4, -3], 48], [4.2, [0, 3.8, 16.5], [0, 3.5, -3], 48, 0, "s"]], act: t => ({ all: 1, up: true, side: "grin", hands: 1, beam: 1, paper: t + .6, sparks: [[.2, -7.6, 9.6], [.7, 7.4, 10.2], [1.3, -.4, 11.4], [1.8, 11, 9], [2.3, -11, 9.8], [2.8, 4, 11]] }) } ],
        text: [[6.4, 9.6, `<small>Thank you, ${esc(PLACE)}</small><b>What a tour!</b>`, "low"]], fade: 9.3,
        snd: [["bed", 0, 9.9, .34, .3], ["surge", .05, 5, .38], ["surge", 3, 5, .3], ["chord", 1.1], ["slam", 5.7], ["burst", 5.9], ["burst", 6.4], ["burst", 7], ["burst", 7.5], ["burst", 8]] } } });
  const bowers = line(HS, 0, -.45, 1.02, 640); bowers.forEach(p => { p.g.visible = false; p.order(2); });
  for(const f in FILMS) for(const p of ["start", "end"]) FILMS[f][p].len = FILMS[f][p].shots.reduce((a, s) => a + s.d, 0);

  /* ---------- titles, the photo and the poster ---------- */
  over.classList.add("gf"); over.innerHTML = `<i class="b t"></i><i class="b u"></i><div class="wash"></div><div class="txt"></div><div class="poster" hidden></div>`; const [, , wash, txt, post] = over.children; let shown = "";
  post.innerHTML = `<div class="sheet"><div class="art"><svg viewBox="270 0 660 236" preserveAspectRatio="xMidYMid slice">${BassWorld.PLACES[set].art("post")}</svg><div class="fig">${A(me, "cheer", joy)}</div></div><div class="words"><small>One night only</small><b>${esc(SONG)}</b><span>${esc(PLACE)}</span></div><em>Sold out</em></div>`;
  let last = null;
  function frame(film, part, t){ NOW = t;
    const F = FILMS[film][part]; let i = 0, at = 0; t = cl(t, 0, F.len - .001); while(i < F.shots.length - 1 && t >= at + F.shots[i].d) at += F.shots[i++].d; const s = F.shots[i], u = t - at, w = cv.clientWidth, h = cv.clientHeight; if(!w) return; const pr = Math.min(2, devicePixelRatio || 1, 1920 / w); if(gl.getPixelRatio() !== pr) gl.setPixelRatio(pr); if(cv.width !== Math.floor(w * pr) || cv.height !== Math.floor(h * pr)) gl.setSize(w, h, false);
    // a start hands over to the game's own camera, whatever shape the screen is
    const asp = w / h, own = drums ? 2 * Math.atan(Math.tan(29 * Math.PI / 180) * Math.max(1, 1.52 / asp)) * 180 / Math.PI : asp < 1.4 ? 66 : 50, wide = f => f ? 2 * Math.atan(Math.tan(f * Math.PI / 360) * Math.max(1, 1.55 / asp) ** .75) * 180 / Math.PI : own;
    const c = s.cam, key = k => c.map(q => [q[0], q[k] == null ? 0 : k === 3 ? wide(q[3]) : q[k], q[5]]), p = E(u, key(1)), l = E(u, key(2)), sh = calm || s.whip || s.hold ? 0 : .012;
    cam.position.set(p[0] + sh * Math.sin(t * 1.3), p[1] + sh * Math.sin(t * 1.7 + 1), p[2]); cam.up.set(0, 1, 0); cam.lookAt(l[0], l[1], l[2]); cam.rotateZ(E(u, key(4))); cam.fov = E(u, key(3)); cam.aspect = asp; cam.updateProjectionMatrix();
    const a = s.act(u), sc = s.set(s.hold ? at : t, s.set === house && a.sparks ? Object.assign(a, { sparks: a.sparks.map(q => [q[0] + at, q[1], q[2]]) }) : a);
    // the drummer sits at the back, so anybody the camera is passing fades out of the way
    if(s.set === house){ const mine = drums && (l[2] < -3.1 || part === "end"), see = z => mine ? EASE.s(cl((cam.position.z - z - 1.2) / 1.5)) : 1; for(const n in who) if(n !== "me") for(const k in who[n].f) who[n].f[k].material.opacity = n === "keys" ? 1 : see(who[n].z); micArt.material.opacity = see(-.95); for(const n of ["sing", "bass", "gtr"]) if(spots[n]) spots[n].material.opacity *= see(who[n].z); }
    if(s.set === house) bowers.forEach((q, k) => { q.g.visible = !!s.bow; if(!s.bow) return; const d = E(u, [[.9, 0], [1.35, 1, "q"], [1.9, 1], [2.35, 0, "s"]]); q.use(u > 2.4 ? "up" : "rest"); q.lit(1); q.at(0, u > 2.4 ? .06 * hop(t * 1.6 + k * .3) : 0, 0, u > 2.4 ? 1 - .022 * hop(t * 1.6 + k * .3 + .5) : 1); q.g.rotation.x = .5 * d; });
    if(!(s.hold && last === s)) gl.render(sc, cam); last = s.hold ? s : null;
    // the words and washes
    const T0 = F.text.find(q => t >= q[0] && t < q[1]), k = T0 ? T0[2] + T0[3] : ""; if(k !== shown){ shown = k; txt.className = "txt " + (T0 ? T0[3] + " on" : ""); txt.innerHTML = T0 ? T0[2] : ""; } if(T0) txt.style.opacity = T0[3].startsWith("slab") || T0[3] === "huge" ? 1 : Math.min(cl((t - T0[0]) / .35), cl((T0[1] - t) / .35));
    const warm = s.out === "warm" ? lvl(u, s.d - .7, .7) : s.in === "warm" ? 1 - lvl(u, 0, 1) : 0, dark = Math.max(part === "start" ? 1 - lvl(t, 0, film === "beat" ? .15 : .7) : 0, s.out === "dark" ? lvl(u, s.d - .14, .14) : 0, F.fade ? lvl(t, F.fade, F.len - F.fade) : 0, u < .2 && i && F.shots[i - 1].out === "dark" ? 1 - u / .2 : 0); wash.style.background = warm > dark ? "#FFF1D6" : "#0B0A18"; wash.style.opacity = Math.max(warm, dark);
    const bars = part === "start" ? 1 - lvl(t, F.len - .9, .8) : lvl(t, .1, .7); over.style.setProperty("--bar", bars); const blur = s.whip ? lvl(u, 0, .3) * 16 : s.whipIn && u < .35 ? (1 - u / .35) * 16 : 0; cv.style.filter = blur > 1 ? `blur(${(blur / 3).toFixed(1)}px)` : "";
    const ph = s.photo ? EASE.o(cl(u / .5)) : 0; cv.style.transform = ph ? `scale(${mix(1, .74, ph)}) rotate(${-3 * ph}deg)` : ""; cv.style.boxShadow = ph ? `0 0 0 ${18 * ph}px #fff, 0 ${46 * ph}px 0 ${18 * ph}px #fff` : ""; over.classList.toggle("photo", ph > 0); if(ph > .9 && u > .5){ if(shown !== "ph"){ shown = "ph"; txt.className = "txt cap on"; txt.style.opacity = 1; txt.innerHTML = `<b>${esc(SONG)}, ${esc(PLACE)}</b>`; } }
    post.hidden = !s.poster; if(s.poster){ const e = EASE.o(cl(u / .45)), sheet = post.firstChild; sheet.style.transform = `scale(${mix(1.5, 1, e)}) rotate(${mix(5, -1.5, e)}deg)`; sheet.style.opacity = cl(u / .12); const st = cl((u - 1.25) / .16), em = sheet.lastChild; em.style.opacity = st > 0 ? 1 : 0; em.style.transform = `rotate(-12deg) scale(${mix(2.4, 1, st * st)})`; }
    return i; }
  function clear(){ cv.style.filter = cv.style.transform = cv.style.boxShadow = ""; over.classList.remove("photo"); post.hidden = true; txt.innerHTML = ""; shown = ""; wash.style.opacity = 0; over.style.setProperty("--bar", 0); last = null; }

  /* ---------- playing it, with sound ---------- */
  let run = 0, snd = null;
  function play(film, part, done, skipTo = 0){ stop(); const F = FILMS[film][part], me_ = ++run; clear(); if(o.ac){ snd = snd || sound(o.ac, o.root); snd.play(F.snd, skipTo); } const c = o.ac, t0 = c ? c.currentTime + .08 - skipTo : performance.now() / 1000 - skipTo;
    const go = () => { if(run !== me_) return; const t = (c ? c.currentTime : performance.now() / 1000) - t0; if(t >= F.len){ frame(film, part, F.len); run++; if(done) done(); return; } frame(film, part, Math.max(skipTo, t)); requestAnimationFrame(go); }; go(); }
  function stop(){ run++; if(snd) snd.stop(); }
  let gone = false; const warm = async film => { const was = run; for(const p of ["start", "end"]){ let t = .02; for(const q of FILMS[film][p].shots){ await new Promise(r => setTimeout(r, 30)); if(gone || run !== was) return; frame(film, p, t); t += q.d; } } clear(); };      // every picture goes to the graphics chip before it's needed
  return { ready: Promise.all(wait), warm, audio(ac){ o.ac = ac; }, play, stop, clear, frame, FILMS, free(){ stop(); clear(); gone = true; field.free(); bin.forEach(t => t.dispose()); gl.dispose(); gl.forceContextLoss(); } };
}

/* ---------- sound: a crowd, low hits and a rise, with the band's own drums and guitar ---------- */
function sound(ac, root = 4){
  const out = ac.createGain(); out.gain.value = .8; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; const end = ac.createGain(); end.gain.value = .74; out.connect(lim); lim.connect(end); end.connect(ac.destination); let live = [], kit = null, band = null, crowd = null; const low = 40 + (root + 8) % 12;      // everything lands in the song's own key
  const nz = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), d = nz.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const noise = (t, len, type, f, q, env, to) => { const n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nz; n.loop = true; b.type = type; b.frequency.setValueAtTime(f, t); b.Q.value = q; g.gain.setValueAtTime(.0001, t); env.forEach(([x, v]) => g.gain.linearRampToValueAtTime(Math.max(.0001, v), t + x)); n.connect(b); b.connect(g); g.connect(to || out); n.start(t, Math.random() * 2); n.stop(t + len + .05); live.push(n); return b; };
  const osc = (t, len, f0, f1, v, type = "sine") => { const s = ac.createOscillator(), g = ac.createGain(); s.type = type; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(f1, t + len * .6); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(g); g.connect(out); s.start(t); s.stop(t + len + .02); live.push(s); };
  const whistle = (t, v) => { const s = ac.createOscillator(), g = ac.createGain(); s.frequency.setValueAtTime(1100 + Math.random() * 400, t); s.frequency.linearRampToValueAtTime(1700 + Math.random() * 500, t + .16); s.frequency.linearRampToValueAtTime(1150, t + .4); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .06); g.gain.linearRampToValueAtTime(.0001, t + .42); s.connect(g); g.connect(out); s.start(t); s.stop(t + .45); live.push(s); };
  const hit = (n, t, v, m) => { if(kit) kit.hit(n, t, v, m); };
  const S = {
    wait(t, len, v){ if(crowd) crowd.wait(t, len, v); else S.bed(t, len, v * .2, v * .2); }, lamp(t){ osc(t, .12, 210, 70, .5); noise(t, .05, "bandpass", 1900, 1, [[.003, .4], [.05, 0]]); }, tick(t){ hit("chik", t, .7, .9); osc(t, .16, 80, 45, .3); },
    bed(t, len, a, b){ if(crowd) return crowd.bed(t, len, a * 1.7, b * 1.7); [[620, .7, 1], [1250, .8, .55]].forEach(([f, q, k]) => noise(t, len, "bandpass", f, q, [[.6, a * k], [len * .6, b * k], [len - .8, b * k], [len, 0]])); },
    surge(t, len, v){ if(crowd) return crowd.roar(t, len, v * 1.7); noise(t, len, "bandpass", 1050, .5, [[len * .22, v], [len * .55, v * .7], [len, 0]]); for(let i = 0; i < 4; i++) whistle(t + .2 + Math.random() * len * .5, v * .07); },
    muffle(t, len){ if(crowd) return crowd.behind(t, len); const b = noise(t, len, "lowpass", 260, .6, [[.8, .4], [len * .7, .5], [len, .8]]); b.frequency.setValueAtTime(260, t + len * .6); b.frequency.exponentialRampToValueAtTime(1500, t + len); },
    heart(t){ osc(t, .22, 74, 42, .75); osc(t + .2, .2, 64, 38, .5); }, whoosh(t){ const b = noise(t, .6, "bandpass", 300, .9, [[.3, .4], [.6, 0]]); b.frequency.exponentialRampToValueAtTime(2600, t + .32); b.frequency.exponentialRampToValueAtTime(400, t + .6); },
    rise(t, len){ const b = noise(t, len, "bandpass", 260, 1.4, [[len * .97, .3], [len, 0]]); b.frequency.exponentialRampToValueAtTime(3600, t + len); }, hit(t){ osc(t, .7, 96, 36, .7); hit("kick", t, .9, .8); hit("fl", t, .85, .6); },
    slam(t){ osc(t, 1.3, 110, 30, .68); hit("kick", t, 1, .7); hit("crash", t, .9, .55); hit("fl", t, .95, .6); S.chord(t); }, chord(t){ if(band){ band.strum("crunch", t, [low, low + 7, low + 12], 2.2, .5); [low + 12, low + 19, low + 24].forEach((m, i) => band.organ(t + i * .01, m, 1.9, .16)); } },
    burst(t){ osc(t, .8, 130, 40, .32); noise(t + .1, 1.1, "highpass", 2600, .4, [[.05, .06], [1.1, 0]]); }, clicks(t){ for(let i = 0; i < 2; i++) hit("stick", t + i * .3, .8, .7); }, roll(t, len){ for(let i = 0; i < 16; i++) hit(i < 8 ? "hi" : i < 12 ? "mi" : "fl", t + i * len / 16, .4 + i * .035, .7); },
    snap(t){ noise(t, .05, "highpass", 3000, .5, [[.004, .5], [.05, 0]]); noise(t + .09, .06, "highpass", 1800, .5, [[.004, .35], [.06, 0]]); }, stamp(t){ osc(t, .3, 150, 50, .8); noise(t, .09, "lowpass", 1400, .5, [[.004, .7], [.09, 0]]); } };
  return { play(list, from = 0){ if(window.CrowdSounds && CrowdSounds.loaded) crowd = crowd || CrowdSounds.make(ac, out); if(window.DrumSounds && DrumSounds.loaded) kit = kit || DrumSounds.kit(ac, out); if(window.BandSounds && BandSounds.loaded) band = band || BandSounds.players(ac, out); const t = ac.currentTime + .08; list.forEach(([n, at, ...a]) => { const long = ["bed", "wait", "surge", "muffle"].includes(n), late = from - at; if(late > 0 && (!long || a[0] - late < .8)) return; if(late > 0) a[0] -= late; S[n](t + Math.max(0, at - from), ...a); }); }, S, stop(){ live.forEach(n => { try { n.stop(); } catch(e){} }); live = []; if(kit) kit.stop(); if(band) band.stop(); if(crowd) crowd.stop(); } };
}
/* ---------- a game page's films: full screen, over everything ----------
     g.open(set)     the student is at a gig: start building it quietly        g.close()   they've left
     g.start(seen, done, stopped)   the start, or just its last few seconds if they've seen it.   g.end(done)
     g.done(plan, over, won, cheer)   from the page's timer
   A tap, Escape or the space bar skips. With reduced motion switched on, or if 3D won't run, done() is called straight away. */
const OF = ["walk", "sweep", "curtain", "beat", "slow", "tour"];
function show(o){
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches; let box = null, film = null, ready = null, can = false, set = -1, after = null, stopped = null, timer = 0;
  const finish = ok => { const f = ok ? after : stopped; if(!after) return; after = stopped = null; if(film) film.stop(); if(box) box.classList.remove("on"); document.documentElement.style.overflow = ""; if(f) f(); };
  addEventListener("keydown", e => { if(after && ["Escape", " ", "Enter"].includes(e.key)){ e.preventDefault(); e.stopImmediatePropagation(); finish(true); } }, true);
  document.addEventListener("visibilitychange", () => { if(document.hidden && after) finish(false); });
  function close(){ clearTimeout(timer); finish(false); if(film) film.free(); if(box) box.remove(); box = film = ready = null; can = false; set = -1; }
  async function run(part, from, done, off){
    if(!ready || after) return done(); after = done; stopped = off; const mine = set, ok = await Promise.race([ready, new Promise(r => setTimeout(r, 9000))]); if(!after || mine !== set) return; if(!ok || !film) return finish(true);
    film.audio(o.audio()); document.documentElement.style.overflow = "hidden"; box.classList.add("on"); film.play(OF[set % 6], part, () => finish(true), from(film.FILMS[OF[set % 6]][part])); }
  const end = done => run("end", () => 0, done, done);
  return { close, end, get on(){ return !!after; }, get wants(){ return !!ready; },
    // the page asks this from its timer once a gig's music is over: is it time for the result? over = seconds since the end, won = play the end film
    done(plan, over, won, cheer){ if(over <= 0 || plan.film === 1) return false; if(won && can && !plan.film){ plan.film = 1; end(() => { plan.film = 2; }); return false; } return plan.film === 2 || over > cheer; }, get film(){ return film; },
    open(n){ if(n === set || calm) return; close(); set = n;
      ready = new Promise(ok => { timer = setTimeout(async () => { try { box = document.createElement("div"); box.className = "gigfilm"; box.innerHTML = '<canvas></canvas><div></div><button type="button">Skip</button>'; box.onclick = () => finish(true); document.body.append(box); const l = BassAlong.gig(n).pop().chords[0];
        const f = film = make({ canvas: box.firstChild, over: box.children[1], game: o.game, set: n, root: l.root, pose: o.pose }); await f.ready; if(film === f) await f.warm(OF[n % 6]); if(film !== f) return ok(false); can = true; ok(true); } catch(e){ console.warn("No film for this gig", e); film = null; ok(false); } }, 250); }); },
    start(seen, done, off){ run("start", F => seen ? F.len - F.shots.slice(-3).reduce((a, s) => a + s.d, 0) : 0, done, off); } };
}
window.GigFilm = { make, sound, show, OF };
})();
