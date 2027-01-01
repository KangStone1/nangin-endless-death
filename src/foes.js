// 적의 재주. 저마다 참을 돌려주면 그 걸음은 여기서 끝나고, 아니면 여느 적처럼 걷고 때린다
import * as A from './art.js'; import { FOX, GHOST, trail } from './fx.js';
const rnd = (a, b) => a + Math.random() * (b - a); let K, G; export const join = k => { K = k; G = k.G; };
const face = (f, x, z, d) => { f.fx = x / d; f.fz = z / d; }, puff = f => { for (let i = 0; i < 6; i++) K.spark(f.x, f.z, .8, rnd(-2, 2), rnd(-2, 2), i % 2 ? '#c5c8cc' : '#5a5d6e'); };
export const ACT = {
  // 깡충깡충: 웅크렸다가 한 번에 뛴다
  hop(f, dt) { const c = (f.age = (f.age ?? rnd(0, 1)) + dt) % .95, on = c > .5; f.v = on ? f.v0 * 2.7 : f.v0 * .1; f.up = on ? Math.sin((c - .5) / .45 * Math.PI) * 12 : 0; },
  // 벌 떼: 옆으로 흔들리며 날아든다
  swarm(f, dt, x, z, d) { f.age = (f.age ?? rnd(0, 6)) + dt; const s = Math.sin(f.age * 6) * 3 * dt; f.x += z / d * s; f.z -= x / d * s; f.up = 7 + Math.sin(f.age * 11) * 2; },
  // 멀리서 쏜다. 날아오는 것은 칼로 베어 떨어뜨릴 수 있다
  shoot(f, dt, x, z, d) { f.cool -= dt; if (f.st !== 'atk') { if (d > f.far) return; face(f, x, z, d); if (f.cool > 0 || G.bolts.length > 30) return true; f.st = 'atk'; f.stT = 0; f.done = 0; } face(f, x, z, d); if (!f.done && f.stT > .42) { f.done = 1; const a = Math.atan2(x, z); for (let i = 0; i < f.n; i++) { const b = a + (i - (f.n - 1) / 2) * .34; G.bolts.push({ x: f.x, z: f.z, vx: Math.sin(b) * 4.6, vz: Math.cos(b) * 4.6, t: 0, dmg: f.dmg, hot: f.n > 1, P: [] }); } } if (f.stT > .75) { f.st = 'walk'; f.cool = rnd(2.4, 3.6); } return true; },
  // 땅속으로 들어가 발밑에서 솟는다
  dig(f, dt, x, z, d) { f.cool -= dt; if (f.hide) { if ((f.hide -= dt) > 0) return true; f.hide = 0; f.cool = rnd(3, 4.5); f.st = 'atk'; f.stT = .3; f.done = 1; K.fx({ k: 'boom', x: f.x, z: f.z, r: 1.15, life: .25, col: 'w' }); puff(f); K.play('thud'); if (d < 1.25) K.hurt(f.dmg); return true; } if (f.st === 'walk' && d < 6 && d > 1.5 && f.cool <= 0) { puff(f); const h = K.hero(); f.x = h.x + rnd(-.5, .5); f.z = h.z + rnd(-.5, .5); f.hide = .95; K.fx({ k: 'disc', x: f.x, z: f.z, r: 1.15, life: .95, col: '#86602f' }); return true; } },
  // 꽃잎처럼 사라졌다가 등 뒤에 선다
  warp(f, dt, x, z, d) { f.cool -= dt; if (f.hide) { if ((f.hide -= dt) > 0) return true; f.hide = 0; const h = K.hero(), a = K.yaw() + Math.PI + rnd(-.6, .6); f.x = h.x + Math.sin(a) * 1.5; f.z = h.z + Math.cos(a) * 1.5; f.next = rnd(4, 6); f.cool = .35; puff(f); K.fx({ k: 'ring', x: f.x, z: f.z, r: .8, life: .25, col: '#de2338' }); return true; } if ((f.next = (f.next ?? rnd(1, 3)) - dt) <= 0 && f.st === 'walk' && d > 2.2 && d < 7) { f.hide = .55; puff(f); return true; } },
  // 길을 겨눈 뒤 곧게 들이받는다
  charge(f, dt, x, z, d) { f.cool -= dt; if (f.run > 0) { f.run -= dt; f.x += f.fx * 13 * dt; f.z += f.fz * 13 * dt; f.ph += dt * 4; if (!f.done && d < .85) { f.done = 1; K.hurt(f.dmg); } if (f.run <= 0) f.cool = rnd(2.4, 3.6); return true; } if (f.aim > 0) { if ((f.aim -= dt) <= 0) { f.run = .48; f.done = 0; } return true; } if (f.st === 'walk' && d < 5 && d > 1.6 && f.cool <= 0) { face(f, x, z, d); f.aim = .65; K.fx({ k: 'line', x: f.x, z: f.z, a: Math.atan2(x, z), len: 6.2, w: 4, life: .65, h: .06, col: '#ff4a36', edge: '#5a1a1c' }); return true; } },
  // 염불: 곁의 적을 빠르게 한다
  chant(f, dt) { if ((f.next = (f.next ?? 1.5) - dt) > 0) return; f.next = 4; K.fx({ k: 'ring', x: f.x, z: f.z, r: 3.6, life: .5, col: '#ffb43c' }); for (const e of G.foes) if (!e.dead && e !== f && Math.hypot(e.x - f.x, e.z - f.z) < 3.6) e.rush = G.t + 3; } };
// 등딱지: 세 번은 튕겨 낸다
export const shell = (f, n) => { if (f.act !== 'shell' || (f.hard ??= 3) <= 0) return n; f.hard--; K.play(f.hard ? 'clash' : 'crush'); for (let i = 0; i < 6; i++) K.spark(f.x, f.z, 1, rnd(-3, 3), rnd(-3, 3), f.hard ? '#ffe08a' : '#c65b48'); return Math.ceil(n * .15); };
// 쓰러질 때: 버섯은 조금 뒤에 터지고, 장독은 달음귀 둘로 갈라진다
export const fall = f => { if (f.act === 'burst') { K.fx({ k: 'disc', x: f.x, z: f.z, r: 1.5, life: .7, col: '#22977a' }); K.later(.7, () => { K.boom(f.x, f.z, 1.5, 45); const h = K.hero(); if (Math.hypot(h.x - f.x, h.z - f.z) < 1.5) K.hurt(f.dmg); }); } else if (f.act === 'split' && G.foes.length < 220) for (const s of [-1, 1]) { K.spawn('runner', 0); const e = G.foes.at(-1); e.x = f.x + s * .4; e.z = f.z; e.kx = s * 3; e.xp = 0; } };
// 날아오는 것들
export function bolts(dt) { const h = K.hero(); for (const b of G.bolts) { b.t += dt; b.P.unshift([b.x, b.z]); if (b.P.length > 16) b.P.pop(); b.x += b.vx * dt; b.z += b.vz * dt; if (Math.hypot(b.x - h.x, b.z - h.z) < .42) { b.t = 9; K.hurt(b.dmg); } } G.bolts = G.bolts.filter(b => b.t < 2.6); }
export const cut = (h, r, in_) => { for (const b of G.bolts) { const x = b.x - h.x, z = b.z - h.z; if (Math.hypot(x, z) < r + .2 && in_(x, z)) { b.t = 9; K.play('clash'); for (let i = 0; i < 6; i++) K.spark(b.x, b.z, .9, rnd(-3, 3), rnd(-3, 3), '#ffe08a'); } } };
export const draw = (g, X, Z, c, UP) => { for (const b of G.bolts) { const C = b.hot ? FOX : GHOST, x = X(b.x, c), y = Z(b.z, c) - Math.round(.8 * UP); trail(g, x, y, b.P.filter((_, i) => i % 2).map(([a, d]) => [X(a, c), Z(d, c) - Math.round(.8 * UP)]), C); A.put(g, A.soul(3, b.t * 12 | 0, C), x, y - 3); } };
