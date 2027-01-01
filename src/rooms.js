// 동굴의 방. 차례는 lands.js 의 땅과 같다. has 가 to 에 닿으면 열린다
import { DEMON, START } from './data.js';
const size = L => new Set(L || []).size, clock = t => `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, '0')}`;
export const ROOMS = [
  { x: -2.75, z: -2.6 },
  { x: 2.75, z: -2.6, need: '대숲에서 5분 버티기', to: 300, has: s => s.far[0] || 0, say: clock },
  { x: -2.75, z: -8.8, need: '적 3000 쓰러뜨리기', to: 3000, has: s => Object.values(s.kill).reduce((a, n) => a + n, 0) },
  { x: 2.75, z: -8.8, need: '무쇠 장수 쓰러뜨리기', to: 1, has: s => s.kill.iron || 0 },
  { x: -2.75, z: -15, need: '도감에 무기 15종 채우기', to: 15, has: s => size([START, ...s.met].filter(id => !DEMON.some(d => d.id === id))) },
  { x: 2.75, z: -15, need: '도감에 조화 3가지 채우기', to: 3, has: s => size(s.mates) },
  { x: 0, z: -21, need: '피의 신사에서 10분 버티기', to: 600, has: s => s.far[5] || 0, say: clock },
];
export const opened = (s, i) => !ROOMS[i].need || ROOMS[i].has(s) >= ROOMS[i].to;
export const count = (s, i) => { const r = ROOMS[i], f = r.say || (n => n); return `${f(Math.min(r.to, r.has(s)))} / ${f(r.to)}`; };
// 깊은 방일수록: skip 초 뒤에 나올 적이 벌써 나오고, 그 3분의 1만큼 질겨져 있다. 보스는 LORD 번째부터, 노잣돈은 pay 배
export const skip = i => i * 45, LORD = [0, 0, 0, 1, 1, 2, 2], pay = i => 1 + i * .25;
