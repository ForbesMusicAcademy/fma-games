/* Save this take (28 Dec 2026): for a teacher testing a game (?teacher), so a mistake in the marking can be tracked down. It keeps the sound of the round
   just played in this page's memory, and only when the button is pressed does it save a file on this computer. Nothing is sent anywhere, and a student's
   page never records at all: only ?teacher makes one of these (fma-hear.js promises "We never record").
     const take = FMATake.make(det)      det = the page's FMAListen listener
     take.start()                        at the start of a round      take.stop()      at the end, or if they stop
     take.file(name, notes)              saves name.wav: the sound, with `notes` (anything JSON) tucked inside it in a chunk called "fmaT". Any audio
                                         program plays it. node tools/replay-take.js reads it.
     take.from                           the AudioContext time of its first sample */
(function(){
"use strict";
const CODE = `registerProcessor("fma-take", class extends AudioWorkletProcessor { process(i){ const c = i[0] && i[0][0]; if(c) this.port.postMessage({ t: currentTime, d: c.slice() }); return true; } });`;
function make(det){
  let node = null, on = false, bits = [], T = { from: 0, start, stop, file, get ok(){ return bits.length > 0; } };
  async function ready(){ if(node || !det.input) return; const url = URL.createObjectURL(new Blob([CODE], { type: "text/javascript" })); await det.ctx.audioWorklet.addModule(url); URL.revokeObjectURL(url); if(node) return;
    node = new AudioWorkletNode(det.ctx, "fma-take", { numberOfOutputs: 0, channelCount: 1, channelCountMode: "explicit" }); node.port.onmessage = e => { if(!on) return; if(!bits.length) T.from = e.data.t; bits.push(e.data.d); if(bits.length > 400 * 180) stop(); }; det.input.connect(node); }
  function start(){ bits = []; on = true; ready().catch(e => console.warn("Can't keep this take", e)); }
  function stop(){ on = false; }
  function file(name, notes){
    const n = bits.reduce((a, b) => a + b.length, 0), sr = det.ctx.sampleRate, js = new TextEncoder().encode(JSON.stringify(Object.assign({ from: T.from }, notes))), pad = js.length % 2, v = new DataView(new ArrayBuffer(12 + 24 + 8 + js.length + pad + 8 + n * 4)); let p = 0;
    const s = x => { for(const c of x) v.setUint8(p++, c.charCodeAt(0)); }, u4 = x => { v.setUint32(p, x, true); p += 4; }, u2 = x => { v.setUint16(p, x, true); p += 2; };
    s("RIFF"); u4(v.byteLength - 8); s("WAVEfmt "); u4(16); u2(3); u2(1); u4(sr); u4(sr * 4); u2(4); u2(32); s("fmaT"); u4(js.length); js.forEach(b => v.setUint8(p++, b)); p += pad; s("data"); u4(n * 4); for(const b of bits) for(const x of b){ v.setFloat32(p, x, true); p += 4; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([v.buffer], { type: "audio/wav" })); a.download = name + ".wav"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return v.buffer; }
  return T;
}
window.FMATake = { make };
})();
