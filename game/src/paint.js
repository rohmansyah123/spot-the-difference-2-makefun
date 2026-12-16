// paint.js — small canvas drawing helpers shared by every scene painter.
// All art is code-drawn vector shapes: no images, no fonts, no network.

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function box(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
export function rbox(c, x, y, w, h, r, fill) { rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); }
export function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); }
export function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); }
export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = fill; c.fill();
}
export function line(c, x1, y1, x2, y2, w, stroke) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.lineWidth = w; c.strokeStyle = stroke; c.lineCap = 'round'; c.stroke();
}
export function ring(c, x, y, r, w, stroke) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.lineWidth = w; c.strokeStyle = stroke; c.stroke();
}
export function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(x, y, w, h);
}
export function text(c, s, x, y, size, fill, align = 'center', weight = 700) {
  c.font = `${weight} ${size}px system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = fill;
  c.fillText(s, x, y);
}
// A simple standing traveller: coat, head, optional hat / scarf / bag.
export function person(c, x, y, s, coat, skin, opts = {}) {
  const { hat = null, scarf = null, bag = null, flip = 1 } = opts;
  ell(c, x, y + 62 * s, 20 * s, 5 * s, 'rgba(0,0,0,.18)');
  box(c, x - 11 * s, y + 30 * s, 9 * s, 32 * s, '#3a3f52');          // legs
  box(c, x + 3 * s, y + 30 * s, 9 * s, 32 * s, '#31364a');
  rbox(c, x - 16 * s, y - 18 * s, 32 * s, 52 * s, 10 * s, coat);      // coat
  line(c, x - 15 * s, y - 8 * s, x - 24 * s, y + 22 * s, 8 * s, coat); // arms
  line(c, x + 15 * s, y - 8 * s, x + 24 * s, y + 22 * s, 8 * s, coat);
  circ(c, x, y - 32 * s, 13 * s, skin);                                // head
  c.beginPath(); c.arc(x, y - 36 * s, 13 * s, Math.PI, Math.PI * 2);   // hair cap
  c.fillStyle = opts.hair || '#4a3220'; c.fill();
  if (scarf) rbox(c, x - 12 * s, y - 22 * s, 24 * s, 9 * s, 4 * s, scarf);
  if (hat) {
    ell(c, x, y - 42 * s, 20 * s, 5 * s, hat);
    rbox(c, x - 12 * s, y - 58 * s, 24 * s, 17 * s, 5 * s, hat);
  }
  if (bag) rbox(c, x + flip * 22 * s, y + 18 * s, 20 * s, 24 * s, 4 * s, bag);
}
export function pine(c, x, y, s, col = '#2e6b46', trunk = '#6b4a2f') {
  box(c, x - 4 * s, y - 18 * s, 8 * s, 20 * s, trunk);
  tri(c, x - 26 * s, y - 14 * s, x + 26 * s, y - 14 * s, x, y - 62 * s, col);
  tri(c, x - 20 * s, y - 44 * s, x + 20 * s, y - 44 * s, x, y - 88 * s, col);
  tri(c, x - 13 * s, y - 70 * s, x + 13 * s, y - 70 * s, x, y - 108 * s, col);
}
export function cloud(c, x, y, s, col = 'rgba(255,255,255,.92)') {
  ell(c, x, y, 34 * s, 15 * s, col);
  ell(c, x - 24 * s, y + 5 * s, 22 * s, 11 * s, col);
  ell(c, x + 26 * s, y + 5 * s, 24 * s, 12 * s, col);
  ell(c, x + 2 * s, y - 10 * s, 22 * s, 13 * s, col);
}
export function bird(c, x, y, s, col = '#33415e') {
  c.beginPath(); c.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.lineWidth = 2.4 * s; c.strokeStyle = col; c.stroke();
  c.beginPath(); c.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}
export function cat(c, x, y, s, col = '#e8913a', tailUp = true) {
  ell(c, x, y, 20 * s, 11 * s, col);                                   // body
  circ(c, x + 18 * s, y - 10 * s, 10 * s, col);                        // head
  tri(c, x + 10 * s, y - 17 * s, x + 15 * s, y - 27 * s, x + 17 * s, y - 16 * s, col);
  tri(c, x + 19 * s, y - 17 * s, x + 25 * s, y - 26 * s, x + 26 * s, y - 15 * s, col);
  circ(c, x + 21 * s, y - 11 * s, 1.8 * s, '#222');
  if (tailUp) { c.beginPath(); c.moveTo(x - 18 * s, y - 2 * s);
    c.quadraticCurveTo(x - 30 * s, y - 18 * s, x - 24 * s, y - 30 * s);
    c.lineWidth = 5 * s; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); }
  else line(c, x - 18 * s, y + 2 * s, x - 34 * s, y + 8 * s, 5 * s, col);
  box(c, x - 14 * s, y + 8 * s, 6 * s, 9 * s, col);
  box(c, x + 8 * s, y + 8 * s, 6 * s, 9 * s, col);
}
export function suitcase(c, x, y, w, h, col, strap = '#5b3a22') {
  rbox(c, x, y, w, h, 7, col);
  box(c, x + w * 0.22, y, 6, h, strap); box(c, x + w * 0.68, y, 6, h, strap);
  rr(c, x + w / 2 - 14, y - 11, 28, 13, 6); c.lineWidth = 4; c.strokeStyle = strap; c.stroke();
  rbox(c, x + w * 0.4, y + h * 0.32, w * 0.2, h * 0.3, 3, '#f4e3b2');
}
export function lampPost(c, x, y, s, lit) {
  box(c, x - 3 * s, y - 120 * s, 6 * s, 120 * s, '#2c3448');
  if (lit) { const g = c.createRadialGradient(x, y - 132 * s, 2, x, y - 132 * s, 52 * s);
    g.addColorStop(0, 'rgba(255,214,120,.75)'); g.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y - 132 * s, 52 * s, 0, Math.PI * 2); c.fill(); }
  circ(c, x, y - 132 * s, 13 * s, lit ? '#ffd678' : '#8b93a7');
  tri(c, x - 17 * s, y - 140 * s, x + 17 * s, y - 140 * s, x, y - 158 * s, '#2c3448');
}
