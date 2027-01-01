// 그림: 시트 불러오기, 맞았을 때의 흰 몸, 땅, 칼자국, 도트 글자. 모두 낮은 해상도에서 도트 하나씩 찍는다
import { at } from './file.js'; import { K, Fine } from './px.js';
import { SHEETS } from '../foes/sheets.js';
const TAU = Math.PI * 2;
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export const IMG = {}; export { SHEETS };
const load = n => new Promise((y, x) => { const i = new Image(); i.onload = () => y(i); i.onerror = () => x(new Error(n)); i.src = at(`foes/${n}.png`); });
export const pic = async n => { const i = await load(n); await i.decode?.().catch(() => {}); return i; };
// 한 색으로 칠한 몸
export function tinted(img, col, a = 1) { const c = canvas(img.width, img.height), g = c.getContext('2d'); g.drawImage(img, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c; }
// 시트를 부르고 흰 몸까지 만든다. 쓰지 않는 보스는 놓아준다
const wait = {};
export const sheet = n => wait[n] ??= load(n).then(i => { const m = SHEETS[n]; IMG[n] = { i, w: m?.anims && n !== 'hero' ? tinted(i, '#fff', .85) : null, m }; return IMG[n]; }, e => { delete wait[n]; throw e; });
export const drop = n => { delete wait[n]; delete IMG[n]; };
// 시트에서 몇 동작만 잘라 물들인다
const part = (n, names, col, a) => { const S = IMG[n], A = S.m.anims, W = Math.max(...names.map(k => A[k].n * A[k].c)), H = names.reduce((h, k) => h + A[k].c * 8, 0), c = canvas(W, H), g = c.getContext('2d'), anims = {}; let y = 0; for (const k of names) { const q = A[k], h = q.c * 8, w = q.n * q.c; g.drawImage(S.i, q.x, q.y, w, h, 0, y, w, h); anims[k] = { ...q, x: 0, y }; y += h; } return { i: tinted(c, col, a), w: S.i && tinted(c, '#fff', .85), m: { dirs: 8, anims } }; };
export const ghost = () => { IMG.ghost ??= part('hero', ['run', 'atk'], '#3cb2c4', .66); }, shade = () => { IMG.shade ??= part('hero', ['iai'], '#16060c', .8); };
// 화면의 방향(x 오른쪽, y 아래)을 시트의 줄로. 0 은 아래, 차례로 왼쪽 아래, 왼쪽, 왼쪽 위, 위, ...
export const dirOf = (x, y) => (Math.round(Math.atan2(-x, y) / (Math.PI / 4)) + 8) % 8;
export function body(g, n, anim, f, dir, x, y, white) {
  const S = IMG[n]; if (!S) return; const a = S.m.anims[anim], C = a.c, r = g.raw || g; x = (g.raw ? K : 1) * x; y = (g.raw ? K : 1) * y; src = white && S.w ? S.w : S.i; f = f < 0 ? 0 : f >= a.n ? a.n - 1 : f | 0; x = Math.round(x); y = Math.round(y);
  if (S.m.dirs === 5 && dir > 4) { r.save(); r.translate(x, 0); r.scale(-1, 1); r.drawImage(src, a.x + f * C, a.y + (8 - dir) * C, C, C, -C / 2, y - a.f, C, C); r.restore(); }
  else r.drawImage(src, a.x + f * C, a.y + dir * C, C, C, x - C / 2, y - a.f, C, C);
}
// 시트에서 한 칸을 떼어 발을 (x, y) 에 놓는다
export const cell = (g, i, a, n, x, y) => { const k = g.raw ? K : 1; (g.raw || g).drawImage(i, a.x + n * a.c, a.y, a.c, a.c, Math.round(x * k) - a.c / 2, Math.round(y * k) - a.f, a.c, a.c); };
/* 땅: 이어 붙여도 이음매가 없는 512 한 장. 네 색을 노이즈로 나누고 경계는 체크무늬로 흩는다 */
const rnd = s => () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
export function ground(f, seed) {
  const N = 512, c = canvas(N, N), g = c.getContext('2d'), I = g.createImageData(N, N), D = new Uint32Array(I.data.buffer), r = rnd(seed + 1);
  const lat = p => { const a = Float32Array.from({ length: p * p }, r), s = N / p; return (x, y) => { const X = x / s, Y = y / s, i = X | 0, j = Y | 0, u = X - i, v = Y - j, a0 = u * u * (3 - 2 * u), b0 = v * v * (3 - 2 * v), q = (m, n) => a[(n % p) * p + m % p]; return (q(i, j) * (1 - a0) + q(i + 1, j) * a0) * (1 - b0) + (q(i, j + 1) * (1 - a0) + q(i + 1, j + 1) * a0) * b0; }; };
  const A = lat(5), B = lat(16), E = lat(64), pal = f.map(h => { const v = parseInt(h.slice(1), 16); return (255 << 24 | (v & 255) << 16 | (v >> 8 & 255) << 8 | v >> 16) >>> 0; });
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = A(x, y * 1) * .5 + B(x, y) * .32 + E(x, y) * .18, t = (v - .27) * 6.2 + ((x + y & 1) ? .17 : -.17); D[y * N + x] = pal[t < 1 ? 0 : t < 2.25 ? 1 : t < 3.5 ? 2 : 1]; }
  g.putImageData(I, 0, 0);
  for (let i = 0; i < 900; i++) { const x = r() * N | 0, y = r() * N | 0, k = r(); g.fillStyle = f[k < .5 ? 3 : 0]; if (k < .36) { g.fillRect(x, y, 1, 3); g.fillRect(x + 2, y + 1, 1, 2); } else if (k < .5) g.fillRect(x, y, 2, 1); else g.fillRect(x, y, 2 + r() * 5 | 0, 1); }
  return c;
}
/* 칼자국: 초승달. 크기·각도·때마다 한 번만 찍어 두고 다시 쓴다 */
const memo = new Map(), keep = (k, f) => { let v = memo.get(k); if (!v) { if (memo.size > 700) memo.delete(memo.keys().next().value); memo.set(k, v = f()); } return v; };
const COL = { w: ['#f6f4ec', '#c5c8cc', '#878b99'], r: ['#ffe0d0', '#ff4a36', '#9a2a24'], t: ['#dffcf6', '#58c8d4', '#1f6f80'], k: ['#ff4a36', '#3a1020', '#1a0810'], e: ['#ffe0d0', '#ff6a4a', '#8c2420'], m: ['#ffffff', '#ffeeb0', '#c9a45a'], n: ['#ffe08a', '#c9a45a', '#86602f'], v: ['#f0dcff', '#a45ae8', '#4a1a6e'] };
// full 이면 한 바퀴
const slash0 = (R, ang, step, col = 'w', full = 0, flip = 0) => { R = Math.round(R / 2) * 2; const A = full ? 0 : (Math.round(ang / TAU * 24) + 24) % 24; return keep(`s${R},${A},${step},${col},${full},${flip}`, () => {
  const c = canvas(R * 2 + 2, R * 2 + 2), g = c.getContext('2d'), a0 = A / 24 * TAU, half = full ? Math.PI : 1.25, k = step / 5;
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y) / R; if (d > 1 || d < .35) continue; let q = Math.atan2(y, x) - a0; q = Math.atan2(Math.sin(q), Math.cos(q)); if (Math.abs(q) > half) continue; let u = (q / half + 1) / 2; if (flip) u = 1 - u; // 0 꼬리 1 머리
    const lo = k * 1.3 - .45, hi = k * 1.9 + .28; if (u < lo || u > hi) continue; const w = full ? .2 * (1 - k * .8) : .4 * Math.sin(Math.PI * Math.min(1, Math.max(0, (u - lo) / (Math.min(1, hi) - lo + .01)))) ** .7 * (1 - k * .55), i = 1 - d; if (i > w) continue; if (i > w * .6 && (x + y & 1)) continue;
    g.fillStyle = COL[col][i < w * .35 ? 0 : i < w * .7 ? 1 : 2]; g.fillRect(x + R + 1, y + R + 1, 1, 1); } return c; }); };
/* 예고 원: 테두리와 차오르는 체크무늬 */
const disc0 = (R, step, col = '#ff4a36') => { R = Math.round(R); return keep(`d${R},${step},${col}`, () => { const c = canvas(R * 2 + 2, R * 2 + 2), g = c.getContext('2d'), q = step / 8; g.fillStyle = col; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y); if (d > R) continue; if (d > R - 1.5 || (d < R * q ? (x + y & 1) === 0 : (x & 3) === 0 && (y & 3) === 0)) g.fillRect(x + R + 1, y + R + 1, 1, 1); } return c; }); };
const ring0 = (R, w, col) => { R = Math.round(R); return keep(`r${R},${w},${col}`, () => { const c = canvas(R * 2 + 2, R * 2 + 2), g = c.getContext('2d'); g.fillStyle = col; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y); if (d <= R && d > R - w) g.fillRect(x + R + 1, y + R + 1, 1, 1); } return c; }); };
// 검기: 날아가는 초승달
const crescent0 = (R, ang, col) => { const A = (Math.round(ang / TAU * 32) + 32) % 32; R = Math.round(R); return keep(`c${R},${A},${col}`, () => { const S = R * 2 + 4, c = canvas(S, S), g = c.getContext('2d'), a = A / 32 * TAU, X = Math.cos(a), Y = Math.sin(a); for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const u = x * X + y * Y, v = -x * Y + y * X, d = Math.hypot(u, v), e = Math.hypot(u + R * .55, v * .92); if (d > R || e < R * .98) continue; g.fillStyle = COL[col][e > R * 1.28 ? 0 : e > R * 1.1 ? 1 : 2]; g.fillRect(x + R + 2, y + R + 2, 1, 1); } return c; }); };
// 칼 한 자루: 길이 L, 각도
const knife0 = (L, ang, hot) => { const A = (Math.round(ang / TAU * 32) + 32) % 32; return keep(`k${L},${A},${hot}`, () => { const S = L + 6, c = canvas(S, S), g = c.getContext('2d'), a = A / 32 * TAU, X = Math.cos(a), Y = Math.sin(a), h = L / 2; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = (x - S / 2 + .5) * X + (y - S / 2 + .5) * Y, v = -(x - S / 2 + .5) * Y + (y - S / 2 + .5) * X, grip = u < -h * .45, w = grip ? 1 : Math.min(1.7, (h - u) * .6); if (u < -h || u > h) continue; if (Math.abs(v) <= w) { g.fillStyle = grip ? (hot ? '#7a1c1e' : '#454858') : v < 0 ? (hot ? '#ffab7a' : '#f6f4ec') : hot ? '#ff4a36' : '#878b99'; g.fillRect(x, y, 1, 1); } else if (Math.abs(v) <= w + 1) { g.fillStyle = '#0a0b12'; g.fillRect(x, y, 1, 1); } } return c; }); };
const ball0 = (R, cols) => keep(`b${R},${cols}`, () => { const c = canvas(R * 2 + 3, R * 2 + 3), g = c.getContext('2d'); for (let y = -R - 1; y <= R + 1; y++) for (let x = -R - 1; x <= R + 1; x++) { const d = Math.hypot(x, y); if (d > R + .9) continue; g.fillStyle = d > R - .1 ? '#0a0b12' : Math.hypot(x + R * .25, y + R * .3) < R * .45 ? cols[0] : d < R * .8 ? cols[1] : cols[2]; g.fillRect(x + R + 1, y + R + 1, 1, 1); } return c; });
// 혼불: 둥근 머리 위로 꼬리가 일렁인다. 큰 것에는 눈이 있다
const soul0 = (R, fr, C) => keep(`u${R},${fr & 3},${C}`, () => { const T = Math.round(R * 2.9), W = Math.ceil(R * 2) * 2 + 5, H = Math.ceil(R * 2 + T) + 4, c = canvas(W, H), g = c.getContext('2d'), m = W >> 1, b = H - 2 - R, ph = (fr & 3) * Math.PI / 2; const inn = (x, y) => { const d = Math.hypot(x - m, y - b); if (d <= R) return 1 - d / R; const u = (b - y) / T; if (u <= 0 || u > 1) return -1; const w = R * (1 - u) ** .75, e = Math.abs(x - m - Math.sin(u * 3.6 + ph) * u * R * .8); return e <= w ? (1 - e / w) * (1 - u) * .75 : -1; }; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = inn(x, y); if (q < 0) { if (R > 1 && (inn(x + 1, y) >= 0 || inn(x - 1, y) >= 0 || inn(x, y + 1) >= 0 || inn(x, y - 1) >= 0)) { g.fillStyle = '#0a0b12'; g.fillRect(x, y, 1, 1); } continue; } g.fillStyle = q > .5 ? C[0] : q > .26 ? C[1] : q > .1 ? C[2] : C[3]; g.fillRect(x, y, 1, 1); } if (R > 3) { g.fillStyle = C[3]; for (const e of [-2, 1]) g.fillRect(m + e, Math.round(b) - 1, 1, 2); } return c; });
export const put = (g, c, x, y) => g.raw ? g.raw.drawImage(c, Math.round(x * K) - (c.width >> 1), Math.round(y * K) - (c.height >> 1)) : g.drawImage(c, Math.round(x) - (c.width >> 1), Math.round(y) - (c.height >> 1));
// 화면에 찍는 모양들. 크기는 4cm 점으로 받아 촘촘한 점으로 그린다. flat 은 화면 밖의 작은 그림판에 쓴다
const big = v => Math.max(1, Math.round(v * K)); export const flat = { ring: ring0, disc: disc0 }, slash = (R, ...a) => slash0(R * K, ...a), disc = (R, ...a) => disc0(R * K, ...a), ring = (R, w, col) => ring0(R * K, w < 2 ? w : w * K, col), crescent = (R, ...a) => crescent0(R * K, ...a), ball = (R, c) => ball0(big(R), c), soul = (R, ...a) => soul0(R * K, ...a), shadow = R => shadow0(big(R)), knife = (L, ...a) => knife0(big(L), ...a);
/* 숫자와 짧은 글: 한 번 쓴 것은 그림으로 남긴다 */
export const word = (s, col, big) => keep(`w${s},${col},${big}`, () => { const c = canvas(1, 1); let g = c.getContext('2d'); const f = `700 ${big ? 24 : 12}px G11`; g.font = f; c.width = Math.ceil(g.measureText(s).width) + 4; c.height = big ? 32 : 18; g = c.getContext('2d'); g.font = f; g.textBaseline = 'middle'; const m = c.height >> 1; g.fillStyle = '#0a0b12'; for (const [x, y] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.fillText(s, 2 + x, m + y); g.fillStyle = col; g.fillText(s, 2, m); return crisp(c); });
const crisp = c => { const g = c.getContext('2d'), I = g.getImageData(0, 0, c.width, c.height), D = I.data; for (let i = 3; i < D.length; i += 4) D[i] = D[i] > 110 ? 255 : 0; g.putImageData(I, 0, 0); return c; };
const shadow0 = R => keep(`h${R}`, () => { const W = R * 2 + 2, H = Math.round(R * .9) + 2, c = canvas(W, H), g = c.getContext('2d'); g.fillStyle = '#05070c'; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = Math.hypot((x - W / 2 + .5) / (W / 2), (y - H / 2 + .5) / (H / 2)); if (d < .72 || d < 1 && (x + y & 1)) g.fillRect(x, y, 1, 1); } return c; });
// 연기 한 덩이: 테두리 없이 위가 밝고, 옅어질수록 점이 성겨진다. thin 0~3
const SMOKE = [['#f6f4ec', '#c5c8cc', '#878b99'], ['#c5c8cc', '#878b99', '#5a5d6e'], ['#878b99', '#5a5d6e', '#454858'], ['#5a5d6e', '#454858', '#2b2d3a']]; export const haze = (R, thin, tone = 1) => { R = big(R); return keep(`z${R},${thin},${tone}`, () => { const c = canvas(R * 2 + 2, R * 2 + 2), g = c.getContext('2d'), C = SMOKE[tone]; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.hypot(x, y) / R, n = Math.sin(Math.atan2(y, x) * 5 + R) * .08; if (d > .92 + n) continue; if (thin === 1 && d > .6 && (x + y & 1) || thin === 2 && (x + y & 1) || thin > 2 && (x & 1 || y & 1)) continue; const l = Math.hypot(x + R * .3, y + R * .4) / R; g.fillStyle = C[l < .5 ? 0 : l < .95 ? 1 : 2]; g.fillRect(x + R + 1, y + R + 1, 1, 1); } return c; }); };
// 밤: 가장자리로 갈수록 체크무늬로 어두워진다
export function night(W, H, deep = 1) { const c = canvas(W, H), g = c.getContext('2d'), I = g.createImageData(W, H), D = I.data, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = Math.hypot((x - W / 2) / (W * .62), (y - H / 2) / (H * .6)), v = Math.max(0, d - .5) * 1.5 * deep, q = Math.min(4, Math.floor(v * 4 + B[(y & 3) * 4 + (x & 3)] / 16)) / 4; const i = (y * W + x) * 4; D[i] = 5; D[i + 1] = 6; D[i + 2] = 13; D[i + 3] = q * 205; } g.putImageData(I, 0, 0); return c; }

// 땅에 놓인 것: 글자 하나가 점 하나. 주먹밥(체력), 자석
const DOT = { k: '#0a0b12', w: '#f6f4ec', s: '#c5c8cc', g: '#878b99', r: '#ff4a36', R: '#8a2428', p: '#ffab7a', e: '#1f3a2c', E: '#2f5a40', b: '#58a8d4', B: '#2a5a9a' };
const THING = {
  food: ['.....kkk.....', '....kwwwk....', '...kwwwwsk...', '..kwwwwwssk..', '..kwwwwwwsk..', '.kwwkeeekwsk.', '.kwwkEeekwsk.', 'kwwwkEeekwwsk', 'kswwkEeekwssk', '.kkkkkkkkkkk.'],
  shard: ['....kkkk....', '..kkwwwsk...', '.kwwbbbwsk..', '.kwbBBBbwsk.', 'kwwbBwwbBwsk', 'kwsbBwwbBwgk', '.kgwbBBbwsgk', '.kggwbbwsggk', '..kkgwwsgkk.', '....kkgsk...', '......kk....'],
  magnet: ['.kkkk...kkkk.', 'kwwwsk.kwwwsk', 'kwssgk.kwssgk', 'kkkkkk.kkkkkk', 'kprrRk.kprrRk', 'kprrRk.kprrRk', 'kprrRkkkprrRk', 'kprrrrrrrrrRk', '.kprrrrrrrRk.', '..kRRRRRRRk..', '...kkkkkkk...'] };
export const thing = n => keep('thing' + n, () => { const L = THING[n], c = canvas(L[0].length, L.length), g = c.getContext('2d'); L.forEach((r, y) => [...r].forEach((q, x) => { if (DOT[q]) { g.fillStyle = DOT[q]; g.fillRect(x, y, 1, 1); } })); return c; });
// 화면을 둥글게 여닫는다. r 은 남은 구멍의 반지름, 테두리는 한 줄 걸러 물린다
export function iris(g, W, H, x, y, r) { g.fillStyle = '#05070c'; for (let j = 0; j < H; j++) { const d = j - y, q = r - (j & 1) * 3, w = Math.abs(d) < q ? Math.round(Math.sqrt(q * q - d * d)) : -1; if (w < 0) g.fillRect(0, j, W, 1); else { g.fillRect(0, j, x - w, 1); g.fillRect(x + w, j, W - x - w, 1); } } }
