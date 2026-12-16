// scenes.js — the four hand-drawn pictures and their hidden differences.
// Each painter draws one 600x520 panel; `alt` (the right picture) flips the
// details listed in that scene's `diffs`, whose x/y/r are the click targets.
import { rr, box, rbox, circ, ell, tri, line, ring, grad, text, person, pine, cloud, bird, cat, suitcase, lampPost } from './paint.js';

export const PANEL_W = 600, PANEL_H = 520;

// ---------- Scene 1: Dawn Platform ----------
function drawPlatform(c, alt, t) {
  grad(c, 0, 0, 600, 520, [[0, '#7fb2e0'], [0.45, '#f6c98b'], [0.72, '#f9e3b8'], [1, '#e8d9b0']]);
  circ(c, 512, 92, 34, '#fff3c4'); circ(c, 512, 92, 46, 'rgba(255,240,190,.35)');
  cloud(c, 120, 58, 0.8); cloud(c, 380, 40, 0.6, 'rgba(255,255,255,.75)');
  bird(c, 240, 78, 1); bird(c, 282, 96, 0.75); bird(c, 448, 130, 0.85);
  // distant hills + pines
  tri(c, -20, 250, 180, 130, 340, 250, '#7d9b76'); tri(c, 220, 250, 430, 150, 620, 250, '#68855f');
  pine(c, 40, 258, 0.55); pine(c, 96, 262, 0.42); pine(c, 560, 256, 0.5);
  // station house (left)
  box(c, 8, 150, 168, 210, '#f2e2c4'); box(c, 8, 150, 168, 14, '#c96f4a');
  tri(c, -4, 152, 188, 152, 92, 104, '#a34d33');
  rbox(c, 24, 176, 52, 64, 4, '#bfe0ea'); line(c, 50, 176, 50, 240, 4, '#8a6a4a');
  rbox(c, 118, 268, 44, 92, 5, '#7a4a2e'); circ(c, 152, 316, 4, '#ffd678');
  // poster: sun (left) vs moon (right)
  rbox(c, 58, 162, 56, 68, 4, '#fdf6e0'); box(c, 58, 162, 56, 68, 'rgba(0,0,0,0)');
  rr(c, 58, 162, 56, 68, 4); c.lineWidth = 3; c.strokeStyle = '#8a6a4a'; c.stroke();
  if (!alt) { circ(c, 86, 192, 14, '#ffb340'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4;
      line(c, 86 + Math.cos(a) * 18, 192 + Math.sin(a) * 18, 86 + Math.cos(a) * 24, 192 + Math.sin(a) * 24, 3, '#ffb340'); } }
  else { circ(c, 86, 192, 14, '#5b6fa6'); circ(c, 94, 186, 12, '#fdf6e0');
    circ(c, 70, 176, 2.4, '#5b6fa6'); circ(c, 104, 212, 2.4, '#5b6fa6'); }
  text(c, 'VISIT', 86, 220, 11, '#7a4a2e');
  // platform sign: 1 vs 2
  box(c, 166, 84, 6, 76, '#2c3448');
  rbox(c, 140, 84, 58, 52, 8, '#274067'); text(c, alt ? '2' : '1', 169, 111, 36, '#ffffff');
  // canopy beam + hanging clock (hands differ)
  box(c, 0, 0, 600, 26, '#5d4030'); box(c, 0, 26, 600, 6, '#7a5540');
  for (let x = 30; x < 600; x += 90) box(c, x, 0, 10, 26, '#4c3426');
  line(c, 300, 26, 300, 54, 5, '#2c3448');
  circ(c, 300, 88, 34, '#fdf6e0'); ring(c, 300, 88, 34, 5, '#274067');
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6;
    line(c, 300 + Math.cos(a) * 27, 88 + Math.sin(a) * 27, 300 + Math.cos(a) * 31, 88 + Math.sin(a) * 31, 2.5, '#274067'); }
  const ha = alt ? -0.5 : -2.2, ma = alt ? 2.6 : 0.6; // ~7:05 vs ~6:40
  line(c, 300, 88, 300 + Math.cos(ha) * 17, 88 + Math.sin(ha) * 17, 5, '#22283c');
  line(c, 300, 88, 300 + Math.cos(ma) * 25, 88 + Math.sin(ma) * 25, 3.5, '#c0392b');
  circ(c, 300, 88, 4, '#274067');
  // the train (right)
  rbox(c, 196, 208, 404, 150, 16, '#1f7a72'); box(c, 196, 300, 404, 16, '#f4c95d');
  rbox(c, 196, 196, 404, 26, 12, '#175c56');
  for (let i = 0; i < 4; i++) { const wx = 222 + i * 92;
    rbox(c, wx, 232, 68, 58, 8, '#cfeaf2'); rr(c, wx, 232, 68, 58, 8);
    c.lineWidth = 3; c.strokeStyle = '#175c56'; c.stroke(); }
  // passenger in 2nd window: hat only on the left
  circ(c, 372, 262, 15, '#e8b08a'); ell(c, 372, 292, 20, 12, '#7a4a8e');
  if (!alt) { ell(c, 372, 248, 22, 6, '#c0392b'); rbox(c, 358, 230, 28, 20, 5, '#c0392b'); }
  else { c.beginPath(); c.arc(372, 258, 15, Math.PI, Math.PI * 2); c.fillStyle = '#333'; c.fill(); }
  circ(c, 280, 260, 13, '#c98a5e'); ell(c, 280, 290, 18, 11, '#31517d');
  circ(c, 464, 260, 13, '#e8b08a'); ell(c, 464, 290, 18, 11, '#a34d33');
  rbox(c, 540, 232, 48, 126, 6, '#175c56'); rbox(c, 548, 242, 32, 44, 5, '#cfeaf2');
  circ(c, 246, 372, 20, '#2c3448'); circ(c, 246, 372, 8, '#8b93a7');
  circ(c, 360, 372, 20, '#2c3448'); circ(c, 360, 372, 8, '#8b93a7');
  circ(c, 520, 372, 20, '#2c3448'); circ(c, 520, 372, 8, '#8b93a7');
  // platform ground
  box(c, 0, 392, 600, 128, '#c9b18c');
  box(c, 0, 392, 600, 10, '#e8d9b0'); box(c, 0, 402, 600, 5, '#f4c95d');
  for (let x = 12; x < 600; x += 46) box(c, x, 448, 30, 4, 'rgba(90,70,45,.35)');
  box(c, 0, 392, 196, 8, '#a34d33');
  // bench + travellers
  box(c, 36, 368, 110, 10, '#7a4a2e'); box(c, 36, 344, 110, 8, '#8a5a36');
  box(c, 44, 378, 8, 26, '#5d4030'); box(c, 130, 378, 8, 26, '#5d4030');
  person(c, 96, 404, 0.95, '#c0392b', '#e8b08a', { hat: '#f4c95d', bag: '#31517d' });
  person(c, 252, 412, 1.0, '#31517d', '#c98a5e', { scarf: '#f4c95d' });
  person(c, 330, 406, 0.9, '#5e8c4a', '#e8b08a', { hair: '#222', bag: '#c96f4a' });
  // lamp: lit only on the right
  lampPost(c, 520, 404, 1.0, alt);
  // suitcases: red vs teal
  suitcase(c, 424, 420, 56, 44, alt ? '#1f7a72' : '#c0392b');
  suitcase(c, 376, 436, 42, 34, '#8a5a36');
  // pigeons (one extra, bobbing, on the right)
  const pigeon = (x, y, s, bob) => { line(c, x - 4 * s, y + 8 * s, x - 4 * s, y + 16 * s, 2.5 * s, '#c0392b');
    line(c, x + 5 * s, y + 8 * s, x + 5 * s, y + 16 * s, 2.5 * s, '#c0392b');
    ell(c, x, y + bob, 15 * s, 10 * s, '#8b93a7'); ell(c, x + 9 * s, y - 4 * s + bob, 8 * s, 9 * s, '#7d8aa3');
    circ(c, x + 14 * s, y - 13 * s + bob, 6.5 * s, '#5b7a8c'); tri(c, x + 20 * s, y - 13 * s + bob, x + 27 * s, y - 11 * s + bob, x + 20 * s, y - 9 * s + bob, '#e8913a');
    tri(c, x - 13 * s, y - 2 * s + bob, x - 26 * s, y - 10 * s + bob, x - 24 * s, y + 3 * s + bob, '#6b7a94');
    circ(c, x + 16 * s, y - 15 * s + bob, 1.8 * s, '#222'); };
  pigeon(196, 470, 1, Math.sin(t * 6) * 1.5); pigeon(232, 486, 0.8, Math.cos(t * 5) * 1.5);
  if (alt) pigeon(150, 452, 1.05, Math.sin(t * 7 + 2) * 2);
  // flower pot: pink blooms vs yellow
  tri(c, 528, 462, 572, 462, 562, 500, '#b45a36'); tri(c, 528, 462, 572, 462, 538, 500, '#a34d33');
  ell(c, 550, 452, 26, 14, '#3f7d4e');
  const bloom = alt ? '#ffd23e' : '#ef7fae';
  [[534, 446], [550, 438], [566, 448], [542, 456], [560, 458]].forEach(([x, y]) => {
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5; circ(c, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 4.5, bloom); }
    circ(c, x, y, 3.4, '#fff3c4'); });
}

// ---------- Scene 2: Inside the Carriage ----------
function drawCarriage(c, alt, t) {
  grad(c, 0, 0, 600, 520, [[0, '#f6e7c8'], [0.7, '#eed9ae'], [1, '#e2c893']]);
  box(c, 0, 0, 600, 34, '#8a5a36'); box(c, 0, 34, 600, 6, '#a5713f');
  // luggage rack with bags (middle bag changes colour)
  box(c, 60, 96, 480, 8, '#6b4a2f');
  for (let x = 70; x < 540; x += 34) line(c, x, 96, x + 16, 66, 3, 'rgba(107,74,47,.6)');
  suitcase(c, 92, 52, 74, 44, '#31517d');
  suitcase(c, 262, 48, 84, 48, alt ? '#c0392b' : '#5e8c4a');
  rbox(c, 396, 56, 58, 40, 14, '#c96f4a'); box(c, 396, 72, 58, 7, '#a34d33');
  rbox(c, 472, 60, 44, 36, 6, '#7a4a8e');
  // hanging straps (one missing on the right)
  [120, 210, 390, 500].forEach((x, i) => {
    if (alt && i === 3) return;
    line(c, x, 40, x, 92, 4, '#5d4030');
    ring(c, x, 108, 15, 5, '#c0392b');
  });
  // big window: mountains (left) vs sea + boat (right)
  rbox(c, 52, 128, 196, 168, 18, '#bfe0ea'); rr(c, 52, 128, 196, 168, 18);
  c.lineWidth = 7; c.strokeStyle = '#8a5a36'; c.stroke();
  c.save(); rr(c, 56, 132, 188, 160, 14); c.clip();
  if (!alt) {
    grad(c, 52, 128, 196, 168, [[0, '#a8d4ee'], [1, '#eaf6fb']]);
    tri(c, 40, 296, 130, 170, 220, 296, '#6d8f6a'); tri(c, 110, 296, 196, 196, 262, 296, '#59795a');
    tri(c, 112, 196, 130, 170, 148, 196, '#ffffff');
    circ(c, 92, 162, 17, '#fff3c4'); pine(c, 84, 292, 0.5); pine(c, 216, 294, 0.42);
  } else {
    grad(c, 52, 128, 196, 168, [[0, '#a8d4ee'], [0.55, '#cfeaf2'], [0.56, '#3d7ea6'], [1, '#2c5f7e']]);
    circ(c, 92, 162, 17, '#fff3c4'); cloud(c, 196, 158, 0.55);
    tri(c, 118, 252, 182, 252, 168, 270, '#a34d33'); tri(c, 118, 252, 132, 270, 118, 252, '#8a3f2a');
    line(c, 150, 252, 150, 206, 4, '#6b4a2f'); tri(c, 152, 208, 152, 248, 180, 248, '#fdf6e0');
    tri(c, 148, 214, 148, 248, 126, 248, '#f4c95d');
    for (let i = 0; i < 4; i++) line(c, 66 + i * 8, 282 + (i % 2) * 7, 96 + i * 8, 282 + (i % 2) * 7, 3, 'rgba(255,255,255,.7)');
  }
  c.restore();
  // small window (same both sides)
  rbox(c, 292, 128, 150, 168, 18, '#bfe0ea'); rr(c, 292, 128, 150, 168, 18);
  c.lineWidth = 7; c.strokeStyle = '#8a5a36'; c.stroke();
  c.save(); rr(c, 296, 132, 142, 160, 14); c.clip();
  grad(c, 292, 128, 150, 168, [[0, '#a8d4ee'], [1, '#eaf6fb']]);
  tri(c, 280, 296, 372, 186, 456, 296, '#7d9b76'); pine(c, 330, 294, 0.55); pine(c, 412, 296, 0.45);
  cloud(c, 350, 162, 0.6); bird(c, 408, 176, 0.8);
  c.restore();
  // route map: pin moves
  rbox(c, 472, 128, 104, 128, 8, '#fdf6e0'); rr(c, 472, 128, 104, 128, 8);
  c.lineWidth = 4; c.strokeStyle = '#8a5a36'; c.stroke();
  text(c, 'ROUTE', 524, 146, 13, '#7a4a2e');
  c.beginPath(); c.moveTo(490, 232); c.quadraticCurveTo(520, 176, 556, 200);
  c.lineWidth = 4; c.strokeStyle = '#1f7a72'; c.setLineDash([7, 6]); c.stroke(); c.setLineDash([]);
  [[490, 232], [518, 198], [556, 200]].forEach(([x, y]) => { circ(c, x, y, 6, '#fdf6e0'); ring(c, x, y, 6, 3, '#c0392b'); });
  const pin = alt ? [556, 200] : [490, 232];
  circ(c, pin[0], pin[1] - 16, 10, '#c0392b'); tri(c, pin[0] - 7, pin[1] - 10, pin[0] + 7, pin[1] - 10, pin[0], pin[1] + 2, '#c0392b');
  circ(c, pin[0], pin[1] - 16, 4, '#ffffff');
  // seats row
  box(c, 0, 452, 600, 68, '#7a4a2e');
  const seat = (x, col) => { rbox(c, x, 330, 118, 128, 16, col);
    rbox(c, x + 10, 342, 98, 62, 12, 'rgba(255,255,255,.14)');
    box(c, x, 424, 118, 14, 'rgba(0,0,0,.18)'); };
  seat(36, '#a63d40'); seat(176, '#a63d40'); seat(336, '#31517d'); seat(466, '#31517d');
  // passenger left: glasses only on the left
  ell(c, 150, 392, 42, 40, '#5e8c4a'); circ(c, 150, 332, 26, '#e8b08a');
  c.beginPath(); c.arc(150, 324, 26, Math.PI, Math.PI * 2); c.fillStyle = '#4a3220'; c.fill();
  circ(c, 141, 334, 3, '#222'); circ(c, 159, 334, 3, '#222');
  c.beginPath(); c.arc(150, 346, 8, 0.15 * Math.PI, 0.85 * Math.PI); c.lineWidth = 3; c.strokeStyle = '#8a4a3a'; c.stroke();
  if (!alt) { ring(c, 141, 334, 10, 3, '#22283c'); ring(c, 159, 334, 10, 3, '#22283c'); line(c, 151, 334, 149, 334, 3, '#22283c'); }
  // passenger right reading (book cover colour differs)
  ell(c, 396, 396, 42, 38, '#c96f4a'); circ(c, 396, 338, 25, '#c98a5e');
  c.beginPath(); c.arc(396, 330, 25, Math.PI, Math.PI * 2); c.fillStyle = '#222'; c.fill();
  circ(c, 388, 340, 3, '#222'); circ(c, 404, 340, 3, '#222');
  const bookCol = alt ? '#31517d' : '#c0392b';
  tri(c, 396, 372, 356, 360, 356, 404, bookCol); tri(c, 396, 372, 436, 360, 436, 404, bookCol);
  tri(c, 396, 376, 362, 366, 362, 400, '#fdf6e0'); tri(c, 396, 376, 430, 366, 430, 400, '#fdf6e0');
  // folding table with a steaming cup (steam only on the left)
  rbox(c, 238, 392, 124, 14, 5, '#8a5a36'); box(c, 292, 406, 14, 52, '#6b4a2f');
  rbox(c, 322, 362, 34, 30, 5, '#fdf6e0'); ring(c, 362, 376, 9, 4, '#fdf6e0');
  ell(c, 339, 364, 15, 4, '#6b4226');
  if (!alt) [330, 342, 352].forEach((x, i) => {
    c.beginPath(); c.moveTo(x, 356);
    c.quadraticCurveTo(x - 6, 342, x + Math.sin(t * 3 + i) * 4, 326);
    c.lineWidth = 3.5; c.strokeStyle = 'rgba(120,130,150,.75)'; c.lineCap = 'round'; c.stroke(); });
  rbox(c, 252, 368, 44, 24, 4, '#f4c95d'); circ(c, 274, 380, 8, '#c0392b');
  // cat asleep on the far seat (missing on the right)
  if (!alt) { cat(c, 522, 404, 1.15, '#8b93a7', false); text(c, 'z', 556, 372 + Math.sin(t * 2) * 3, 20, '#5b6fa6'); }
  else rbox(c, 492, 386, 62, 34, 8, '#f4c95d'); // cushion left behind
  // floor details
  for (let x = 20; x < 600; x += 58) box(c, x, 486, 36, 4, 'rgba(0,0,0,.16)');
}

// ---------- Scene 3: The Mountain Viaduct ----------
function drawViaduct(c, alt, t) {
  grad(c, 0, 0, 600, 520, [[0, '#8ec9e8'], [0.55, '#cfeaf2'], [1, '#eaf6fb']]);
  circ(c, 66, 64, 28, '#fff3c4'); circ(c, 66, 64, 40, 'rgba(255,243,196,.35)');
  cloud(c, 210, 66, 0.75); cloud(c, 470, 52, 0.6, 'rgba(255,255,255,.85)');
  if (alt) cloud(c, 330, 96, 0.55); // extra cloud on the right
  bird(c, 268, 118, 0.9); bird(c, 306, 134, 0.7);
  // hot-air balloon (envelope colour differs), drifting gently
  const bx = 116 + Math.sin(t * 0.5) * 6, by = 104 + Math.cos(t * 0.7) * 5;
  const env = alt ? '#31517d' : '#c0392b', env2 = alt ? '#f4c95d' : '#fdf6e0';
  ell(c, bx, by, 30, 36, env); ell(c, bx, by, 13, 36, env2);
  tri(c, bx - 16, by + 30, bx + 16, by + 30, bx, by + 48, env);
  line(c, bx - 12, by + 40, bx - 9, by + 58, 2.5, '#6b4a2f'); line(c, bx + 12, by + 40, bx + 9, by + 58, 2.5, '#6b4a2f');
  rbox(c, bx - 12, by + 58, 24, 18, 3, '#8a5a36');
  // far peaks (snow cap on the big one only on the left)
  tri(c, -30, 330, 170, 140, 360, 330, '#7d9bb5');
  tri(c, 250, 330, 440, 110, 630, 330, '#6888a3');
  if (!alt) tri(c, 402, 156, 440, 110, 478, 156, '#ffffff');
  tri(c, 140, 172, 170, 140, 200, 172, '#eaf6fb');
  // green slopes
  tri(c, -20, 520, 120, 300, 300, 520, '#5e8c4a');
  tri(c, 330, 520, 500, 310, 630, 520, '#4e7a3e');
  pine(c, 70, 400, 0.8); pine(c, 120, 446, 0.65); pine(c, 470, 430, 0.75); pine(c, 556, 470, 0.9);
  if (!alt) pine(c, 520, 368, 0.7); // a pine vanishes on the right
  // waterfall (only on the left) into the river
  if (!alt) { const g = c.createLinearGradient(0, 250, 0, 470);
    g.addColorStop(0, 'rgba(220,245,255,.95)'); g.addColorStop(1, 'rgba(150,210,240,.85)');
    c.fillStyle = g; c.fillRect(287, 252, 26, 216);
    for (let i = 0; i < 5; i++) line(c, 292 + i * 5, 262 + ((t * 90 + i * 37) % 190), 292 + i * 5, 282 + ((t * 90 + i * 37) % 190), 2.5, 'rgba(255,255,255,.8)');
    ell(c, 300, 472, 34, 9, 'rgba(255,255,255,.75)'); }
  else { tri(c, 272, 470, 300, 330, 330, 470, '#557f43'); pine(c, 300, 438, 0.55); }
  // river + little boat (only on the right)
  grad(c, 180, 468, 260, 52, [[0, '#5aa7c9'], [1, '#3d7ea6']]);
  for (let i = 0; i < 6; i++) line(c, 200 + i * 38, 486 + (i % 2) * 14, 226 + i * 38, 486 + (i % 2) * 14, 3, 'rgba(255,255,255,.55)');
  if (alt) { tri(c, 306, 486, 362, 486, 348, 502, '#a34d33'); tri(c, 306, 486, 320, 502, 306, 486, '#8a3f2a');
    line(c, 334, 486, 334, 448, 4, '#6b4a2f'); tri(c, 336, 450, 336, 482, 360, 482, '#fdf6e0'); }
  // the viaduct: deck + arches
  box(c, 0, 318, 600, 16, '#9a8a76'); box(c, 0, 312, 600, 8, '#6b5a44');
  for (let x = 6; x < 600; x += 26) box(c, x, 306, 16, 7, '#5d4030');
  [70, 210, 350, 490].forEach(x => { box(c, x, 334, 34, 140, '#8a7a64');
    c.beginPath(); c.arc(x + 87, 420, 52, Math.PI, 0); c.lineWidth = 20; c.strokeStyle = '#8a7a64'; c.stroke(); });
  box(c, 0, 334, 600, 6, 'rgba(0,0,0,.12)');
  // bridge lamp midway (lit only on the right)
  box(c, 297, 262, 5, 50, '#2c3448');
  if (alt) { const g = c.createRadialGradient(300, 254, 2, 300, 254, 40);
    g.addColorStop(0, 'rgba(255,214,120,.8)'); g.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = g; c.beginPath(); c.arc(300, 254, 40, 0, Math.PI * 2); c.fill(); }
  circ(c, 300, 254, 10, alt ? '#ffd678' : '#aab3c5'); ring(c, 300, 254, 10, 3, '#2c3448');
  // train crossing, steam puffs
  const puffs = [[196, 196], [172, 178], [144, 164]];
  puffs.forEach(([x, y], i) => { const r = 13 + i * 6 + Math.sin(t * 3 + i) * 2;
    circ(c, x, y, r, 'rgba(255,255,255,.9)'); });
  rbox(c, 120, 238, 150, 62, 10, '#274067'); box(c, 120, 282, 150, 10, '#f4c95d');
  rbox(c, 226, 208, 52, 52, 8, '#1d3252'); rbox(c, 236, 218, 32, 28, 5, '#cfeaf2');
  box(c, 138, 212, 18, 30, '#1d3252'); box(c, 132, 204, 30, 10, '#c0392b');
  circ(c, 140, 262, 9, '#ffd678');
  rbox(c, 282, 226, 128, 74, 10, '#1f7a72'); box(c, 282, 282, 128, 10, '#f4c95d');
  rbox(c, 422, 226, 128, 74, 10, '#c0392b'); box(c, 422, 282, 128, 10, '#f4c95d');
  [296, 336, 376, 436, 476, 516].forEach(x => rbox(c, x, 240, 28, 30, 5, '#cfeaf2'));
  [150, 210, 258, 316, 386, 456, 526].forEach(x => { circ(c, x, 306, 13, '#2c3448'); circ(c, x, 306, 5, '#8b93a7'); });
  // tunnel mouth + warning sign (symbol differs)
  c.beginPath(); c.arc(586, 312, 62, Math.PI, 0); c.fillStyle = '#5d6b7a'; c.fill();
  c.beginPath(); c.arc(586, 312, 46, Math.PI, 0); c.fillStyle = '#141a2e'; c.fill();
  box(c, 524, 300, 124, 14, '#5d6b7a');
  box(c, 544, 196, 5, 44, '#2c3448');
  tri(c, 546, 162, 572, 206, 520, 206, '#f4c95d');
  tri(c, 546, 172, 564, 201, 528, 201, '#fdf6e0');
  if (!alt) text(c, '!', 546, 193, 26, '#c0392b');
  else { rbox(c, 534, 186, 24, 12, 3, '#274067'); circ(c, 540, 201, 4, '#274067'); circ(c, 552, 201, 4, '#274067'); }
  // goat on the left cliff (only on the left)
  if (!alt) { const gx = 150, gy = 336;
    ell(c, gx, gy, 22, 13, '#f2ede2'); circ(c, gx + 24, gy - 12, 10, '#f2ede2');
    c.beginPath(); c.arc(gx + 20, gy - 20, 8, Math.PI * 0.9, Math.PI * 1.9);
    c.lineWidth = 4; c.strokeStyle = '#c9b18c'; c.stroke();
    tri(c, gx + 28, gy - 4, gx + 34, gy - 4, gx + 30, gy + 8, '#e2d8c4');
    circ(c, gx + 27, gy - 14, 2, '#222');
    box(c, gx - 16, gy + 10, 6, 18, '#e2d8c4'); box(c, gx + 10, gy + 10, 6, 18, '#e2d8c4');
    tri(c, gx - 20, gy - 6, gx - 30, gy - 16, gx - 16, gy + 2, '#f2ede2'); }
  else pine(c, 150, 372, 0.62);
}

// ---------- Scene 4: The Night Depot ----------
function drawDepot(c, alt, t) {
  grad(c, 0, 0, 600, 520, [[0, '#141a38'], [0.55, '#26305c'], [1, '#3a4470']]);
  // stars (a little constellation appears on the right)
  const stars = [[40, 50], [110, 130], [200, 44], [290, 96], [370, 40], [440, 120], [560, 160], [70, 190], [330, 150], [480, 60]];
  stars.forEach(([x, y], i) => { const r = 2 + (i % 3);
    circ(c, x, y, r, `rgba(255,246,214,${0.55 + 0.4 * Math.abs(Math.sin(t * 2 + i))})`); });
  if (alt) { const pts = [[132, 66], [158, 88], [186, 78], [204, 104]];
    for (let i = 0; i < pts.length - 1; i++) line(c, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 1.6, 'rgba(255,246,214,.65)');
    pts.forEach(([x, y]) => circ(c, x, y, 3.4, '#fff6d6')); }
  // moon: crescent (left) vs full (right)
  if (!alt) { circ(c, 512, 82, 30, '#f6e7b8'); circ(c, 528, 72, 26, '#1a2148'); }
  else { circ(c, 512, 82, 30, '#f6e7b8'); circ(c, 500, 72, 6, '#e2cf96'); circ(c, 522, 94, 8, '#e2cf96'); circ(c, 516, 66, 4, '#e2cf96');
    circ(c, 512, 82, 44, 'rgba(246,231,184,.16)'); }
  cloud(c, 150, 150, 0.7, 'rgba(70,84,130,.85)'); cloud(c, 420, 176, 0.55, 'rgba(70,84,130,.7)');
  // water tower silhouette
  box(c, 36, 210, 8, 130, '#1c2447'); box(c, 104, 210, 8, 130, '#1c2447');
  line(c, 40, 300, 108, 240, 5, '#1c2447'); line(c, 40, 240, 108, 300, 5, '#1c2447');
  rbox(c, 22, 150, 104, 66, 10, '#2c3866'); tri(c, 14, 152, 134, 152, 74, 116, '#232c52');
  box(c, 22, 176, 104, 6, '#1c2447');
  // engine shed with lit windows (one goes dark on the right)
  box(c, 196, 236, 252, 150, '#4a3a52'); tri(c, 184, 238, 460, 238, 322, 182, '#382c40');
  rbox(c, 282, 292, 84, 94, 6, '#2c2233'); box(c, 320, 292, 5, 94, '#1e1826');
  [[216, 262], [382, 262]].forEach(([x, y], i) => {
    const lit = !(alt && i === 1);
    rbox(c, x, y, 30, 38, 4, lit ? '#ffd678' : '#232c52');
    line(c, x + 15, y, x + 15, y + 38, 3, '#382c40'); line(c, x, y + 19, x + 30, y + 19, 3, '#382c40');
    if (lit) { const g = c.createRadialGradient(x + 15, y + 19, 2, x + 15, y + 19, 44);
      g.addColorStop(0, 'rgba(255,214,120,.4)'); g.addColorStop(1, 'rgba(255,214,120,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x + 15, y + 19, 44, 0, Math.PI * 2); c.fill(); } });
  text(c, 'DEPOT', 322, 222, 17, '#f4c95d');
  // hanging lantern by the shed door (lit only on the left)
  line(c, 252, 238, 252, 262, 3, '#1c2447');
  if (!alt) { const g = c.createRadialGradient(252, 282, 2, 252, 282, 52);
    g.addColorStop(0, 'rgba(255,190,90,.75)'); g.addColorStop(1, 'rgba(255,190,90,0)');
    c.fillStyle = g; c.beginPath(); c.arc(252, 282, 52, 0, Math.PI * 2); c.fill(); }
  rbox(c, 240, 264, 24, 34, 5, alt ? '#5b6478' : '#ffb340');
  box(c, 238, 260, 28, 6, '#1c2447'); box(c, 238, 296, 28, 6, '#1c2447');
  line(c, 252, 264, 252, 298, 3, '#1c2447');
  // parked locomotive (right)
  rbox(c, 452, 300, 148, 74, 12, '#2c4a73'); box(c, 452, 356, 148, 10, '#f4c95d');
  rbox(c, 536, 262, 56, 52, 8, '#24405f'); rbox(c, 546, 272, 34, 28, 5, '#ffd678');
  box(c, 466, 272, 18, 32, '#24405f'); box(c, 460, 264, 30, 10, '#8a3f2a');
  circ(c, 462, 330, 10, '#ffd678'); circ(c, 462, 330, 20, 'rgba(255,214,120,.25)');
  circ(c, 496, 384, 17, '#141a2e'); circ(c, 496, 384, 6, '#8b93a7');
  circ(c, 562, 384, 17, '#141a2e'); circ(c, 562, 384, 6, '#8b93a7');
  // ground, tracks, sleepers
  box(c, 0, 386, 600, 134, '#2c3358'); box(c, 0, 386, 600, 8, '#3a4470');
  box(c, 0, 402, 600, 5, '#8b93a7'); box(c, 0, 420, 600, 5, '#8b93a7');
  for (let x = 8; x < 600; x += 42) box(c, x, 398, 24, 32, '#232c52');
  box(c, 0, 470, 600, 5, '#6b7a94');
  for (let x = 20; x < 600; x += 54) box(c, x, 466, 30, 16, '#1c2447');
  // signal: green (left) vs red (right)
  box(c, 437, 316, 6, 84, '#141a2e');
  rbox(c, 424, 258, 32, 62, 8, '#141a2e');
  circ(c, 440, 276, 10, alt ? '#e74c3c' : '#3a2030');
  circ(c, 440, 302, 10, alt ? '#20302a' : '#2ecc71');
  const sg = c.createRadialGradient(440, alt ? 276 : 302, 2, 440, alt ? 276 : 302, 34);
  sg.addColorStop(0, alt ? 'rgba(231,76,60,.55)' : 'rgba(46,204,113,.55)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = sg; c.beginPath(); c.arc(440, alt ? 276 : 302, 34, 0, Math.PI * 2); c.fill();
  // signpost with an owl (owl only on the left) + arrow sign below
  box(c, 88, 252, 7, 140, '#3a2c20');
  rbox(c, 52, 232, 84, 24, 5, '#6b4a2f'); text(c, 'NORTH', 94, 245, 14, '#f6e7c8');
  if (!alt) { const ox = 94, oy = 206;
    ell(c, ox, oy, 17, 21, '#8a6a4a'); ell(c, ox, oy + 6, 11, 14, '#c9b18c');
    circ(c, ox - 7, oy - 8, 7, '#fdf6e0'); circ(c, ox + 7, oy - 8, 7, '#fdf6e0');
    circ(c, ox - 7, oy - 8, 3.2, '#222'); circ(c, ox + 7, oy - 8, 3.2, '#222');
    tri(c, ox - 3, oy - 1, ox + 3, oy - 1, ox, oy + 4, '#e8913a');
    tri(c, ox - 15, oy - 18, ox - 8, oy - 27, ox - 4, oy - 17, '#8a6a4a');
    tri(c, ox + 15, oy - 18, ox + 8, oy - 27, ox + 4, oy - 17, '#8a6a4a'); }
  // direction arrow board (points right vs left)
  box(c, 517, 372, 6, 66, '#3a2c20');
  if (!alt) { rbox(c, 486, 344, 56, 26, 5, '#f4c95d'); tri(c, 542, 340, 566, 357, 542, 374, '#f4c95d');
    text(c, 'TOWN', 514, 358, 13, '#3a2c20'); }
  else { rbox(c, 498, 344, 56, 26, 5, '#f4c95d'); tri(c, 498, 340, 474, 357, 498, 374, '#f4c95d');
    text(c, 'TOWN', 526, 358, 13, '#3a2c20'); }
  // cat on the platform edge (tail up vs down)
  cat(c, 186, 442, 1.1, '#e8913a', !alt);
  // toolbox (red vs blue) + crates + barrel
  rbox(c, 330, 434, 62, 36, 6, alt ? '#31517d' : '#c0392b');
  rr(c, 348, 420, 26, 16, 7); c.lineWidth = 5; c.strokeStyle = '#2c3448'; c.stroke();
  box(c, 330, 448, 62, 5, 'rgba(0,0,0,.25)'); rbox(c, 354, 446, 14, 12, 3, '#f4c95d');
  rbox(c, 256, 428, 46, 42, 4, '#8a5a36'); line(c, 256, 428, 302, 470, 4, '#6b4a2f'); line(c, 302, 428, 256, 470, 4, '#6b4a2f');
  rbox(c, 120, 436, 40, 38, 8, '#5b6fa6'); box(c, 120, 448, 40, 5, '#46557f'); box(c, 120, 462, 40, 5, '#46557f');
  // puddle: moon reflection only under the full moon
  ell(c, 478, 494, 62, 13, '#46557f'); ell(c, 478, 492, 52, 9, '#5b6fa6');
  if (alt) { ell(c, 478, 492, 15, 5, '#f6e7b8'); line(c, 452, 498, 504, 498, 3, 'rgba(246,231,184,.6)'); }
  lampPost(c, 566, 470, 0.85, true);
}

// Scene table: painter, time limit, and every difference as a click target.
// Coordinates are panel-local (600x520); `label` is announced when found.
export const SCENES = [
  { name: 'Dawn Platform', sub: 'The 7:05 is boarding', time: 150, draw: drawPlatform,
    diffs: [
      { x: 300, y: 88, r: 40, label: 'The station clock shows a different time' },
      { x: 86, y: 196, r: 40, label: 'The poster sun became a moon' },
      { x: 169, y: 110, r: 36, label: 'Platform 1 became platform 2' },
      { x: 372, y: 252, r: 38, label: 'The passenger lost her red hat' },
      { x: 520, y: 272, r: 42, label: 'The platform lamp is lit' },
      { x: 150, y: 452, r: 38, label: 'An extra pigeon joined the platform' },
      { x: 452, y: 442, r: 42, label: 'The big suitcase changed colour' },
      { x: 550, y: 452, r: 38, label: 'The flowers turned yellow' },
    ] },
  { name: 'Inside the Carriage', sub: 'Settle in for the ride', time: 160, draw: drawCarriage,
    diffs: [
      { x: 304, y: 72, r: 46, label: 'The green bag on the rack turned red' },
      { x: 500, y: 108, r: 34, label: 'A hanging strap is missing' },
      { x: 150, y: 212, r: 62, label: 'Mountains became the sea and a boat' },
      { x: 524, y: 196, r: 44, label: 'The route pin moved to the last stop' },
      { x: 150, y: 334, r: 36, label: 'She took her glasses off' },
      { x: 396, y: 382, r: 44, label: 'The book cover changed colour' },
      { x: 342, y: 340, r: 38, label: 'The tea stopped steaming' },
      { x: 522, y: 402, r: 46, label: 'The sleeping cat wandered off' },
    ] },
  { name: 'The Mountain Viaduct', sub: 'Hold on over the gorge', time: 170, draw: drawViaduct,
    diffs: [
      { x: 116, y: 104, r: 44, label: 'The balloon changed colour' },
      { x: 330, y: 96, r: 42, label: 'An extra cloud drifted in' },
      { x: 440, y: 136, r: 44, label: 'The snow cap melted away' },
      { x: 546, y: 188, r: 38, label: 'The warning sign changed its symbol' },
      { x: 300, y: 254, r: 34, label: 'The bridge lamp is lit' },
      { x: 300, y: 392, r: 50, label: 'The waterfall dried up' },
      { x: 150, y: 336, r: 44, label: 'The goat left the cliff' },
      { x: 520, y: 340, r: 40, label: 'A pine tree vanished' },
      { x: 334, y: 478, r: 44, label: 'A boat appeared on the river' },
    ] },
  { name: 'The Night Depot', sub: 'Last stop: find them all', time: 180, draw: drawDepot,
    diffs: [
      { x: 512, y: 82, r: 42, label: 'The crescent moon is full now' },
      { x: 168, y: 86, r: 46, label: 'A constellation appeared' },
      { x: 94, y: 206, r: 40, label: 'The owl flew away' },
      { x: 397, y: 281, r: 36, label: 'A shed window went dark' },
      { x: 252, y: 282, r: 38, label: 'The lantern went out' },
      { x: 440, y: 289, r: 40, label: 'The signal turned red' },
      { x: 520, y: 357, r: 48, label: 'The town sign points the other way' },
      { x: 172, y: 434, r: 44, label: 'The cat lowered its tail' },
      { x: 361, y: 452, r: 44, label: 'The toolbox changed colour' },
      { x: 478, y: 493, r: 46, label: 'The moon reflects in the puddle' },
    ] },
];
