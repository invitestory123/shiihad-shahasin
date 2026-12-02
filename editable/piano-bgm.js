/**
 * piano-bgm.js — Expressive Grand Piano & Warm String Pad BGM (Web Audio API)
 * Self-contained studio-mastered wedding ballad arrangement with zero external files.
 */
(function () {
  const BEAT = 0.80; // ~75 BPM flowing romantic ballad (4/4 time)

  // Flowing arpeggiated grand piano score in F major (32 bars = 128 beats, ~102s loop)
  // Format: [beatOffset, midiNote, durationBeats, velocity]
  const PIANO_SCORE = [];
  // Warm string pad chords: [beatOffset, [midiNotes...], durationBeats, velocity]
  const PAD_SCORE = [];

  function addLH(barStart, root, fifth, ninth, tenth, velBase) {
    // Classic flowing 8th-note ballad arpeggio: 1 - 5 - 8 - 9 - 10 - 9 - 8 - 5
    const oct = root + 12;
    const pat = [
      [0.0, root, 3.8, velBase],
      [0.5, fifth, 2.6, velBase * 0.82],
      [1.0, oct, 2.2, velBase * 0.86],
      [1.5, ninth, 2.0, velBase * 0.88],
      [2.0, tenth, 1.9, velBase * 0.92],
      [2.5, ninth, 1.5, velBase * 0.80],
      [3.0, oct, 1.2, velBase * 0.78],
      [3.5, fifth, 1.0, velBase * 0.74],
    ];
    for (const [off, n, d, v] of pat) {
      PIANO_SCORE.push([barStart + off, n, d, v]);
    }
  }

  function addMelody(barStart, notes) {
    for (const [off, n, d, v] of notes) {
      PIANO_SCORE.push([barStart + off, n, d, v]);
    }
  }

  function addPad(barStart, notes, durBeats, vel) {
    PAD_SCORE.push([barStart, notes, durBeats, vel]);
  }

  // --- SECTION A: Delicate Intro (Bars 1-4, beats 0..16) ---
  // Bar 1: Fmaj9
  addLH(0, 41, 48, 55, 57, 0.28);
  addPad(0, [53, 60, 64, 69], 4.2, 0.16);
  addMelody(0, [[0.0, 69, 1.4, 0.44], [1.5, 72, 1.4, 0.48], [3.0, 77, 1.8, 0.52]]);

  // Bar 2: C/E
  addLH(4, 40, 48, 55, 59, 0.27);
  addPad(4, [52, 60, 67, 71], 4.2, 0.15);
  addMelody(4, [[0.0, 76, 2.2, 0.50], [2.5, 74, 1.0, 0.44], [3.5, 72, 1.0, 0.42]]);

  // Bar 3: Dm9
  addLH(8, 38, 45, 52, 53, 0.28);
  addPad(8, [50, 57, 64, 69], 4.2, 0.16);
  addMelody(8, [[0.0, 74, 1.5, 0.48], [1.5, 69, 1.2, 0.44], [2.75, 72, 1.5, 0.46]]);

  // Bar 4: Bbmaj9
  addLH(12, 46, 53, 60, 62, 0.29);
  addPad(12, [46, 58, 62, 69], 4.2, 0.17);
  addMelody(12, [[0.0, 69, 1.8, 0.44], [2.0, 67, 1.4, 0.42], [3.5, 69, 0.9, 0.44]]);

  // --- SECTION B: Lyrical Verse (Bars 5-12, beats 16..48) ---
  // Bar 5: Fmaj9
  addLH(16, 41, 48, 55, 57, 0.31);
  addPad(16, [53, 60, 64, 69], 4.2, 0.18);
  addMelody(16, [[0.0, 72, 0.9, 0.52], [1.0, 74, 0.9, 0.54], [2.0, 77, 1.8, 0.58], [3.5, 76, 0.8, 0.48]]);

  // Bar 6: C/E
  addLH(20, 40, 48, 55, 60, 0.30);
  addPad(20, [52, 60, 67, 72], 4.2, 0.18);
  addMelody(20, [[0.0, 76, 1.5, 0.54], [1.5, 72, 1.2, 0.48], [3.0, 74, 1.4, 0.50]]);

  // Bar 7: Dm11
  addLH(24, 38, 45, 52, 53, 0.31);
  addPad(24, [50, 57, 64, 67], 4.2, 0.19);
  addMelody(24, [[0.0, 72, 1.0, 0.50], [1.0, 69, 1.0, 0.48], [2.0, 72, 1.2, 0.52], [3.25, 74, 1.1, 0.54]]);

  // Bar 8: Bbmaj7 -> Csus4
  addLH(28, 46, 53, 60, 62, 0.31);
  addPad(28, [46, 58, 62, 69], 4.2, 0.20);
  addMelody(28, [[0.0, 74, 1.6, 0.54], [1.75, 72, 0.9, 0.48], [2.75, 70, 1.4, 0.48]]);

  // Bar 9: Gm9
  addLH(32, 43, 50, 57, 58, 0.32);
  addPad(32, [55, 62, 65, 69], 4.2, 0.20);
  addMelody(32, [[0.0, 70, 0.9, 0.50], [1.0, 74, 0.9, 0.54], [2.0, 79, 1.6, 0.58], [3.5, 77, 0.9, 0.52]]);

  // Bar 10: C9sus4 -> C7
  addLH(36, 48, 55, 62, 64, 0.32);
  addPad(36, [48, 58, 62, 67], 4.2, 0.21);
  addMelody(36, [[0.0, 77, 1.4, 0.56], [1.5, 76, 1.2, 0.52], [2.75, 74, 0.9, 0.48], [3.5, 72, 0.9, 0.48]]);

  // Bar 11: Fadd9
  addLH(40, 41, 48, 55, 57, 0.30);
  addPad(40, [53, 60, 67, 69], 4.2, 0.19);
  addMelody(40, [[0.0, 72, 2.8, 0.54], [3.0, 69, 1.2, 0.46]]);

  // Bar 12: Am7 -> C/E pickup
  addLH(44, 45, 52, 59, 60, 0.29);
  addPad(44, [52, 57, 64, 72], 4.2, 0.18);
  addMelody(44, [[0.0, 69, 1.4, 0.46], [1.5, 72, 1.2, 0.50], [3.0, 76, 1.2, 0.54]]);

  // --- SECTION C: Soaring Romantic Chorus (Bars 13-20, beats 48..80) ---
  // Bar 13: Bbmaj9 (two-voice octave/sixth lift)
  addLH(48, 46, 53, 60, 62, 0.34);
  addPad(48, [46, 58, 62, 69], 4.2, 0.23);
  addMelody(48, [
    [0.0, 74, 1.0, 0.56], [0.0, 65, 1.0, 0.36],
    [1.0, 77, 1.0, 0.60], [1.0, 69, 1.0, 0.38],
    [2.0, 81, 1.8, 0.64], [2.0, 72, 1.8, 0.42],
    [3.5, 79, 0.9, 0.54],
  ]);

  // Bar 14: C/Bb
  addLH(52, 46, 55, 62, 64, 0.34);
  addPad(52, [46, 55, 64, 72], 4.2, 0.23);
  addMelody(52, [
    [0.0, 79, 1.8, 0.62], [0.0, 70, 1.8, 0.40],
    [2.0, 76, 1.3, 0.56], [2.0, 67, 1.3, 0.38],
    [3.5, 77, 0.9, 0.54],
  ]);

  // Bar 15: Am7
  addLH(56, 45, 52, 59, 60, 0.33);
  addPad(56, [45, 57, 64, 72], 4.2, 0.22);
  addMelody(56, [
    [0.0, 77, 1.1, 0.58], [0.0, 69, 1.1, 0.38],
    [1.25, 76, 1.1, 0.56], [2.5, 72, 1.6, 0.54], [2.5, 64, 1.6, 0.36],
  ]);

  // Bar 16: Dm9
  addLH(60, 38, 45, 52, 53, 0.33);
  addPad(60, [50, 57, 64, 69], 4.2, 0.22);
  addMelody(60, [
    [0.0, 74, 2.0, 0.58], [0.0, 65, 2.0, 0.38],
    [2.25, 72, 0.9, 0.50], [3.25, 69, 1.1, 0.48],
  ]);

  // Bar 17: Gm9
  addLH(64, 43, 50, 57, 58, 0.34);
  addPad(64, [55, 62, 65, 69], 4.2, 0.23);
  addMelody(64, [
    [0.0, 70, 0.9, 0.52], [1.0, 74, 0.9, 0.56],
    [2.0, 77, 1.2, 0.60], [2.0, 69, 1.2, 0.38],
    [3.25, 79, 1.1, 0.60],
  ]);

  // Bar 18: C13sus4 -> C7
  addLH(68, 48, 55, 62, 64, 0.34);
  addPad(68, [48, 58, 62, 69], 4.2, 0.23);
  addMelody(68, [
    [0.0, 81, 1.5, 0.62], [0.0, 72, 1.5, 0.40],
    [1.75, 79, 1.1, 0.58], [3.0, 76, 1.3, 0.54], [3.0, 67, 1.3, 0.36],
  ]);

  // Bar 19: Fmaj9
  addLH(72, 41, 48, 55, 57, 0.33);
  addPad(72, [53, 60, 64, 69], 4.2, 0.22);
  addMelody(72, [
    [0.0, 77, 2.4, 0.60], [0.0, 69, 2.4, 0.40],
    [2.5, 76, 0.9, 0.52], [3.5, 74, 0.9, 0.50],
  ]);

  // Bar 20: Fmaj7/A -> D7sus4 breath
  addLH(76, 45, 53, 60, 64, 0.30);
  addPad(76, [45, 57, 60, 69], 4.2, 0.19);
  addMelody(76, [[0.0, 72, 2.6, 0.52], [3.0, 74, 1.2, 0.48]]);

  // --- SECTION D: Warm Emotional Bridge (Bars 21-28, beats 80..112) ---
  // Bar 21: Bbmaj9
  addLH(80, 46, 53, 60, 62, 0.33);
  addPad(80, [46, 58, 62, 69], 4.2, 0.22);
  addMelody(80, [[0.0, 77, 1.4, 0.56], [1.5, 74, 1.2, 0.52], [2.75, 72, 1.4, 0.50]]);

  // Bar 22: F/A
  addLH(84, 45, 53, 60, 65, 0.32);
  addPad(84, [45, 57, 65, 72], 4.2, 0.21);
  addMelody(84, [[0.0, 74, 1.8, 0.54], [2.0, 72, 1.2, 0.50], [3.25, 69, 1.0, 0.46]]);

  // Bar 23: Gm9
  addLH(88, 43, 50, 57, 58, 0.31);
  addPad(88, [55, 62, 65, 69], 4.2, 0.20);
  addMelody(88, [[0.0, 70, 1.4, 0.50], [1.5, 72, 1.2, 0.52], [2.75, 74, 1.4, 0.54]]);

  // Bar 24: C9sus4
  addLH(92, 48, 55, 62, 65, 0.31);
  addPad(92, [48, 58, 62, 67], 4.2, 0.20);
  addMelody(92, [[0.0, 76, 1.8, 0.54], [2.0, 74, 1.2, 0.48], [3.25, 72, 1.0, 0.46]]);

  // Bar 25: Dm9
  addLH(96, 38, 45, 52, 53, 0.32);
  addPad(96, [50, 57, 64, 69], 4.2, 0.21);
  addMelody(96, [[0.0, 74, 1.0, 0.52], [1.0, 76, 1.0, 0.54], [2.0, 77, 1.8, 0.58]]);

  // Bar 26: Bbmaj7
  addLH(100, 46, 53, 60, 62, 0.31);
  addPad(100, [46, 58, 62, 69], 4.2, 0.20);
  addMelody(100, [[0.0, 77, 1.4, 0.54], [1.5, 74, 1.2, 0.50], [2.75, 70, 1.4, 0.46]]);

  // Bar 27: Gm7 -> Bb/C
  addLH(104, 48, 55, 62, 65, 0.30);
  addPad(104, [48, 58, 62, 65], 4.2, 0.19);
  addMelody(104, [[0.0, 72, 1.6, 0.50], [1.75, 74, 1.1, 0.48], [3.0, 72, 1.3, 0.46]]);

  // Bar 28: C7sus4 -> C
  addLH(108, 48, 55, 60, 64, 0.29);
  addPad(108, [48, 55, 62, 64], 4.2, 0.18);
  addMelody(108, [[0.0, 70, 1.8, 0.46], [2.0, 69, 1.2, 0.44], [3.25, 67, 1.2, 0.42]]);

  // --- SECTION E: Gentle Resolving Outro (Bars 29-32, beats 112..128) ---
  // Bar 29: Fmaj9
  addLH(112, 41, 48, 55, 57, 0.28);
  addPad(112, [53, 60, 64, 69], 4.2, 0.17);
  addMelody(112, [[0.0, 69, 1.8, 0.46], [2.0, 72, 1.8, 0.48]]);

  // Bar 30: Dm9
  addLH(116, 38, 45, 52, 53, 0.26);
  addPad(116, [50, 57, 64, 69], 4.2, 0.16);
  addMelody(116, [[0.0, 74, 1.8, 0.46], [2.0, 69, 1.8, 0.42]]);

  // Bar 31: Bbmaj9 -> Csus4
  addLH(120, 46, 53, 60, 62, 0.25);
  addPad(120, [46, 58, 62, 69], 4.2, 0.15);
  addMelody(120, [[0.0, 67, 2.0, 0.42], [2.25, 69, 1.8, 0.42]]);

  // Bar 32: Fmaj9 (warm open sustain leading back to bar 1)
  PIANO_SCORE.push([124.0, 41, 4.4, 0.27], [124.6, 48, 3.8, 0.22], [125.2, 55, 3.4, 0.22], [125.8, 57, 3.0, 0.22]);
  addPad(124, [53, 60, 64, 69], 4.4, 0.15);
  addMelody(124, [[0.0, 69, 3.8, 0.42], [2.0, 72, 2.4, 0.40]]);

  // Sort chronologically for lookahead scheduler
  PIANO_SCORE.sort((a, b) => a[0] - b[0]);
  PAD_SCORE.sort((a, b) => a[0] - b[0]);

  const LOOP_BEATS = 128;
  const TARGET_GAIN = 0.46;

  let ctx = null;
  let master = null;
  let dryBus = null;
  let wetBus = null;
  let padBus = null;
  let noiseBuf = null;
  let timer = null;
  let playing = false;
  let loopStart = 0;
  let nextPianoIdx = 0;
  let nextPadIdx = 0;
  const listeners = new Set();

  function notify() {
    listeners.forEach((fn) => {
      try {
        fn(playing);
      } catch {}
    });
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function createImpulse(audioCtx, seconds) {
    const rate = audioCtx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = audioCtx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp1 = 0;
      let lp2 = 0;
      for (let i = 0; i < len; i++) {
        // Early reflection bloom + warm late tail
        const t = i / len;
        const env = (t < 0.02 ? t / 0.02 : 1) * Math.pow(1 - t, 2.5);
        const white = (Math.random() * 2 - 1) * env;
        lp1 = lp1 + 0.24 * (white - lp1);
        lp2 = lp2 + 0.18 * (lp1 - lp2);
        data[i] = lp2;
      }
    }
    return buf;
  }

  function createHammerNoise(audioCtx) {
    const len = Math.floor(audioCtx.sampleRate * 0.03);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    return buf;
  }

  function ensureGraph() {
    if (ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    ctx = new AudioCtx();

    // Master limiter/compressor for studio glue
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 3;
    comp.attack.value = 0.012;
    comp.release.value = 0.22;

    // Warm soundboard EQ
    const bodyWarmth = ctx.createBiquadFilter();
    bodyWarmth.type = "peaking";
    bodyWarmth.frequency.value = 215;
    bodyWarmth.Q.value = 0.8;
    bodyWarmth.gain.value = 3.2;

    const airSmooth = ctx.createBiquadFilter();
    airSmooth.type = "highshelf";
    airSmooth.frequency.value = 3400;
    airSmooth.gain.value = -3.5;

    master = ctx.createGain();
    master.gain.value = 0.0001;

    bodyWarmth.connect(airSmooth);
    airSmooth.connect(comp);
    comp.connect(master);
    master.connect(ctx.destination);

    dryBus = ctx.createGain();
    dryBus.gain.value = 0.78;
    dryBus.connect(bodyWarmth);

    const convolver = ctx.createConvolver();
    convolver.buffer = createImpulse(ctx, 3.1);

    wetBus = ctx.createGain();
    wetBus.gain.value = 0.42;
    wetBus.connect(convolver);
    convolver.connect(bodyWarmth);

    // Subtle warm string pad bus
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 680;
    padFilter.Q.value = 0.5;
    padFilter.connect(dryBus);
    padFilter.connect(wetBus);

    padBus = ctx.createGain();
    padBus.gain.value = 0.36;
    padBus.connect(padFilter);

    noiseBuf = createHammerNoise(ctx);
    return true;
  }

  function playPianoNote(midi, when, durSec, vel) {
    if (!ctx || !dryBus || !wetBus) return;
    const f0 = midiToFreq(midi);
    // Real piano string inharmonicity B
    const B = 0.00032;
    const f2 = f0 * 2 * Math.sqrt(1 + B * 4);
    const f3 = f0 * 3 * Math.sqrt(1 + B * 9);

    // Stereo position across keyboard: bass left (-0.35), treble right (+0.35)
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) {
      const p = Math.max(-0.38, Math.min(0.38, ((midi - 60) / 28) * 0.35));
      pan.pan.setValueAtTime(p, when);
    }

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 0.65;
    const bright = Math.min(f0 * (3.2 + vel * 3.8), 3600);
    const warm = Math.max(f0 * 1.45, 220);
    filter.frequency.setValueAtTime(bright, when);
    filter.frequency.exponentialRampToValueAtTime(warm, when + Math.min(durSec * 0.65, 1.35));

    const env = ctx.createGain();
    const peak = Math.max(0.018, vel * 0.24);
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(peak, when + 0.012);
    env.gain.exponentialRampToValueAtTime(peak * 0.52, when + 0.22);
    env.gain.exponentialRampToValueAtTime(0.0007, when + durSec);

    // Dual detuned unison strings for rich acoustic body
    const oscA = ctx.createOscillator();
    oscA.type = "triangle";
    oscA.frequency.setValueAtTime(f0 * 0.9993, when);

    const oscB = ctx.createOscillator();
    oscB.type = "sine";
    oscB.frequency.setValueAtTime(f0 * 1.0007, when);

    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(f2, when);

    const osc3 = ctx.createOscillator();
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(f3, when);

    const gA = ctx.createGain();
    gA.gain.value = 0.42;
    const gB = ctx.createGain();
    gB.gain.value = 0.58;
    const g2 = ctx.createGain();
    g2.gain.value = 0.22;
    const g3 = ctx.createGain();
    g3.gain.value = 0.07;

    oscA.connect(gA);
    oscB.connect(gB);
    osc2.connect(g2);
    osc3.connect(g3);
    gA.connect(filter);
    gB.connect(filter);
    g2.connect(filter);
    g3.connect(filter);

    // Subtle felt hammer transient on expressive notes
    if (noiseBuf && vel > 0.34) {
      const hSrc = ctx.createBufferSource();
      hSrc.buffer = noiseBuf;
      const hBp = ctx.createBiquadFilter();
      hBp.type = "bandpass";
      hBp.frequency.value = Math.min(Math.max(f0 * 2.2, 320), 1200);
      hBp.Q.value = 1.2;
      const hGain = ctx.createGain();
      hGain.gain.setValueAtTime(vel * 0.045, when);
      hSrc.connect(hBp);
      hBp.connect(hGain);
      hGain.connect(env);
      hSrc.start(when);
      hSrc.stop(when + 0.035);
    }

    filter.connect(env);
    if (pan) {
      env.connect(pan);
      pan.connect(dryBus);
      pan.connect(wetBus);
    } else {
      env.connect(dryBus);
      env.connect(wetBus);
    }

    const stopAt = when + durSec + 0.06;
    oscA.start(when);
    oscB.start(when);
    osc2.start(when);
    osc3.start(when);
    oscA.stop(stopAt);
    oscB.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  function playPadChord(notes, when, durSec, vel) {
    if (!ctx || !padBus) return;
    const attack = 1.05;
    const release = 1.15;
    const total = durSec + release;

    const env = ctx.createGain();
    const peak = (vel * 0.14) / Math.max(1, Math.sqrt(notes.length));
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(peak, when + attack);
    env.gain.setValueAtTime(peak, when + durSec);
    env.gain.exponentialRampToValueAtTime(0.0005, when + total);
    env.connect(padBus);

    for (const midi of notes) {
      const freq = midiToFreq(midi);
      const o1 = ctx.createOscillator();
      o1.type = "sawtooth";
      o1.frequency.setValueAtTime(freq * 0.997, when);

      const o2 = ctx.createOscillator();
      o2.type = "triangle";
      o2.frequency.setValueAtTime(freq * 1.003, when);

      const g1 = ctx.createGain();
      g1.gain.value = 0.35;
      const g2 = ctx.createGain();
      g2.gain.value = 0.65;

      o1.connect(g1);
      o2.connect(g2);
      g1.connect(env);
      g2.connect(env);

      o1.start(when);
      o2.start(when);
      o1.stop(when + total + 0.05);
      o2.stop(when + total + 0.05);
    }
  }

  function tick() {
    if (!playing || !ctx) return;
    const horizon = ctx.currentTime + 0.7;

    while (true) {
      const idx = nextPianoIdx % PIANO_SCORE.length;
      const cycle = Math.floor(nextPianoIdx / PIANO_SCORE.length);
      const item = PIANO_SCORE[idx];
      const when = loopStart + (cycle * LOOP_BEATS + item[0]) * BEAT;
      if (when > horizon) break;
      const jitter = (Math.random() - 0.5) * 0.012;
      playPianoNote(item[1], Math.max(ctx.currentTime + 0.02, when + jitter), item[2] * BEAT, item[3]);
      nextPianoIdx++;
    }

    while (true) {
      const idx = nextPadIdx % PAD_SCORE.length;
      const cycle = Math.floor(nextPadIdx / PAD_SCORE.length);
      const item = PAD_SCORE[idx];
      const when = loopStart + (cycle * LOOP_BEATS + item[0]) * BEAT;
      if (when > horizon) break;
      playPadChord(item[1], Math.max(ctx.currentTime + 0.02, when), item[2] * BEAT, item[3]);
      nextPadIdx++;
    }
  }

  function start() {
    const cfg = window.WEDDING_DATA && window.WEDDING_DATA.music;
    if (cfg && cfg.enabled === false) return;
    if (!ensureGraph()) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    if (playing) return;

    playing = true;
    loopStart = ctx.currentTime + 0.08;
    nextPianoIdx = 0;
    nextPadIdx = 0;

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.linearRampToValueAtTime(TARGET_GAIN, now + 1.2);

    tick();
    timer = window.setInterval(tick, 120);
    notify();
  }

  function pause() {
    if (!ctx || !playing) return;
    playing = false;
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    notify();
  }

  function toggle() {
    if (playing) {
      pause();
    } else {
      start();
    }
    return playing;
  }

  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden && playing) {
      ctx.suspend().catch(() => {});
    } else if (!document.hidden && playing && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  });

  window.PIANO_BGM = {
    start,
    pause,
    toggle,
    isPlaying: () => playing,
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
})();
