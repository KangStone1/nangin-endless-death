// 화약상의 총과 대포. 날아가는 탄, 터지는 것, 깔아 두는 것. 날아간 뒤의 움직임과 맞음은 game.js 의 shots 가 맡는다
import * as A from './art.js'; import * as D from './data.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), to = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
let K, G; export const join = k => { K = k; G = k.G; };
const PITCH = .66, muzzle = () => { const s = K.N.sword, l = K.N.len; return { x: s.o.x + s.d.x * l, y: s.o.y + s.d.y * l, z: s.o.z + s.d.z * l }; };
// 가까운 적들. 총알이 한 놈에게만 몰리지 않게 차례로 고른다
const ranks = (r, from = K.hero()) => G.foes.filter(f => !f.dead && !f.hide && Math.hypot(f.x - from.x, f.z - from.z) < r + f.r).sort((a, b) => Math.hypot(a.x - from.x, a.z - from.z) - Math.hypot(b.x - from.x, b.z - from.z));
const smoke = (c, n = 1, s = 1) => { for (let i = 0; i < n; i++) K.fx({ k: 'smoke', x: c.x + rnd(-.1, .1) * n, z: c.z + rnd(-.1, .1) * n, h: c.y ?? .9, s: s * rnd(.8, 1.2), seed: rnd(0, 9), life: rnd(.35, .6) }); };
const flash = (a, big) => { const m = muzzle(); if (G.hot > 0) { smoke({ x: m.x, z: m.z, y: m.y + .15 }); for (let i = 0; i < 2; i++) K.spark(m.x, m.z, m.y, Math.sin(a) * 3 + rnd(-1.5, 1.5), Math.cos(a) * 3 + rnd(-1.5, 1.5), i ? '#ff4a36' : '#ffe08a'); } K.fx({ k: 'flash', x: m.x, z: m.z, h: m.y, a, big, life: .075 }); smoke(m, big ? 3 : 1, big ? 1.7 : 1); if (big) G.shake = Math.max(G.shake, 3); };
// 하나를 날린다. stop 꿰뚫고 지나가는 적의 수, boom 터지는 반지름
const put = (k, a, p, o = {}) => { const h = K.hero(), m = muzzle(), v = o.v || 20, far = (o.far || 6) + .4; G.shots.push({ b: K.boost(), k, x: h.x + Math.sin(a) * .2, z: h.z + Math.cos(a) * .2, x0: h.x, z0: h.z, near: Math.hypot(m.x - h.x, m.z - h.z), h: Math.max(.35, m.y), a, v, p, t: 0, life: far / v, id: K.id(), r: .26, stop: 0, gun: 1, ...o }); return G.shots.at(-1); };
// 높이 쏘아 올려 떨어뜨린다
const lob = (c, p, r, o = {}) => { const h = K.hero(), m = muzzle(), d = Math.hypot(c.x - h.x, c.z - h.z); G.sets.push({ t: 0, k: 'bomb', b: K.boost(), x0: m.x, z0: m.z, h0: m.y, x: c.x, z: c.z, p, r, life: .42 + d * .035, seed: rnd(0, 9), ...o }); };
const snd = (q, big) => K.play(big ? 'cannon' : q?.n > 3 ? 'shotgun' : 'shot');
// 평타와 커맨드의 한 발. q 는 그 무기의 탄(arms.js 의 gun)에 그 동작의 것(shot)을 얹은 것
export function fire(a, p, kb, far, q, chain) { const h = K.hero(), L = ranks(far), n = q.n || 1, seq = q.seq || 1, big = !!q.boom; for (let j = 0; j < seq; j++) { const go = () => { const y0 = K.N.yaw, i0 = a.gi = (a.gi || 0) + 1, f = L.filter(f => !f.dead)[0]; let y = f ? to(K.hero(), f) : y0; if (Math.abs(wrap(y - y0)) > 1.1 && !q.ring) y = y0; if (q.ring) y = (a.y0 ??= f ? to(K.hero(), f) : y0) + (i0 - 1) / q.ring * TAU; else if (f) G.turn = y; flash(y, big); if (!j || q.gap > .07) snd(q, big);
      if (q.k === 'bomb') { for (let i = 0; i < n; i++) { const g = L.filter(f => !f.dead)[i] || f; lob(g ? { x: g.x, z: g.z } : { x: h.x + Math.sin(y) * 3.2 + i * .5, z: h.z + Math.cos(y) * 3.2 }, p / n / seq, q.boom); } return; }
      for (let i = 0; i < n; i++) { const u = i - (n - 1) / 2, s = put(q.k || 'bul', y + u * (q.fan || 0) + (q.wob ? rnd(-q.wob, q.wob) : 0), p / n / seq, { v: q.v, far, stop: q.stop || 0, boom: q.boom, home: q.home, kb, o: chain ? { still: 1, chain: 1 } : { art: a.art }, demon: !chain && G.w.demon }); if (q.side) { s.x += Math.cos(y) * u * q.side; s.z -= Math.sin(y) * u * q.side; } if (G.w.demon === 'seongun') { s.home = 1; s.life *= 1.6; } } }; j ? K.later(j * (q.gap || .05), go) : go(); } return L.length; }
// 스킬과 커맨드에 덧붙는 것. style.js 의 x
export const EX = {
  // 가까운 적들에게 차례로 쏟아붓는다
  salvo(q) { const far = K.far() + (q.far || 0); for (let i = 0; i < q.n; i++) K.later(.02 + i * (q.gap || .05), () => { const L = ranks(far), f = L[i % Math.min(L.length, q.to || 5)], y = f ? to(K.hero(), f) : K.N.yaw + rnd(-.3, .3); if (f) G.turn = y; flash(y, !!q.boom); snd(q, !!q.boom); put(q.k || 'bul', y + rnd(-.04, .04), q.p, { v: q.v || 24, far, stop: q.stop || 0, boom: q.boom, kb: 1.4, o: { art: 1 } }); }); },
  // 둘레로 한꺼번에 퍼진다
  spread(q) { for (let m = 0; m < (q.m || 1); m++) K.later(m * .16, () => { const y = K.N.yaw + m * .5 * TAU / q.n; for (let i = 0; i < q.n; i++) put(q.k || 'bul', y + (q.arc ? (i / (q.n - 1) - .5) * q.arc : i / q.n * TAU), q.p, { v: q.v || 17, far: K.far() * .9, stop: q.stop ?? 1, boom: q.boom, kb: 2, o: { art: 1 } }); flash(y, 1); snd({ n: 9 }); }); },
  // 진천뢰를 무리 위로 쏘아 올린다
  bomb(q) { for (let i = 0; i < q.n; i++) K.later(i * .13, () => { const L = ranks(K.far()), c = !i ? K.dense(q.r, K.far()) : L.length ? L[Math.random() * L.length | 0] : { x: K.hero().x + rnd(-3, 3), z: K.hero().z + rnd(-3, 3) }; lob({ x: c.x, z: c.z }, q.p, q.r, { burn: q.burn }); flash(K.N.yaw, 1); K.play('cannon'); }); },
  // 적을 쫓아가는 신기전
  rockets(q) { const y = K.N.yaw; for (let i = 0; i < q.n; i++) K.later(i * (q.gap ?? .05), () => { put('rocket', y + (i % 2 ? 1 : -1) * (.35 + (i >> 1) % 4 * .3), q.p, { v: 6 + rnd(0, 2), far: 22, life: 1.9, boom: q.r || 1.1, home: 2, kb: 2, o: { art: 1 } }); flash(y); K.play('rocket'); }); },
  // 땅에 지뢰를 깐다. 적이 밟으면 터진다
  mine(q) { const h = K.hero(), y = K.N.yaw; for (let i = 0; i < q.n; i++) { const a = y + i / q.n * TAU, d = q.n > 1 ? q.d || 1.7 : .2; G.sets.push({ t: 0, k: 'mine', b: K.boost(), x0: h.x, z0: h.z, x: h.x + Math.sin(a) * d, z: h.z + Math.cos(a) * d, p: q.p, r: q.r, life: 12 }); } K.play('creak'); },
  // 불바다
  burn(q) { const c = q.ahead ? { x: K.hero().x + Math.sin(K.N.yaw) * q.ahead, z: K.hero().z + Math.cos(K.N.yaw) * q.ahead } : K.dense(1.6, K.far()); for (let i = 0; i < q.n; i++) { const a = i * 2.4, d = Math.sqrt(i / q.n) * (q.r || 2); K.later(i * .04, () => G.sets.push({ k: 'fire', x: c.x + Math.sin(a) * d, z: c.z + Math.cos(a) * d, t: 0, life: 3, next: 0, seed: rnd(0, 9), p: q.p, b: K.boost() })); } K.play('rumble'); },
  // 한 줄을 끝까지 꿰뚫는 한 발
  beam(q) { const f = ranks(12)[0], y = f ? to(K.hero(), f) : K.N.yaw, h = { x: K.hero().x, z: K.hero().z }; G.turn = y; flash(y, 1); K.fx({ k: 'line', ...h, a: y, len: q.len, w: q.w * 9, life: .26, col: '#fff4d0', edge: '#de9e33' }); K.fx({ k: 'line', ...h, a: y, len: q.len, w: q.w * 3, life: .34 }); K.lane(h, y, q.len, q.w, q.p); G.shake = Math.max(G.shake, 7); G.stopT = Math.max(G.stopT, .05); for (let i = 2; i < q.len; i += 1.6) smoke({ x: h.x + Math.sin(y) * i, z: h.z + Math.cos(y) * i, y: .8 }); K.play('cannon'); },
  // 하늘에서 포탄이 쏟아진다
  barrage(q) { const c = K.dense(2.4, 6); for (let i = 0; i < q.n; i++) K.later(.1 + i * (q.gap || .1), () => { const L = ranks(7), f = L[Math.random() * L.length | 0], a = i * 2.4, d = Math.sqrt(i / q.n) * 2.6, at = f && i % 2 ? { x: f.x, z: f.z } : { x: c.x + Math.sin(a) * d, z: c.z + Math.cos(a) * d }; K.fx({ k: 'disc', ...at, r: q.r, col: '#ff8c2e', life: .3 }); G.sets.push({ t: 0, k: 'bomb', sky: 1, b: K.boost(), x0: at.x, z0: at.z, x: at.x, z: at.z, h0: 0, p: q.p, r: q.r, life: .32, seed: rnd(0, 9), burn: q.burn }); }); K.play('rumble'); } };
// 폭발 그림. 같은 자리에서 잇달아 터지면 앞의 것을 지우고, 한꺼번에 여럿이면 작게 그려 화면을 덜 가린다
function bang(x, z, r, life) { let n = 0; G.fx = G.fx.filter(f => { if (f.k !== 'blow') return true; if (Math.hypot(f.x - x, f.z - z) < (r + f.r) * .4) return false; n++; return true; }); K.fx({ k: 'blow', x, z, r: n > 5 ? r * .55 : n > 2 ? r * .75 : r, seed: rnd(0, 9), life }); }
// 터진다
function burst(x, z, r, p, b, o = {}) { const was = K.boost(b || 0); K.area(x, z, r, p, o.kb ?? 4, { art: 1, ...o.o }); K.boost(was); bang(x, z, r, .42); G.shake = Math.max(G.shake, 1.5 + r); K.play('blast'); if (o.burn || G.w.demon === 'yeomra' && o.hot) G.sets.push({ k: 'fire', x, z, t: 0, life: o.hot ? 4 : 2.6, next: 0, seed: rnd(0, 9), p: o.hot ? 22 : 8, b: o.hot ? 0 : b }); }
// 적에 닿았을 때. 참이면 그 탄은 사라진다
// 과열: 탄이 맞은 자리에서 작게 터져 둘레의 적도 다친다. 맞은 적은 두 번 다치지 않는다
const hot = () => G.hot > 0, wide = r => hot() ? r * D.HEAT.wide : r;
function pop(s, f) { const H = D.HEAT, was = K.boost(s.b || 0); for (const e of G.foes) if (e !== f && !e.dead && !e.hide && Math.hypot(e.x - f.x, e.z - f.z) < H.r + e.r) { const d = Math.hypot(e.x - f.x, e.z - f.z) || .01; K.strike(e, s.p * H.splash, 1.5, (e.x - f.x) / d, (e.z - f.z) / d, { still: 1, chain: 1, calm: 1 }); } K.boost(was); if (G.t - (G.popT || -1) > .05 || G.t < G.popT) { G.popT = G.t; bang(f.x, f.z, H.r * .8, .34); K.play('thud'); } }
export function struck(s, f) { if (!s.boom && hot()) pop(s, f); if (s.boom) { burst(s.x, s.z, wide(s.boom), s.p, s.b, { kb: s.kb, o: s.o, hot: s.demon === 'yeomra' }); return true; } K.fx({ k: 'spark2', x: f.x, z: f.z, h: .8, a: s.a, life: .14 });
  if (s.demon === 'gumiho' && (s.hop = (s.hop ?? 5) - 1) >= 0) { const g = ranks(5.5, s).find(g => !s.seen.has(g)); if (g) { s.a = to(s, g); s.life = s.t + .6; s.x0 = s.x; s.z0 = s.z; s.near = 0; return false; } }
  return --s.stop < 0; }
// 날아가는 동안
const seek = (s, dt, k) => { if (!s.f || s.f.dead) s.f = ranks(8, s)[0]; if (s.f) s.a += wrap(to(s, s.f) - s.a) * (1 - Math.exp(-k * dt)); };
export const FLY = { bul(s, dt) { if (s.home) seek(s, dt, 9); }, shell(s, dt) { if (s.home) seek(s, dt, 7); if ((s.puff = (s.puff || 0) - dt) < 0) { s.puff = .045; smoke({ x: s.x, z: s.z, y: s.h }, 1, 1.1); } }, rocket(s, dt) { s.v = Math.min(15, s.v + 16 * dt); if (s.home) seek(s, dt, s.home > 1 ? s.t < .22 ? 0 : 8 : 2.5); if ((s.puff = (s.puff || 0) - dt) < 0) { s.puff = .04; smoke({ x: s.x, z: s.z, y: s.h }); } } };
// 다 날아간 대포알은 그 자리에서 터진다
export const spent = s => { if (s.boom && s.t < 90) burst(s.x, s.z, wide(s.boom), s.p, s.b, { kb: s.kb, o: s.o, hot: s.demon === 'yeomra' }); };
// 깔린 것과 떨어지는 것. guns.js 의 sets 를 함께 쓴다
export function sets(dt) { for (const s of G.sets) if (s.k === 'bomb' && s.t >= s.life) burst(s.x, s.z, wide(s.r), s.p, s.b, { burn: s.burn, hot: G.w.demon === 'yeomra' }); else if (s.k === 'mine' && s.t > .35) { const f = G.foes.find(f => !f.dead && !f.hide && Math.hypot(f.x - s.x, f.z - s.z) < .5 + f.r); if (f) { s.t = 99; burst(s.x, s.z, wide(s.r), s.p, s.b); } } }
/* ── 그리기 ── */
const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }, pix = (g, x, y, q, L) => { const c = Math.cos(q), s = Math.sin(q); for (const [d, w, k] of L) box(g, k, x - c * d - (w >> 1), y - s * d - (w >> 1), w, w); };
const ball = (g, x, y, r) => A.put(g, A.ball(r, ['#878b99', '#454858', '#1b1d2a']), x, y);
export function fly(g, s, x, y, ground) { if (Math.hypot(s.x - s.x0, s.z - s.z0) < s.near && !s.hop) return; const q = Math.atan2(Math.cos(s.a) * PITCH, Math.sin(s.a));
  if (s.k === 'bul') { const big = s.stop > 2 || s.fat || hot(), L = [], h = hot(); for (let i = big ? 15 : 9; i > 0; i--) L.push([i * 2, big && i < 6 ? 3 : i < 4 ? 2 : 1, i > 8 ? h ? '#8a2428' : '#86602f' : i > 4 ? h ? '#ff4a36' : '#de9e33' : h ? '#ffab7a' : '#ffe08a']); pix(g, x, y, q, [...L, [0, big ? 4 : 3, '#fffbe8']]); }
  else if (s.k === 'shell') { A.put(g, A.shadow(7), x, ground); ball(g, x, y, 6); box(g, '#ffab7a', x - 1 - Math.cos(q) * 6, y - 1 - Math.sin(q) * 6, 3, 3); }
  else { A.put(g, A.shadow(5), x, ground); pix(g, x, y, q, [[13, 5, '#ff4a36'], [11, 4, '#ffab7a'], [9, 3, '#ffe08a'], [7, 2, '#8a5a34'], [5, 2, '#8a5a34'], [3, 2, '#8a5a34'], [1, 4, '#c7392c'], [-1, 4, '#c7392c'], [-4, 3, '#c5c8cc'], [-6, 2, '#f6f4ec']]); } }
export function air(g, X, Z, c, UP) { for (const s of G.sets) if (s.k === 'bomb') { const u = Math.min(1, s.t / s.life), x = X(s.x0 + (s.x - s.x0) * u, c), z = Z(s.z0 + (s.z - s.z0) * u, c), y = s.sky ? z - Math.round((1 - u) * 260) : z - Math.round(((1 - u) * s.h0 + Math.sin(u * Math.PI) * 2.3) * UP); A.put(g, A.shadow(7), x, z); ball(g, x, y, 7); const e = (s.t * 30 | 0) % 2; box(g, e ? '#ffe08a' : '#ff8c2e', x + 3, y - 10, 3, 3); box(g, '#f6f4ec', x + 4, y - 9, 1, 1); } }
export function floor(g, X, Z, c) { for (const s of G.sets) if (s.k === 'mine') { const u = Math.min(1, s.t / .3), x = X(s.x0 + (s.x - s.x0) * u, c), y = Z(s.z0 + (s.z - s.z0) * u, c) - Math.round(Math.sin(u * Math.PI) * 26); if (s.life - s.t < 1 && (s.t * 20 & 1)) continue; box(g, '#05070c', x - 7, y - 4, 14, 8); box(g, '#454858', x - 6, y - 4, 12, 6); box(g, '#878b99', x - 4, y - 4, 8, 2); const on = (s.t * 4 | 0) % 2; box(g, on ? '#ff4a36' : '#8a2428', x - 1, y - 3, 3, 3); } }
