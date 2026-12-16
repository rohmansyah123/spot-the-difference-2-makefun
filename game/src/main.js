// main.js — Morning Train: game state, HUD, magnifier lens, input and shots.
// Two 600x520 pictures side by side; click (either picture) where they differ.
import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { rr, box, rbox, circ, ell, tri, line, ring, grad, text } from './paint.js';
import { ensureAudio, setMuted, isMuted, sfxFound, sfxWrong, sfxHint, sfxWhistle, sfxWin, sfxLose, startAmbience } from './audio.js';

const W = 1280, H = 720;
const PANELS = [{ x: 28, y: 104 }, { x: 652, y: 104 }];
const canvas = document.getElementById('game');
const c = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const G = {
  state: 'cover', scene: 0, found: new Set(), foundAt: new Map(),
  score: 0, streak: 0, bestStreak: 0, hearts: 3, hints: 2, hintsUsed: 0,
  timeLeft: 0, totalTime: 0, message: '', messageUntil: 0,
  hintIdx: -1, hintUntil: 0, wrongAt: null, particles: [],
  mouse: { x: -999, y: -999, panel: -1 }, cursor: { x: 300, y: 260, on: false },
  stars: [], sceneStartScore: 0, frozen: false, t: 0,
};

function scene() { return SCENES[G.scene]; }
function remaining() { return scene().diffs.length - G.found.size; }
function say(msg) { G.message = msg; G.messageUntil = G.t + 3.2; statusEl.textContent = msg; }

function startScene(i, keepScore = true) {
  G.scene = i; G.found = new Set(); G.foundAt = new Map();
  G.hearts = 3; G.hints = 2; G.hintsUsed = 0; G.streak = 0;
  G.timeLeft = scene().time; G.hintIdx = -1; G.wrongAt = null; G.particles = [];
  if (!keepScore) { G.score = 0; G.stars = []; G.totalTime = 0; }
  G.sceneStartScore = G.score;
  G.state = 'play';
  say(`${scene().name} — find ${scene().diffs.length} differences!`);
}
function startGame() { ensureAudio(); startAmbience(); startScene(0, false); }

function guess(panel, lx, ly) {
  if (G.state !== 'play') return;
  ensureAudio(); startAmbience();
  const diffs = scene().diffs;
  let hit = -1, best = 1e9;
  diffs.forEach((d, i) => {
    if (G.found.has(i)) return;
    const dist = Math.hypot(lx - d.x, ly - d.y);
    if (dist <= d.r && dist < best) { best = dist; hit = i; }
  });
  if (hit >= 0) {
    G.found.add(hit); G.foundAt.set(hit, G.t);
    G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
    const pts = 100 + (G.streak - 1) * 25;
    G.score += pts;
    sfxFound(G.streak);
    burst(panel, diffs[hit].x, diffs[hit].y);
    say(`+${pts}  ${diffs[hit].label}. ${remaining()} to go.`);
    if (G.hintIdx === hit) G.hintIdx = -1;
    if (remaining() === 0) sceneCleared();
  } else {
    G.hearts--; G.streak = 0; G.score = Math.max(0, G.score - 50);
    G.wrongAt = { panel, x: lx, y: ly, at: G.t };
    sfxWrong();
    say(G.hearts > 0 ? `Not a difference. ${G.hearts} ${G.hearts === 1 ? 'heart' : 'hearts'} left.` : 'Out of hearts!');
    if (G.hearts <= 0) { G.state = 'lose'; sfxLose(); }
  }
}
function sceneCleared() {
  const timeBonus = Math.round(G.timeLeft) * 5;
  G.score += timeBonus;
  const stars = G.hearts === 3 && G.hintsUsed === 0 ? 3 : (G.hearts >= 2 ? 2 : 1);
  G.stars[G.scene] = Math.max(G.stars[G.scene] || 0, stars);
  if (G.scene === SCENES.length - 1) { G.state = 'win'; sfxWin(); saveBest(); }
  else { G.state = 'clear'; sfxWhistle(); }
  say(`Scene complete! Time bonus +${timeBonus}.`);
}
function useHint() {
  if (G.state !== 'play' || G.hints <= 0) { if (G.hints <= 0) say('No hints left in this scene.'); return; }
  ensureAudio();
  const left = scene().diffs.map((d, i) => i).filter(i => !G.found.has(i));
  if (!left.length) return;
  G.hintIdx = left[Math.floor(Math.random() * left.length)];
  G.hintUntil = G.t + 2.6; G.hints--; G.hintsUsed++;
  G.score = Math.max(0, G.score - 75); G.streak = 0;
  sfxHint(); say('Hint: watch the pulsing ring (−75).');
}
function burst(panel, lx, ly) {
  const p = PANELS[panel];
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 130;
    G.particles.push({ x: p.x + lx, y: p.y + ly, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40,
      at: G.t, life: 0.7 + Math.random() * 0.4, col: ['#ffd23e', '#2ecc71', '#ef7fae', '#ffffff'][i % 4] });
  }
}
function saveBest() {
  try { const b = Number(localStorage.getItem('morning-train-best') || 0);
    if (G.score > b) localStorage.setItem('morning-train-best', String(G.score)); } catch {}
}
function bestScore() { try { return Number(localStorage.getItem('morning-train-best') || 0); } catch { return 0; } }

// ---------- drawing ----------
const BUTTONS = [
  { id: 'hint', label: 'Hint (H)', x: 28, y: 648, w: 150, h: 52 },
  { id: 'pause', label: 'Pause (P)', x: 192, y: 648, w: 150, h: 52 },
  { id: 'restart', label: 'Restart (R)', x: 356, y: 648, w: 170, h: 52 },
  { id: 'mute', label: 'Sound (M)', x: 1102, y: 648, w: 150, h: 52 },
];
function drawBackground() {
  grad(c, 0, 0, W, H, [[0, '#1b2447'], [0.6, '#232f5c'], [1, '#2c3866']]);
  for (let i = 0; i < 46; i++) { const x = (i * 173) % W, y = (i * 97) % 96;
    circ(c, x, y, 1.6, 'rgba(255,246,214,.5)'); }
}
function heart(x, y, s, filled) {
  c.beginPath();
  c.moveTo(x, y + 10 * s);
  c.bezierCurveTo(x - 16 * s, y - 4 * s, x - 8 * s, y - 16 * s, x, y - 6 * s);
  c.bezierCurveTo(x + 8 * s, y - 16 * s, x + 16 * s, y - 4 * s, x, y + 10 * s);
  c.fillStyle = filled ? '#ef476f' : 'rgba(255,255,255,.18)'; c.fill();
}
function drawHUD() {
  text(c, 'MORNING TRAIN', 28, 34, 30, '#ffd23e', 'left', 800);
  text(c, `${G.scene + 1} / ${SCENES.length}  ·  ${scene().name}`, 28, 68, 19, '#cfe0ff', 'left', 600);
  // remaining counter, big and central
  rbox(c, 492, 12, 296, 72, 16, 'rgba(255,255,255,.1)');
  text(c, `${remaining()}`, 576, 48, 46, '#ffffff', 'center', 800);
  text(c, remaining() === 1 ? 'difference left' : 'differences left', 692, 48, 19, '#cfe0ff', 'left', 600);
  scene().diffs.forEach((d, i) => {
    circ(c, 522 + i * 26, 74, 7, G.found.has(i) ? '#2ecc71' : 'rgba(255,255,255,.25)');
    if (G.found.has(i)) text(c, '✓', 522 + i * 26, 75, 10, '#0d2b1a');
  });
  // score / streak / hearts / timer / hints
  text(c, `SCORE ${G.score}`, 1252, 30, 24, '#ffffff', 'right', 800);
  if (G.streak >= 2) text(c, `STREAK ×${G.streak}  +${(G.streak - 1) * 25}`, 1252, 58, 17, '#ffd23e', 'right', 700);
  for (let i = 0; i < 3; i++) heart(852 + i * 36, 40, 1.15, i < G.hearts);
  const secs = Math.max(0, Math.ceil(G.timeLeft));
  const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, '0');
  text(c, `${mm}:${ss}`, 852, 74, 22, secs <= 20 && G.state === 'play' ? '#ef476f' : '#cfe0ff', 'left', 800);
  // timer bar under the panels' top edge
  const frac = Math.max(0, G.timeLeft / scene().time);
  rbox(c, 28, 92, 1224, 7, 3, 'rgba(255,255,255,.16)');
  if (frac > 0) rbox(c, 28, 92, 1224 * frac, 7, 3, frac < 0.15 ? '#ef476f' : '#2ecc71');
  text(c, `Hints: ${'●'.repeat(G.hints)}${'○'.repeat(2 - G.hints)}`, 986, 74, 17, '#cfe0ff', 'left', 600);
}
function drawPanel(idx) {
  const p = PANELS[idx], alt = idx === 1;
  c.save();
  rr(c, p.x, p.y, PANEL_W, PANEL_H, 14); c.clip();
  c.translate(p.x, p.y);
  scene().draw(c, alt, G.t);
  // found markers on BOTH pictures
  scene().diffs.forEach((d, i) => {
    if (!G.found.has(i)) return;
    const age = G.t - (G.foundAt.get(i) ?? 0);
    const pop = age < 0.35 ? 1 + Math.sin(age / 0.35 * Math.PI) * 0.35 : 1;
    const r = (d.r * 0.82 + 6) * pop;
    ring(c, d.x, d.y, r, 6, 'rgba(20,60,35,.55)');
    ring(c, d.x, d.y, r, 4, '#2ecc71');
    circ(c, d.x + r * 0.72, d.y - r * 0.72, 12, '#2ecc71');
    text(c, '✓', d.x + r * 0.72, d.y - r * 0.72 + 1, 15, '#ffffff');
  });
  // hint pulse
  if (G.hintIdx >= 0 && G.t < G.hintUntil) {
    const d = scene().diffs[G.hintIdx];
    const r = d.r + 14 + Math.sin(G.t * 9) * 7;
    ring(c, d.x, d.y, r, 5, '#ffd23e'); ring(c, d.x, d.y, r + 9, 2.5, 'rgba(255,210,62,.6)');
  }
  // wrong-click X
  if (G.wrongAt && G.wrongAt.panel === idx && G.t - G.wrongAt.at < 0.7) {
    const { x, y } = G.wrongAt, s = 15;
    line(c, x - s, y - s, x + s, y + s, 6, '#ef476f');
    line(c, x + s, y - s, x - s, y + s, 6, '#ef476f');
  }
  // keyboard cursor
  if (G.cursor.on && G.state === 'play') {
    ring(c, G.cursor.x, G.cursor.y, 22, 3, '#ffd23e');
    line(c, G.cursor.x - 30, G.cursor.y, G.cursor.x - 12, G.cursor.y, 3, '#ffd23e');
    line(c, G.cursor.x + 12, G.cursor.y, G.cursor.x + 30, G.cursor.y, 3, '#ffd23e');
    line(c, G.cursor.x, G.cursor.y - 30, G.cursor.x, G.cursor.y - 12, 3, '#ffd23e');
    line(c, G.cursor.x, G.cursor.y + 12, G.cursor.x, G.cursor.y + 30, 3, '#ffd23e');
  }
  c.restore();
  rr(c, p.x, p.y, PANEL_W, PANEL_H, 14); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.35)'; c.stroke();
  rbox(c, p.x + 14, p.y + 12, alt ? 92 : 76, 30, 15, 'rgba(20,26,56,.72)');
  text(c, alt ? 'CHANGED' : 'ORIGINAL', p.x + (alt ? 60 : 52), p.y + 28, 15, '#ffffff');
}
// Magnifier lens: a 1.9x zoom of the picture under the mouse.
function drawLens() {
  if (G.state !== 'play' || G.mouse.panel < 0) return;
  const p = PANELS[G.mouse.panel];
  const lx = G.mouse.x - p.x, ly = G.mouse.y - p.y, R = 92, Z = 1.9;
  c.save();
  c.beginPath(); c.arc(G.mouse.x, G.mouse.y, R, 0, Math.PI * 2); c.clip();
  c.translate(G.mouse.x, G.mouse.y); c.scale(Z, Z); c.translate(-lx, -ly);
  scene().draw(c, G.mouse.panel === 1, G.t);
  scene().diffs.forEach((d, i) => { if (G.found.has(i)) ring(c, d.x, d.y, d.r * 0.82 + 6, 3, '#2ecc71'); });
  c.restore();
  ring(c, G.mouse.x, G.mouse.y, R, 7, '#f4c95d');
  ring(c, G.mouse.x, G.mouse.y, R + 5, 3, '#8a5a36');
  line(c, G.mouse.x + R * 0.72, G.mouse.y + R * 0.72, G.mouse.x + R * 0.72 + 44, G.mouse.y + R * 0.72 + 44, 15, '#8a5a36');
  circ(c, G.mouse.x, G.mouse.y, 3.5, '#ef476f');
}
function drawParticles() {
  G.particles = G.particles.filter(pt => G.t - pt.at < pt.life);
  for (const pt of G.particles) {
    const age = G.t - pt.at;
    circ(c, pt.x + pt.vx * age, pt.y + pt.vy * age + 160 * age * age, 4.5 * (1 - age / pt.life), pt.col);
  }
}
function drawFooter() {
  for (const b of BUTTONS) {
    const off = (b.id === 'hint' && G.hints <= 0);
    rbox(c, b.x, b.y, b.w, b.h, 14, off ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.16)');
    rr(c, b.x, b.y, b.w, b.h, 14); c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.35)'; c.stroke();
    const label = b.id === 'mute' ? (isMuted() ? 'Muted (M)' : 'Sound (M)')
      : b.id === 'pause' ? (G.state === 'paused' ? 'Resume (P)' : 'Pause (P)')
      : b.id === 'hint' ? `Hint ×${G.hints} (H)` : b.label;
    text(c, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 19, off ? 'rgba(255,255,255,.4)' : '#ffffff');
  }
  if (G.t < G.messageUntil && G.message)
    text(c, G.message, 814, 676, 19, '#ffe9a8', 'center', 700);
  else
    text(c, 'Click a difference · lens follows mouse · arrows + Enter', 814, 676, 18, 'rgba(207,224,255,.85)');
}
function overlayCard(w, h) {
  box(c, 0, 0, W, H, 'rgba(16,20,44,.28)');
  rbox(c, (W - w) / 2, (H - h) / 2, w, h, 24, 'rgba(24,32,68,.96)');
  rr(c, (W - w) / 2, (H - h) / 2, w, h, 24); c.lineWidth = 3; c.strokeStyle = '#f4c95d'; c.stroke();
  return { x: (W - w) / 2, y: (H - h) / 2, w, h };
}
function starRow(x, y, n, s = 1) {
  for (let i = 0; i < 3; i++) {
    const cx = x + (i - 1) * 54 * s, cy = y;
    c.beginPath();
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = (k % 2 ? 11 : 24) * s;
      const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      k ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.closePath(); c.fillStyle = i < n ? '#ffd23e' : 'rgba(255,255,255,.18)'; c.fill();
  }
}
function drawOverlays() {
  if (G.state === 'cover') {
    const b = overlayCard(720, 404);
    text(c, '🚂  MORNING TRAIN', W / 2, b.y + 74, 52, '#ffd23e', 'center', 800);
    text(c, 'Spot the Difference', W / 2, b.y + 126, 34, '#ffffff', 'center', 700);
    text(c, 'Four hand-drawn scenes along one railway line.', W / 2, b.y + 178, 21, '#cfe0ff');
    text(c, 'Click where the two pictures differ — on either picture.', W / 2, b.y + 210, 21, '#cfe0ff');
    text(c, 'The magnifier lens follows your mouse. Streaks score more;', W / 2, b.y + 242, 21, '#cfe0ff');
    text(c, 'a wrong click costs a heart. 3 hearts, 2 hints per scene.', W / 2, b.y + 274, 21, '#cfe0ff');
    rbox(c, W / 2 - 170, b.y + 308, 340, 64, 18, '#2ecc71');
    text(c, '▶  START THE JOURNEY', W / 2, b.y + 341, 25, '#0d2b1a', 'center', 800);
    const best = bestScore();
    text(c, best ? `Best score: ${best}   ·   Enter to start` : 'Press Enter or click to start', W / 2, b.y + 400, 17, 'rgba(207,224,255,.8)');
  } else if (G.state === 'paused') {
    const b = overlayCard(520, 240);
    text(c, '⏸  PAUSED', W / 2, b.y + 80, 42, '#ffffff', 'center', 800);
    text(c, 'The train waits for you. Press P to continue.', W / 2, b.y + 140, 20, '#cfe0ff');
    text(c, `${remaining()} differences left in ${scene().name}`, W / 2, b.y + 182, 19, '#ffd23e');
  } else if (G.state === 'clear') {
    const b = overlayCard(640, 360);
    text(c, '🎉  SCENE COMPLETE!', W / 2, b.y + 66, 40, '#2ecc71', 'center', 800);
    starRow(W / 2, b.y + 128, G.stars[G.scene] || 1, 1.15);
    text(c, `${scene().name} — every difference found`, W / 2, b.y + 182, 21, '#cfe0ff');
    text(c, `Score ${G.score}   ·   Best streak ×${G.bestStreak}`, W / 2, b.y + 220, 21, '#ffffff');
    rbox(c, W / 2 - 190, b.y + 252, 380, 62, 18, '#2ecc71');
    text(c, `NEXT: ${SCENES[G.scene + 1].name.toUpperCase()}  ▶`, W / 2, b.y + 284, 22, '#0d2b1a', 'center', 800);
  } else if (G.state === 'win') {
    const b = overlayCard(700, 420);
    text(c, '🏆  JOURNEY COMPLETE!', W / 2, b.y + 70, 44, '#ffd23e', 'center', 800);
    const total = G.stars.reduce((a, s) => a + (s || 0), 0);
    text(c, `All ${SCENES.reduce((a, s) => a + s.diffs.length, 0)} differences found across 4 scenes`, W / 2, b.y + 124, 22, '#cfe0ff');
    SCENES.forEach((s, i) => {
      text(c, s.name, W / 2 - 230, b.y + 168 + i * 42, 20, '#ffffff', 'left', 600);
      starRow(W / 2 + 170, b.y + 168 + i * 42, G.stars[i] || 0, 0.62);
    });
    text(c, `Final score ${G.score}   ·   ${total}/12 stars   ·   Best streak ×${G.bestStreak}`, W / 2, b.y + 348, 23, '#ffd23e', 'center', 700);
    rbox(c, W / 2 - 160, b.y + 366 - 6, 320, 0, 0, 'rgba(0,0,0,0)');
    text(c, 'Press Enter to ride again', W / 2, b.y + 392, 18, 'rgba(207,224,255,.85)');
  } else if (G.state === 'lose') {
    const b = overlayCard(600, 330);
    text(c, '💔  OUT OF HEARTS', W / 2, b.y + 72, 40, '#ef476f', 'center', 800);
    text(c, `${remaining()} differences were still hiding in ${scene().name}.`, W / 2, b.y + 132, 21, '#cfe0ff');
    text(c, `Score ${G.score}`, W / 2, b.y + 176, 24, '#ffffff', 'center', 700);
    rbox(c, W / 2 - 170, b.y + 212, 340, 62, 18, '#f4c95d');
    text(c, '↻  TRY THIS SCENE AGAIN', W / 2, b.y + 244, 22, '#3a2c10', 'center', 800);
  }
}
function draw() {
  drawBackground(); drawHUD();
  drawPanel(0); drawPanel(1);
  drawLens(); drawParticles(); drawFooter(); drawOverlays();
}

// ---------- input ----------
function toLogical(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
}
canvas.addEventListener('pointermove', e => {
  const m = toLogical(e); G.mouse.x = m.x; G.mouse.y = m.y;
  G.mouse.panel = PANELS.findIndex(p => m.x >= p.x && m.x < p.x + PANEL_W && m.y >= p.y && m.y < p.y + PANEL_H);
  G.cursor.on = false;
});
canvas.addEventListener('pointerdown', e => {
  const m = toLogical(e); ensureAudio();
  for (const b of BUTTONS) {
    if (m.x >= b.x && m.x <= b.x + b.w && m.y >= b.y && m.y <= b.y + b.h) { pressButton(b.id); return; }
  }
  if (G.state === 'cover') { startGame(); return; }
  if (G.state === 'clear') { startScene(G.scene + 1); return; }
  if (G.state === 'win') { startGame(); return; }
  if (G.state === 'lose') { G.score = G.sceneStartScore; startScene(G.scene); return; }
  if (G.state === 'paused') { G.state = 'play'; return; }
  const idx = PANELS.findIndex(p => m.x >= p.x && m.x < p.x + PANEL_W && m.y >= p.y && m.y < p.y + PANEL_H);
  if (idx >= 0) guess(idx, m.x - PANELS[idx].x, m.y - PANELS[idx].y);
});
function pressButton(id) {
  ensureAudio();
  if (id === 'hint') useHint();
  else if (id === 'pause') { if (G.state === 'play') G.state = 'paused'; else if (G.state === 'paused') G.state = 'play'; }
  else if (id === 'restart') { if (G.state !== 'cover') { G.score = G.sceneStartScore; startScene(G.scene); } }
  else if (id === 'mute') { setMuted(!isMuted()); say(isMuted() ? 'Sound off.' : 'Sound on.'); }
}
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
  ensureAudio();
  if (k === 'enter' || k === ' ') {
    if (G.state === 'cover' || G.state === 'win') startGame();
    else if (G.state === 'clear') startScene(G.scene + 1);
    else if (G.state === 'lose') { G.score = G.sceneStartScore; startScene(G.scene); }
    else if (G.state === 'play' && G.cursor.on) guess(0, G.cursor.x, G.cursor.y);
    return;
  }
  if (k === 'h') useHint();
  else if (k === 'p' || k === 'escape') pressButton('pause');
  else if (k === 'r') pressButton('restart');
  else if (k === 'm') pressButton('mute');
  else if (k.startsWith('arrow')) {
    G.cursor.on = true; G.mouse.panel = -1;
    const step = e.shiftKey ? 48 : 16;
    if (k === 'arrowleft') G.cursor.x = Math.max(8, G.cursor.x - step);
    if (k === 'arrowright') G.cursor.x = Math.min(PANEL_W - 8, G.cursor.x + step);
    if (k === 'arrowup') G.cursor.y = Math.max(8, G.cursor.y - step);
    if (k === 'arrowdown') G.cursor.y = Math.min(PANEL_H - 8, G.cursor.y + step);
  }
});

// ---------- deterministic screenshot setups (?shot=...) ----------
function setupShot(name) {
  G.frozen = true; G.t = 1.3;
  const foundUpTo = (n) => { for (let i = 0; i < n; i++) { G.found.add(i); G.foundAt.set(i, -10); } };
  if (name === 'cover') { startScene(0, false); G.state = 'cover'; foundUpTo(3);
    G.score = 350; G.streak = 3; G.timeLeft = 118; }
  else if (name === 'play') { startScene(0, false); foundUpTo(3);
    G.score = 350; G.streak = 3; G.timeLeft = 118;
    G.mouse = { x: PANELS[0].x + 452, y: PANELS[0].y + 442, panel: 0 };
    say('+150  The station clock shows a different time. 5 to go.'); G.messageUntil = 99; }
  else if (name === 'scene3') { startScene(2, false); foundUpTo(4);
    G.score = 1625; G.streak = 4; G.timeLeft = 96; G.hearts = 3;
    G.mouse = { x: PANELS[1].x + 334, y: PANELS[1].y + 478, panel: 1 };
    say('+175  The balloon changed colour. 5 to go.'); G.messageUntil = 99; }
  else if (name === 'scene2') { startScene(1, false); foundUpTo(3);
    G.score = 980; G.streak = 3; G.timeLeft = 104; }
  else if (name === 'scene4') { startScene(3, false); foundUpTo(4);
    G.score = 3100; G.streak = 4; G.timeLeft = 121; }
  else if (name === 'win') { startScene(3, false); foundUpTo(10);
    G.stars = [3, 3, 2, 3]; G.score = 4380; G.bestStreak = 9; G.timeLeft = 64; G.state = 'win'; }
  G.t = 1.3;
}

// ---------- main loop ----------
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr);
}
window.addEventListener('resize', resize); resize();
if (shot) setupShot(shot); else { G.timeLeft = SCENES[0].time; }
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!G.frozen) {
    G.t += dt;
    if (G.state === 'play') {
      G.timeLeft -= dt; G.totalTime += dt;
      if (G.timeLeft <= 0) { G.timeLeft = 0; G.state = 'lose'; sfxLose(); say('Time is up!'); }
    }
  }
  const scale = Math.min(canvas.width / W, canvas.height / H);
  c.setTransform(scale, 0, 0, scale, (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
