// 무기 25종. 칼은 키트에 있는 날을 그대로 쓰고, 창·월도·편곤처럼 없던 것만 여기서 깎는다
import * as THREE from 'three'; import { Build } from '../kit/room.js'; import { forge } from '../kit/ronin.js'; import * as BR from '../kit/brute.js'; import { BRUTE, HEAVY, bout } from '../kit/moves.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), at = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1));
// 재질: 0 쇠, 1 날, 2 나무, 3 금, 4 먹쇠, 5 가죽, 6 붉은 천. 자루는 +z 로 뻗고 날은 +y 쪽
const rod = (b, k, z0, z1, r0, r1 = r0) => b.add(new THREE.CylinderGeometry(r1, r0, z1 - z0, 7), k, at(0, 0, (z0 + z1) / 2, Math.PI / 2), false);
const slab = (b, k, L, d) => { const s = new THREE.Shape(); L.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); s.closePath(); b.add(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), k, new THREE.Matrix4().makeBasis(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0)), false); };
const leaf = (b, z, l, w) => { slab(b, 0, [[z, -w * .5], [z + l * .3, -w], [z + l, 0], [z + l * .3, w], [z, w * .5]], .05); slab(b, 1, [[z + l * .12, -w * .5], [z + l * .32, -w * 1.25], [z + l * 1.06, 0], [z + l * .32, w * 1.25], [z + l * .12, w * .5]], .022); };
const tassel = (b, z) => { b.add(new THREE.ConeGeometry(.085, .2, 7), 6, at(0, 0, z - .06, Math.PI / 2), false); rod(b, 4, z, z + .07, .042); };
const shaft = (b, a, z, k = 2) => { rod(b, k, -a, z, .028); rod(b, 4, -a - .06, -a, .038); for (let i = 0; i < 4; i++) rod(b, 5, -.2 + i * .11, -.14 + i * .11, .034); };
const made = f => { let o; return () => o ??= (() => { const b = new Build(), r = f(b) || {}, g = b.geo(); if (r.ball) { const q = new Build(); r.ball(q); r.ball = q.geo(); } return { blade: g, c: 0, ...r }; })(); };
const brute = (a, f) => () => BR.forge(a, f), steel = (a, f) => () => forge(a, f);
const SHAPE = {
  spear: made(b => { shaft(b, .75, 1.55); tassel(b, 1.5); leaf(b, 1.56, .42, .07); return { len: 1.98 }; }),
  pike: made(b => { shaft(b, .95, 2.3); rod(b, 3, 1.1, 1.16, .038); tassel(b, 2.24); leaf(b, 2.3, .56, .06); return { len: 2.86 }; }),
  trident: made(b => { shaft(b, .7, 1.45); rod(b, 4, 1.4, 1.52, .045); slab(b, 0, [[1.46, -.24], [1.53, -.24], [1.53, .24], [1.46, .24]], .05); leaf(b, 1.5, .5, .045); for (const s of [-1, 1]) slab(b, 1, [[1.5, s * .25], [1.62, s * .27], [1.9, s * .19], [1.64, s * .2], [1.5, s * .19]], .035); return { len: 1.98 }; }),
  glaive: made(b => { shaft(b, .7, 1.3); rod(b, 3, 1.26, 1.34, .05); const o = [[1.32, .05], [1.46, .15], [1.66, .21], [1.84, .18], [2.04, .02]]; slab(b, 0, [[1.32, -.05], [1.56, -.05], [1.82, -.02], [2.04, .02], ...o.slice(1, 4).reverse().map(([z, y]) => [z, y * .62]), [1.32, .03]], .05); slab(b, 1, [...o, ...o.slice(1, 4).reverse().map(([z, y]) => [z - .01, y * .6])], .026); return { len: 2.04 }; }),
  halberd: made(b => { shaft(b, .75, 1.55, 4); rod(b, 3, .9, .95, .038); tassel(b, 1.36); leaf(b, 1.56, .44, .065); for (const s of [1]) { slab(b, 4, [[1.5, 0], [1.56, 0], [1.56, .2], [1.5, .2]], .04); slab(b, 4, [[1.68, 0], [1.74, 0], [1.74, .2], [1.68, .2]], .04); slab(b, 1, [[1.34, .36], [1.46, .2], [1.62, .16], [1.78, .2], [1.9, .36], [1.76, .31], [1.62, .29], [1.48, .31]], .035); } return { len: 2.0 }; }),
  scythe: made(b => { shaft(b, .75, 1.6, 4); rod(b, 3, 1.5, 1.58, .046); slab(b, 0, [[1.46, 0], [1.62, 0], [1.64, .3], [1.5, .62], [1.22, .88], [1.42, .56], [1.5, .28]], .045); slab(b, 1, [[1.47, .05], [1.5, .28], [1.42, .56], [1.2, .9], [1.37, .55], [1.44, .27], [1.42, .05]], .028); return { len: 1.85 }; }),
  staff: made(b => { rod(b, 2, -.9, 1.5, .033); for (const z of [-.92, -.5, 1.0, 1.44]) rod(b, z < -.8 || z > 1.4 ? 3 : 4, z, z + .08, .045); return { len: 1.52 }; }),
  club: made(b => { rod(b, 2, -.5, .5, .03); rod(b, 4, .45, 1.45, .06, .115); rod(b, 3, .42, .48, .07); for (let i = 0; i < 20; i++) { const z = .6 + (i / 20) * .82, a = i * 2.4, r = .065 + (z - .45) * .05, d = V(Math.cos(a), Math.sin(a), 0); b.add(new THREE.ConeGeometry(.026, .09, 5), 1, new THREE.Matrix4().compose(d.clone().multiplyScalar(r + .03).setZ(z), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d), V(1, 1, 1)), false); } return { len: 1.48 }; }),
  flail: made(b => { shaft(b, .6, 1.1); rod(b, 4, 1.0, 1.14, .042); return { len: 1.85, shaft: 1.14, chain: .14, rod: 1, ball: bar(.56) }; }),
  longflail: made(b => { shaft(b, .9, 1.75); for (const z of [.5, 1.05]) rod(b, 3, z, z + .05, .037); rod(b, 4, 1.62, 1.8, .044); return { len: 2.85, shaft: 1.8, chain: .2, rod: 1, ball: bar(.86) }; }),
  chainball: made(b => { shaft(b, .55, .9, 4); rod(b, 3, .84, .94, .046); return { len: 1.75, shaft: .94, chain: .62, ball(q) { q.add(new THREE.IcosahedronGeometry(.19, 1), 4, null, false); for (let i = 0; i < 18; i++) { const y = 1 - 2 * (i + .5) / 18, a = i * 2.4, r = Math.sqrt(1 - y * y), d = V(Math.cos(a) * r, y, Math.sin(a) * r); q.add(new THREE.ConeGeometry(.045, .14, 5), 1, new THREE.Matrix4().compose(d.clone().multiplyScalar(.23), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d), V(1, 1, 1)), false); } } }; }),
};
const bar = l => b => { rod(b, 2, -.04, l, .036); for (let z = -.05; z < l; z += l / 3.2) rod(b, 4, z, z + .06, .052); };
// 갈래마다 평타 세 번과 강한 베기. hit 은 판정의 꼴: a 앞을 쓸어 낸다, l 곧게 꿰뚫는다, o 둘레를 모두 친다
const P3 = { beats: [.56, 1.1], free: 1.84, end: 1.98 }, step3 = (a = .35) => [[.24, .4, a], [.72, .9, a], [1.3, 1.56, a * 1.3]];
export const WAYS = {
  sword: { hit: 'aaa', big: 'a', hold: 0 }, dual: { hit: 'aaa', big: 'a', hold: 0 },
  great: { hit: 'aaa', big: 'a', hold: 1, combo: HEAVY.combo, cleave: BRUTE.cleave[0][1], dash: HEAVY.dash },
  axe: { hit: 'aao', big: 'o', hold: 1, combo: BRUTE.combo[0][1], cleave: HEAVY.cleave, dash: HEAVY.dash },
  spear: { hit: 'llo', big: 'l', hold: 2, gap: .42, combo: bout('찌르기', [['T', .2], ['T', .68], ['O', 1.24, 1.62, 1]], { ...P3, go: step3(.3) }), cleave: bout('꿰뚫기', [['T', .32, 1.1]], { hot: .3, free: .84, end: 1, go: [[.34, .52, 1]] }), dash: bout('돌진 찌르기', [['T', .3, 1.1]], { free: .8, end: .95, go: [[.04, .46, 2.9]] }) },
  glaive: { hit: 'aao', big: 'o', hold: 2, gap: .36, combo: bout('후리기', [['R', .2], ['L', .68], ['O', 1.26, 1.66, 1]], { ...P3, go: step3() }), cleave: HEAVY.cleave, dash: HEAVY.dash },
  staff: { hit: 'aal', big: 'o', hold: 2, gap: .36, combo: bout('봉술', [['R', .2], ['L', .68], ['T', 1.3]], { ...P3, go: step3() }), cleave: bout('돌려 치기', [['O', .3, .86, 2]], { hot: .25, free: .95, end: 1.1, go: [[.3, .8, .5]] }), dash: HEAVY.dash },
  flail: { hit: 'aao', big: 'o', hold: 2, gap: .3, combo: bout('도리깨질', [['R', .2], ['L', .68], ['O', 1.26, 1.68, 1]], { ...P3, go: step3() }), cleave: bout('휘몰이', [['O', .28, .92, 2]], { hot: .25, free: 1, end: 1.14, go: [[.3, .85, .7]] }), dash: HEAVY.dash },
};
// reach 닿는 거리(m), k 공격력에 곱하는 무게, as 공격속도에 더하는 수(기본 200)
const A = (ko, way, shape, reach, k, as, o = {}) => ({ ko, way, shape, reach, k, as, ...o });
export const ARMS = {
  hwando: A('환도', 'sword', steel(0, 0), 2.2, 1, 0, { sheath: 1 }), katana: A('카타나', 'sword', steel(0, 1), 2.05, .84, 40, { sheath: 1 }), tachi: A('태도', 'sword', steel(0, 2), 2.65, 1.22, -24, { sheath: 1 }),
  blood: A('혈검', 'sword', steel(1, 0), 2.2, 1.04, 0, { saw: 1 }), fiend: A('요검', 'sword', steel(1, 1), 2.15, .82, 46, { saw: 1 }), ghost: A('귀도', 'great', steel(1, 2), 2.4, 1.34, -28, { saw: 1 }),
  twin: A('쌍검', 'dual', steel(2, 0), 2.1, .62, 16), dagger: A('쌍단검', 'dual', steel(2, 1), 1.75, .5, 64),
  long: A('장검', 'great', brute(4, 1), 2.4, 1.1, -4), great: A('대검', 'great', brute(4, 0), 2.6, 1.42, -34), horse: A('참마검', 'great', brute(4, 2), 3.05, 1.8, -60),
  hatchet: A('손도끼', 'axe', brute(3, 1), 1.95, .98, 20), axe: A('큰도끼', 'axe', brute(3, 0), 2.35, 1.46, -36), double: A('양날도끼', 'axe', brute(3, 2), 2.6, 1.68, -50),
  spear: A('창', 'spear', SHAPE.spear, 3.1, 1, 4), pike: A('장창', 'spear', SHAPE.pike, 3.9, 1.12, -18), trident: A('당파', 'spear', SHAPE.trident, 3.05, 1.2, -14),
  glaive: A('월도', 'glaive', SHAPE.glaive, 3, 1.24, -24), halberd: A('방천극', 'glaive', SHAPE.halberd, 3.05, 1.42, -38), scythe: A('큰낫', 'glaive', SHAPE.scythe, 2.9, 1.3, -26),
  staff: A('육척봉', 'staff', SHAPE.staff, 2.6, .84, 34), club: A('가시몽둥이', 'axe', SHAPE.club, 2.4, 1.52, -40),
  flail: A('편곤', 'flail', SHAPE.flail, 2.75, 1.08, -4), longflail: A('긴 편곤', 'flail', SHAPE.longflail, 3.75, 1.28, -22), chainball: A('사슬철추', 'flail', SHAPE.chainball, 2.9, 1.58, -44),
};
