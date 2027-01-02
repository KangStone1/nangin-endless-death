// 폭발, 총의 연기, 과열 막대. 연기는 너울을 셈해 한 점씩 색을 놓고, 몇 장만 끊어 넘긴다
import { K } from './px.js'; import * as A from './art.js';
const R = Math.round, TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k, mem = {};
const h = (x, y, s) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177); n = Math.imul(n ^ n >>> 13, 1103515245); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(h(i, j, s), h(i + 1, j, s), a), mix(h(i, j + 1, s), h(i + 1, j + 1, s), a), b); };
// 장마다: 크기, 너울의 세기, 뚫리는 정도, 색(바깥부터 안쪽)
const INK = '#0a0b12';
const SMOKE = [
  { r: .7, wave: .5, cut: 0, col: ['#878b99', '#c5c8cc', '#f6f4ec', '#f6f4ec'] }, { r: .9, wave: .7, cut: .06, col: ['#454858', '#878b99', '#c5c8cc', '#c5c8cc'] },
  { r: 1, wave: .9, cut: .2, col: ['#454858', '#878b99', '#878b99', '#c5c8cc'] }, { r: 1, wave: 1.1, cut: .38, col: ['#454858', '#454858', '#878b99', '#878b99'] }];
function paint(F, r, seed) { const w = Math.ceil(r * 1.35) + 2, n = w * 2 + 1, c = A.canvas(n, n), g = c.getContext('2d'), q = 3.4 / r; c.fine = true;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dx = (x - w) / r, dy = (y - w) / r / .86, d = Math.hypot(dx, dy) / F.r; if (d > 1.35) continue; const u = dx * r * q, v = dy * r * q, m = noise(u + 20, v + 20 + F.cut * 3, seed) * .62 + noise(u * 2.4, v * 2.4, seed + 1) * .38, f = 1 - d + (m - .55) * F.wave * .75 - F.cut * .55 - dy * .1; if (f > 0) { g.fillStyle = F.col[f > .5 ? 3 : f > .3 ? 2 : f > .13 ? 1 : 0]; g.fillRect(x, y, 1, 1); } }
  return c; }
const get = (i, r, seed) => mem[i + '_' + r + '_' + seed] ||= paint(SMOKE[i], r, seed * 7 + 1);
// 탄이 터진 자리: 기름 항아리의 불(guns.js fire)에서 올라오는 불꽃 점들만 잠깐 피었다 꺼진다. 섬광도 바닥 그림도 없다
const FLAME = ['#ffe08a', '#ffab7a', '#ff4a36', '#9a2a24'];
export function blow(g, f, k, x, b) { const W = f.r * 25 * .6, s = R(f.seed * 10) % 3, n = Math.min(30, R(10 + f.r * 7)), t = k * f.life, e = Math.min(1, (1 - k) * 2.2);
  for (let i = 0; i < n; i++) { if (h(i, 1, s) > e) continue; const a = i * 2.4 + f.seed, d = Math.sqrt((i + .5) / n) * W, u = (t * 2.2 + h(i, 2, s)) % 1, px = R(x + Math.cos(a) * d + Math.sin(u * 6 + i) * 1.5), py = R(b - 3 + Math.sin(a) * d * .66 - u * 15), w = u < .25 ? 5 : u < .55 ? 4 : u < .8 ? 3 : 2; g.fillStyle = FLAME[Math.min(3, u * 4 | 0)]; g.fillRect(px - (w >> 1), py - w, w, w + 1); } }
export function puff(g, r, k, seed, x, y) { const i = Math.min(3, k * 4 | 0); A.put(g, get(i, Math.max(3, R(r * K)), R(seed * 10) % 3), x, y); }
// 과열 막대: 체력 막대와 같은 폭과 테. 달군 쇠처럼 검붉은 빛에서 노란빛으로 이어지고, 열 눈금이 있다. 왼쪽에 불씨가 선다
const RAMP = ['#8a2428', '#c7392c', '#ff4a36', '#ff8c2e', '#ffe08a'], LOW = ['#5a1a1e', '#8a2428', '#c7392c', '#de6a20', '#de9e33'];
const EMBER = [['..1..', '.12..', '.121.', '12321', '12321', '.111.'], ['...1.', '.11..', '.1221', '12321', '12331', '.111.']];
export function heat(g, x, y, v, hot, t) { const W = 34, n = 10, c = mem.bar ||= Object.assign(A.canvas(W + 9, 8), { fine: true }), q = c.getContext('2d'), on = hot && (t * 9 & 1), key = R(v * 10) + (hot ? 'h' + (t * 9 | 0) : ''); if (c.key !== key) { c.key = key; q.clearRect(0, 0, c.width, c.height); const box = (k, a, b, w, e) => { q.fillStyle = k; q.fillRect(a, b, w, e); }, L = 8;
    box(INK, L, 1, W, 6); box('#454858', L + 1, 2, W - 2, 4); const w = W - 2, m = R(w * Math.min(1, v / n)); for (let i = 0; i < m; i++) { const k = hot ? 2 + (i * .35 + t * 9 | 0) % 3 : Math.min(4, i / w * 5 | 0); box(RAMP[k], L + 1 + i, 2, 1, 2); box(LOW[k], L + 1 + i, 4, 1, 2); } for (let i = 1; i < n; i++) box(INK, L + 1 + R(i * w / n) - 1, 4, 1, 2); if (m && m < w) box('#fffbe8', L + m, 2, 1, 4);
    const E = EMBER[on ? 1 : 0], C = hot ? ['', '#ff4a36', '#ff8c2e', '#ffe08a'] : v >= 7 ? ['', '#c7392c', '#ff4a36', '#ff8c2e'] : ['', '#454858', '#8a2428', '#c7392c']; for (const [dx, dy] of [[0, 1], [1, 0], [2, 1], [1, 2]]) E.forEach((r, j) => [...r].forEach((p, i) => p !== '.' && box(INK, i + dx, j + dy, 1, 1))); E.forEach((r, j) => [...r].forEach((p, i) => p !== '.' && box(C[+p], i + 1, j + 1, 1, 1))); }
  A.put(g, c, x - 3.5, y + 3); }
