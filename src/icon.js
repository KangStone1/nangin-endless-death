// 전용 스킬의 그림. 스킬이 하는 일(갈래)을 24칸에 그리고 두 배로 보인다
const P = '#f6f4ec', M = '#9aa3ad', D = '#565c6c', R = '#ff4a36', Y = '#ffc814', T = '#7ce8d8', U = '#a864ff', B = '#3f8cff', O = '#ff8c2e', W = '#8a5a34', TAU = Math.PI * 2;
function pen(c) { const g = c.getContext('2d'), dot = (k, x, y, w = 1, h = 1) => { g.fillStyle = k; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const line = (k, x0, y0, x1, y1, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0; for (let i = 0; i <= n; i++) dot(k, x0 + (x1 - x0) * i / (n || 1), y0 + (y1 - y0) * i / (n || 1), w, w); };
  // 초승달: 가운데가 두껍고 끝이 가늘다. r 반지름, a~b 각도, w 두께
  const arc = (k, x, y, r, a, b, w = 3, k2) => { for (let j = 0; j < 24; j++) for (let i = 0; i < 24; i++) { const d = Math.hypot(i + .5 - x, j + .5 - y); let t = Math.atan2(j + .5 - y, i + .5 - x) - a; t = (t % TAU + TAU) % TAU; const q = t / (b - a); if (q > 1) continue; const e = r - d, m = w * Math.sin(Math.min(1, q * 1.02) * Math.PI) ** .7; if (e >= 0 && e < m) dot(k2 && e > m * .55 ? k2 : k, i, j); } };
  const ring = (k, x, y, r, sq = 1, w = 1) => { for (let j = 0; j < 24; j++) for (let i = 0; i < 24; i++) { const d = Math.hypot(i + .5 - x, (j + .5 - y) / sq); if (d <= r && d > r - w) dot(k, i, j); } };
  const ball = (k, x, y, r) => ring(k, x, y, r, 1, r + 1);
  const star = (k, x, y, n, r, r0 = 1.5) => { for (let i = 0; i < n; i++) { const a = i / n * TAU - 1.57; line(k, x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r, y + Math.sin(a) * r, i % 2 ? 1 : 2); } };
  const tip = (k, x, y, s = 1) => { for (let i = 0; i < 4; i++) dot(k, x - i * s - (s < 0 ? 0 : 0), y - i, 1, i * 2 + 1); };
  // 아래로 꽂히는 날
  const fall = (k, x, y, n) => { dot(W, x, y, 1, 3); dot(M, x - 1, y + 3, 3, 1); line(k, x, y + 4, x, y + 4 + n); };
  const bolt = (k, x, y) => { line(k, x + 3, y, x, y + 7, 2); line(k, x, y + 7, x + 4, y + 7, 2); line(k, x + 4, y + 8, x + 1, y + 15, 1); };
  const soul = (a, b, x, y) => { ball(a, x, y, 3.2); dot(a, x - 1, y - 5, 2, 3); dot(a, x + 1, y - 7, 1, 3); ball(b, x, y + .5, 1.6); };
  return { dot, line, arc, ring, ball, star, tip, fall, bolt, soul }; }
const crack = (p, k) => { p.line(k, 3, 20, 8, 15, 2); p.line(k, 8, 15, 11, 16, 2); p.line(k, 11, 15, 16, 9, 2); p.line(k, 16, 9, 21, 4); };
const DRAW = {
  cut: p => { p.arc(P, 10, 13, 11, -1.9, 1.1, 5, M); p.arc(D, 7, 15, 9, -1.8, .9, 2); },
  thrust: p => { for (const [y, x, k] of [[5, 15, M], [12, 21, P], [19, 15, M]]) { p.line(k, 2, y, x - 3, y, 1); p.tip(k, x, y); } p.line(P, 2, 11, 17, 11); },
  spin: p => { p.arc(P, 12, 12, 11, -.4, 2.5, 5, M); p.arc(P, 12, 12, 11, 2.74, 5.64, 5, M); p.ball(R, 12, 12, 2.2); },
  pull: p => { for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .5, c = Math.cos(a), s = Math.sin(a), h = [12 + c * 5, 12 + s * 5]; p.line(M, 12 + c * 11, 12 + s * 11, ...h); p.line(P, ...h, h[0] + Math.cos(a + .7) * 4, h[1] + Math.sin(a + .7) * 4); p.line(P, ...h, h[0] + Math.cos(a - .7) * 4, h[1] + Math.sin(a - .7) * 4); } p.ball(R, 12, 12, 2.6); },
  dash: p => { for (const [y, x0, x1, k] of [[5, 6, 13, D], [9, 2, 12, M], [15, 2, 12, M], [19, 6, 13, D]]) p.line(k, x0, y, x1, y); p.line(P, 3, 12, 16, 12, 1); for (let i = 0; i < 6; i++) p.dot(P, 21 - i, 12 - i, 2, i * 2 + 1); for (let i = 0; i < 3; i++) p.dot(R, 17 - i, 12 - i, 1, i * 2 + 1); },
  fan: p => { p.arc(P, 12, 12, 11, -1.15, 1.15, 4, Y); p.arc(M, 6, 12, 10, -1.05, 1.05, 3); p.arc(D, 1, 12, 8, -.95, .95, 2); },
  crack: p => { crack(p, O); p.line(P, 6, 19, 19, 6); for (const [x, y] of [[4, 11], [9, 7], [15, 17], [19, 13]]) p.dot(M, x, y, 2, 2); },
  burst: p => { p.star(Y, 12, 14, 9, 10, 4); p.star(O, 12, 14, 7, 7, 1); p.ball(P, 12, 14, 3); p.dot(D, 2, 21, 20, 2); },
  gore: p => { p.ball('#8a1420', 12, 13, 6); p.ball(R, 11, 12, 4); for (const [x, y, r] of [[4, 5, 2], [19, 6, 2.4], [20, 17, 1.6], [5, 19, 2]]) p.ball(R, x, y, r); p.dot(P, 9, 10, 2, 2); },
  quake: p => { for (const [x, h, k] of [[3, 5, D], [9, 9, M], [16, 15, P]]) for (let i = 0; i < h; i++) p.dot(k, x + 2 - (i * 3 / h | 0), 21 - h + i, 1 + 2 * (i * 3 / h | 0), 1); p.dot(O, 1, 21, 22, 2); },
  quakes: p => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, x = 12 + Math.cos(a) * 8, y = 14 + Math.sin(a) * 5; for (let j = 0; j < 5; j++) p.dot(i % 2 ? M : P, x - (j >> 1), y - 5 + j, 1 + 2 * (j >> 1), 1); } p.ring(O, 12, 14, 4, .6); },
  ring: (p, s) => { const k = s.x.find(x => x[0] === 'ring')[1].col || Y; p.ring(D, 12, 14, 11, .7, 1); p.ring(k, 12, 14, 8, .7, 1.6); p.ring(P, 12, 14, 4.6, .7, 1.6); p.line(P, 12, 2, 12, 12); p.dot(P, 11, 9, 3, 2); },
  souls: (p, s) => { const f = s.x.find(x => x[0] === 'souls')[1].kind === 'fire', a = f ? B : U, b = f ? T : P; p.soul(a, b, 6, 9); p.soul(a, b, 17, 11); p.soul(a, b, 11, 18); },
  cross: p => { p.line(P, 3, 3, 19, 19, 2); p.line(P, 19, 3, 3, 19, 2); p.line(R, 4, 5, 18, 19); p.line(R, 19, 5, 5, 19); p.ball(Y, 11.5, 11.5, 2.5); },
  knives: p => { for (const a of [-.62, -.31, 0, .31, .62]) { const c = Math.sin(a), s = -Math.cos(a), x = 12, y = 25; p.line(W, x + c * 9, y + s * 9, x + c * 12, y + s * 12, 1); p.line(P, x + c * 13, y + s * 13, x + c * 21, y + s * 21, 1); } p.ring(D, 12, 26, 13, 1, 1); },
  hurl: p => { p.arc(M, 12, 12, 11, .5, 3.4, 2); p.line(W, 7, 17, 16, 8, 2); p.arc(P, 15, 8, 6, -2.2, 1.2, 4, M); p.line(P, 3, 8, 5, 12); p.line(P, 5, 12, 8, 9); },
  hunt: p => { const L = [[3, 18], [8, 5], [13, 18], [20, 4]]; for (let i = 0; i < 3; i++) p.line(i % 2 ? T : P, ...L[i], ...L[i + 1], 1); for (const q of L) { p.ball(R, q[0] + .5, q[1] + .5, 2.2); p.dot(P, ...q); } },
  ghosts: p => { p.arc(T, 8, 13, 10, -1.7, .9, 3); p.arc(M, 12, 13, 10, -1.7, .9, 3); p.arc(P, 16, 13, 9, -1.7, .9, 4); },
  dance: p => { p.arc(T, 12, 12, 11, 2.6, 5.6, 4); p.arc(P, 12, 13, 10, -.6, 2.3, 4, M); p.line(P, 5, 18, 19, 5); p.line(M, 5, 6, 18, 19); for (const [x, y] of [[4, 13], [20, 8], [13, 2]]) p.dot('#f0a0b8', x, y, 2, 2); },
  blades: p => { p.ring(Y, 12, 18, 10, .45, 1.4); for (const [x, y, n] of [[5, 5, 8], [19, 5, 8], [12, 1, 9], [9, 9, 8], [16, 9, 8]]) p.fall(P, x, y, n); },
  rift: p => { crack(p, O); p.line(P, 2, 22, 21, 2, 2); p.line(Y, 4, 21, 21, 4); for (const [x, y] of [[5, 9], [13, 4], [12, 20], [19, 13]]) p.dot(M, x, y, 2, 3); },
  lances: p => { for (const [y, k] of [[6, M], [12, P], [18, M]]) { p.line(W, 1, y, 14, y); p.tip(k, 22, y); p.line(k, 15, y, 19, y); } p.line(Y, 1, 13, 12, 13); },
  bolts: p => { p.bolt(Y, 4, 2); p.bolt(Y, 14, 4); p.dot(D, 2, 21, 20, 1); },
  storm: p => { for (const [x, y, r] of [[7, 6, 4], [13, 5, 4.6], [18, 7, 3.4]]) p.ball(D, x, y, r); p.dot(M, 5, 8, 15, 2); for (const x of [4, 10, 16]) { p.line(B, x + 2, 11, x, 16, 2); p.line(T, x, 16, x + 3, 16); p.line(T, x + 3, 16, x + 1, 22); } },
  rain: p => { for (const [x, y] of [[4, 2], [11, 6], [18, 1]]) { p.line(W, x, y, x, y + 8); for (let i = 0; i < 5; i++) p.dot(i < 2 ? M : P, x - 1 + (i > 2), y + 9 + i, i > 2 ? 1 : 3, 1); } p.ring(R, 12, 20, 9, .28, 1.4); },
  rage: p => { p.soul(R, Y, 12, 14); p.arc(R, 12, 13, 10, .3, 2.9, 3, O); for (const x of [5, 18]) { p.line(P, x, 9, x + (x < 12 ? -2 : 2), 3, 2); } },
  dragon: p => { p.arc('#2f8fa0', 8, 14, 7, .2, 3.6, 4, T); p.arc('#2f8fa0', 16, 11, 6, 3, 6.1, 4, T); p.ball(T, 19, 12, 3.4); p.dot('#0a0b12', 19, 11, 2, 1); p.line(Y, 17, 9, 14, 5); p.line(Y, 20, 8, 19, 4); p.dot(P, 21, 14, 2, 1); },
  sweep: p => { p.arc(D, 12, 12, 11, .2, 2.4, 3); p.arc(D, 12, 12, 11, 3.34, 5.54, 3); p.line(W, 3, 19, 19, 3, 2); p.line('#c8965a', 3, 18, 18, 3); for (const [x, y] of [[1, 18], [18, 1]]) { p.dot(Y, x, y, 5, 5); p.dot(P, x + 1, y + 1, 2, 1); } },
  flurry: p => { p.arc(D, 9, 16, 10, -1.8, .7, 3); p.arc(M, 12, 13, 11, -1.7, .8, 3); p.arc(P, 10, 10, 12, -1.1, 1.3, 4, Y); p.line(P, 2, 21, 20, 8); p.line(R, 3, 14, 17, 3); },
  stomp: p => { for (const [x, y] of [[5, 7], [17, 5], [12, 15]]) { p.star(Y, x, y + 2, 7, 5, 2); p.ball(P, x, y + 2, 2); } p.dot(D, 2, 22, 20, 1); },
  gust: p => { for (const [y, r, k] of [[4, 10, P], [8, 8, T], [12, 6, P], [16, 4, T], [20, 2.4, M]]) p.ring(k, 12 + (y % 8 ? 1 : -1), y, r, .32, 1.8); },
  drop: p => { for (const [x, y, k] of [[4, 6, M], [17, 3, M], [11, 1, P]]) { p.line(W, x + 1, y, x + 1, y + 5); p.dot(D, x - 2, y + 6, 7, 1); p.dot(k, x - 2, y + 7, 7, 4); p.dot(Y, x - 2, y + 11, 7, 1); } p.ring(O, 12, 19, 10, .32, 1.6); p.dot(P, 6, 18, 12, 1); },
  grind: p => { p.line(W, 1, 20, 7, 14, 3); for (let i = 0; i < 12; i++) { p.dot(M, 7 + i, 13 - i, 3, 3); if (i % 3 === 0) { p.dot(P, 10 + i, 15 - i, 2, 2); p.dot(P, 11 + i, 16 - i, 1, 1); } } for (const [x, y] of [[18, 16], [21, 12], [15, 20], [21, 19]]) p.dot(R, x, y, 2, 2); p.dot(Y, 19, 9, 1, 1); p.dot(Y, 13, 17, 1, 1); },
  shot: p => { p.line(D, 1, 12, 9, 12); p.line(M, 3, 9, 10, 9); p.line(M, 3, 15, 10, 15); p.dot(O, 9, 10, 5, 5); p.dot(Y, 11, 10, 6, 5); p.dot(P, 15, 11, 5, 3); p.dot(P, 20, 12, 2, 1); },
  salvo: p => { for (const [x, y] of [[2, 4], [8, 8], [3, 12], [9, 16], [4, 20]]) { p.line(D, x - 2, y, x + 3, y); p.dot(O, x + 4, y - 1, 3, 3); p.dot(Y, x + 7, y - 1, 3, 3); p.dot(P, x + 10, y, 3, 1); } },
  spread: p => { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, c = Math.cos(a), s = Math.sin(a); p.line(O, 12 + c * 4, 12 + s * 4, 12 + c * 7, 12 + s * 7); p.dot(i & 1 ? Y : P, 11 + c * 9.5, 11 + s * 9.5, 2, 2); } p.ball(R, 12, 12, 2.6); p.ball(Y, 12, 12, 1.3); },
  bomb: p => { p.ball(D, 11, 14, 7.5); p.ball('#1b1d2a', 12, 15, 5.5); p.dot(M, 7, 9, 3, 2); p.line(W, 15, 7, 18, 4, 2); p.star(Y, 20, 3, 6, 4, 1); p.dot(P, 19, 2, 2, 2); },
  rockets: p => { for (const [x, y] of [[3, 20], [9, 21], [3, 13]]) { p.line(W, x, y, x + 8, y - 8, 2); p.line(R, x + 6, y - 6, x + 9, y - 9, 3); p.dot(P, x + 11, y - 11, 2, 2); p.dot(Y, x - 1, y, 3, 3); p.dot(O, x - 2, y + 2, 2, 2); } },
  mine: p => { p.ring(O, 12, 15, 11, .5, 1.4); p.dot(D, 6, 12, 12, 7); p.dot(M, 7, 11, 10, 3); p.dot(R, 10, 9, 4, 3); p.dot(P, 11, 9, 1, 1); for (const x of [4, 19]) p.line(Y, x, 7, x + (x < 12 ? -2 : 2), 3); p.line(Y, 12, 6, 12, 1); },
  burn: p => { for (const [x, h, k, q] of [[3, 9, R, O], [16, 10, R, O], [8, 16, R, O]]) { for (let i = 0; i < h; i++) { const w = Math.round(6 * Math.sin((i + 1) / (h + 1) * 2.6)); p.dot(k, x + 3 - (w >> 1), 21 - h + i, w, 1); if (i > h * .4) p.dot(q, x + 3 - (w >> 2), 21 - h + i, Math.max(1, w >> 1), 1); } } p.dot(Y, 10, 16, 3, 4); p.dot(D, 1, 21, 22, 2); },
  beam: p => { p.line(O, 1, 21, 20, 2, 4); p.line(Y, 2, 21, 20, 3, 2); p.line(P, 2, 21, 21, 2); for (const [x, y] of [[7, 9], [14, 17], [17, 10], [5, 15]]) p.dot(M, x, y, 2, 2); p.star(Y, 20, 4, 6, 4, 1); },
  barrage: p => { for (const [x, y] of [[4, 2], [12, 6], [18, 1]]) { p.line(O, x + 1, y - 2, x + 1, y + 3, 2); p.ball(D, x + 1.5, y + 7, 3.4); p.dot(M, x, y + 5, 1, 1); } p.star(Y, 7, 20, 7, 5, 2); p.star(O, 17, 20, 7, 5, 2); p.dot(P, 6, 19, 2, 2); p.dot(P, 16, 19, 2, 2); },
  meteor: p => { for (const [d, k] of [[0, O], [3, Y], [-3, O]]) p.line(k, 21 + Math.min(0, d), 1 + Math.max(0, d), 12, 12, 2); p.ball(D, 9, 15, 6.5); p.ball(M, 8, 14, 4); p.dot(P, 6, 11, 2, 2); for (const [x, y] of [[2, 12], [8, 7], [15, 18], [5, 21]]) p.dot(P, x, y, 2, 2); },
};
const ALL = new Map();
export function icon(s) { if (ALL.has(s)) return ALL.get(s); const c = document.createElement('canvas'); c.width = c.height = 24; (DRAW[s.i] || DRAW.cut)(pen(c), s); const u = c.toDataURL(); ALL.set(s, u); return u; }
