// 정예가 남기는 상자. 무기처럼 입체로 깎아 같은 점 크기로 찍는다. a 는 뚜껑이 열린 만큼(라디안)
import * as THREE from 'three'; import { Build } from '../kit/room.js';
const W = 1.16, D = .7, H = .4, R = D / 2, T = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));
// 재질: 1 밝은 쇠, 2 나무, 3 금, 4 먹쇠, 5 가죽, 6 붉은 옻칠
export function chest(a, skin = 2) {
  const b = new Build(), box = (w, h, d, x, y, z, k, m) => b.add(new THREE.BoxGeometry(w, h, d), k, m ? m.clone().multiply(T(x, y, z)) : T(x, y, z), false);
  // 몸통: 널 세 장, 금 띠, 네 귀 장식, 받침
  box(W, H, D, 0, H / 2 + .06, 0, skin); box(W + .05, .07, D + .05, 0, .035, 0, 4); box(W + .035, .05, D + .035, 0, H + .05, 0, 3);
  for (const s of [-1, 1]) { box(.09, H, D + .03, s * .33, H / 2 + .06, 0, 3); for (const t of [-1, 1]) box(.12, .14, .12, s * (W / 2 - .03), .11, t * (D / 2 - .03), 3); }
  if (a > .05) { box(W - .1, .03, D - .1, 0, H + .07, 0, 3); for (let i = 0; i < 9; i++) { const q = i * 2.4, r = .08 * Math.sqrt(i); b.add(new THREE.IcosahedronGeometry(.11, 0), 3, T(Math.cos(q) * r * 1.9, H + .1 + .05 * (1.6 - i / 9), Math.sin(q) * r), false); } }
  // 뚜껑: 둥근 등. 뒤쪽 모서리를 축으로 열린다
  const L = T(0, H + .075, -R, -a).multiply(T(0, 0, R)), dome = (r, w, x, k) => b.add(new THREE.CylinderGeometry(r, r, w, 14, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).scale(1, .82, 1), k, L.clone().multiply(T(x, 0, 0)), false);
  dome(R, W, 0, skin); box(W - .04, .02, D - .04, 0, .005, 0, 4, L); for (const x of [-.33, .33]) dome(R + .025, .09, x, 3); for (const s of [-1, 1]) dome(R + .02, .05, s * (W / 2), 3); box(W + .035, .05, .05, 0, .025, R, 3, L);
  // 자물쇠
  box(.2, .2, .07, 0, -.07, R + .03, 3, L); box(.06, .09, .03, 0, -.08, R + .07, 4, L);
  return b.geo();
}
