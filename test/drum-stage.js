/* The gig, from the drummer's seat (Drum Along, 23 Dec 2026): a festival at night. The band is in front of the kit with their backs
   to you, playing to a big crowd past the security pit. Everybody is a games character (player-art.js).
     const s = DrumStage.make(kit.scene, set, without)   set 0 to 5: each gig has a bigger crowd than the last. without = sing, gtr, bass or keys: leave them out
     s.show(on), s.free()
     s.update({ beat, on, hype, clap, calm })   beat = song position in beats, on = a round is playing, hype 0 to 1 (how well it's
                                                going: more hands go up; nobody ever boos), clap = seconds since the song ended, or
                                                null, calm = the device asks for less movement
   The crowd is drawn on the graphics chip a row at a time, so thousands cost little. crowd-art.js makes sure nobody is a copy.
   Camera flashes are small, scattered and never fill the screen, and there are none at all with calm on: kids can be photosensitive. */
(function(){
"use strict";
const T = THREE, FIG = 400, { CELL, COLS } = CrowdArt, FLOOR = -.35, PIT = -1.2;      // the kit is on a riser, so the stage is a step down and the crowd further still
const pickr = seed => { let s = seed; const n = () => s = (s * 16807) % 2147483647; const p = l => l[n() % l.length]; p.r = () => n() / 2147483647; return p; };
const SKIN = ["#ffe2c9", "#f6c9a2", "#e5ab7f", "#c98c5e", "#9b6a45", "#6d4730"], COL = ["#e8433f", "#ff6fa3", "#ff8a1c", "#ffc42b", "#4fb86a", "#4fd0c0", "#4aa8ff", "#5470f0", "#a070e8", "#f7f4ee"], HC = ["#2b2623", "#5b3a1e", "#8b5a2b", "#8e3b1f", "#c8761f", "#e3a35a", "#ffd34d", "#ff6fa3", "#4aa8ff"];
const HAIR = ["crop", "sweep", "quiff", "mop", "curly", "afro", "spiky", "mohawk", "bun", "spacebuns", "ponytail", "pigtails", "bob", "long", "wavy"], FMA = [0xcd499d, 0xfeaa00, 0x8ecae6];
const TALL = { kid: 1.3, teen: 1.55, adult: 1.74 };
// everyone different, everyone happy
function fan(i, p){ const body = ["teen", "adult", "teen", "kid", "adult", "teen"][i % 6];
  return { body, skin: p(SKIN), hair: HAIR[(i * 4 + (i / 15 | 0)) % HAIR.length], hairColor: p(HC), beard: body === "adult" && i % 4 === 1 ? p(["full", "goatee", "moustache"]) : "none", eyes: i % 5 === 3 ? "wink" : "happy", mouth: p(["smile", "grin", "smile", "open"]),
    eyewear: i % 7 === 2 ? "glasses" : i % 11 === 5 ? "starshades" : "none", top: p(["tee", "hoodie", "stripes", "tiedye", "flannel", "bolt", "jersey"]), color: COL[(i * 3 + (i / 10 | 0)) % COL.length], bottom: "pants", pants: p(["#3a3a3d", "#5470f0", "#a8723c"]),
    acc: i % 27 === 4 ? "fmacap" : i % 13 === 7 ? "party" : i % 11 === 1 ? "beanie" : i % 17 === 8 ? "bunny" : "none", accColor: p(COL), gear: "none" }; }
const BAND = {
  sing: { body: "teen", skin: "#c98c5e", hair: "pigtails", hairColor: "#ff8a1c", top: "tee", color: "#cd499d", bottom: "tutu", pants: "#ffc42b", shoes: "platforms", accent: "#ffc42b", gear: "none" },
  gtr:  { body: "adult", skin: "#f6c9a2", hair: "mohawk", hairColor: "#ff6fa3", top: "tee", color: "#8ecae6", bottom: "ripped", pants: "#5470f0", shoes: "boots", accent: "#3a3a3d", gear: "guitar", gearColor: "#e8433f" },
  bass: { body: "teen", skin: "#6d4730", hair: "ponytail", hairColor: "#2b2623", top: "stripes", color: "#ffc42b", bottom: "pants", pants: "#3a3a3d", shoes: "hightops", accent: "#e8433f", gear: "bass", gearColor: "#8ecae6" },
  keys: { body: "adult", skin: "#e5ab7f", hair: "sweep", hairColor: "#c8761f", top: "tiedye", color: "#4fb86a", bottom: "pants", pants: "#3a3a3d", shoes: "sneakers", accent: "#f7f4ee", acc: "bucket", accColor: "#feaa00", gear: "none" } };
if(window.ALONG === "guitar") BAND.gtr = BAND.bass;                          // Guitar Along: the student is the guitarist and stands where the bass player did, so the bass player has the other side
const PIANO = window.ALONG === "piano"; if(PIANO) BAND.keys = BAND.bass;             // Piano Along: the same, but it's the keys player's spot the bass player has
const guard = (skin, hair, acc) => ({ body: "adult", skin, hair, hairColor: "#2b2623", top: "tee", color: "#3f3737", bottom: "pants", pants: "#3a3a3d", shoes: "boots", accent: "#2b2623", acc, accColor: "#3f3737", gear: "none" });
/* ---------- people who are pictures, made to move (31 Dec 2026) ----------
   Fig.geo(cfg)   a flat square for a 400-unit picture of cfg, with folds at the ankles, hips and neck, and the two legs apart
   Fig.bend(geo, c, lean, l, r)   c = how far the knees bend (0.1 = a bounce, 0.25 = a crouch; the feet stay put), lean = sideways from
                  the ankles, as a share of their height, l and r = how far each foot is off the ground, as a share of the leg
   Fig.between(cfg, a, b, view)   three drawings on the way from pose a to pose b: spread them in with the "rest" and "up" pictures
   Fig.mover()    works out which picture to show and the crouch that goes with it: step(want, now, has) -> [picture, crouch]. It only goes
                  by the time it's given, so a film can be drawn from any moment. */
const Fig = { geo(cfg){
    const m = cfg ? PlayerArt.marks(cfg) : { neck: 200, hip: 280, ankle: 340 }, R = [0, m.neck, m.hip, m.ankle, 400], g = new T.BufferGeometry(), uv = [], ix = [];
    for(const y of R) for(const x of [0, .5, .5, 1]) uv.push(x, 1 - y / 400);
    for(let r = 0; r < 4; r++) for(const c of [0, 2]){ const a = r * 4 + c; ix.push(a, a + 4, a + 1, a + 4, a + 5, a + 1); }
    g.setAttribute("position", new T.BufferAttribute(new Float32Array(60), 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.userData = { R }; Fig.bend(g, 0, 0, 0, 0); g.boundingSphere = new T.Sphere(new T.Vector3(0, .4, 0), 1.2); return g; },
  bend(g, c, lean, l, r){ const R = g.userData.R, p = g.attributes.position, leg = (R[3] - R[2]) / 400;
    for(let i = 0; i < 5; i++){ const y = (370 - R[i]) / 400, x = (lean || 0) * [1, .84, .36, 0, 0][i]; for(let k = 0; k < 4; k++) p.setXY(i * 4 + k, [-.5, 0, 0, .5][k] + x, y + (i < 3 ? -c * leg : (k < 2 ? l || 0 : r || 0) * leg)); } p.needsUpdate = true; },
  between: (cfg, a, b, view) => ({ a1: PlayerArt.between(cfg, a, b, .36, view), a2: PlayerArt.between(cfg, a, b, .74, view), a3: PlayerArt.between(cfg, a, b, 1.07, view) }),
  mover(){ let was = null, from = null, at = -9, seen = -9; return { step(want, now, has){
    if(now < seen - .02 || now > seen + .5){ was = from = want; at = -9; } else if(want !== was){ from = was; was = want; at = now; } seen = now;
    const e = now - at, up = want === "up"; if(e > .55 || !(up || from === "up")) return [want, 0];
    const pic = up ? e < .07 ? from : e < .115 ? "a1" : e < .165 ? "a2" : e < .27 ? "a3" : want : e < .06 ? "a2" : e < .13 ? "a1" : want;
    const k = [[0, 0], [.07, up ? .17 : .03], [.16, up ? -.05 : .1], [.3, up ? .07 : .04], [.55, 0]]; let i = 1; while(i < 4 && e > k[i][0]) i++; const u = Math.min(1, (e - k[i - 1][0]) / (k[i][0] - k[i - 1][0])), q = u * u * (3 - 2 * u);
    return [has(pic) ? pic : want, k[i - 1][1] + (k[i][1] - k[i - 1][1]) * q]; } }; } };
const art = (c, pose) => PlayerArt.svg(c, "full", pose), inner = s => s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
const canvas = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; if(f) f(c.getContext("2d"), w, h); return c; };
const tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; return t; };
const load = (svg, w, h, then) => { const i = new Image(); i.onload = () => then(i); i.onerror = () => then(null); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace(/<svg [^>]*>/, m => m.replace(/ (width|height)="[^"]*"/g, "").replace("<svg ", `<svg width="${w}" height="${h}" `))); };

const NL = 6;                                                                              // moving lights
const CROWD_V = CrowdArt.V + `
attribute vec4 aWho; attribute vec4 aHow; attribute float aTall;                           // who: x, y, z, person. how: timing, bounce, move, keenness
uniform float uB, uH, uWild, uOn, uCalm, uRows; uniform vec3 uSurf; varying vec2 vUv; varying vec3 vP;
float hop(float x){ float u = fract(x); return 4. * u * (1. - u); }
void main(){
  float p = uB + aHow.x, up = step(aHow.w, .1 + uH * .8) * uOn * (aHow.z > 2.5 ? step(1., mod(floor(p * .5), 2.)) : 1.); up = max(up, uWild);
  up = max(up, step(length(vec2(aWho.x - uSurf.x, (aWho.z - uSurf.y) * 1.2)), 1.5) * uSurf.z);                   // hands go up under a crowd surfer
  float a = aHow.y * (uOn > .5 || uWild > .5 ? .6 + uH : .2) * uCalm, y, x = 0.;
  if(aHow.z < .5) y = a * hop(p); else if(aHow.z < 1.5){ x = .07 * sin(p * 3.1416) * uCalm; y = a * .4 * hop(p); } else if(aHow.z < 2.5) y = a * 1.4 * hop(p * .5 + .25); else { x = .05 * sin(p * 3.1416) * uCalm; y = a * .5 * hop(p); }
  float k = aWho.w * 2. + up; ${CrowdArt.PASS} vUv = (vec2(mod(k, ${COLS}.), floor(k / ${COLS}.)) + vec2(aFlip > 0. ? uv.x : 1. - uv.x, 1. - uv.y)) / vec2(${COLS}., uRows); vUv.y = 1. - vUv.y;
  vP = vec3(aWho.x + x, aWho.y + y, aWho.z); gl_Position = projectionMatrix * viewMatrix * vec4(vP + position * aTall, 1.);
}`;
const CROWD_F = CrowdArt.F + `
uniform vec3 uL[${NL}]; uniform vec3 uC[${NL}]; uniform float uGlow; varying vec3 vP;
void main(){ vec4 c = crowd(); if(c.a < .05) discard; float far = clamp((-vP.z - 6.) / 16., 0., 1.);
  vec3 l = mix(vec3(.62, .56, .72), vec3(.13, .14, .3), sqrt(far)) * uGlow;                 // spill from the stage, fading into the night
  for(int i = 0; i < ${NL}; i++){ vec2 d = vec2(vP.x - uL[i].x, (vP.z - uL[i].y) * .7); l += uC[i] * uL[i].z * exp(-dot(d, d) / 3.2); }
  gl_FragColor = vec4(dress(c.rgb) * l + vec3(.004, .005, .022) * far, c.a);
  #include <colorspace_fragment>
}`;
// dots of light: stars, phones held up, confetti and fireworks
const DOT_V = `
attribute vec3 aCol; attribute vec4 aD; uniform float uTime, uB, uScale, uOn; varying vec3 vC; varying float vA, vR;
void main(){ vec3 p = position; vR = 0.; float s = aD.x, k = aD.w; vA = 1.;
  if(k < .5) vA = .55 + .45 * sin(uTime * (1. + aD.y * 2.) + aD.y * 40.);                                      // star
  else if(k < 1.5){ p.x += .09 * sin(uB * 1.5708 + aD.y * 6.); vA = .9 * uOn; }                                 // phone
  else if(k < 2.5){ float t = uTime - aD.y * .5; p += vec3(sin(t * 3. + aD.z * 30.) * .25, 1.4 * min(t, .5) - max(t - .3, 0.) * (.7 + aD.z * .5), 0.); vA = step(0., t) * (1. - smoothstep(4., 5.5, t)); vR = 1. + aD.z * 40. + t * (3. + aD.y * 5.); s *= 1.5; }   // confetti
  vC = aCol; vec4 q = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; gl_PointSize = max(1.5, s * uScale / -q.z);
}`;
const DOT_F = CrowdArt.PAPER + `varying vec3 vC; varying float vA, vR; uniform float uSoft; void main(){ float d = length(gl_PointCoord - .5) * 2., a = mix(1., smoothstep(1., .1, d), uSoft) * vA; if(vR > 0.) a *= paper(gl_PointCoord, vR); if(a < .01) discard; gl_FragColor = vec4(vC, a);
  #include <colorspace_fragment>
}`;

function make(scene, set, without){ set %= 6;
  const S = new T.Group(); scene.add(S); S.visible = false; let live = true; const rnd = pickr(977 + set), bin = [];
  const flat = (c, o) => new T.MeshBasicMaterial(Object.assign({ color: c }, o)), put = (g, m, x, y, z, p) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); (p || S).add(q); return q; };
  const own = t => { bin.push(t); return t; }, ink = flat(0x17131c), ADD = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
  const box = (w, h, d, c, x, y, z, ry, line) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; S.add(g); g.add(new T.Mesh(new T.BoxGeometry(w + .03, h + .03, d + .03), flat(line || 0x17131c, { side: T.BackSide }))); g.add(new T.Mesh(new T.BoxGeometry(w, h, d), flat(c))); return g; };

  /* ---------- night sky, field and stage ---------- */
  const sky = put(new T.PlaneGeometry(130, 22), flat(0xffffff, { map: own(tex(canvas(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0d1033"); g.addColorStop(.55, "#1d1f5a"); g.addColorStop(.72, "#4a2f7d"); g.addColorStop(.8, "#8a3f8c"); g.addColorStop(1, "#1a1838"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "#fff6d8"; x.beginPath(); x.arc(w * .605, h * .6, 13, 0, 7); x.fill(); x.fillStyle = "#23235f"; x.beginPath(); x.arc(w * .611, h * .588, 11, 0, 7); x.fill();
    x.fillStyle = "#15143a"; x.beginPath(); x.moveTo(0, h); for(let i = 0; i <= w; i += 3) x.lineTo(i, h * .79 - 9 * Math.sin(i / 90) - 4 * Math.abs(Math.sin(i / 7)) - 3 * Math.abs(Math.sin(i / 3.1))); x.lineTo(w, h); x.fill();
    }))) }), 0, 3.4, -30); sky.renderOrder = -100;
  put(new T.PlaneGeometry(160, 50), flat(0x0d1033), 0, 34, -30.5).renderOrder = -101;
  const field = put(new T.PlaneGeometry(130, 40), flat(0x15162f), 0, PIT - .02, -23); field.rotation.x = -Math.PI / 2;
  const floor = put(new T.PlaneGeometry(14, 6.4), flat(0xffffff, { map: own(tex(canvas(512, 512, (x, w) => { for(let i = 0; i < 16; i++){ x.fillStyle = ["#5a3f4e", "#543a49", "#604453"][i * 7 % 3]; x.fillRect(i * 32, 0, 32, w); x.fillStyle = "#33222f"; x.fillRect(i * 32, 0, 2, w); } }))) }), 0, FLOOR, -.52); floor.rotation.x = -Math.PI / 2;
  put(new T.BoxGeometry(14, .12, .1), ink, 0, FLOOR - .05, -3.74); put(new T.BoxGeometry(14, 1, .04), ink, 0, FLOOR - .55, -3.7);
  const lip = []; for(let i = 0; i < 25; i++) lip.push(put(new T.SphereGeometry(.03, 8, 6), flat(0xffd76a), -6 + i * .5, FLOOR + .04, -3.7));
  // the drum riser under the kit, with a lit edge
  put(new T.CylinderGeometry(1.62, 1.62, .33, 64), flat(0x2a2233), .05, FLOOR + .165, -.62); const edge = put(new T.TorusGeometry(1.62, .022, 8, 90), flat(0xcd499d), .05, -.025, -.62); edge.rotation.x = Math.PI / 2;
  const glowT = own(tex(canvas(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.25, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); })));
  const glow = (c, s, x, y, z, o) => { const q = put(new T.PlaneGeometry(1, 1), flat(c, Object.assign({ map: glowT }, ADD)), x, y, z); q.scale.setScalar(s); q.material.opacity = o; q.renderOrder = z; return q; };
  const pools = [-2.1, .1, 1.9, 3.5].map((x, i) => { const q = glow(FMA[i % 3], 2.6, x, FLOOR + .012, -2.9, .5); q.rotation.x = -Math.PI / 2; q.renderOrder = -6; return q; });       // light on the stage floor, round each player
  // amps, wedges and the big speaker stacks, all from behind
  box(.62, .9, .34, 0x2f2a38, -3.5, FLOOR + .46, -2.5, .3, 0x6a5f7a); box(.62, .26, .3, 0xcd499d, -3.5, FLOOR + 1.06, -2.5, .3, 0x6a5f7a); box(.66, .9, .36, 0x2f2a38, 4.5, FLOOR + .46, -2.7, -.3, 0x6a5f7a); box(.62, .26, .3, 0x8ecae6, 4.5, FLOOR + 1.06, -2.7, -.3, 0x6a5f7a);
  [-1.9, .1, 1.7].forEach(x => { const w = box(.5, .22, .26, 0x2f2a38, x, FLOOR + .12, -3.45, 0, 0x6a5f7a); w.rotation.x = -.5; });
  [-1, 1].forEach(q => { for(let i = 0; i < 4; i++) box(1.05, .74, .7, i % 2 ? 0x2b2634 : 0x241f2c, q * 6.5, FLOOR + .4 + i * .77, -3.3, q * -.12, 0x51475f); });
  // the fence between the pit and the crowd
  const bar = new T.InstancedMesh(new T.BoxGeometry(.03, .95, .03), flat(0x8f8aa5), 90), M = new T.Matrix4(); for(let i = 0; i < 90; i++) bar.setMatrixAt(i, M.makeTranslation(-9 + i * .2, PIT + .5, -5.55)); S.add(bar); [.04, .97].forEach(y => put(new T.BoxGeometry(18, .05, .05), flat(0xb5b0c8), 0, PIT + y, -5.55));

  /* ---------- the crowd ---------- */
  const sh = CrowdArt.sheet("front"), next = CrowdArt.dress(sh, 5150 + set * 77), rows = 18 + set * 2, L = Array.from({ length: NL }, () => new T.Vector3(0, -10, 0)), C = Array.from({ length: NL }, (_, i) => new T.Color(FMA[i % 3]));
  const U = { ...CrowdArt.uniforms(sh), uRows: { value: sh.rows }, uB: { value: 0 }, uH: { value: 0 }, uWild: { value: 0 }, uOn: { value: 0 }, uCalm: { value: 1 }, uSurf: { value: new T.Vector3() }, uL: { value: L }, uC: { value: C }, uGlow: { value: 1 } };
  const quad = new T.PlaneGeometry(1, 1); quad.translate(0, .5 - 30 / FIG, 0);                // feet at the origin
  const crowdM = new T.ShaderMaterial({ uniforms: U, vertexShader: CROWD_V, fragmentShader: CROWD_F, transparent: true, depthWrite: false }), rowZ = r => -6.15 - r * .74 - r * r * .012, rowY = r => PIT + r * .078;
  const heads = [];
  for(let r = 0; r < rows; r++){
    const z = rowZ(r), half = (-z + .62) * 1.2, n = Math.round(half * 2 / .68), W = new Float32Array(n * 4), H = new Float32Array(n * 4), folk = next(n, r < 14);
    for(let i = 0; i < n; i++){ const x = (i - (n - 1) / 2) * .68 + (r % 2 ? .34 : 0) + (rnd.r() - .5) * .4, y = rowY(r) + (rnd.r() - .5) * .09, tall = folk.high[i];
      W.set([x, y, z + (rnd.r() - .5) * .3, folk.look[i]], i * 4); H.set([rnd.r() * .24, .06 + rnd.r() * .1, Math.floor(rnd.r() * 4), rnd.r()], i * 4); heads.push([x, y + tall, z]); }
    const g = new T.InstancedBufferGeometry(); g.index = quad.index; g.setAttribute("position", quad.attributes.position); g.setAttribute("uv", quad.attributes.uv); g.instanceCount = n;
    g.setAttribute("aWho", new T.InstancedBufferAttribute(W, 4)); g.setAttribute("aHow", new T.InstancedBufferAttribute(H, 4)); g.setAttribute("aTall", new T.InstancedBufferAttribute(folk.tall, 1)); CrowdArt.wear(g, folk);
    const m = new T.Mesh(g, crowdM); m.frustumCulled = false; m.renderOrder = z; S.add(m);
  }

  /* ---------- people with their own moves: the band, security, shoulder rides, a crowd surfer ---------- */
  function person(frames, tall, x, y, z, tint, w, h, cfg){                                         // frames = { name: svg }; h = height of the picture for a w-wide one
    const g = new T.Group(), f = {}, up = (h || w) / w, geo = cfg && own(Fig.geo(cfg)), mv = Fig.mover(); let extra = 0; g.position.set(x, y, z); S.add(g);
    for(const n in frames){ const half = /^a\d$/.test(n) ? .5 : 1, W = w * half, H = (h || w) * half, c = canvas(W, H), t = own(tex(c)), m = new T.Mesh(geo || quad, new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: tint })), s = tall * FIG / 300; m.scale.set(s, s * up, 1); if(up > 1) m.position.y = -s * (up - 1) * 30 / FIG + s * (up - 1) * 30 / FIG; m.visible = false; m.renderOrder = z; m.userData.ok = false; g.add(m); f[n] = m;
      load(frames[n], W, H, i => { if(!live || !i) return; c.getContext("2d").drawImage(i, 0, 0, W, H); t.needsUpdate = true; m.userData.ok = true; }); }
    return { g, x, y, z, f, tall, use(n){ const [pic, c] = mv.step(n, performance.now() / 1000, k => f[k] && f[k].userData.ok); extra = c; for(const k in f) f[k].visible = k === pic && f[k].userData.ok; },
      bend(c, lean){ if(geo) Fig.bend(geo, c + extra, lean); } };
  }
  const B = BAND, P = {
    sing: person({ rest: PlayerArt.back(B.sing, "hips").svg, up: PlayerArt.back(B.sing, "cheer").svg, ...Fig.between(B.sing, "hips", "cheer", "back") }, 1.42, .1, FLOOR, -3.05, 0xffffff, 512, 0, B.sing),
    gtr: person({ rest: PlayerArt.playing(B.gtr), up: PlayerArt.playing(B.gtr, true), ...Fig.between(B.gtr, 0, 0, "playing") }, 1.6, -2.05, FLOOR, -2.75, 0xffffff, 512, 0, B.gtr),
    bass: person({ rest: PlayerArt.playing(B.bass), up: PlayerArt.playing(B.bass, true), ...Fig.between(B.bass, 0, 0, "playing") }, 1.45, 1.95, FLOOR, -2.85, 0xffffff, 512, 0, B.bass),
    keys: person(PIANO ? { rest: PlayerArt.playing(B.keys), up: PlayerArt.playing(B.keys, true), ...Fig.between(B.keys, 0, 0, "playing") } : { rest: PlayerArt.back(B.keys, "hips").svg, up: PlayerArt.back(B.keys, "cheer").svg, ...Fig.between(B.keys, "hips", "cheer", "back") }, 1.55, 3.45, FLOOR, -2.6, 0xffffff, 512, 0, B.keys) };
  if(without) P[without].g.visible = false;                                  // Bass Along: the player is the bass player, so that spot is empty
  put(new T.CylinderGeometry(.012, .012, 1.1, 8), flat(0x8f8aa5), .1, FLOOR + .55, -3.3); put(new T.SphereGeometry(.05, 12, 10), flat(0xb5b0c8), .1, FLOOR + 1.12, -3.28);
  if(!PIANO){ const kb = box(1.25, .1, .34, 0xcd499d, 3.45, FLOOR + .74, -2.95, 0, 0x17131c); const keys = new T.Mesh(new T.PlaneGeometry(1.2, .2), flat(0xffffff, { map: own(tex(canvas(256, 32, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.fillStyle = "#17131c"; for(let i = 0; i < 21; i++){ x.fillRect(i * 12.2, 0, 1.5, h); if(![2, 6].includes(i % 7)) x.fillRect(i * 12.2 + 9, 0, 6, h * .6); } }))) })); keys.rotation.x = -Math.PI / 2; keys.position.set(0, .068, .05); kb.add(keys);
    [-.45, .45].forEach(x => { const l = new T.Mesh(new T.BoxGeometry(.04, .74, .04), ink); l.position.set(x, -.4, 0); kb.add(l); }); }
  // security in the pit, watching the crowd, the word across their backs
  const badge = `<g transform="translate(200 236)"><rect x="-40" y="-13" width="80" height="24" rx="3" fill="#feaa00"/><text y="6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="15.5" textLength="72" lengthAdjust="spacingAndGlyphs" fill="#2b2626">SECURITY</text></g>`;
  const guards = [["#9b6a45", "buzz", "none", -5.15], ["#f6c9a2", "none", "none", -1.55], ["#6d4730", "crop", "cap", 1.5], ["#e5ab7f", "bun", "none", 4.1]].map(([s, h, a, x]) => person({ rest: PlayerArt.back(guard(s, h, a), "hips").svg.replace(/<\/g><\/svg>$/, badge + "</g></svg>") }, 1.8, x, PIT + .05, -4.75, 0xd6d0ea, 512));
  // somebody up on a friend's shoulders: the rider behind the friend's head, their legs over the front
  const pr = pickr(31 + set), pair = i => { const low = Object.assign(fan(200 + i * 7, pr), { body: "adult", acc: "none" }), top = Object.assign(fan(300 + i * 5, pr), { body: i % 2 ? "teen" : "kid" }), k = i % 2 ? .82 : .74, leg = sg => { const d = `M${200 + sg * 34} 338 C${200 + sg * 86} 330 ${200 + sg * 88} 400 ${200 + sg * 34} 462`; return `<path d="${d}" fill="none" stroke="#26211f" stroke-width="28" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${top.pants}" stroke-width="18" stroke-linecap="round"/><ellipse cx="${200 + sg * 32}" cy="470" rx="17" ry="14" fill="#fff" stroke="#26211f" stroke-width="6"/>`; };
    const both = (pose, u) => `<svg viewBox="0 0 400 640" xmlns="http://www.w3.org/2000/svg"><g transform="translate(${200 - 200 * k} ${346 - 276 * k}) scale(${k})">${inner(u ? PlayerArt.between(top, "wave", pose, u) : art(top, pose))}</g><g transform="translate(0 240)">${inner(art(low, "hips"))}</g>${leg(-1)}${leg(1)}</svg>`;
    const to = i % 2 ? "rock" : "cheer"; return { rest: both("wave"), up: both(to), a1: both(to, .36), a2: both(to, .74), a3: both(to, 1.07) }; };
  const rides = [[-2.2, 1], [1.75, 1], [-6.0, 2], [6.2, 2], [4.2, 4]].slice(0, 4 + (set > 2)).map(([x, r], i) => Object.assign(person(pair(0xf0eafc, 448, 717), x, rowY(r) + .22, rowZ(r) + .08, 0xf0eafc, 256, 410), { off: i * .21, r }));
  // crowd surfers: passed along on everybody's hands, one at a time
  const surfers = [0, 1].map(i => { const c = Object.assign(fan(400 + i * 9, pr), { body: i ? "adult" : "teen", acc: "none", mouth: "grin", eyes: "happy" }), o = person({ rest: art(c, "star") }, TALL[c.body], 0, 0, rowZ(2) + .1, 0xffffff, 640); return o; });

  /* ---------- beach balls ---------- */
  const ballT = own(tex(canvas(256, 128, (x, w, h) => { ["#e8433f", "#ffffff", "#feaa00", "#ffffff", "#8ecae6", "#ffffff", "#cd499d", "#ffffff"].forEach((c, i) => { x.fillStyle = c; x.fillRect(i * 32, 0, 33, h); }); x.fillStyle = "#fff"; x.fillRect(0, 0, w, 10); x.fillRect(0, h - 10, w, 10); })));
  const balls = Array.from({ length: 3 + (set > 1) + (set > 3) }, (_, i) => { const g = new T.Group(), s = new T.SphereGeometry(.3, 24, 16); g.add(new T.Mesh(s, flat(0xe6e0f5, { map: ballT }))); const o = new T.Mesh(s, flat(0x17131c, { side: T.BackSide })); o.scale.setScalar(1.09); g.add(o); S.add(g); return { g, i, beats: [4, 3, 5, 4, 3][i] }; });
  const spot = (i, n) => { const q = pickr(((i + 1) * 7919 + n * 104729) % 2147483000 + 1); q(COL); const r = 1 + Math.floor(q.r() * 5); return [(q.r() - .5) * 10, rowY(r) + 1.95, rowZ(r)]; };      // where ball i comes down for the nth time

  /* ---------- lights ---------- */
  const cone = new T.ConeGeometry(.16, 1, 24, 1, true); cone.translate(0, -.5, 0);
  { const a = [], y = cone.attributes.position; for(let i = 0; i < y.count; i++){ const v = 1 + y.getY(i); a.push(v, v, v); } cone.setAttribute("color", new T.Float32BufferAttribute(a, 3)); }     // bright at the lamp, gone by the ground
  const beams = L.map((_, i) => { const m = put(cone, flat(FMA[i % 3], Object.assign({ vertexColors: true, side: T.DoubleSide }, ADD)), -5 + i * 2, 4.4, -4); m.renderOrder = -4.6; return m; });
  const followers = [-7, 7.5].map((x, i) => ({ g: glow(0xfff2cf, 2.6, x, 2.1, -21, .9), b: (() => { const m = put(cone, flat(0xfff2cf, Object.assign({ vertexColors: true, side: T.DoubleSide }, ADD)), x, 2.1, -21); m.material.opacity = .1; m.renderOrder = -4.4; return m; })(), to: i ? P.gtr : P.sing }));      // follow spots from the back of the field
  const lasers = Array.from({ length: 8 }, (_, i) => { const g = new T.BoxGeometry(.018, 1, .018); g.translate(0, .5, 0); const m = put(g, flat(i % 2 ? 0x8ecae6 : 0xff6fc0, ADD), i < 4 ? -5.2 : 5.2, FLOOR + .1, -3.9); m.scale.y = 26; m.renderOrder = -4.5; return m; });
  const flashes = Array.from({ length: 9 }, () => ({ q: glow(0xffffff, 1, 0, 0, -8, 0), at: -9 }));
  const dots = (list, soft, order) => { const g = new T.BufferGeometry(), c = new T.Color(); g.setAttribute("position", new T.Float32BufferAttribute(list.flatMap(d => d.p), 3)); g.setAttribute("aCol", new T.Float32BufferAttribute(list.flatMap(d => c.set(d.c).toArray()), 3)); g.setAttribute("aD", new T.Float32BufferAttribute(list.flatMap(d => [d.s, rnd.r(), rnd.r(), d.k]), 4));
    const m = new T.Points(g, new T.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uB: { value: 0 }, uScale: { value: 600 }, uOn: { value: 1 }, uSoft: { value: soft } }, vertexShader: DOT_V, fragmentShader: DOT_F, transparent: true, depthWrite: false, blending: soft ? T.AdditiveBlending : T.NormalBlending })); m.frustumCulled = false; m.renderOrder = order; S.add(m); return m; };
  const stars = dots(Array.from({ length: 170 }, () => ({ p: [(rnd.r() - .5) * 90, 3.4 + rnd.r() * rnd.r() * 24, -29.5], c: 0xdfe6ff, s: .1 + rnd.r() * .16, k: 0 })), 1, -99);
  const phones = dots(heads.filter(() => rnd.r() < .09).map(([x, y, z]) => ({ p: [x + .22, y + .28, z + .02], c: 0xcfe6ff, s: .2, k: 1 })), 1, -5.9);
  const confetti = dots(Array.from({ length: 420 }, (_, i) => ({ p: [(rnd.r() - .5) * 12, .6 + rnd.r() * 2.6, -1.6 - rnd.r() * 7], c: [0xcd499d, 0xfeaa00, 0x8ecae6, 0xffffff][i % 4], s: .07, k: 2 })), 0, 1); confetti.visible = false;

  const hop = x => { const u = x - Math.floor(x); return 4 * u * (1 - u); }, DOWN = new T.Vector3(0, -1, 0), UPV = new T.Vector3(0, 1, 0), v = new T.Vector3(), col = new T.Color(); let last = 0, nextFlash = 0;
  const aimAt = (m, x, y, z, wide) => { v.set(x - m.position.x, y - m.position.y, z - m.position.z); const len = v.length(); m.quaternion.setFromUnitVectors(DOWN, v.normalize()); m.scale.set(len * wide, len, len * wide); };
  return { group: S, band: P, show(on){ S.visible = on; }, free(){ live = false; scene.remove(S); bin.forEach(t => t.dispose()); S.traverse(o => { if(o.geometry && o.geometry !== quad) o.geometry.dispose(); }); },
    ready: sh.ready,
    update({ beat, on, hype, clap, calm, surf }){                       // surf = where along the front rows somebody else is crowd surfing (gig-film.js), in place of ours
      const now = performance.now() / 1000, wild = clap != null, k = calm ? .25 : 1, b = on ? beat : now * 1.1, h = wild ? 1 : on ? hype : 0, bar = Math.floor(b / 4), go = on || wild ? 1 : .25, pulse = Math.exp(-3.2 * (b - Math.floor(b)));
      U.uB.value = b; U.uH.value = h; U.uWild.value = wild ? 1 : 0; U.uOn.value = on ? 1 : 0; U.uCalm.value = k; U.uGlow.value = go < 1 ? .8 : 1 + .16 * pulse * k;
      // the band
      const big = wild || (on && bar % 8 === 7), sway = (o, x, y, a) => { o.g.position.set(o.x + x, o.y + y, o.z); o.g.rotation.z = a; };
      const groove = (o, x, beat, knees, lean, jump, pose) => { const h = hop(beat); o.g.position.set(o.x + x, o.y + (jump || 0) * h * k, o.z); o.use(pose); o.bend((knees * go + (jump ? .1 : 0)) * k * (1 - h) * (1 - h), -lean * go * k); };
      groove(P.sing, on ? .16 * Math.sin(b * Math.PI / 8) * k : 0, b, .11, .05 * Math.sin(b * Math.PI / 2), wild ? .07 : 0, wild || (on && bar % 4 === 3) ? "up" : "rest");
      groove(P.gtr, .09 * Math.sin(b * Math.PI / 4) * k * go, big ? b / 2 : b, .13, .07 * Math.sin(b * Math.PI / 2 + .5), big ? .13 : 0, big ? "up" : "rest");
      groove(P.bass, .05 * Math.sin(b * Math.PI / 8 + 2) * k * go, b + .5, .1, .05 * Math.sin(b * Math.PI / 2 + 1), wild ? .06 : 0, wild || (on && bar % 8 === 3) ? "up" : "rest");
      groove(P.keys, 0, b + .15, .09, .045 * Math.sin(b * Math.PI / 2 + 2.4), wild ? .05 : 0, wild ? "up" : "rest");
      guards.forEach((o, i) => { sway(o, .05 * Math.sin(now * .5 + i * 2) * k, 0, .015 * Math.sin(now * .7 + i) * k); o.use("rest"); });
      rides.forEach((o, i) => { sway(o, .06 * Math.sin((b + o.off) * Math.PI / 2) * k, .05 * go * k * hop(b + o.off), .04 * Math.sin((b + o.off) * Math.PI / 2) * go * k); o.use(wild || (on && (Math.floor(b / 2) + i) % 3 !== 0) ? "up" : "rest"); });
      // a surfer sets off every 12 bars or so and takes 8 to cross
      const s = on ? (b - 14) / 40 : -1, n = Math.floor(s), u = (s - n) / .8, going = surf == null && on && s >= 0 && u < 1; surfers.forEach(o => o.use(null)); U.uSurf.value.z = 0;
      if(going){ const o = surfers[n % 2], dir = n % 2 ? -1 : 1, x = dir * (-7.5 + 15 * u); o.g.position.set(x, rowY(2) + 2.6 + .09 * hop(b) * k, o.z); o.g.rotation.z = dir * (Math.PI / 2 - .12 + .1 * Math.sin(b * Math.PI / 2) * k); o.use("rest"); U.uSurf.value.set(x - dir * .7, rowZ(2), 1); }
      if(surf != null) U.uSurf.value.set(surf, rowZ(2), 1);
      // beach balls: up on one beat, down on another, always into somebody's hands
      for(const o of balls){ const t = (on ? b : b * .6) / o.beats + o.i * .37, m = Math.floor(t), f = t - m, a = spot(o.i, m), c = spot(o.i, m + 1); o.g.position.set(a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f + 1.15 * 4 * f * (1 - f), a[2] + (c[2] - a[2]) * f); o.g.rotation.set(t * 2.2, t * 3.1, .4); }
      // lights
      beams.forEach((m, i) => { const t = b * Math.PI / 16 * k, x = -7.5 + i * 3 + 3.4 * Math.sin(t * (1 + i % 3 * .5) + i * 1.9), z = -10 - 3.5 * Math.sin(t * .8 + i * 1.3); L[i].set(x, z, (go < 1 ? .3 : .5 + .25 * h) * (.8 + .2 * pulse)); aimAt(m, x, PIT + .6, z, 1.1); m.material.opacity = (go < 1 ? .14 : .2 + .08 * h) * (.8 + .2 * pulse);
        const c = FMA[(i + (on ? Math.floor(b / 8) : 0)) % 3]; m.material.color.lerp(col.setHex(c), .08); C[i].lerp(col.setHex(c), .08); });
      followers.forEach((o, i) => { const q = o.to.g.position; aimAt(o.b, q.x, q.y + .8, q.z, .32); o.g.material.opacity = go < 1 ? .35 : .75; o.g.scale.setScalar(2.2 + .4 * pulse * k); });
      const beamOn = !calm && (wild || (on && h > .45)); lasers.forEach((m, i) => { m.visible = beamOn; if(beamOn){ const side = i < 4 ? 1 : -1, a = side * (.25 + (i % 4) * .2 + .22 * Math.sin(b * Math.PI / 8 + i)); v.set(Math.sin(a), .12 + .05 * Math.sin(b * Math.PI / 4 + i), -Math.cos(a)).normalize(); m.quaternion.setFromUnitVectors(UPV, v); m.material.opacity = .3; } });
      pools.forEach((q, i) => { q.material.opacity = go < 1 ? .3 : .42 + .2 * pulse * k; q.material.color.lerp(col.setHex(FMA[(i + (on ? Math.floor(b / 4) : 0)) % 3]), .1); }); edge.material.color.lerp(col.setHex(FMA[(on ? Math.floor(b / 4) : 0) % 3]), .1);
      lip.forEach((m, i) => { m.material.color.setHex((Math.floor(on ? b : 0) + i) % 2 ? 0xffe9a8 : 0xb07a20); });
      // small camera flashes, here and there
      if(!calm && (on || wild) && now > nextFlash){ const f = flashes.find(f => now - f.at > .3), a = heads[Math.floor(Math.random() * heads.length)]; if(f && Math.abs(a[0]) < -a[2] * .9){ f.at = now; f.q.position.set(a[0], a[1] + .05, a[2] + .05); f.q.renderOrder = a[2] + .02; f.size = .5 + .05 * -a[2]; } nextFlash = now + (wild ? .16 : .55 - .25 * h) * (.5 + Math.random()); }
      flashes.forEach(f => { const a = now - f.at, o = a < .03 ? a / .03 : Math.max(0, 1 - (a - .03) / .16); f.q.visible = o > 0; f.q.material.opacity = o; if(o) f.q.scale.setScalar(f.size * (.7 + .3 * o)); });
      const scale = innerHeight * .62 * .62 / .55 * Math.min(2, devicePixelRatio || 1); [stars, phones, confetti].forEach(m => { m.material.uniforms.uScale.value = scale; m.material.uniforms.uB.value = b * k; m.material.uniforms.uTime.value = now; }); phones.material.uniforms.uOn.value = go < 1 ? .5 : 1;
      confetti.visible = wild && !calm; if(wild) confetti.material.uniforms.uTime.value = clap;
    } };
}
window.DrumStage = { Fig, make, surfAt: [PIT + 2 * .078, -6.15 - 2 * .74 - 4 * .012] };
})();
