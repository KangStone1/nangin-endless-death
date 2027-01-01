// 키트의 적과 보스를 세워 놓고 도트 시트로 굽는다. bake.mjs 가 kit/ 을 SRC 로 이어 준다
import * as THREE from 'three';
import { PixelRenderer } from 'SRC/render.js'; import { Foe } from 'SRC/foe.js'; import { Boss } from 'SRC/boss.js'; import { Rakshasa } from 'SRC/rakshasa.js'; import { Lord } from 'SRC/lords.js'; import { CLIPS } from 'SRC/rig.js';
const c = document.querySelector('canvas'), R = new PixelRenderer(c, 64, 64), V = (x, y, z) => new THREE.Vector3(x, y, z);
const PITCH = .72, line = h => R.post.uniforms.uLine.value.set(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
// anims: { 이름: { n, cell, grab(i) → 중심 {x,z} } }, dirs 여덟 또는 다섯(나머지는 게임에서 뒤집는다)
function sheet(anims, dirs, px) {
  const meta = {}, LIM = Math.max(2112, ...Object.values(anims).map(a => a.n * a.cell)); let x = 0, y = 0, h = 0, W = 0; // 옆에 자리가 있으면 나란히 담는다
  for (const [k, a] of Object.entries(anims)) { const w = a.n * a.cell, t = a.cell * dirs; if (x && (dirs < 8 || x + w > LIM || t > h)) { y += h; x = h = 0; } meta[k] = { x, y, n: a.n, c: a.cell, f: Math.round(a.cell / 2 + (a.lift ?? .8) * Math.cos(PITCH) / px) }; /* f 발이 닿는 높이 */ x += w; h = Math.max(h, t); W = Math.max(W, x); }
  const H = y + h, o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d');
  for (const [k, a] of Object.entries(anims)) { const C = a.cell, m = meta[k]; R.size(C, C); R.px = px; R.pitch = PITCH;
    for (let i = 0; i < a.n; i++) { const p = a.grab(i); for (let d = 0; d < dirs; d++) { R.yaw = d * Math.PI / 4; R.target.set(p.x, a.lift ?? .8, p.z); a.flush(); R.render(); g.drawImage(c, m.x + i * C, m.y + d * C); } } }
  return { url: o.toDataURL(), meta: { dirs, px, pitch: PITCH, w: W, h: H, anims: meta } };
}
const G = { crowd: () => false, mayAttack: () => false, P: V(0, 0, 50), N: { yaw: 0 }, fx: new Proxy({}, { get: () => () => { } }), room: { on: false }, bolts: { clear() { } } };
let foe = null; window.foe = (sp, land, kind, atk, px) => { R.world(land * 3 + 1); R.uLand.value.set(land, land, 0); R.theme('crypt'); R.theme('sprite'); line('#0a0b12'); foe ??= new Foe(R); const f = foe; f.spawn(0, 0, 0, kind, sp); f.hasArrow = false; f.show(true); f.op.value = 1; f.cool = 99; f.set('walk'); f.prev = null; f.slow = 0;
  const cloth = (dt, wz) => { f.eval(); f.capsules(); for (const q of f.cloth) q.step(dt, f.pose, f.caps, V(.1, 0, wz), f.time); }, k = f.K.k, lift = .78 * k, big = k > 1.2, C = big ? 104 : 72, D = CLIPS.Zombie_Walk_Fwd_Loop.dur;
  const end = { claw: 1.3, lunge: 1.1, shoot: 1.1, smash: 1.2, leap: 1.6, pounce: 1.2, warp: 1.6, dig: 1.6 }[atk], from = { claw: .2, lunge: .3, shoot: .3, smash: .3, leap: .3, pounce: .2, warp: .72, dig: .72 }[atk];
  const pose = (s, t0, t1, n) => i => { if (!i) { f.h = 0; f.dead = false; f.set(s); f.prev = null; f.t = t0; for (let j = 0; j < 40; j++) cloth(1 / 90, 0); } const to = t0 + (t1 - t0) * i / (n - 1); while (f.t < to - 1e-6) { f.t += 1 / 90; f.time += 1 / 90; cloth(1 / 90, s === 'fly' ? .6 : 0); } f.op.value = 1; const h = f.pose.p[1]; return s === 'fly' ? { x: f.pos.x, z: f.pos.z } : { x: f.pos.x, z: f.pos.z }; };
  const walk = i => { const adv = m => { for (let j = 0; j < m; j++) { f.ph += D / 64; f.time += 1 / 60; cloth(1 / 60, -.8); } }; if (!i) { f.s = 'walk'; f.prev = null; adv(128); } else adv(8); f.op.value = 1; return { x: 0, z: 0 }; };
  const fl = () => { f.hard.value = 0; const w = f.armor; f.flush(); f.hard.value = 0; }; const A = (n, grab, cell = C) => ({ n, cell, lift, flush: fl, grab }), out = sheet({ walk: A(8, walk), atk: A(6, pose(atk, from, end, 6)), die: A(6, pose('fly', .08, 1.05, 6), C + 24) }, 5, px); f.on = false; f.show(false); return out; };
const pool = {}; window.boss = (who, atks, px, cell) => { R.world(0); R.theme('sprite'); line('#0a0b12'); const b = who === 'iron' ? (pool.i ??= new Boss(R)) : who === 'raksha' ? (pool.r ??= new Rakshasa(R)) : (pool.l ??= new Lord(R)); if (typeof who === 'number') b.be(who); b.G = G; b.on = true; b.spawn(0, 0); b.asleep = false; b.bt = 0; b.land = 1.3; b.slowK = 0; b.G = G;
  const tick = (dt, wz) => { b.t += dt; b.time += dt; b.bt += dt; b.eval(dt); b.capsules(); for (const q of b.cloth) q.step(dt, b.pose, b.caps, V(.15, 0, wz), b.time); }, L = CLIPS.Walk_Formal_Loop.dur / .8;
  const A = (s, t0, t1, n, w) => ({ n, cell: cell + (s === 'die' ? 24 : 0), lift: 1.05, flush: () => { b.op.value = 1; b.flush(); b.trailM.visible = false; }, grab: i => { if (!i) { b.set(s); b.prev = null; b.dead = s === 'die'; b.pos.set(0, 0, 0); b.h = 0; b.whirl = 0; if (!w) { b.t = t0; } for (let j = 0; j < (w ? 120 : 40); j++) { const t = b.t; tick(1 / 90, w ? -.7 : 0); if (!w) b.t = t; } T0 = 0; b.last = null; b.prev = null; } const to = (t1 - t0) * i / (w ? n : n - 1); while (T0 < to - 1e-6) { T0 += 1 / 90; tick(1 / 90, w ? -.7 : 0); } b.pos.y = 0; return { x: b.pos.x, z: b.pos.z }; } }); let T0 = 0;
  const an = { walk: A('walk', 0, L, 8, 1) }; atks.forEach(([s, a, z, n], i) => an['a' + i] = A(s, a, z, n)); an.die = A('die', .6, 3, 7); const r = sheet(an, 5, px); b.on = false; b.show(false); return r; };
window.ready = 1;
// 마을은 town-page.js 에. 같은 화면과 시트를 쓴다
import './town-page.js'; // 우편함은 눈에 띄게 붉은 칠로 바꾼다
const RED = { '5a2829': [198, 40, 36], '7a3a34': [232, 74, 52], '454858': [140, 26, 32], '1c1e2b': [74, 14, 24], c5c8cc: [246, 244, 236] };
window.bakeTown = async () => { const r = window.town(sheet, R, line, .04), i = new Image(); i.src = r.url; await i.decode(); const o = document.createElement('canvas'); o.width = i.width; o.height = i.height; const q = o.getContext('2d'); q.drawImage(i, 0, 0); const m = (r.meta?.anims || r.meta || r.anims).post, D = q.getImageData(m.x, m.y, m.c, m.c), d = D.data; for (let k = 0; k < d.length; k += 4) { const t = RED[[0, 1, 2].map(j => d[k + j].toString(16).padStart(2, '0')).join('')]; if (t && d[k + 3]) d.set(t, k); } q.putImageData(D, m.x, m.y); return { ...r, url: o.toDataURL() }; }; window.bakeFolk = who => window.folk(who, sheet, R, line, .04);
import './land-page.js'; window.bakeLand = async (k, f) => window.rim(window.land(k, f, sheet, R, line, .04));
