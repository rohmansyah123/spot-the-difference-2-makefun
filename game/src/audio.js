// audio.js — tiny WebAudio synth: chimes, buzzes and a soft train ambience.
// No audio files; everything is oscillators created on the first user gesture.

let ctx = null, master = null, muted = false, ambienceOn = false;

export function ensureAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5;
    master.connect(ctx.destination);
  } catch { ctx = null; }
}
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.5; }
export function isMuted() { return muted; }

function tone(freq, t0, dur, type = 'sine', vol = 0.22, slideTo = null) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05);
}
// A rising two-note chime; pitch climbs with the current streak.
export function sfxFound(streak) {
  if (!ctx) return; const t = ctx.currentTime, base = 660 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, t, 0.16, 'sine', 0.24); tone(base * 1.5, t + 0.07, 0.24, 'sine', 0.22);
  tone(base * 2, t + 0.07, 0.18, 'triangle', 0.08);
}
export function sfxWrong() {
  if (!ctx) return; const t = ctx.currentTime;
  tone(180, t, 0.22, 'sawtooth', 0.10, 120); tone(92, t, 0.22, 'square', 0.05, 70);
}
export function sfxHint() {
  if (!ctx) return; const t = ctx.currentTime;
  tone(1180, t, 0.3, 'sine', 0.12, 1560);
}
export function sfxWhistle() { // two-tone train whistle on scene clear
  if (!ctx) return; const t = ctx.currentTime;
  tone(622, t, 0.5, 'triangle', 0.16); tone(466, t, 0.5, 'triangle', 0.14);
  tone(622, t + 0.58, 0.8, 'triangle', 0.16); tone(466, t + 0.58, 0.8, 'triangle', 0.14);
}
export function sfxWin() {
  if (!ctx) return; const t = ctx.currentTime;
  [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.13, 0.4, 'triangle', 0.2));
  tone(1318, t + 0.55, 0.7, 'sine', 0.16);
}
export function sfxLose() {
  if (!ctx) return; const t = ctx.currentTime;
  [392, 370, 349, 311].forEach((f, i) => tone(f, t + i * 0.2, 0.35, 'triangle', 0.16));
}
// Gentle clickety-clack loop under the game, very quiet.
export function startAmbience() {
  if (!ctx || ambienceOn) return; ambienceOn = true;
  const clack = () => {
    if (!ctx) return; const t = ctx.currentTime;
    tone(140, t, 0.05, 'square', 0.018); tone(110, t + 0.11, 0.05, 'square', 0.015);
    setTimeout(clack, 1150 + Math.random() * 250);
  };
  clack();
}
