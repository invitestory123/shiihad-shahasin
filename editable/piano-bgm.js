/**
 * piano-bgm.js — Soft felt-piano waltz synthesizer using Web Audio API.
 * Self-contained with zero external audio dependencies.
 */
(function () {
  const BEAT = 0.87; // ~69 BPM gentle 3/4 waltz

  // 16-bar romantic waltz in F major: [beatOffset, midiNote, durationBeats, velocity]
  const SCORE = [
    // Bar 1: Fmaj7
    [0.0, 53, 2.8, 0.30], [0.95, 60, 1.9, 0.24], [1.9, 64, 1.4, 0.24],
    [0.0, 69, 1.2, 0.44], [1.0, 72, 1.2, 0.46], [2.0, 77, 1.8, 0.52],
    // Bar 2: C/E
    [3.0, 52, 2.8, 0.28], [3.95, 60, 1.9, 0.23], [4.9, 67, 1.4, 0.23],
    [3.0, 76, 2.1, 0.48], [5.0, 74, 1.2, 0.42],
    // Bar 3: Dm7
    [6.0, 50, 2.8, 0.30], [6.95, 57, 1.9, 0.24], [7.9, 65, 1.4, 0.24],
    [6.0, 72, 1.2, 0.46], [7.0, 69, 1.2, 0.42], [8.0, 65, 1.6, 0.40],
    // Bar 4: Bbmaj7
    [9.0, 46, 2.8, 0.30], [9.95, 53, 1.9, 0.24], [10.9, 62, 1.4, 0.24],
    [9.0, 67, 2.1, 0.42], [11.0, 69, 1.2, 0.44],
    // Bar 5: Gm7
    [12.0, 43, 2.8, 0.28], [12.95, 55, 1.9, 0.23], [13.9, 62, 1.4, 0.23],
    [12.0, 70, 1.2, 0.44], [13.0, 74, 1.2, 0.48], [14.0, 79, 1.8, 0.52],
    // Bar 6: C9sus4 -> C7
    [15.0, 48, 2.8, 0.30], [15.95, 55, 1.9, 0.24], [16.9, 60, 1.4, 0.23],
    [15.0, 77, 1.6, 0.48], [16.5, 76, 1.2, 0.44], [17.5, 74, 1.0, 0.40],
    // Bar 7: Fmaj7
    [18.0, 53, 2.8, 0.28], [18.95, 60, 1.9, 0.22], [19.9, 69, 1.6, 0.24],
    [18.0, 72, 3.0, 0.46],
    // Bar 8: C/E -> Am7
    [21.0, 52, 2.8, 0.26], [21.95, 57, 1.9, 0.22], [22.9, 64, 1.5, 0.22],
    [21.0, 69, 1.6, 0.40], [22.5, 72, 1.7, 0.44],

    // Bar 9: Bbmaj7
    [24.0, 46, 2.8, 0.30], [24.95, 58, 1.9, 0.24], [25.9, 62, 1.5, 0.24],
    [24.0, 74, 1.2, 0.46], [25.0, 77, 1.2, 0.50], [26.0, 81, 1.9, 0.54],
    // Bar 10: C7/Bb
    [27.0, 46, 2.8, 0.28], [27.95, 55, 1.9, 0.23], [28.9, 64, 1.5, 0.24],
    [27.0, 79, 2.1, 0.50], [29.0, 76, 1.2, 0.44],
    // Bar 11: Am7
    [30.0, 45, 2.8, 0.28], [30.95, 57, 1.9, 0.23], [31.9, 64, 1.5, 0.23],
    [30.0, 77, 1.2, 0.48], [31.0, 76, 1.2, 0.44], [32.0, 72, 1.6, 0.42],
    // Bar 12: Dm9
    [33.0, 50, 2.8, 0.30], [33.95, 57, 1.9, 0.24], [34.9, 64, 1.5, 0.24],
    [33.0, 74, 2.1, 0.46], [35.0, 69, 1.3, 0.40],
    // Bar 13: Gm7
    [36.0, 43, 2.8, 0.28], [36.95, 55, 1.9, 0.23], [37.9, 62, 1.5, 0.23],
    [36.0, 70, 1.2, 0.42], [37.0, 72, 1.2, 0.44], [38.0, 74, 1.6, 0.46],
    // Bar 14: C9sus4
    [39.0, 48, 2.8, 0.30], [39.95, 58, 1.9, 0.24], [40.9, 62, 1.5, 0.24],
    [39.0, 76, 2.1, 0.48], [41.0, 72, 1.3, 0.42],
    // Bar 15: Fadd9
    [42.0, 53, 2.8, 0.28], [42.95, 60, 1.9, 0.22], [43.9, 67, 1.6, 0.22],
    [42.0, 69, 3.0, 0.44],
    // Bar 16: Fmaj7 breath
    [45.0, 53, 2.8, 0.26], [45.95, 60, 1.9, 0.20], [46.9, 64, 1.6, 0.20],
    [45.0, 72, 2.6, 0.40],
  ];

  const LOOP_BEATS = 48;
  const TARGET_GAIN = 0.34;

  let ctx = null;
  let master = null;
  let dryBus = null;
  let wetBus = null;
  let timer = null;
  let playing = false;
  let loopStart = 0;
  let nextIdx = 0;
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
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.8);
        const white = (Math.random() * 2 - 1) * env;
        lp = lp + 0.28 * (white - lp);
        data[i] = lp;
      }
    }
    return buf;
  }

  function ensureGraph() {
    if (ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    dryBus = ctx.createGain();
    dryBus.gain.value = 0.78;
    dryBus.connect(master);

    const convolver = ctx.createConvolver();
    convolver.buffer = createImpulse(ctx, 2.6);

    wetBus = ctx.createGain();
    wetBus.gain.value = 0.36;
    wetBus.connect(convolver);
    convolver.connect(master);

    return true;
  }

  function playNote(midi, when, durSec, vel) {
    if (!ctx || !dryBus || !wetBus) return;
    const freq = midiToFreq(midi);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 0.6;
    const bright = Math.min(freq * 4.5, 2800);
    const warm = Math.max(freq * 1.35, 220);
    filter.frequency.setValueAtTime(bright, when);
    filter.frequency.exponentialRampToValueAtTime(warm, when + Math.min(durSec * 0.75, 1.5));

    const env = ctx.createGain();
    const peak = Math.max(0.02, vel * 0.24);
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(peak, when + 0.016);
    env.gain.exponentialRampToValueAtTime(peak * 0.56, when + 0.26);
    env.gain.exponentialRampToValueAtTime(0.0008, when + durSec);

    const osc1 = ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, when);

    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq, when);

    const osc3 = ctx.createOscillator();
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(freq * 2 + 0.35, when);

    const g1 = ctx.createGain();
    g1.gain.value = 0.48;
    const g2 = ctx.createGain();
    g2.gain.value = 0.68;
    const g3 = ctx.createGain();
    g3.gain.value = 0.18;

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);
    g1.connect(filter);
    g2.connect(filter);
    g3.connect(filter);

    filter.connect(env);
    env.connect(dryBus);
    env.connect(wetBus);

    const stopAt = when + durSec + 0.06;
    osc1.start(when);
    osc2.start(when);
    osc3.start(when);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  function tick() {
    if (!playing || !ctx) return;
    const horizon = ctx.currentTime + 0.65;
    while (true) {
      const note = SCORE[nextIdx];
      const when = loopStart + note[0] * BEAT;
      if (when > horizon) break;
      const jitter = (Math.random() - 0.5) * 0.014;
      playNote(note[1], Math.max(ctx.currentTime + 0.02, when + jitter), note[2] * BEAT, note[3]);
      nextIdx++;
      if (nextIdx >= SCORE.length) {
        nextIdx = 0;
        loopStart += LOOP_BEATS * BEAT;
      }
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
    nextIdx = 0;

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.linearRampToValueAtTime(TARGET_GAIN, now + 1.1);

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
