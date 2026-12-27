/* Drum notation on a canvas: five-line staff, hands stems up, feet stems down, scrolling right to left past a play line.
   Glyphs are Bravura (lib/font), the standard music engraving font. Positions are the usual drum kit ones (Percussive Arts Society).
   load() takes a piece from DrumAlong.compile(). A note the player has hit has note.g and note.pop; one that isn't being marked has note.off. */
(function(){
const G = { clef:"\uE069", head:"\uE0A4", x:"\uE0A9", slash:"\uE0CF", dia:"\uE0DB", pl:"\uE0F5", pr:"\uE0F6", r4:"\uE4E5", r8:"\uE4E6", r16:"\uE4E7", fl8u:"\uE240", fl8d:"\uE241", fl16u:"\uE242", fl16d:"\uE243", acc:"\uE4A0", buzz:"\uE22A", dot:"\uE1E7", four:"\uE084" };
// staff position in half spaces from the top line, down: ride on the top line, hi-hat in the space above it, crash on a ledger line above that
const POS = { cr:-2, hh:-1, rd:0, hi:1, mi:2, sn:3, fl:5, k:7 };
const NAME = { flam:"Flam", drag:"Drag", rim:"Rimshot", cross:"Cross-stick", ghost:"Ghost notes", bell:"Ride bell", buzz:"Buzz", moeller:"Moeller", open:"Open hi-hat" };
// group each voice by beat into notes and rests
function voice(c, foot){
  const T=c.TICKS, out=[], by=new Map();
  c.notes.filter(n=>(n.hand==="F")===foot).forEach(n=>{ by.has(n.tick)||by.set(n.tick,[]); by.get(n.tick).push(n); });
  const has=(b,f)=>c.notes.some(n=>(n.hand==="F")===f&&n.bar===b), barHas=b=>has(b,foot)||(!foot&&!has(b,true));   // a part that sits out a whole bar isn't cluttered with rests
  for(let b=0;b<c.beats;b++){
    const ons=[...by.keys()].filter(k=>k>=b*T&&k<(b+1)*T).sort((x,y)=>x-y), trip=ons.some(k=>k%3), beat={ b, trip, items:[], rests:[] };
    const rest=(tick,len)=>{ if(trip){ beat.rests.push({tick,g:G.r8}); return; } if(len>=12) beat.rests.push({tick,g:G.r4}); else { if(len%6) { beat.rests.push({tick,g:G.r16}); tick+=3; len-=3; } if(len) beat.rests.push({tick,g:G.r8}); } };
    if(!ons.length){ if(barHas(b>>2)) rest(b*T,T); }
    else { if(ons[0]>b*T) rest(b*T,ons[0]-b*T);
      ons.forEach((k,i)=>beat.items.push({ tick:k, len:(ons[i+1]??(b+1)*T)-k, notes:by.get(k).slice().sort((p,q)=>POS[p.dr]-POS[q.dr]) })); }
    out.push(beat);
  }
  return out;
}
function labels(c){
  const L=[]; c.bars.forEach((bar,bi)=>{ const seen={}; for(const k in bar.say||{}) L.push({ tick:(bi*4+ +k)*c.TICKS, s:bar.say[k] });
    c.notes.filter(n=>n.bar===bi).forEach(n=>{ const s=NAME[n.tech]||(n.dr==="cr"?"Crash":""); if(s&&!seen[s]){ seen[s]=1; L.push({tick:n.tick,s}); } }); });
  L.sort((a,b)=>a.tick-b.tick); return L.filter((s,i)=>{ const p=L[i-1]; if(p&&!p.gone&&s.tick-p.tick<14){ p.s+=' + '+s.s.toLowerCase(); s.gone=1; } return !s.gone; });   // two names close together share one label
}
class Staff {
  constructor(canvas){ this.cv=canvas; this.x=canvas.getContext("2d"); }
  load(c){ this.c=c; c.dense=Math.max(...c.bars.map((b,i)=>c.notes.filter(q=>q.bar===i).length))/4; this.at=new Map(); c.notes.forEach(n=>{ this.at.has(n.tick)||this.at.set(n.tick,[]); this.at.get(n.tick).push(n); }); this.up=voice(c,false); this.dn=voice(c,true); this.lab=labels(c); }
  size(w,h){ const d=Math.min(2,devicePixelRatio||1); if(this.w!==w||this.h!==h||this.d!==d){ this.w=w; this.h=h; this.d=d; this.cv.width=w*d; this.cv.height=h*d; } }
  /* t = seconds into the piece (below 0 in the count-in). o: ink, faint, line, play, band, label, good, early, late, and bg / bg0 (the
     background, and the same colour clear). o.still draws the opening as a picture: no play line, no clef */
  draw(t, o){
    const {x,c,w,h}=this, sp=o.still?h/12.5:Math.min(h/16, w/(w<600?29:24)), beatW=sp*Math.max(9.2, 5.6+c.dense*1.1), px=beatW/c.TICKS, top=o.still?h*.5-sp*1.2:h*.5-sp*1.4, play=o.still?sp*1.8:Math.max(sp*8, w*.24);
    x.setTransform(this.d,0,0,this.d,0,0); x.clearRect(0,0,w,h);
    const fs=sp*4, f=`${fs}px Bravura`, now=t/c.spb*c.TICKS;
    const Y=p=>top+p*sp/2, gl=(g,X,y,s=1,al="left")=>{ x.font=s===1?f:`${fs*s}px Bravura`; x.textAlign=al; x.fillText(g,X,y); };
    const text=(s,X,y,z,wt=800,al="center")=>{ x.font=`${wt} ${z}px Nunito, system-ui, sans-serif`; x.textAlign=al; x.fillText(s,X,y); };
    x.textBaseline="alphabetic";
    // staff
    x.strokeStyle=o.line; x.lineWidth=Math.max(1,sp*.11); x.beginPath(); for(let i=0;i<5;i++){ x.moveTo(0,top+i*sp); x.lineTo(w,top+i*sp); } x.stroke();
    const X=k=>play+(k-now)*px, hw=sp*.59;
    // play line
    if(!o.still){ x.fillStyle=o.band; x.beginPath(); x.roundRect(play-sp*1.05,top-sp*4.6,sp*2.1,sp*13,sp*.7); x.fill();
    x.strokeStyle=o.play; x.lineWidth=Math.max(2,sp*.22); x.beginPath(); x.moveTo(play,top-sp*4.3); x.lineTo(play,top+sp*7.7); x.stroke(); }
    {
      const vis=k=>{ const q=X(k); return q>-beatW*1.2&&q<w+beatW*1.2; }, past=k=>!o.still&&k<now-.6;
      const ink=k=>{ const q=past(k); x.fillStyle=x.strokeStyle=q?o.faint:o.ink; };
      const bx=0;
      for(let b=0;b<=c.beats/4;b++){ const k=bx+b*4*c.TICKS; if(!vis(k)) continue; const q=X(k)-sp*((this.at.get(b*4*c.TICKS)||[]).some(n=>n.gr)?3.6:1.2); x.strokeStyle=o.line; x.lineWidth=sp*.16; x.beginPath(); x.moveTo(q,top); x.lineTo(q,top+4*sp); x.stroke(); if(b===c.beats/4){ x.fillStyle=o.line; x.fillRect(q+sp*.35,top,sp*.5,sp*4); } }
      if(!o.still) for(const s of this.lab){ const k=bx+s.tick; if(!vis(k)) continue; x.fillStyle=past(k)?o.faint:o.label; text(s.s,X(k)-hw,top-sp*5.3,Math.max(13,sp*1.12),900,"left"); }
      const headY=n=>Y(POS[n.dr]);
      const drawVoice=(V,up)=>{ for(const bt of V){ const b0=bx+bt.b*c.TICKS; if(!vis(b0)&&!vis(b0+c.TICKS)) continue;
        for(const r of bt.rests){ ink(bx+r.tick); gl(r.g,X(bx+r.tick)-hw,Y(up?1:11)); }
        if(!bt.items.length) continue;
        const hs=bt.items.flatMap(i=>i.notes.map(headY)), by=up?Math.min(...hs)-sp*3.3:Math.max(...hs)+sp*2.7, dir=up?1:-1, beam=bt.items.length>1&&!(bt.trip&&bt.items.some(i=>i.len===8)), stems=[];
        for(const it of bt.items){ const k=bx+it.tick, q=X(k); ink(k);
          const sx=up?q+hw-sp*.06:q-hw+sp*.06, far=up?Math.max(...it.notes.map(headY)):Math.min(...it.notes.map(headY)); stems.push(sx);
          x.lineWidth=sp*.13; x.beginPath(); x.moveTo(sx,far+(up?-.18:.18)*sp); x.lineTo(sx,by); x.stroke();
          if(!beam){ if(it.len<(bt.trip?8:12)){ const six=!bt.trip&&it.len===3; gl(up?(six?G.fl16u:G.fl8u):(six?G.fl16d:G.fl8d),sx-sp*.06,by); } }
          if(it.len===9){ const n=it.notes[it.notes.length-1]; x.fillRect(0,0,0,0); gl(G.dot,q+hw*1.5,Y(POS[n.dr]-(POS[n.dr]%2?0:1))); }
          for(const n of it.notes){ const y=headY(n), got=n.g&&n.g!=="miss", hit=n.pop!=null?Math.max(0,1-(t-n.pop)/.25):0;    // a note you hit pops and turns green; a missed one just fades past
            x.save(); x.fillStyle=got?o.good:past(k)||n.off?o.faint:o.ink;
            if(hit>0){ x.translate(q,y); const z=1+.5*hit; x.scale(z,z); x.translate(-q,-y); }
            const cym=n.dr==="cr"||n.dr==="rd"||n.dr==="hh", g=n.tech==="cross"?G.x:n.tech==="bell"?G.dia:n.tech==="rim"?G.slash:cym?G.x:G.head;
            gl(g,q,y,1,"center"); if(g===G.x){ x.strokeStyle=x.fillStyle; x.lineWidth=sp*.17; x.strokeText(g,q,y); }
            if(n.tech==="ghost"){ gl(G.pl,q-hw*1.95,y,1,"center"); gl(G.pr,q+hw*1.95,y,1,"center"); }
            x.restore(); ink(k);
            if(n.dr==="cr"){ x.lineWidth=sp*.13; x.beginPath(); x.moveTo(q-hw*1.7,y); x.lineTo(q+hw*1.7,y); x.stroke(); }
            if(n.tech==="accent"||n.tech==="moeller") gl(G.acc,q,by-sp*.55,1,"center");
            if(n.tech==="open"){ x.lineWidth=sp*.17; x.beginPath(); x.arc(q,by-sp*.5,sp*.3,0,7); x.stroke(); }
            if(n.tech==="buzz") gl(G.buzz,sx,(y+by)/2+sp*.1,1,"center");
            if(n.tech==="flam"||n.tech==="drag"){ const m=n.tech==="drag"?2:1, g0=q-sp*(1.15+m*.95), z=.62;   // grace notes, tucked in just before the note
              for(let i=0;i<m;i++){ const gx=g0+i*sp*1.05; gl(G.head,gx,y,z,"center"); x.lineWidth=sp*.1; x.beginPath(); x.moveTo(gx+hw*z*.92,y-sp*.1); x.lineTo(gx+hw*z*.92,y-sp*2.3); x.stroke(); }
              const s0=g0+hw*z*.92; x.lineWidth=sp*.1;
              if(m===1){ gl(G.fl8u,s0-sp*.04,y-sp*2.3,z); x.beginPath(); x.moveTo(s0-sp*.55,y-sp*.95); x.lineTo(s0+sp*.75,y-sp*2.0); x.stroke(); }
              else { x.fillRect(s0,y-sp*2.35,sp*1.05,sp*.32); x.fillRect(s0,y-sp*1.85,sp*1.05,sp*.32); }
              x.beginPath(); x.moveTo(g0,y+sp*.62); x.quadraticCurveTo((g0+q)/2,y+sp*1.25,q-sp*.1,y+sp*.72); x.stroke(); }
            if(n===this.at.get(it.tick)[0]&&k<=now&&!o.still){ const w=this.at.get(it.tick).filter(m=>m.g&&m.g!=='miss').sort((p,q)=>Math.abs(q.d)-Math.abs(p.d))[0];   // the furthest out of the notes on this beat
              if(w){ const vy=top+sp*9.1, off=Math.abs(w.d)>.05; x.fillStyle=!off?o.good:w.d<0?o.early:o.late; if(!off){ x.beginPath(); x.arc(q,vy-sp*.3,sp*.26,0,7); x.fill(); } else text(w.d<0?'early':'late',q,vy,Math.max(11,sp*.86),800); ink(k); } }
          }
          const bar=c.bars[bt.b>>2]; if(up&&!o.still&&(bar.stick||bar.stroke)){ const n=it.notes.find(n=>n.hand==="R")||it.notes[0], s=bar.stroke?(n.hand==="R"?n.stroke:""):it.notes.map(n=>n.hand).join(""); x.fillStyle=past(k)?o.faint:o.ink; text(s,q,top+sp*8.05,Math.max(13,sp*1.3),900); ink(k); }
        }
        if(beam){ ink(bx+bt.items[bt.items.length-1].tick); const th=sp*.5, a=stems[0]-sp*.065, z=stems[stems.length-1]+sp*.065; x.fillRect(a,up?by:by-th,z-a,th);
          if(!bt.trip) bt.items.forEach((it,i)=>{ if(it.len!==3) return; const y=by+dir*sp*.78-(up?0:th), n=bt.items[i+1], p=bt.items[i-1];
            if(n) { if(n.len===3||!p||p.len!==3) x.fillRect(stems[i]-sp*.065,y,(n.len===3||i===0&&n.len!==3?(n.len===3?stems[i+1]-stems[i]:sp*1.05):sp*1.05)+sp*.13,th); }
            else if(p&&p.len!==3) x.fillRect(stems[i]-sp*1.05,y,sp*1.1,th); }); }
        if(bt.trip){ ink(b0+c.TICKS*.6); x.font=`italic 800 ${sp*1.15}px Nunito, sans-serif`; x.textAlign="center"; const m=(stems[0]+stems[stems.length-1])/2, y=up?by-sp*(beam?.5:.9):by+sp*1.3; x.fillText("3",m,y);
          if(!beam){ const a=stems[0]-sp*.3, z=stems[stems.length-1]+sp*.7, l=y-sp*.4; x.lineWidth=sp*.12; x.beginPath(); x.moveTo(a,l+sp*.5); x.lineTo(a,l); x.lineTo(m-sp*.6,l); x.moveTo(m+sp*.6,l); x.lineTo(z,l); x.lineTo(z,l+sp*.5); x.stroke(); } }
      } };
      drawVoice(this.dn,false); drawVoice(this.up,true);
    }
    if(o.still) return;
    // fixed clef and time signature, with the music fading out underneath
    const cw=sp*6.2, g=x.createLinearGradient(0,0,cw,0); g.addColorStop(0,o.bg); g.addColorStop(.72,o.bg); g.addColorStop(1,o.bg0); x.fillStyle=g; x.fillRect(0,0,cw,h);
    x.strokeStyle=o.line; x.lineWidth=Math.max(1,sp*.11); x.beginPath(); for(let i=0;i<5;i++){ x.moveTo(sp*.6,top+i*sp); x.lineTo(cw,top+i*sp); } x.stroke();
    x.fillStyle=o.ink; gl(G.clef,sp*1.0,Y(4)); gl(G.four,sp*3.0,Y(2)); gl(G.four,sp*3.0,Y(6));
  }
}
window.Notation={ Staff, POS };
})();
