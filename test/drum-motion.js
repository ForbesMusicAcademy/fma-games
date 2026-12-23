/* How a drummer's sticks move (Drum Along, 23 Dec 2026). Pure maths, no drawing: give it the hits, ask it for a pose at any moment.
   Sources: Percussive Arts Society (the four strokes), Kansas State drumline handbook (stick heights), Bill Bachman in Modern
   Drummer (Moeller), Dahl's motion-capture studies (preparation height goes with loudness; taps land at about 2 m/s, loud notes 4 to 7).

   - The stick turns about the fulcrum (thumb and first finger), about a third of the way up from the butt.
   - It falls faster and faster (h = H(1-u^2)) and rebounds fast then slows, because the drum does half the work.
   - Louder means higher first, not harder: every hit has its own preparation height.
   - What the stick does AFTER a hit depends on the NEXT note: full, down, tap or up stroke.
   - The wrist leads and the tip follows a few hundredths of a second later (the whip).
   - Small fast notes come from the fingers, big ones bring in the wrist and forearm (the "arm" share). */
(function(){
const V = { add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
  len:a=>Math.hypot(a[0],a[1],a[2]), norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];}, mix:(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),
  dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]] };
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), smooth=u=>{u=clamp(u,0,1);return u*u*(3-2*u);}, mix=(a,b,k)=>a+(b-a)*k;
// The kit, in metres. The drummer sits at 0,0 facing -z; x is the drummer's right. tilt = lean towards the drummer.
const KIT = {
  sn:{ c:[-.13,.64,-.44], r:.178, depth:.14, tilt:.05 },
  hi:{ c:[-.13,.88,-.80], r:.135, depth:.19, tilt:.36 },
  mi:{ c:[.21,.88,-.80],  r:.155, depth:.21, tilt:.36 },
  fl:{ c:[.47,.62,-.40],  r:.205, depth:.38, tilt:.06 },
  hh:{ c:[-.50,.86,-.50], r:.178, tilt:.04, cym:1 },
  cr:{ c:[-.44,1.10,-.83], r:.205, tilt:.30, cym:1 },
  rd:{ c:[.62,.98,-.76],  r:.255, tilt:.30, cym:1 },
  k:{ c:[.05,.285,-.90],  r:.28, depth:.44 },
};
const STICK = .406, BACK = .125, FWD = STICK - BACK;          // a 5A stick, held a third of the way up
const SHOULDER = { R:[.20,1.17,.10], L:[-.20,1.17,.10] };
const top = (d, x, z) => { const k = KIT[d], s = Math.sin(k.tilt), c = Math.cos(k.tilt); return [k.c[0]+x, k.c[1] - z*s, k.c[2] + z*c]; };   // z>0 = towards the drummer
// where and how each hand meets each drum: contact point, which part of the stick touches, and the angle at contact
function aim(e){
  const hand = e.hand, side = hand === "R" ? 1 : -1, d = e.dr; let p, reach = FWD - .004, pitch = -.13, cross = 0;
  if(d === "sn"){ p = top("sn", side*.022, .01);
    if(e.tech === "rim"){ p = top("sn", side*.01, -.005); pitch = -.035; }      // flat enough to catch rim and head together
    if(e.tech === "cross") cross = 1; }
  else if(d === "hh"){ const open = e.tech === "open"; p = open ? top("hh", .115, .115) : top("hh", .075, .085);     // closed: the tip on top. open: the shoulder on the edge
    p[1] += open ? .026 : .014; if(open) reach = FWD - .07; pitch = -.10; }
  else if(d === "cr"){ p = top("cr", .07, KIT.cr.r*.90); p[1] += .008; reach = FWD - .075; pitch = -.10; }   // shoulder of the stick on the edge
  else if(d === "rd"){ const bell = e.tech === "bell"; p = bell ? top("rd", -.01, .045) : top("rd", -.06, .135);
    p[1] += bell ? .03 : .014; if(bell) reach = FWD - .055; pitch = -.10; }                                  // tip on the bow, shoulder on the bell
  else p = top(d, side*.02, .015);
  // the stick points from the hand to the drum: roughly along the line from the shoulder, turned in so the two sticks make a V
  const s = SHOULDER[hand]; let a = Math.atan2(p[0]-s[0]*1.55, -(p[2]-s[2]));
  a = clamp(a - side*.24, -1.15, 1.15);
  if(d === "sn") a = -side*.58;
  if(d === "hh") a = hand === "R" ? -.98 : -.10;                 // the right hand crosses over the left
  if(cross) return { p:[KIT.sn.c[0]-.055, KIT.sn.c[1]+.010, KIT.sn.c[2]+.035], a:1.18, reach:.225, pitch:.045, cross:1 };
  return { p, a, reach, pitch, cross:0 };
}
const ARM = e => e.tech==="double2" ? .03 : e.grace||e.tech==="ghost" ? .10 : e.tech==="moeller" ? .50 : e.h > .3 ? .38 : e.h > .15 ? .28 : .14;
const REST = .07;
class Hand {
  constructor(hits, len, hand){
    this.hand = hand; this.len = len;
    const own = hits.filter(e => e.hand === hand);
    this.hits = []; for(let k=-2;k<=2;k++) own.forEach(e => this.hits.push(Object.assign({}, e, { t:e.t + k*len, aim:aim(e), arm:ARM(e) })));
    this.hits.sort((a,b)=>a.t-b.t); this.n = own.length;
  }
  find(t){ let lo=0, hi=this.hits.length-1; while(hi-lo>1){ const m=(lo+hi)>>1; this.hits[m].t<=t ? lo=m : hi=m; } return lo; }
  // height of the contact point above the drum
  h(t){
    const i=this.find(t), a=this.hits[i], b=this.hits[i+1]; if(!b) return REST;
    const T=b.t-a.t, u=t-a.t, buzz = a.tech==="buzz" ? Math.min(T*.62,.36) : 0;
    if(u < buzz){ const k=u/buzz; return .013*Math.abs(Math.sin(Math.PI*u*19))*(1-k*.7); }       // multiple bounce, dying away
    const T2=T-buzz, w=u-buzz;
    let Td = Math.min(.44*T2, .065+.2*b.h), Hp = Math.min(b.h, 3.6*Td);                          // no faster than a real arm (about 7 m/s)
    let Tu = Math.min(.44*T2, .07+.22*Math.min(a.h,b.h));
    // full stroke comes all the way back; a down stroke is stopped low; a tap stays low; an up stroke lifts late
    let Ho = b.h >= a.h*.75 && a.h > .15 ? Math.min(a.h,Hp)*.94 : Math.min(a.h, b.h)*.8+.008;
    if(buzz) Ho = .02;
    Ho = Math.min(Ho, 3.0*Tu);
    if(w < Tu){ const k=1-w/Tu; return Ho*(1-k*k); }
    const left = T2 - w;
    if(left < Td){ const k=1-left/Td; return Hp*(1-k*k); }
    const mid = T2-Tu-Td, m = w-Tu;
    if(mid > .5){ const lift=.30, fall=Math.min(.3, mid-lift);                                    // a long wait: settle, then prepare again
      if(m < fall) return mix(Ho, REST, smooth(m/fall));
      if(m > mid-lift) return mix(REST, Hp, smooth((m-mid+lift)/lift));
      return REST; }
    return mix(Ho, Hp, smooth(m/Math.max(mid,1e-4)));
  }
  pose(t){
    t = ((t % this.len)+this.len)%this.len;
    if(!this.n) return this.finish({ p:[this.hand==="R"?.02:-.26,.70,-.42], a:this.hand==="R"?-.55:.55, reach:FWD, pitch:-.1, cross:0 }, .05, .05, .2, t);
    const i=this.find(t), a=this.hits[i], b=this.hits[i+1], T=b.t-a.t, u=t-a.t;
    const from=Math.min(.05,.2*T) + (a.tech==="buzz"?Math.min(T*.62,.36):0), to=T-Math.min(.05,.16*T);
    // leave straight after the rebound; with a long wait, go when it's time and don't float for the whole gap
    const start=Math.max(from, to-.42), k=smooth((u-start)/Math.max(to-start,1e-4));
    const A=a.aim,B=b.aim, far=V.len(V.sub(A.p,B.p));
    const q={ p:V.mix(A.p,B.p,k), a:mix(A.a,B.a,k), reach:mix(A.reach,B.reach,k), pitch:mix(A.pitch,B.pitch,k), cross: A.cross&&B.cross?1:0 };
    if(a.dr==="cr" && u<.5){ const w=Math.sin(Math.min(1,u/.16)*Math.PI*.5)*(1-smooth(u/.5)); q.p=V.add(q.p,[.07*w,-.03*w*(u<.2?1:.5),.02*w]); }   // glancing blow, carried through
    const hop=Math.sin(Math.PI*k)*Math.min(.09,far*.2), lead=Math.min(b.tech==="moeller"||a.tech==="moeller"?.055:.03,.16*T);
    return this.finish(q, this.h(t)+hop, this.h(t+lead)+hop, mix(a.arm,b.arm,smooth(u/T)), t);
  }
  finish(q, h, hWrist, arm, t){
    const dirH=[Math.sin(q.a),0,-Math.cos(q.a)];
    if(q.cross){ // the hand rests on the head and the stick hinges on it; the other end taps the rim
      const pit=q.pitch+Math.asin(clamp(h/q.reach,-1,1)), d=[dirH[0]*Math.cos(pit),Math.sin(pit),dirH[2]*Math.cos(pit)];
      return this.body({ grip:q.p, dir:d, back:.135, fwd:STICK-.135, cross:1, h, contact:V.add(q.p,V.mul(d,q.reach)), a:q.a });
    }
    const g0=V.sub(q.p, V.mul([dirH[0]*Math.cos(q.pitch),Math.sin(q.pitch),dirH[2]*Math.cos(q.pitch)], q.reach));
    const grip=[g0[0],g0[1]+arm*hWrist,g0[2]+arm*hWrist*.12];
    const pit=Math.asin(clamp((q.p[1]+h-grip[1])/q.reach,-.75,.985)), d=[dirH[0]*Math.cos(pit),Math.sin(pit),dirH[2]*Math.cos(pit)];
    return this.body({ grip, dir:d, back:BACK, fwd:FWD, cross:0, h, contact:V.add(grip,V.mul(d,q.reach)), a:q.a });
  }
  // wrist, elbow and shoulder: two bones, elbow hanging out and down
  body(o){
    let S=SHOULDER[this.hand]; const side=this.hand==="R"?1:-1;
    const el0=[S[0]+side*.12,.88,.10], to=V.norm(V.sub(el0,o.grip));
    const back=V.norm(o.cross ? to : V.add(V.mul(to,.75), V.mul(o.dir,-.45)));
    const w=V.add(o.grip, V.add(V.mul(back,.085),[0,.018,0]));
    const l1=.30,l2=.265; let v=V.sub(w,S), D=V.len(v); v=V.norm(v); const max=l1+l2-.006;
    if(D>max){ S=V.sub(w,V.mul(v,max)); D=max; }                 // out of reach: lean in from the shoulder, as a drummer does
    const x=(l1*l1-l2*l2+D*D)/(2*D), y=Math.sqrt(Math.max(0,l1*l1-x*x)); let pole=[side*.75,-1,.35];
    pole=V.norm(V.sub(pole,V.mul(v,V.dot(pole,v))));
    o.wrist=w; o.elbow=V.add(S,V.add(V.mul(v,x),V.mul(pole,y))); o.shoulder=S;
    o.tip=V.add(o.grip,V.mul(o.dir,o.fwd)); o.butt=V.sub(o.grip,V.mul(o.dir,o.back)); return o;
  }
}
// the kick: heel down, the ankle does the work. 0 = beater on the head, 1 = beater right back
class Foot {
  constructor(hits,len){ this.len=len; this.hits=[]; const own=hits.filter(e=>e.hand==="F"); for(let k=-2;k<=2;k++) own.forEach(e=>this.hits.push(e.t+k*len)); this.hits.sort((a,b)=>a-b); }
  back(t){ t=((t%this.len)+this.len)%this.len; let a=-9,b=99; for(const x of this.hits){ if(x<=t) a=x; else { b=x; break; } }
    const T=b-a,u=t-a,left=b-t,Td=Math.min(.11,.45*T),Tu=Math.min(.13,.45*T);
    if(u<Tu){ const k=1-u/Tu; return .55*(1-k*k); } if(left<Td){ const k=1-left/Td; return .95*(1-k*k); }
    const pre=Math.min(.16,T-Tu-Td); return left<Td+pre ? mix(.55,.95,smooth(1-(left-Td)/pre)) : .55; }
}
// the left foot on the hi-hat: 0 = held shut, 1 = open. It lifts just before an open note and shuts exactly on time
class HatFoot {
  constructor(hits,len){ this.len=len; this.o=hits.filter(e=>e.close); }
  open(t){ t=((t%this.len)+this.len)%this.len; let v=0; for(const e of this.o){ if(t<e.t-.12||t>e.close) continue; v=Math.max(v, Math.min(smooth((t-e.t+.12)/.10), 1-Math.pow(clamp(1-(e.close-t)/.07,0,1),2))); } return v; }
}
const api={ KIT, STICK, BACK, FWD, Hand, Foot, HatFoot, V, clamp, smooth, mix, aim };
(typeof window!=="undefined"?window:globalThis).Motion=api;
})();
