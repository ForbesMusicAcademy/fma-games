/* The kit from the drummer's own seat, drawn like the games: flat colour and ink lines (three.js, lib/three.min.js).
   Dave picked this look on 23 Dec 2026. The arms and shoe take the player's own character colours.
     const k = DrumKit3D.make({ skin, top, shoe }); k.size(w, h); renderer.render(k.scene, k.cam)
     k.update(poseR, poseL, kickBack, glow, you, hat)   hat = how far open the hi-hat is, 0 to 1. poses from drum-motion.js. glow[drum] = { v how hard, age seconds } lights a drum the
                                                   sticks have hit; you[drum] = { ok, age } is the ring for a drum the player has hit
     k.pick(x, y)                                  which drum is at this point (each from -1 to 1), or null */
(function(){
"use strict";
const T = THREE, { KIT, STICK, V } = Motion, v3 = a => new T.Vector3(a[0], a[1], a[2]), UP = new T.Vector3(0, 1, 0), INK = 0x2b2626, HOT = 0xfead00;
function make(look){
  const S = new T.Scene(), parts = {};
  const grad = new T.DataTexture(new Uint8Array([150,150,150,255, 215,215,215,255, 255,255,255,255]), 3, 1); grad.minFilter = grad.magFilter = T.NearestFilter; grad.needsUpdate = true;
  const mat = c => new T.MeshToonMaterial({ color: c, gradientMap: grad });
  // the ink line: the same shape again, a touch bigger, seen from the inside
  const ink = new T.ShaderMaterial({ side: T.BackSide, uniforms: { c: { value: new T.Color(INK) } },
    vertexShader: "void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*.0042*(.35+.65*-p.z);gl_Position=projectionMatrix*p;}",
    fragmentShader: "uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}" });
  const add = (p, g, m, o = {}) => { const q = new T.Mesh(g, m); if(o.pos) q.position.set(...o.pos); if(o.rot) q.rotation.set(...o.rot); p.add(q); if(!o.flat) q.add(new T.Mesh(g, ink)); return q; };
  const metal = mat(0xdfe6ea), black = mat(0x2f2a2a), white = mat(0xffffff), wood = mat(0xf0c078), skin = mat(look.skin || "#e5ab7f"), sleeve = mat(look.top || "#cd499d"), shoeM = mat(look.shoe || "#cd499d");
  const rod = (p, a, b, r, m) => { const d = V.sub(b, a), q = add(p, new T.CylinderGeometry(r, r, V.len(d), 10), m, { pos: V.mix(a, b, .5) }); q.quaternion.setFromUnitVectors(UP, v3(V.norm(d))); return q; };
  const cap = (p, a, b, r, m) => { const d = V.sub(b, a), q = add(p, new T.CapsuleGeometry(r, V.len(d), 6, 12), m, { pos: V.mix(a, b, .5) }); q.quaternion.setFromUnitVectors(UP, v3(V.norm(d))); return q; };
  const flat = c => new T.MeshBasicMaterial({ color: c });

  /* ---------- drums and cymbals ---------- */
  for(const id of ["k", "sn", "hi", "mi", "fl", "hh", "cr", "rd"]){
    const k = KIT[id], g = new T.Group(), p = parts[id] = { g, k }; S.add(g); g.position.set(...k.c); g.rotation.x = id === "k" ? Math.PI / 2 : k.tilt;

    if(k.cym){
      const pts = [], N = 22; for(let i = 0; i <= N; i++){ const r = k.r * i / N, bell = k.r * .2; pts.push(new T.Vector2(r, r < bell ? .03 * Math.sqrt(Math.max(0, 1 - (r / bell) ** 2)) + .018 : .018 * (1 - (r - bell) / (k.r - bell)))); }
      for(let i = N; i >= 0; i--) pts.push(new T.Vector2(pts[i].x, pts[i].y - .0035));
      const m = mat(0xffc531); m.side = T.DoubleSide; p.head = add(g, new T.LatheGeometry(pts, 72), m);
      for(const q of [.45, .66, .85]) add(g, new T.TorusGeometry(k.r * q, .0013, 4, 64), flat(0xb07a00), { pos: [0, .018 * (1 - (q - .2) / .8) + .001, 0], rot: [Math.PI / 2, 0, 0], flat: 1 });
      add(g, new T.CylinderGeometry(.011, .011, .03, 12), black, { pos: [0, .058, 0] });
      if(id === "hh"){ // a pair on one straight stand: the bottom one stays put, the top one rides up on the rod
        const u = add(S, new T.LatheGeometry(pts, 72), m, { pos: [k.c[0], k.c[1] - .004, k.c[2]] }); u.rotation.x = Math.PI + k.tilt; const [x, y, z] = k.c;
        rod(S, [x, .1, z], [x, y - .03, z], .012, metal); rod(S, [x, y, z], [x, y + .15, z], .005, metal);
        for(let i = 0; i < 3; i++){ const a = i * 2.09 + 1; rod(S, [x, .24, z], [x + Math.sin(a) * .22, .01, z + Math.cos(a) * .22], .007, metal); } }
      else { const b = [k.c[0] * 1.16, 0, k.c[2] - .24], mid = [b[0], k.c[1] - .2, b[2]]; rod(S, b, mid, .011, metal); rod(S, mid, [k.c[0], k.c[1] - .005, k.c[2]], .008, metal);
      for(let i = 0; i < 3; i++){ const a = i * 2.1 + .5; rod(S, [b[0], .22, b[2]], [b[0] + Math.sin(a) * .24, .01, b[2] + Math.cos(a) * .24], .008, metal); } }
      p.hot = new T.Color(0xffffff);
    } else {
      // y points out of the head you hit; for the kick that head faces the drummer
      const d = k.depth, y0 = id === "k" ? 0 : -d / 2, hy = id === "k" ? d / 2 : 0;
      p.shell = add(g, new T.CylinderGeometry(k.r, k.r, d, 64, 1, true), mat(id === "sn" ? 0xffffff : 0x8ecae6), { pos: [0, y0, 0] }); p.shellBase = p.shell.material.color.clone();
      p.head = add(g, new T.CylinderGeometry(k.r - .004, k.r - .004, .004, 64), mat(0xfbf7ef), { pos: [0, hy, 0], flat: 1 }); p.hot = new T.Color(HOT);
      for(const y of [hy + (id === "k" ? 0 : .007), hy - d]) add(g, new T.TorusGeometry(k.r + .004, id === "k" ? .013 : .0065, 10, 72), id === "k" ? black : metal, { pos: [0, y, 0], rot: [Math.PI / 2, 0, 0] });
      const n = id === "hi" || id === "mi" ? 6 : 8; for(let i = 0; i < n; i++){ const a = (i + .5) / n * Math.PI * 2, r = k.r + .013; add(g, new T.CylinderGeometry(.004, .004, d * .96, 6), metal, { pos: [Math.cos(a) * r, y0, Math.sin(a) * r], flat: 1 }); add(g, new T.BoxGeometry(.016, Math.min(.05, d * .35), .016), metal, { pos: [Math.cos(a) * (r - .006), y0, Math.sin(a) * (r - .006)], rot: [0, -a, 0] }); }
      const [x, y, z] = k.c;
      if(id === "fl") for(let i = 0; i < 3; i++){ const a = i * 2.09 + .6; rod(S, [x + Math.cos(a) * (k.r + .02), y - .12, z + Math.sin(a) * (k.r + .02)], [x + Math.cos(a) * (k.r + .03), .01, z + Math.sin(a) * (k.r + .03)], .007, metal); }
      if(id === "sn"){ rod(S, [x, y - .17, z], [x, .12, z], .012, metal); for(let i = 0; i < 3; i++){ const a = i * 2.09 + .3; rod(S, [x, .2, z], [x + Math.sin(a) * .2, .01, z + Math.cos(a) * .2], .007, metal); } }
      if(id === "hi" || id === "mi") rod(S, [x, y - .12, z - .05], [KIT.k.c[0] + (id === "hi" ? -.05 : .05), .55, KIT.k.c[2]], .011, metal);
    }
    p.base = p.head.material.color.clone();
    p.ring = add(g, new T.RingGeometry(.93, 1, 72), new T.MeshBasicMaterial({ transparent: true, side: T.DoubleSide, depthTest: false }), { pos: [0, id === "k" ? k.depth / 2 + .01 : .02, 0], rot: [-Math.PI / 2, 0, 0], flat: 1 }); p.ring.renderOrder = 5; p.ring.visible = false;
    p.head.userData.drum = id; if(p.shell) p.shell.userData.drum = id;
  }

  /* ---------- pedal and foot ---------- */
  const px = KIT.k.c[0] + .03, headZ = KIT.k.c[2] + KIT.k.depth / 2, beater = new T.Group();
  beater.position.set(px, .07, headZ + .085); S.add(beater);
  rod(beater, [0, 0, 0], [0, .2, 0], .005, metal); add(beater, new T.SphereGeometry(.026, 20, 14), white, { pos: [0, .21, 0] });
  // a pedal with a shoe on it: x and z of the heel, out = which way the leg leans
  const pedal = (x, z, out) => { const board = new T.Group(), shoe = new T.Group(); board.position.set(x, .03, z); S.add(board); board.add(shoe); shoe.rotation.x = .03;
    add(board, new T.BoxGeometry(.085, .012, .27), metal, { pos: [0, .006, -.135] });
    const s = new T.Shape(); s.moveTo(-.036, 0); s.bezierCurveTo(-.048, .09, -.052, .17, -.044, .215); s.bezierCurveTo(-.03, .262, .03, .262, .044, .215); s.bezierCurveTo(.052, .17, .042, .09, .036, 0); s.bezierCurveTo(.03, -.035, -.03, -.035, -.036, 0);
    const g = new T.ExtrudeGeometry(s, { depth: .028, bevelEnabled: true, bevelSize: .007, bevelThickness: .012, bevelSegments: 4, curveSegments: 20 }); g.rotateX(-Math.PI / 2); add(shoe, g, shoeM, { pos: [0, .034, .02] });
    add(shoe, new T.BoxGeometry(.092, .012, .262), white, { pos: [0, .018, -.085] }); for(let i = 0; i < 3; i++) add(shoe, new T.BoxGeometry(.045, .004, .008), white, { pos: [0, .078, -.075 - i * .026], flat: 1 });
    rod(shoe, [0, .05, .005], [.05 * out, .5, .12], .052, mat(0x3f3737)); return board; };
  const board = pedal(px, headZ + .36, 1), hatBoard = pedal(KIT.hh.c[0] + .03, KIT.hh.c[2] + .30, 1); hatBoard.rotation.y = .12;

  /* ---------- sticks, hands and arms ---------- */
  const stickGeo = (() => { const L = STICK, r = .0074, P = [[0, 0], [.0045, .0004], [r, .004], [r, L * .7], [.0062, L * .8], [.0043, L * .92], [.0032, L * .958], [.0036, L * .963], [.0054, L * .975], [.0052, L * .985], [.0032, L * .996], [0, L]]; return new T.LatheGeometry(P.map(p => new T.Vector2(p[0] * 1.3, p[1])), 16); })();
  const hands = {};
  for(const h of ["R", "L"]){
    const o = hands[h] = { sh: [h === "R" ? .62 : -.62, .72, .5] }, x = h === "R" ? 1 : -1, H = o.hand = new T.Group();      // sh: arms come in from the bottom corners of the picture
    o.stick = new T.Group(); add(o.stick, stickGeo, wood); S.add(o.stick, H);
    // a matched-grip hand: x to the drummer's right, y the back of the hand, z towards the wrist; the stick runs through the origin
    add(H, new T.SphereGeometry(1, 22, 16), skin, { pos: [0, .020, .046] }).scale.set(.040, .0195, .050);
    [.0098, .0100, .0096, .0085].forEach((r, i) => { const z = .002 + i * .0185, a = [-.004 * x, .026, z], b = [-x * .03, .017, z - .006], c = [-x * .0295, -.006, z - .006], d = [-x * .006, -.0185, z - .002]; cap(H, a, b, r, skin); cap(H, b, c, r * .95, skin); cap(H, c, d, r * .88, skin); });
    cap(H, [x * .03, .016, .052], [x * .024, .008, .02], .012, skin); cap(H, [x * .024, .008, .02], [x * .015, .004, -.012], .0104, skin);          // the thumb, along the side of the stick
    o.fore = add(S, new T.CylinderGeometry(.026, .041, 1, 20), skin); o.cuff = add(S, new T.CylinderGeometry(.049, .054, 1, 20), sleeve); o.wr = add(S, new T.SphereGeometry(.0262, 18, 14), skin);
    o.elb = add(S, new T.SphereGeometry(.0456, 18, 14), sleeve); o.up = add(S, new T.CylinderGeometry(.053, .066, 1, 20), sleeve);
  }
  const bone = (m, a, b) => { const d = V.sub(b, a), L = V.len(d); m.position.copy(v3(V.mix(a, b, .5))); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(UP, v3(V.mul(d, 1 / L))); };
  function setHand(o, q){
    const dir = v3(q.dir), rev = q.cross;                           // for a cross-stick the stick is turned around: the butt end taps the rim
    o.stick.position.copy(v3(rev ? V.add(q.grip, V.mul(q.dir, q.fwd)) : q.butt)); o.stick.quaternion.setFromUnitVectors(UP, rev ? dir.clone().negate() : dir);
    const z = v3(V.sub(q.wrist, q.grip)); z.y -= .018; z.normalize().lerp(dir.clone().negate(), rev ? .15 : .45).normalize();
    const y = new T.Vector3(0, 1, 0).addScaledVector(z, -z.y).normalize(), x = new T.Vector3().crossVectors(y, z);
    o.hand.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)); o.hand.position.copy(v3(q.grip)); if(rev) o.hand.position.y += .004;
    const wr = v3(q.grip).addScaledVector(z, .088).addScaledVector(y, .018), w = wr.toArray(), e = q.elbow; o.wr.position.copy(wr);
    bone(o.fore, e, w); bone(o.cuff, e, V.mix(e, w, .45)); o.elb.position.copy(v3(e)); bone(o.up, o.sh, e);
  }

  /* ---------- light, rug and the view ---------- */
  S.add(new T.HemisphereLight(0xffffff, 0xe8dcc6, 1.5)); const sun = new T.DirectionalLight(0xffffff, 2.1); sun.position.set(-1.2, 3, 1.4); S.add(sun);
  const disc = (g, c, y) => { const m = new T.Mesh(g, flat(c)); m.rotation.x = -Math.PI / 2; m.position.set(.05, y, -.62); S.add(m); }; disc(new T.CircleGeometry(1.35, 64), 0xf3d9e8, -.004); disc(new T.RingGeometry(1.22, 1.26, 72), 0xffffff, -.002);
  let gig = false; const cam = new T.PerspectiveCamera(58, 1, .05, 40), ray = new T.Raycaster(), GOOD = new T.Color(0x3e7d4c), PLAIN = new T.Color(0x3f3737);
  return { scene: S, cam,
    gig(on){ gig = on; for(const h in hands) hands[h].sh = [h === "R" ? .62 : -.62, .72, on ? .95 : .5]; },      // at a gig the view lifts to take in the band and the crowd: call size() after
    size(w, h){ cam.aspect = w / h; cam.fov = 2 * Math.atan(Math.tan(29 * Math.PI / 180) * Math.max(1, 1.52 / cam.aspect)) * 180 / Math.PI; if(gig){ cam.position.set(.03, 1.62, .62); cam.lookAt(.05, .97, -1.0); } else { cam.position.set(.03, 1.52, .20); cam.lookAt(.05, .70, -.64); } cam.updateProjectionMatrix(); },
    pick(x, y){ ray.setFromCamera(new T.Vector2(x, y), cam); const hit = ray.intersectObjects(Object.values(parts).flatMap(p => p.shell ? [p.head, p.shell] : [p.head]), false)[0]; return hit ? hit.object.userData.drum : null; },
    update(R, L, back, glow, you, hat){
      setHand(hands.R, R); setHand(hands.L, L); board.rotation.x = .10 + back * .20; beater.rotation.x = .12 + back * .75; hatBoard.rotation.x = .06 + (hat || 0) * .16; parts.hh.g.position.y = KIT.hh.c[1] + .004 + (hat || 0) * .024;
      for(const id in parts){
        const p = parts[id], g = glow[id] || { v: 0, age: 9 }, e = Math.min(1, g.v * Math.exp(-g.age / (p.k.cym ? .3 : .17)) * 1.2);
        p.head.material.color.copy(p.base).lerp(p.hot, e); if(id === "k") p.shell.material.color.copy(p.shellBase).lerp(p.hot, e);
        if(p.k.cym){ const w = (id === "cr" ? .26 : id === "hh" ? .05 * (hat || 0) : .045) * g.v * Math.exp(-g.age * 2.2) * Math.sin(g.age * 13); p.g.rotation.x = p.k.tilt + w; p.g.rotation.z = w * .5 * (id === "cr" ? -1 : 1); }
        const y = you[id], a = y ? y.age / .32 : 1; p.ring.visible = a < 1; if(a < 1){ const r = p.k.r * (1.0 + a * .32); p.ring.scale.set(r, r, 1); p.ring.material.color.copy(y.ok ? GOOD : PLAIN); p.ring.material.opacity = (1 - a) * (y.ok ? 1 : .45); }
      }
    } };
}
window.DrumKit3D = { make };
})();
