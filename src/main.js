// 낭인: 끝없는 죽음. 지금은 낭인 하나가 서고, 달리고, 베고, 구르는 것까지만 있다. 규칙은 아직 없다
import { PixelRenderer } from '../kit/render.js'; import { Ronin } from '../kit/ronin.js'; import { Pose, B, CLIPS, euler } from '../kit/rig.js'; import { MOVES } from '../kit/moves.js'; import { Vector3 } from 'three';
const $ = s => document.querySelector(s), Y = new Vector3(0, 1, 0), JOG = 'Jog_Fwd_Loop', LEN = CLIPS[JOG].dur, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
// 베면서 달릴 때 다리만 달린다. 키트의 걷는 다리(tread)를 달리기 원본으로 바꾼 것
class Hero extends Ronin { tread(P, k) { const W = (this.legs ??= new Pose()).sample(JOG, this.jogT || 0, true), h = this.stepH * k; for (const b of [B.thigh_l, B.thigh_r]) P.blend(W, k, b); P.hip.y += (W.hip.y - P.hip.y) * k; P.rotate(B.pelvis, euler(Y, h)); P.rotate(B.spine_01, euler(Y, -h)); } }
// 빠른 베기 한 벌에서 칼질 하나씩: [시작, 끝](초)
const CUT = [[.2, .56], [.54, .98], [1, 1.46]], RUN = MOVES.run.speed, FAST = 1.55;

const R = new PixelRenderer($('canvas'), 200, 200), N = new Hero(R); N.gear(); R.theme('night'); R.yaw = 0; R.pitch = .6;
const inp = { x: 0, z: 0, cut: 0, roll: 0 }, keys = new Set(); let st = '', cut = 0, acc = 0, cam = null;
const go = (n, blend = .16) => { st = n; N.play(n, { blend }); }; go('idle', 0);
// 도트 하나가 기기 화소의 정수배가 되게 맞춘다
function size() { const d = devicePixelRatio || 1, w = innerWidth, h = innerHeight, k = Math.max(1, Math.round(Math.min(w, h) * d / 250)), W = Math.ceil(w * d / k), H = Math.ceil(h * d / k), c = $('canvas'); R.size(W, H); R.px = .026; c.style.width = W * k / d + 'px'; c.style.height = H * k / d + 'px'; }
addEventListener('resize', size); size();
function want() { let x = (keys.has('d') || keys.has('arrowright')) - (keys.has('a') || keys.has('arrowleft')), z = (keys.has('s') || keys.has('arrowdown')) - (keys.has('w') || keys.has('arrowup')); if (!x && !z) { x = inp.x; z = inp.z; } return { on: Math.hypot(x, z) > .2, a: Math.atan2(x, z) }; }
export function step(h) {
  const w = want(), base = w.on ? 'run' : 'idle';
  if (inp.roll) { inp.roll = 0; if (st !== 'roll') { if (w.on) N.yaw = w.a; go('roll', .08); } }
  if (inp.cut && st !== 'roll' && (st !== 'cut' || N.t > CUT[cut][1] - .1)) { inp.cut = 0; cut = st === 'cut' ? (cut + 1) % 3 : 0; if (st !== 'cut') N.play('combo', { blend: .07 }); st = 'cut'; N.t = CUT[cut][0]; }
  if (st === 'cut' && N.t > CUT[cut][1]) go(base, .15); else if (st === 'roll' && N.t > .56) go(base, .1); else if ((st === 'idle' || st === 'run') && st !== base) go(base, .15);
  if (w.on && st !== 'roll') N.yaw += wrap(w.a - N.yaw) * (1 - Math.exp(-15 * h));
  const both = st === 'cut' && w.on; N.pace(w.a, both ? RUN : 0, h); if (both) { N.jogT = ((N.jogT || 0) + h * .88) % LEN; N.base.x += Math.sin(w.a) * RUN * h; N.base.z += Math.cos(w.a) * RUN * h; }
  N.step(h * (st === 'cut' || st === 'roll' ? FAST : 1));
}
export function draw() { const h = N.pose.p[B.pelvis]; cam ??= { x: h.x, z: h.z }; cam.x = h.x; cam.z = h.z; N.flush(); R.target.set(cam.x, .8, cam.z); R.render(); }
let last = 0; function loop(t) { acc += Math.min(.05, (t - last) / 1000); last = t; while (acc >= 1 / 120) { step(1 / 120); acc -= 1 / 120; } draw(); requestAnimationFrame(loop); }

// 조작: 아무 데나 누르고 끌면 이동, 단추 둘. 키보드는 WASD, J, 스페이스
const pad = $('#pad'); let id = null, ox = 0, oy = 0; const lift = e => { if (e.pointerId === id) { id = null; inp.x = inp.z = 0; pad.hidden = true; } };
$('canvas').addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; ox = e.clientX; oy = e.clientY; pad.hidden = false; pad.style.transform = `translate(${ox}px,${oy}px)`; pad.firstElementChild.style.transform = ''; });
addEventListener('pointermove', e => { if (e.pointerId !== id) return; const x = e.clientX - ox, y = e.clientY - oy, l = Math.hypot(x, y) || 1, k = Math.min(1, l / 44); inp.x = x / l * k; inp.z = y / l * k; pad.firstElementChild.style.transform = `translate(${inp.x * 30}px,${inp.z * 30}px)`; });
addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
for (const k of ['cut', 'roll']) $('#' + k).addEventListener('pointerdown', e => { e.preventDefault(); inp[k] = 1; });
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === ' ' || k.startsWith('arrow')) e.preventDefault(); if (e.repeat) return; if (k === 'j') inp.cut = 1; else if (k === ' ') inp.roll = 1; else keys.add(k); });
addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); addEventListener('blur', () => { keys.clear(); inp.x = inp.z = 0; }); addEventListener('contextmenu', e => e.preventDefault());
Object.assign(window, { nangin: { R, N, inp, keys, step, draw, get st() { return st; } } });
if (!location.hash.includes('still')) requestAnimationFrame(t => { last = t; loop(t); });
