/* Drum input for the drum games (23 Dec 2026). Load it instead of fma-midi.js, which is for keyboards (it plays a piano
   sound for every note and reads pitches, both wrong for a drum kit). Nothing is recorded or sent anywhere.

   Three ways in, all giving the same hits:
     midi   an electronic kit on a USB cable: exact timing, how hard each hit was, and which pad
     mic    the microphone: a practice pad, an acoustic snare or a kit's speaker (also the only way on iPhone and iPad)
     keys   the left and right arrow keys (or F and J), for user testing without drums. Only for a game's own try-out mode; it never counts as practice

   One snare can't say which stick hit it. With one pad, hit.hand is null and a game can only mark the timing. If the player
   sets up two pads (left stick on one, right stick on the other), hit.hand is "L" or "R".

     const d = FMADrums.create({ onHit, onChange });
     await d.midi(ctx)     asks for MIDI. "ok" (a device is in), "none" (nothing plugged in yet: onChange fires when it is),
                           "blocked" or "unsupported"
     await d.mic(ctx)      asks for the microphone. true / false
     d.keys(ctx)           the arrow keys, or F and J
     d.learn(fn)           the next pad hit on any device goes to fn(note, name) instead of onHit; d.learn(null) cancels
     d.pads                { one: 38 } or { L: 38, R: 48 }: which MIDI notes count. Set it and it's remembered on this device
     d.clock(ctx)          call it as soon as the game makes its AudioContext, or now() runs on the page's clock until a drum is connected
     d.now()               the audio clock in seconds, smooth and to the millisecond (hits use the same clock)
     onHit({ t, vel, hand, note, src })     t on that clock, vel 0 to 1, note = the MIDI note of the pad (cable only)
     create({ all: true, ... })             every pad on the kit, not only the snare */
(function(){
  "use strict";
  const KEY = "fma-drums-v1";                                  // per device, not per player: the kit belongs to the room
  const SNARES = [37, 38, 39, 40];                             // side stick, snare, clap, rim: the zones of one snare
  const load = () => { try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } };
  const store = v => { try{ localStorage.setItem(KEY, JSON.stringify(v)); }catch(e){} };

  /* ---------- onsets in a stream of samples (the microphone) ----------
     Works on 1 ms blocks. A hit is a block much louder than the fading tail of the last hit and than the room.
     Kept separate from the browser so it can be tested on plain arrays. */
  function Onsets(sr){
    const n = Math.max(1, Math.round(sr / 1000)), decay = Math.exp(-1 / 28);
    let tail = 0, room = .002, last = -1e9, i = 0, peak = 0, block = 0;
    return function feed(x, from, to, out){                    // out(sample offset from the end of x, loudness)
      for(let k = from; k < to; k++){
        const a = Math.abs(x[k]); if(a > peak) peak = a;
        if(++i < n) continue;
        if(peak > Math.max(.012, room * 5, tail * 1.7) && block - last > 45){ last = block; out(x.length - k, Math.min(1, peak * 1.6)); }
        tail = Math.max(peak, tail * decay);
        room += (Math.min(peak, room * 3 + 1e-4) - room) * (peak < room ? .02 : .0008);
        block++; i = 0; peak = 0;
      }
    };
  }

  function create(o){
    const saved = load();
    let ctx = null, access = null, learner = null, src = null, an = null, stream = null, timer = 0, off = null, samples = [];
    const lastAt = {};
    const perf = () => performance.now() / 1000;
    // the audio clock only moves in steps; the page's clock is smooth. Their difference, taken where it is smallest over the
    // last couple of seconds, turns one into the other.
    function sync(){
      if(!ctx || ctx.state !== "running") return;
      const p = perf(), d = p - ctx.currentTime;
      samples.push([p, d]); while(samples.length > 1 && samples[0][0] < p - 2) samples.shift();
      let m = Infinity; for(const s of samples) if(s[1] < m) m = s[1];
      // a jump (the computer slept, the audio restarted) starts the estimate again
      if(d - m > .25){ samples = [[p, d]]; m = d; }
      off = m;
    }
    const now = () => { sync(); return off === null ? (ctx ? ctx.currentTime : perf()) : perf() - off; };
    const inputs = () => access ? [...access.inputs.values()].filter(i => i.state !== "disconnected") : [];
    const api = {
      supported: !!navigator.requestMIDIAccess,
      clock(c){ ctx = c; },                                    // the game's sound clock, before (or without) any drums: now() must run on it
      now, get src(){ return src; }, names: () => inputs().map(i => i.name || "Drum kit"),
      get pads(){ return saved.pads || null; }, set pads(v){ saved.pads = v; store(saved); },
      get last(){ return saved.src || null; },                 // how this device played last time
      remember(v){ saved.src = v; store(saved); },
      learn(fn){ learner = fn; },
      async midi(c){
        ctx = c || ctx;
        if(!api.supported) return "unsupported";
        if(!access){
          try{ access = await navigator.requestMIDIAccess(); }catch(e){ return "blocked"; }
          access.onstatechange = () => { wire(); if(o.onChange) o.onChange(inputs().length > 0); };
        }
        wire(); if(!inputs().length) return "none";
        src = "midi"; return "ok";
      },
      async mic(c){
        ctx = c || ctx;
        if(an) { src = "mic"; return true; }
        try{ stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }catch(e){ return false; }
        // only the thump of the drum: the game's own click sits far above this band, so it never counts as a hit
        const s = ctx.createMediaStreamSource(stream), hp = ctx.createBiquadFilter(), a = ctx.createBiquadFilter(), b = ctx.createBiquadFilter();
        hp.type = "highpass"; hp.frequency.value = 70; a.type = b.type = "lowpass"; a.frequency.value = b.frequency.value = 1300;
        an = ctx.createAnalyser(); an.fftSize = 8192; s.connect(hp); hp.connect(a); a.connect(b); b.connect(an);
        const buf = new Float32Array(an.fftSize), feed = Onsets(ctx.sampleRate); let seen = ctx.currentTime;
        timer = setInterval(() => {
          const t = ctx.currentTime, fresh = Math.min(buf.length, Math.round((t - seen) * ctx.sampleRate));
          if(fresh <= 0) return; seen = t; an.getFloatTimeDomainData(buf);
          feed(buf, buf.length - fresh, buf.length, (back, vel) => { if(src === "mic") emit({ t: t - back / ctx.sampleRate, vel, hand: null, src: "mic" }); });
        }, 8);
        src = "mic"; return true;
      },
      keys(c){ ctx = c || ctx; src = "keys"; },
      tap(hand, ts){ if(src === "keys") emit({ t: at(ts), vel: .8, hand, src: "keys" }); },
      _midi: msg                                                // for tests: a raw MIDI message
    };
    const at = ts => now() - Math.max(0, Math.min(.25, (performance.now() - (ts || performance.now())) / 1000));
    function wire(){ inputs().forEach(i => { i.onmidimessage = msg; }); }
    function msg(e){
      const [st, note, v] = e.data;
      if((st & 0xf0) !== 0x90 || !v) return;
      const ts = e.timeStamp || performance.now();
      // the same hit from two ports, or a pad shaking after a hit: one hit
      if(ts - (lastAt[note] || -1e9) < 14) return; lastAt[note] = ts;
      if(learner){ const f = learner; f(note, e.target && e.target.name || ""); return; }
      if(src !== "midi") return;
      if(o.all){ emit({ t: at(ts), vel: v / 127, hand: null, note, src: "midi" }); return; }
      const p = saved.pads || { one: 38 };
      let hand = null;
      if(p.L != null){ hand = note === p.L ? "L" : note === p.R ? "R" : ""; if(!hand) return; }
      else if(note !== p.one && !(SNARES.includes(note) && SNARES.includes(p.one))) return;      // kicks, hats and cymbals don't count
      emit({ t: at(ts), vel: v / 127, hand, note, src: "midi" });
    }
    function emit(h){ if(o.onHit) o.onHit(h); }
    addEventListener("keydown", e => { if(src !== "keys" || e.repeat) return; const hand = { arrowleft: "L", f: "L", arrowright: "R", j: "R" }[e.key.toLowerCase()]; if(hand){ e.preventDefault(); api.tap(hand, e.timeStamp); } });
    return api;
  }
  window.FMADrums = { create, Onsets };
})();
