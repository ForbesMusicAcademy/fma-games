/* The one listener for every game (13 Oct 2026). Before this, Chord Quest, Boss Battle, Song Packs, Falling Notes and Tune Up
   each carried their own copy of the same code, so a fix in one never reached the others. Now they all use this file, and
   the test pages (dev/replay.html) run the very same code over recordings, so what's measured is what the games do.
   Load after fma-student.js and before fma-midi.js's hook (FMAMidi.useFor works on these listeners unchanged).

   const det = FMAListen.create();           one per page
   await det.start()                         asks for the microphone (echo cancelling, noise suppression and auto-gain off:
                                             they're made for voices and wreck a guitar). Options:
                                               { ctx }      share the page's own AudioContext (games that also play sound)
                                               { test: true } no microphone: feed sound into det.testGain instead (self-test,
                                                              replaying recordings)
                                               { bass: true } a bass guitar (2 Nov 2026): the sound goes through a low-pass
                                                              filter first (cymbals, hi-hats and a snare from the page's own
                                                              speaker don't get in), and det.read() / FMAListen.notes() read
                                                              pitch down to the open low E (41 Hz) instead of stopping at 70 Hz
   det.level()                               loudness in dB (0 = full scale) of the last ~0.1 s
   det.rms()                                 the same as plain RMS of the last 512 samples (onset detection)
   det.calibrate(ms)                         listens to the room for ms (default 2000) and sets det.gateDb a little above it

   CHORDS (which of the 12 note names are sounding)
   det.chroma()                              energy on each note name (70 Hz to 1.1 kHz), corrected for a guitar that's a little
                                             sharp or flat (det.tune, in semitones), or null when the sound isn't musical
                                             (a cough, a clatter: det.tonal under TONAL_MIN)
   det.scores()                              chroma scaled 0-1 above the noise floor, with each note's own overtones taken off
                                             the notes they land on, or null below the gate / not musical
   FMAListen.strongest(sc, margin)           the note clearly loudest (beats both neighbouring semitones by margin, default
                                             0.25), or -1: "root note" modes
   const m = FMAListen.chordMatch(chord, {thr, strays, need})
     m.step(sc) -> {hit, latched, heard}     call ~11 times a second with det.scores(). A chord is {mask, allow?}: mask = the
                                             notes that must sound, allow = notes that may also sound (an easy two-note chord
                                             accepts the full chord). hit once every needed note and no more than `strays`
                                             others hold for `need` readings (default 3) in a row. heard = notes that have
                                             lit up at some point (for the note chips).
     m.reset()

   SINGLE NOTES (melodies, tuning)
   det.read(opts) -> {f, clarity} | null     the pitch of the latest block (YIN). opts: {fmin, fmax, window, threshold};
                                             the defaults suit melodies (70-1400 Hz, 1024-sample window)
   det.tunerRead(hz, opts) -> {f, clarity, raw} | null   Tune Up only (6 Nov 2026): the pitch of a string being tuned to hz.
                                             read() finds the note, then it's measured on the string's first few overtones
                                             (a bass's low strings read 6-12 cents sharp on read() alone). Also hears a low
                                             string in a noisy room when two or more clear overtones back the reading up
   const t = FMAListen.notes(det, { onNote(midi, when, legato), legato: () => bool, onLevel(rms), onHeard(midi|null) })
     t.step()                                call every ~12 ms. A note starts when the level jumps; its pitch is read just
                                             after. With legato() true, a new pitch that holds steady for ~50 ms with no new
                                             pick is a note too (hammer-ons, pull-offs, slides, bends). when = AudioContext
                                             time of the onset.

   Nothing is recorded or sent anywhere: every reading is worked out on the device and thrown away. */
(function(){
  const TONAL_MIN = 0.30, CHROMA_FFT = 16384, TIME = 4096;
  const NAMES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
  let stream = null;          // one microphone per page, whichever listener asks first

  function create(){
    const det = {
      ctx: null, an: null, tan: null, buf: null, td: new Float32Array(TIME), d: null, testGain: null,
      tune: 0, tonal: 0, gateDb: -50, ready: false, bass: false,
      async start(opts){
        opts = opts || {};
        if(this.ready) return;
        this.ctx = opts.ctx || new (window.AudioContext || window.webkitAudioContext)();
        this.an = this.ctx.createAnalyser(); this.an.fftSize = CHROMA_FFT; this.an.smoothingTimeConstant = 0;
        this.tan = this.ctx.createAnalyser(); this.tan.fftSize = TIME; this.tan.smoothingTimeConstant = 0;
        this.buf = new Float32Array(this.an.frequencyBinCount);
        const into = this.input = this.ctx.createGain(); let head = into;      // input: the sound as it comes in, for a page that lets a teacher save a take (fma-take.js)
        if(opts.bass){           // two gentle low-pass stages: a bass's notes and their first overtones pass, drums' sizzle doesn't
          this.bass = true;
          for(let i = 0; i < 2; i++){ const lp = this.ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 600; lp.Q.value = 0.7; head.connect(lp); head = lp; }
        }
        head.connect(this.an); head.connect(this.tan);
        if(opts.test){
          this.testGain = into;            // test sound goes straight in, never to the speaker
        }else{
          if(!stream) stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}});
          this.ctx.createMediaStreamSource(stream).connect(into);
        }
        // (an OfflineAudioContext, used by dev/replay.html, can't be resumed before it renders)
        if(this.ctx.state === "suspended" && !(window.OfflineAudioContext && this.ctx instanceof OfflineAudioContext)) await this.ctx.resume();
        this.ready = true;
      },
      _time(){ this.tan.getFloatTimeDomainData(this.td); return this.td; },
      level(){
        const x = this._time(); let s = 0; for(let i = 0; i < x.length; i++) s += x[i] * x[i];
        return 20 * Math.log10(Math.sqrt(s / x.length) + 1e-9);
      },
      rms(){
        // a bass's low E takes 1,170 samples for one cycle, so a 512-sample window rises and falls inside a single note
        // and looks like fresh plucks: bass mode measures over 2048 (2 Nov 2026)
        const n = this.bass ? 2048 : 512, x = this._time(); let s = 0; for(let i = x.length - n; i < x.length; i++) s += x[i] * x[i];
        return Math.sqrt(s / n);
      },
      async calibrate(ms){
        ms = ms || 2000; const samples = [], t0 = performance.now();
        await new Promise(res => { const tick = () => { samples.push(this.level()); if(performance.now() - t0 >= ms) res(); else setTimeout(tick, 60); }; tick(); });
        samples.sort((a, b) => a - b);
        const quiet = samples[Math.floor(samples.length * 0.8)];
        this.gateDb = Math.max(-75, Math.min(-30, quiet + 3));      // just above the room's own noise (3 dB, was 9; tuned on Dave's recordings, 14 Oct 2026)
        return this.gateDb;
      },
      chroma(){
        this.an.getFloatFrequencyData(this.buf);
        const hz = this.ctx.sampleRate / CHROMA_FFT, k0 = Math.ceil(70 / hz), k1 = Math.floor(1100 / hz), n = k1 - k0;
        const mag = new Float32Array(n); let mx = 0;
        for(let i = 0; i < n; i++){ mag[i] = Math.pow(10, this.buf[k0 + i] / 20); if(mag[i] > mx) mx = mag[i]; }
        // Is this sound tonal at all? Notes are sharp spectral peaks; a cough, a rustle or a room's hiss is energy spread over
        // everything. Chords score about 0.85-1.0 here (even with noise on top), noise well under 0.15.
        { let tot = 0, pk = 0; const W = 15;
          for(let i = 0; i < n; i++){
            const e = mag[i] * mag[i]; tot += e;
            if((i === 0 || mag[i] >= mag[i - 1]) && (i === n - 1 || mag[i] >= mag[i + 1])){
              const seg = Array.from(mag.subarray(Math.max(0, i - W), Math.min(n, i + W + 1))).sort((a, b) => a - b);
              if(mag[i] >= 3 * seg[seg.length >> 1]){ pk += e; if(i > 0) pk += mag[i - 1] * mag[i - 1]; if(i < n - 1) pk += mag[i + 1] * mag[i + 1]; }
            }
          }
          this.tonal = pk / (tot + 1e-30);
        }
        if(this.tonal < TONAL_MIN) return null;
        // tuning: where do the strong peaks sit against the nearest semitone? (circular mean, weighted by size)
        let sx = 0, sy = 0;
        for(let i = 1; i < n - 1; i++){
          if(mag[i] > 0.25 * mx && mag[i] >= mag[i - 1] && mag[i] > mag[i + 1]){
            const a = this.buf[k0 + i - 1], b = this.buf[k0 + i], c = this.buf[k0 + i + 1], d = 0.5 * (a - c) / (a - 2 * b + c || 1);
            const f = (k0 + i + d) * hz, m = 69 + 12 * Math.log2(f / 440), frac = m - Math.round(m);
            sx += mag[i] * Math.cos(2 * Math.PI * frac); sy += mag[i] * Math.sin(2 * Math.PI * frac);
          }
        }
        if(sx || sy){ const est = Math.atan2(sy, sx) / (2 * Math.PI); this.tune = this.tune * 0.8 + est * 0.2; }
        const ch = new Float32Array(12);
        for(let i = 0; i < n; i++){
          const f = (k0 + i) * hz, m = 69 + 12 * Math.log2(f / 440) - this.tune, pc = ((Math.round(m) % 12) + 12) % 12;
          ch[pc] += Math.sqrt(mag[i]);
        }
        return ch;
      },
      scores(){
        if(!this.ready) return null;
        if(this.level() <= this.gateDb) return null;
        const ch = this.chroma(); if(!ch) return null;
        const sorted = Array.from(ch).sort((a, b) => a - b), floor = (sorted[5] + sorted[6]) / 2, span = sorted[11] - floor + 1e-9;
        const raw = Array.from(ch, v => Math.max(v - floor, 0) / span);
        // every note rings overtones: a 3rd overtone lands 7 semitones up, a 5th 4 up. Take a small share of each note's own
        // overtones off where they land, so a C chord doesn't light up B (an overtone of its E) and look like Em
        return raw.map((v, i) => Math.max(0, v - 0.25 * raw[(i + 5) % 12] - 0.10 * raw[(i + 8) % 12]));
      },
      // YIN pitch on the latest time block. Defaults suit melodies; Tune Up asks for a longer window and the guitar's range.
      read(opts){
        const o = Object.assign(this.bass ? { fmin: 36, fmax: 450, window: 2048, threshold: 0.15 } : { fmin: 70, fmax: 1400, window: 1024, threshold: 0.15 }, opts || {});
        const x = this._time(), sr = this.ctx.sampleRate, W = Math.min(o.window, x.length >> 1);
        const tMin = Math.max(2, Math.floor(sr / o.fmax)), tMax = Math.min(Math.ceil(sr / o.fmin), x.length - W - 1);
        if(!this.d || this.d.length < tMax + 2) this.d = new Float32Array(tMax + 2);
        const d = this.d, off0 = x.length - W - tMax - 1, span = W + tMax + 1;          // the newest samples
        // a palm mute (or any note dying fast) halves in loudness every cycle, and then no period ever matches: even out the
        // fade first (14 Oct 2026). Steady notes are left alone.
        let e1 = 0, e2 = 0; const hs = span >> 1;
        for(let j = 0; j < hs; j++){ e1 += x[off0 + j] * x[off0 + j]; e2 += x[off0 + hs + j] * x[off0 + hs + j]; }
        let y = x, off = off0;
        if(e2 > 0 && e1 > e2 * 1.5){
          const k = Math.log(Math.min(Math.sqrt(e1 / e2), 12)) / hs;
          if(!this.yb || this.yb.length < span) this.yb = new Float32Array(span);
          y = this.yb; off = 0; for(let j = 0; j < span; j++) y[j] = x[off0 + j] * Math.exp(k * (j - hs));
        }
        for(let t = 1; t <= tMax; t++){ let s = 0; for(let j = 0; j < W; j++){ const e = y[off + j] - y[off + j + t]; s += e * e; } d[t] = s; }
        let run = 0; d[0] = 1;
        for(let t = 1; t <= tMax; t++){ run += d[t]; d[t] = d[t] * t / (run || 1); }
        let t = tMin;
        while(t < tMax){ if(d[t] < o.threshold){ while(t + 1 < tMax && d[t + 1] < d[t]) t++; break; } t++; }
        if(t >= tMax) return null;
        // a phone mic barely hears a low string's own note, so its overtones (an octave, or an octave and a fifth, above) can
        // pass the test first: the low E reads as B. If 3 or 2 times this period fits clearly better, that's the real note.
        // (A real B's period fits about as well at 3 times, so it stays a B.) (14 Oct 2026)
        // Only the octave-and-a-fifth slip (3x), and only for readings under 340 Hz (low E read as B, A read as E): Dave's
        // recordings (14 Oct 2026) showed it pulling real G4s and C4s down to C3 otherwise. An octave slip (2x) doesn't
        // change the note's name, which is all any game checks, so it's left alone.
        if(d[t] > 0.012 && sr / t < 340) for(const k of [3]){
          const c0 = Math.round(k * t); if(c0 + 3 >= tMax) continue;
          let bt = c0; for(let u = c0 - 3; u <= c0 + 3; u++) if(d[u] < d[bt]) bt = u;
          if(d[bt] < 0.5 * d[t]){ t = bt; break; }
        }
        const a = d[t - 1], b = d[t], c = d[t + 1], den = a - 2 * b + c;
        const tau = t + (den ? 0.5 * (a - c) / den : 0);
        return { f: sr / tau, clarity: 1 - b };
      },
      // Tune Up only (6 Nov 2026): the pitch of one string being tuned to `target` Hz. Other games don't use this.
      // A small mic barely hears a bass's low notes, so read() goes by the overtones, and a thick string's overtones run a
      // little sharp: an in-tune low E read 6-12 cents high and never locked. So: read() finds the note, then the pitch is
      // measured on the spectrum from the string's first few overtones, where that sharpness is under 2 cents.
      // Returns {f, clarity, raw} (raw = read()'s own answer, folded to the target's octave) or null.
      tunerRead(target, opts){
        let r = this._yin(opts), loose = false;
        // a noisy room can hide a low string from read(): look again less strictly, and keep that reading only if the
        // spectrum backs it up below (two or more overtones ringing clearly where they should)
        if(!r || r.clarity < 0.8){ r = this._yin(Object.assign({}, opts, { threshold: 0.4 })); loose = true; }
        if(!r) return null;
        let f = r.f;
        const cents = x => 1200 * Math.log2(x / target);
        // an octave out (or two, on a bass) still names the right note: fold it onto the string, but only when it lands close
        if(Math.abs(cents(f)) > 200) for(const k of this.bass ? [2, 0.5, 4, 0.25] : [2, 0.5]){ if(Math.abs(cents(f * k)) <= 60){ f *= k; break; } }
        const out = { f, clarity: r.clarity, raw: f };
        if(Math.abs(cents(f)) > 200) return loose ? null : out;     // the wrong string: Tune Up says so, no need to be exact
        this.an.getFloatFrequencyData(this.buf);
        const bw = this.ctx.sampleRate / CHROMA_FFT, B = this.buf, top = this.bass ? 560 : 1100;
        const parts = []; let loud = -Infinity;
        for(let n = 1; n <= 4 && n * f < top; n++){
          // the loudest bin within 40 cents of where overtone n should be, then the true peak between bins
          const lo = Math.max(2, Math.floor(n * f * Math.pow(2, -40 / 1200) / bw)), hi = Math.min(B.length - 2, Math.ceil(n * f * Math.pow(2, 40 / 1200) / bw));
          let k = lo; for(let i = lo; i <= hi; i++) if(B[i] > B[k]) k = i;
          if(k === lo || k === hi || !(B[k] > B[k - 1] && B[k] >= B[k + 1])) continue;      // no real peak there
          const a = B[k - 1], b = B[k], c = B[k + 1], dn = a - 2 * b + c, p = dn ? 0.5 * (a - c) / dn : 0;
          parts.push({ n, f: (k + p) * bw / n, db: b }); if(b > loud) loud = b;
        }
        // the lowest overtones that ring clearly (within 25 dB of the loudest) give the pitch; the lowest one counts most
        const good = parts.filter(q => q.db > loud - 25);
        if(good.length){
          let sw = 0, sf = 0; for(const q of good){ const w = Math.pow(10, q.db / 20) / (q.n * q.n * q.n); sw += w; sf += w * q.f; }
          const fs = sf / sw;
          if(Math.abs(1200 * Math.log2(fs / f)) < 50) out.f = fs;     // agrees with read(): trust the finer reading
          else if(loose) return null;
        }
        if(loose){
          // clear = stands 12 dB above the spectrum around it
          const clear = good.filter(q => { const k = Math.round(q.f * q.n / bw), seg = Array.from(B.subarray(Math.max(0, k - 20), k + 21)).sort((x, y) => x - y); return q.db > seg[seg.length >> 1] + 12; });
          if(clear.length < 2) return null;
          out.clarity = 0.8;
        }
        return out;
      }
    };
    det._yin = det.read;       // tunerRead's own copy of read(): a page may swap det.read for tunerRead (Tune Up does)
    return det;
  }

  // The one note being played. Each note gets credit for its own overtones (a fifth and a third above), so when C's
  // overtone G rings louder than C itself (pianos, phone mics), C still wins; play a real G and G wins, since D and B are
  // quiet (14 Oct 2026). It must clearly beat both neighbouring semitones.
  function strongest(sc, margin){
    if(!sc) return -1;
    const h = sc.map((v, i) => v + 0.6 * sc[(i + 7) % 12] + 0.25 * sc[(i + 4) % 12]);
    let b = 0; h.forEach((v, i) => { if(v > h[b]) b = i; });
    if(sc[b] < 0.15) return -1;                                   // its own note must actually be sounding
    const nb = Math.max(h[(b + 1) % 12], h[(b + 11) % 12]);
    return h[b] - nb >= (margin === undefined ? 0.25 : margin) ? b : -1;
  }

  function chordMatch(chord, opts){
    // miss: chord notes that may be missing (FMAChords.missFor: 1 while a chord is new); root (0-11): with miss > 0 the
    // root must be one of the notes heard, and at least two chord notes always are
    const o = Object.assign({ thr: 0.15, strays: 0, need: 3, miss: 0, root: -1 }, opts || {});   // 15% (Dave, 14 Oct 2026, after trying it; was 25%, and 40% before 13 Oct): phone mics hear quiet low strings weakly
    const latched = new Array(12).fill(false), onFor = new Array(12).fill(0);
    let run = 0, heard = 0;
    return {
      opts: o,
      reset(){ latched.fill(false); onFor.fill(0); run = 0; heard = 0; },
      step(sc){
        if(!sc){ latched.fill(false); onFor.fill(0); run = 0; return { hit: false, latched, heard }; }
        const allow = chord.allow || chord.mask; let missing = 0, strays = 0, extra = 0;
        for(let i = 0; i < 12; i++) latched[i] = sc[i] >= o.thr || (latched[i] && sc[i] >= o.thr * 0.6);   // once counted, a note stays counted until it drops a little
        for(let i = 0; i < 12; i++){
          const need = (chord.mask >> i) & 1;
          onFor[i] = latched[i] ? onFor[i] + 1 : 0;
          if(onFor[i] >= 2 && need) heard |= 1 << i;                         // a chip lights only after two readings in a row
          if(need && !latched[i]) missing++;
          // not a stray: a note the shape may sound (allow), or the overtone a fifth above a chord note that's ringing (as in
          // the classroom rig's GG Chord Check)
          const j = (i + 5) % 12, ov = ((chord.mask >> j) & 1) && latched[j];
          if(!need && !((allow >> i) & 1) && latched[i] && !ov) strays++;
          else if(!need && latched[i] && !ov) extra++;
        }
        const total = [...Array(12).keys()].filter(i => (chord.mask >> i) & 1).length;
        // a note short (while a chord is new): the root must be there, and nothing else may ring, not even a note the shape
        // allows (an Em is G B + E: it mustn't pass as an easy G missing its D)
        const ok = missing === 0 || (missing <= o.miss && total - missing >= 2 && (o.root < 0 || latched[o.root]) && extra === 0 && strays === 0);
        run = (ok && strays <= o.strays) ? run + 1 : 0;
        return { hit: run >= o.need, latched, heard };
      }
    };
  }

  // note-by-note listening for melodies (Song Packs, Riff Lab, Falling Notes)
  function notes(det, h){
    h = h || {};
    const frames = [], pending = [], rmsWin = [], onsets = [];
    let lastOnset = -9, stab = { m: null, c: 0 }, lastEmit = null;
    // a bass's low notes need a longer look before their pitch is sure (a 41 Hz cycle is 24 ms), so its readings run later.
    // (Read on every step: a page makes its tracker before det.start() says it's a bass.)
    // A new pluck is a jump in loudness. A bass string re-plucked while it's still ringing (repeated notes, an acoustic bass)
    // only jumps 30-50%, so bass mode takes a 30% jump; elsewhere 60% (2 Nov 2026, Dave missing repeats in Groove Lab).
    let LO, HI, R0, R1, RISE;
    return {
      step(){
        if(!det.ready) return;
        LO = det.bass ? 36 : 70; HI = det.bass ? 450 : 1400; R0 = det.bass ? 0.03 : 0.02; R1 = det.bass ? 0.2 : 0.12; RISE = det.bass ? 1.3 : 1.6;
        const now = det.ctx.currentTime, rms = det.rms();
        if(h.onLevel) h.onLevel(rms);
        rmsWin.push({ t: now, rms }); while(rmsWin.length && rmsWin[0].t < now - 2) rmsWin.shift();
        const floor = Math.min(0.012, Math.max(0.004, Math.min(...rmsWin.map(r => r.rms)) * 2));      // quieter notes count (was 0.006-0.02, x3; 14 Oct 2026)
        let midi = null;
        if(rms > floor){ const p = det.read(); if(p && p.clarity > 0.8 && p.f > LO && p.f < HI) midi = 69 + 12 * Math.log2(p.f / 440); }
        frames.push({ t: now, rms, midi }); while(frames.length && frames[0].t < now - 2) frames.shift();
        if(h.legato && h.legato() && midi != null && Math.abs(midi - Math.round(midi)) < 0.35){
          const r = Math.round(midi);
          if(r === stab.m) stab.c++; else stab = { m: r, c: 1 };
          if(stab.c === 4 && r !== lastEmit && now - lastOnset > 0.16){ lastEmit = r; if(h.onNote) h.onNote(r, now - 0.05, true); }
        }else if(midi == null) stab = { m: null, c: 0 };
        if(h.onHeard) h.onHeard(midi);
        let prevMin = Infinity; for(const f of frames) if(f.t >= now - 0.08 && f.t <= now - 0.02) prevMin = Math.min(prevMin, f.rms);
        if(prevMin < Infinity && rms > floor && rms > prevMin * RISE + 0.004 && now - lastOnset > 0.12){ lastOnset = now; pending.push(now); onsets.push(now); if(onsets.length > 12) onsets.shift(); }
        for(let k = pending.length - 1; k >= 0; k--){
          const t = pending[k]; if(now < t + R1) continue;
          pending.splice(k, 1);
          // split (Bass Along, 28 Dec 2026): in quick notes the next one starts inside this window, so stop there, and skip the readings that still hold the note before
          let a = R0, b = R1; if(h.split){ const nx = onsets.find(o => o > t + 0.05); if(nx && nx < t + R1){ b = nx - t; a = Math.min(0.06, b - 0.05); } }
          const ms = frames.filter(f => f.midi != null && f.t >= t + a && f.t <= t + b).map(f => f.midi).sort((a, b) => a - b);
          // two readings, or one clean one (a palm mute can be gone in 50 ms)
          if(ms.length >= 2 || (ms.length === 1 && Math.abs(ms[0] - Math.round(ms[0])) < 0.3)){ const m = Math.round(ms[ms.length >> 1]); lastEmit = m; if(h.onNote) h.onNote(m, t, false); }
        }
      }
    };
  }

  window.FMAListen = { create, strongest, chordMatch, notes, NAMES, TONAL_MIN };
})();
