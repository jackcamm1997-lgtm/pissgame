// Web Audio API — all sounds are generated procedurally (no audio files needed).
// AudioContext is created lazily on the first user interaction to satisfy
// browser autoplay policies.

let ctx = null;
let streamNode = null;

function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  // iOS suspends the context between interactions; resume it
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// ---- Stream sound: filtered white noise (sounds like water) ----

export function startStream() {
  if (streamNode) return;
  const ac = getCtx();

  // Two-second looping noise buffer
  const bufLen = ac.sampleRate * 2;
  const buf    = ac.createBuffer(1, bufLen, ac.sampleRate);
  const data   = buf.getChannelData(0);
  for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;

  const source = ac.createBufferSource();
  source.buffer = buf;
  source.loop   = true;

  const filter = ac.createBiquadFilter();
  filter.type            = 'lowpass';
  filter.frequency.value = 900;
  filter.Q.value         = 0.8;

  const gain = ac.createGain();
  gain.gain.value = 0.12;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);
  source.start();

  streamNode = { source, gain };
}

export function stopStream() {
  if (!streamNode) return;
  const { source, gain } = streamNode;
  const ac = getCtx();
  gain.gain.setTargetAtTime(0, ac.currentTime, 0.06);
  setTimeout(() => {
    try { source.stop(); } catch (_) {}
    streamNode = null;
  }, 250);
}

// ---- Splash: short burst of filtered noise ----

export function playSplash() {
  const ac  = getCtx();
  const len = Math.floor(ac.sampleRate * 0.25);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d   = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.04));
  }

  const source = ac.createBufferSource();
  source.buffer = buf;

  const filter = ac.createBiquadFilter();
  filter.type            = 'lowpass';
  filter.frequency.value = 700;

  const gain = ac.createGain();
  gain.gain.value = 0.5;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);
  source.start();
}

// ---- Win jingle: three ascending sine tones ----

export function playWin() {
  const ac    = getCtx();
  const notes = [523.25, 659.25, 783.99]; // C5 E5 G5
  notes.forEach((freq, i) => {
    const osc  = ac.createOscillator();
    const gain = ac.createGain();
    osc.type            = 'sine';
    osc.frequency.value = freq;

    const t = ac.currentTime + i * 0.18;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.04);
    gain.gain.linearRampToValueAtTime(0,    t + 0.38);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t);
    osc.stop(t + 0.45);
  });
}

// ---- Fail sound: two descending tones ----

export function playFail() {
  const ac    = getCtx();
  const notes = [380, 260];
  notes.forEach((freq, i) => {
    const osc  = ac.createOscillator();
    const gain = ac.createGain();
    osc.type            = 'sawtooth';
    osc.frequency.value = freq;

    const t = ac.currentTime + i * 0.22;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.18, t + 0.04);
    gain.gain.linearRampToValueAtTime(0,    t + 0.28);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t);
    osc.stop(t + 0.35);
  });
}
