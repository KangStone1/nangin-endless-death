// 사건: 싸움 사이사이에 벌어지는 일곱 가지. 한 바퀴를 다 돌기 전에는 같은 것이 나오지 않는다
// 저마다 start 시작, step 한 걸음(끝나면 'win' 이나 'end'), 그리고 그리기(floor 바닥, props 몸과 함께, air 위)
import * as A from './art.js'; import * as D from './data.js'; import { FOX, GHOST, trail } from './fx.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)); let K, G;
export const join = k => { K = k; G = k.G; };
const hard = () => K.tough(), hurtful = () => K.hurtful(), live = L => L.filter(f => !f.dead), loot = (x, z, n, v = 1) => { for (let i = 0; i < n; i++) K.coin(x + rnd(-1.1, 1.1), z + rnd(-1.1, 1.1), v); };
// 적 하나를 불러 사건이 몰게 한다
const call = (kind, x, z, o, led) => { K.spawn(kind, 0); const f = G.foes.at(-1); Object.assign(f, { x, z, led }, o); f.max = f.hp; return f; };
const fast = () => 1 + Math.min(.5, G.t / 1200);
// 몰던 적을 놓아 준다. 없앨 때는 연기로 사라진다
const loose = L => { for (const f of live(L)) f.led = null; }, gone = L => { for (const f of live(L)) { f.gone = 1; K.fx({ k: 'ring', x: f.x, z: f.z, r: .9, life: .25, col: '#878b99' }); for (let i = 0; i < 5; i++) K.spark(f.x, f.z, .8, rnd(-2, 2), rnd(-2, 2), '#c5c8cc'); } G.foes = G.foes.filter(f => !f.gone); };

export const EVENT = {
  // 1 조여 오는 벽: 질긴 적이 둥글게 에워싸고 좁혀 온다. 한 곳을 뚫고 나가면 이긴다
  noose: { ko: '조여 온다', say: '한 곳을 뚫고 나가라',
    start(e) { const h = K.hero(), n = e.n = 18; e.x = h.x; e.z = h.z; e.r = 6.4; e.L = Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return call(null, e.x + Math.sin(a) * e.r, e.z + Math.cos(a) * e.r, { hp: 85 * hard(), slot: a, v: 1 }, (f, dt) => { f.x = e.x + Math.sin(a) * e.r; f.z = e.z + Math.cos(a) * e.r; f.fx = -Math.sin(a); f.fz = -Math.cos(a); f.ph += dt * .7; const q = K.hero(); if (Math.hypot(q.x - f.x, q.z - f.z) < .75) K.hurt(f.dmg); }); }); },
    step(e, dt) { e.r = Math.max(2, 6.4 - 4.4 * Math.max(0, e.t - 1) / 12); const h = K.hero(), x = h.x - e.x, z = h.z - e.z, d = Math.hypot(x, z) || .01, L = live(e.L); if (d > e.r + .7 || L.length < e.n * .4) { loose(e.L); return 'win'; } if (e.t > 17) { loose(e.L); return 'end'; }
      if (d > e.r - .6) { const a = Math.atan2(x, z), near = L.some(f => Math.abs(wrap(f.slot - a)) < TAU / e.n * .75); if (near) { const q = Math.min(d - e.r + .6, 9 * dt); K.push(-x / d * q, -z / d * q); } } },
    floor(e, P) { const L = live(e.L); for (const f of L) { const g = L.find(o => Math.abs(wrap(o.slot - f.slot - TAU / e.n)) < .01); if (g) P.rope(f, g); } } },
  // 2 귀신 질주: 붉은 줄이 먼저 그어지고, 그 길로 귀신이 내달린다
  rush: { ko: '귀신이 내달린다', say: '붉은 길을 피해라',
    start(e) { e.L = Array.from({ length: 5 }, (_, i) => { const a = i / 5 * TAU, h = K.hero(); return call('water', h.x + Math.sin(a) * 9, h.z + Math.cos(a) * 9, { hp: 30 * hard(), pale: 1, wait: .5 + i * .45, n: 3, dir: a + Math.PI, dmg: 7 * hurtful() }, (f, dt) => ghost(f, dt)); }); },
    step(e) { if (!live(e.L).length || e.L.every(f => f.dead || f.n <= 0)) { e.beat = e.L.filter(f => f.dead).length; gone(e.L); return 'win'; } },
    pay: e => 6 + 4 * (e.beat || 0) },
  // 3 도깨비불 비: 떨어질 자리가 붉게 차오른다. 적도 함께 터진다
  fire: { ko: '도깨비불이 쏟아진다', say: '적도 함께 불태워라', start(e) { e.D = []; e.next = .4; e.k = 0; },
    step(e, dt) { const h = K.hero(); if (e.t < 13 && (e.next -= dt) <= 0) { e.next = .34; const near = ++e.k % 3 === 0, a = rnd(0, TAU), r = near ? 0 : rnd(.8, 4.4), q = { x: h.x + G.vx * .7 * near + Math.sin(a) * r, z: h.z + G.vz * .7 * near + Math.cos(a) * r, t: 0 }; e.D.push(q); K.fx({ k: 'disc', x: q.x, z: q.z, r: 1.35, life: 1, col: '#ff4a36' }); }
      for (const q of e.D) if ((q.t += dt) >= 1 && !q.hit) { q.hit = 1; K.boom(q.x, q.z, 1.5, 70); if (Math.hypot(h.x - q.x, h.z - q.z) < 1.5) K.hurt(12 * hurtful()); } e.D = e.D.filter(q => !q.hit); if (e.t > 14.2) return 'win'; },
    air(e, P) { for (const q of e.D) P.soul(q.x, q.z, (1 - q.t) * 9, 4.5, FOX, e.t); } },
  // 4 엽전 도깨비: 때릴 때마다 엽전을 흘리며 달아난다. 쓰러뜨리면 상자를 남긴다
  thief: { ko: '엽전 도깨비', say: '달아나기 전에 잡아라',
    start(e) { const h = K.hero(), a = rnd(0, TAU); e.f = call('ogre', h.x + Math.sin(a) * 3.6, h.z + Math.cos(a) * 3.6, { hp: 200 * hard(), elite: 1, dmg: 0, r: .55, xp: 8 }, (f, dt) => { const q = K.hero(), x = f.x - q.x, z = f.z - q.z, d = Math.hypot(x, z) || .01, c = e.t % 3.2, far = Math.abs(x) > 3.4 || Math.abs(z) > 5.6, v = far ? .8 : c < 2.1 ? 4.2 : 1, b = Math.atan2(x, z) + Math.sin(e.t * 2.3) * .8; f.fx = Math.sin(b); f.fz = Math.cos(b); f.x += f.fx * v * dt; f.z += f.fz * v * dt; f.ph += dt * v * .5; f.had ??= f.hp; if (f.had - f.hp > f.max * .05) { f.had = f.hp; loot(f.x, f.z, 2); K.play('pick'); } }); e.L = [e.f]; },
    step(e) { if (e.f.dead) { loot(e.f.x, e.f.z, 14, 2); return 'win'; } if (e.t > 24) { gone(e.L); K.say('놓쳤다'); return 'end'; } }, pay: () => 0, aim: e => [e.f] },
  // 5 꺼진 등불: 사방이 어두워진다. 셋에 불을 붙이면 빛이 돌아온다
  dark: { ko: '불이 꺼졌다', say: '등불 셋을 켜라',
    start(e) { const h = K.hero(), a = rnd(0, TAU); e.L = []; e.R = 260; e.P = [0, 1, 2].map(i => ({ x: h.x + Math.sin(a + i * 2.1) * rnd(6, 8), z: h.z + Math.cos(a + i * 2.1) * rnd(6.5, 9), on: 0 })); },
    step(e, dt) { const h = K.hero(), lit = e.P.filter(p => p.on).length, want = e.over ? 340 : 62 + lit * 26; e.R += (want - e.R) * (1 - Math.exp(-4 * dt)); if (e.over) return (e.over += dt) > 1 ? e.how : null; for (const p of e.P) if (!p.on && Math.hypot(p.x - h.x, p.z - h.z) < 1.25) { p.on = e.t; K.play('chest'); K.play('parry'); K.fx({ k: 'ring', x: p.x, z: p.z, r: 3.4, life: .4, col: '#ffe08a' }); for (let i = 0; i < 16; i++) K.spark(p.x, p.z, 1.4, rnd(-3, 3), rnd(-3, 3), i % 2 ? '#ffe08a' : '#ffab7a'); K.area(p.x, p.z, 3.4, 90, 5, { still: 1, chain: 1 }); }
      if (e.P.every(p => p.on)) { e.over = .01; e.how = 'win'; K.area(h.x, h.z, 7, 110, 6, { still: 1, chain: 1 }); } else if (e.t > 40) { e.over = .01; e.how = 'end'; } },
    props: (e, P) => e.P.map(p => P.lamp(p, e.t)), air(e, P) { P.dark(e.R, e.P); }, aim: e => e.P.filter(p => !p.on) },
  // 6 일대일: 다른 적이 모두 물러나고 까마귀 텐구 하나가 칼을 겨눈다
  duel: { ko: '까마귀 텐구', say: '일대일이다', calm: 1,
    start(e) { const h = K.hero(); for (const f of G.foes) if (!f.boss && !f.elite && !f.dead) f.led = (f, dt) => { const x = f.x - h.x, z = f.z - h.z, d = Math.hypot(x, z) || 1; f.fx = x / d; f.fz = z / d; f.x += f.fx * 6 * dt; f.z += f.fz * 6 * dt; f.ph += dt * 3; if (d > 13) f.gone = 1; }; e.f = call('tengu', h.x, h.z - 6, { hp: 420 * hard(), elite: 1, dmg: 12 * hurtful(), xp: 10, n: 0, s: 'walk', w: .8 }, (f, dt) => tengu(f, dt)); e.L = [e.f]; },
    step(e) { if (G.foes.some(f => f.gone)) G.foes = G.foes.filter(f => !f.gone); if (e.f.dead) return 'win'; if (e.t > 45) { gone(e.L); K.say('텐구가 물러났다'); return 'end'; } }, aim: e => [e.f] },
  // 7 북을 지켜라: 둥근 자리 안에서 아홉을 셀 동안 버틴다. 적이 더 몰려든다
  hold: { ko: '둥근 자리', say: '안에서 버텨라',
    start(e) { const h = K.hero(), a = rnd(0, TAU); e.x = h.x + Math.sin(a) * 4.5; e.z = h.z + Math.cos(a) * 4.5; e.k = 0; e.R = 2.5; e.more = 0; },
    step(e, dt) { const h = K.hero(), was = Math.floor(e.k); e.in = Math.hypot(h.x - e.x, h.z - e.z) < e.R; if (e.in) { e.k += dt; if ((e.more -= dt) <= 0 && G.foes.length < 180) { e.more = .22; K.spawn(); } } if (Math.floor(e.k) > was) { K.play('drum'); K.fx({ k: 'ring', x: e.x, z: e.z, r: e.R, life: .35, col: '#ffe08a' }); } if (e.k >= 9) { K.boom(e.x, e.z, 5, 160); K.box(e.x, e.z); return 'win'; } if (e.t > 36) return 'end'; },
    floor(e, P) { P.seat(e); }, aim: e => e.in ? [] : [e] } };

function ghost(f, dt) { if (f.n <= 0) return; f.wait -= dt; if (f.wait > 0) { if (!f.told && f.wait < .8) { f.told = 1; const h = K.hero(), a = f.dir = f.dir + rnd(-.5, .5); f.x = h.x - Math.sin(a) * 8; f.z = h.z - Math.cos(a) * 8; f.fx = Math.sin(a); f.fz = Math.cos(a); f.run = 0; K.fx({ k: 'line', x: f.x, z: f.z, a, len: 16, w: 5, life: .8, h: .06, col: '#ff4a36', edge: '#5a1a1c' }); } return; }
  if (!f.run) K.play('roll'); const v = 17 * fast() * dt; f.run += v; f.x += f.fx * v; f.z += f.fz * v; f.ph += dt * 5; const h = K.hero(); if (Math.hypot(h.x - f.x, h.z - f.z) < .7) K.hurt(f.dmg); if (f.run > 16) { f.n--; f.told = 0; f.dir += Math.PI; f.wait = rnd(.8, 1.1); } }
function tengu(f, dt) { const h = K.hero(), x = h.x - f.x, z = h.z - f.z, d = Math.hypot(x, z) || .01; f.w -= dt; if (f.s === 'walk') { f.fx = x / d; f.fz = z / d; const k = d > 4 ? 1 : d < 3 ? -.7 : 0, v = 3.1; f.x += (f.fx * k + f.fz * .6) * v * dt; f.z += (f.fz * k - f.fx * .6) * v * dt; f.ph += dt * v * .6; f.st = 'walk'; if (f.w <= 0) { f.s = 'aim'; f.w = f.n ? .38 : .62; f.a = Math.atan2(x, z); K.play('draw'); K.fx({ k: 'line', x: f.x, z: f.z, a: f.a, len: 7, w: 6, life: f.w, h: .06, col: '#ff4a36', edge: '#5a1a1c' }); } }
  else if (f.s === 'aim') { f.fx = Math.sin(f.a); f.fz = Math.cos(f.a); f.st = 'atk'; f.stT = .1; if (f.w <= 0) { f.s = 'cut'; f.w = .36; f.hit = 0; K.play('heavySwing'); K.fx({ k: 'line', x: f.x, z: f.z, a: f.a, len: 7, w: 3, life: .25, h: .9 }); } }
  else if (f.s === 'cut') { f.x += f.fx * 19 * dt; f.z += f.fz * 19 * dt; f.st = 'atk'; f.stT = .42 + (.36 - f.w) * .8; if (!f.hit && d < 1) { f.hit = 1; K.hurt(f.dmg); } if (f.w <= 0) { f.n = (f.n + 1) % 3; f.s = f.n ? 'walk' : 'rest'; f.w = f.n ? .12 : 1.5; } }
  else { f.st = 'walk'; f.ph += dt * .2; if (f.w <= 0) { f.s = 'walk'; f.w = .9; } } }

export const begin = () => { for (const k of ['ogre', 'tengu', 'water']) A.sheet(k).catch(() => {}); G.ev = null; G.evT = 45; G.evL = []; G.evN = 0; };
// 정예나 보스가 나올 즈음에는 시작하지 않는다
const busy = () => G.t > D.END.boss - 35 || G.boss || D.ELITE.some(e => G.t > e.at - 12 && G.t < e.at + 14);
export function launch(id) { const e = G.ev = { id, t: 0, T: EVENT[id], L: [] }; G.evN++; K.say(e.T.ko, 1); K.play('roar'); K.play('drum'); K.later(1.9, () => G.ev === e && K.say(e.T.say)); e.T.start(e); return e; }
export function step(dt) { const e = G.ev; if (!e) { if (G.flood || (G.evT -= dt) > 0 || busy()) return; if (!G.evL.length) { G.evL = Object.keys(EVENT).sort(() => Math.random() - .5); } const big = G.foes.some(f => f.elite && !f.dead), i = G.evL.findIndex(id => !(big && (id === 'duel' || id === 'thief'))); if (i < 0) { const keep = G.evL; G.evL = [...keep, ...Object.keys(EVENT).filter(id => !keep.includes(id)).sort(() => Math.random() - .5)]; return; } return launch(G.evL.splice(i, 1)[0]); }
  e.t += dt; if (G.boss || G.flood) { loose(e.L); G.ev = null; return; } const r = e.T.step(e, dt) || (e.t > 60 ? 'end' : 0); if (!r) return; G.ev = null; G.evT = rnd(22, 32); for (const f of G.foes) if (f.led) f.led = null; if (r === 'win') { const h = K.hero(), n = e.T.pay ? e.T.pay(e) : 14; loot(h.x, h.z, n, 1 + (G.t / 200 | 0)); for (let i = 0; i < 8; i++) K.orb(h.x + rnd(-1.4, 1.4), h.z + rnd(-1.4, 1.4), 2 + (G.t / 120 | 0)); K.fx({ k: 'ring', on: 1, r: 3.6, life: .45, col: '#ffe08a' }); K.play('jackpot'); K.tally('event'); K.say('해냈다', 0, '#ffe08a'); } }

/* 그리기. P 는 game.js 의 화면 셈을 쓴다 */
let hole = {}, veil; const mask = R => hole[R] ??= (() => { const c = A.canvas(R * 2, R * 2), q = c.getContext('2d'), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; for (let y = 0; y < R * 2; y++) for (let x = 0; x < R * 2; x++) { const d = Math.hypot(x - R, (y - R) * 1.15) / R; if (d < 1 && (1 - d) * 2.6 * 16 > B[(y & 3) * 4 + (x & 3)]) q.fillRect(x, y, 1, 1); } return c; })();
export const painter = (g, X, Z, c, W, H, UP, h) => ({
  rope(a, b) { const n = 9; for (let i = 1; i < n; i++) { const u = i / n, x = X(a.x + (b.x - a.x) * u, c), y = Z(a.z + (b.z - a.z) * u, c) - 20 + Math.round(Math.sin(u * Math.PI) * 4); g.fillStyle = i % 3 ? '#9a2a24' : '#f6f4ec'; if (i % 3) g.fillRect(x - 1, y, 3, 2); else g.fillRect(x - 1, y, 3, 6); } },
  seat(e) { const x = X(e.x, c), y = Z(e.z, c), R = Math.round(e.R / .04), u = e.k / 9; g.save(); g.translate(x, y); g.scale(1, .66); A.put(g, A.disc(R, 0, e.in ? '#ffe08a' : '#c5c8cc'), 0, 0); A.put(g, A.ring(R, 3, e.in ? '#ffe08a' : '#c5c8cc'), 0, 0); g.restore(); g.fillStyle = '#ff4a36'; for (let i = 0; i < 96 * u; i++) { const a = i / 96 * TAU; g.fillRect(Math.round(x + Math.sin(a) * (R - 8)) - 1, Math.round(y - Math.cos(a) * (R - 8) * .66) - 1, 4, 3); } },
  soul(x, z, up, r, C, t) { const a = X(x, c), b = Z(z, c) - Math.round(up * UP); trail(g, a, b, Array.from({ length: 8 }, (_, i) => [a + Math.round(Math.sin(t * 9 + i) * 2), b - i * 7]), C); A.put(g, A.soul(r, t * 12 | 0, C), a, b - 4); },
  lamp: (p, t) => [Z(p.z, c), () => { const x = X(p.x, c), y = Z(p.z, c); A.put(g, A.shadow(8), x, y); A.body(g, 'town', 'lamp', 0, 0, x, y); if (p.on) { A.put(g, A.soul(4.2, t * 12 | 0, FOX), x, y - 44); } else { g.fillStyle = '#ffab7a'; if (Math.sin(t * 5) > 0) g.fillRect(x - 1, y - 74, 3, 9), g.fillRect(x - 1, y - 62, 3, 3); } }],
  dark(R, L) { if (!veil || veil.width !== W || veil.height !== H) veil = A.canvas(W, H); const q = veil.getContext('2d'), cut = (x, y, r) => { r = Math.max(8, Math.round(r / 6) * 6); const m = mask(r); q.drawImage(m, x - r, y - r); }; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); q.fillStyle = '#05060de6'; q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'destination-out'; cut(X(h.x, c), Z(h.z, c) - 16, R); for (const p of L) cut(X(p.x, c), Z(p.z, c) - 34, p.on ? 66 : 26); g.drawImage(veil, 0, 0); },
  aim(L, t) { for (const o of L) { const x = X(o.x, c), y = Z(o.z, c); if (x > 8 && x < W - 8 && y > 30 && y < H - 20) continue; const a = Math.atan2(y - H * .48, x - W / 2), q = Math.min((W / 2 - 14) / Math.abs(Math.cos(a) || .001), (H / 2 - 90) / Math.abs(Math.sin(a) || .001)), px = Math.round(W / 2 + Math.cos(a) * q), py = Math.round(H * .48 + Math.sin(a) * q), k = (t * 4 & 1); for (let i = 0; i < 8; i++) { const w = 8 - i, bx = Math.round(px + Math.cos(a) * (i + k)), by = Math.round(py + Math.sin(a) * (i + k)); for (let j = -w; j <= w; j += 1) { g.fillStyle = Math.abs(j) > w - 2 || !i ? '#0a0b12' : '#ffe08a'; g.fillRect(Math.round(bx - Math.sin(a) * j * .8), Math.round(by + Math.cos(a) * j * .8), 2, 2); } } } } });
