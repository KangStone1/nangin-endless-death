// 점의 크기. 코드의 그림 좌표는 모두 한 점 4cm(PX) 로 셈하고, 화면에는 그것을 K 배 촘촘한 점으로 찍는다. K 를 바꾸면 bake.mjs 로 그림을 모두 다시 굽는다
export const PX = .04, K = 1.25, DOT = PX / K;
// 얇은 붓: 좌표를 K 배로 옮겨 점에 딱 맞춰 찍는다. fine 이 붙은 그림은 이미 촘촘하므로 키우지 않는다
const q = v => Math.round(v * K);
export class Fine {
  constructor(g) { this.raw = g; g.canvas.fine = true; }
  createPattern(i, m) { return this.raw.createPattern(i, m); }
  get canvas() { return this.raw.canvas; }
  set fillStyle(v) { this.raw.fillStyle = v; } get fillStyle() { return this.raw.fillStyle; }
  set globalAlpha(v) { this.raw.globalAlpha = v; } get globalAlpha() { return this.raw.globalAlpha; }
  set globalCompositeOperation(v) { this.raw.globalCompositeOperation = v; }
  set imageSmoothingEnabled(v) { this.raw.imageSmoothingEnabled = v; }
  save() { this.raw.save(); } restore() { this.raw.restore(); } beginPath() { this.raw.beginPath(); } clip() { this.raw.clip(); }
  translate(x, y) { this.raw.translate(q(x), q(y)); } scale(x, y) { this.raw.scale(x, y); }
  rect(x, y, w, h) { this.raw.rect(q(x), q(y), q(x + w) - q(x), q(y + h) - q(y)); }
  fillRect(x, y, w, h) { const a = q(x), b = q(y); this.raw.fillRect(a, b, w > 0 ? Math.max(1, q(x + w) - a) : 0, h > 0 ? Math.max(1, q(y + h) - b) : 0); }
  clearRect(x, y, w, h) { this.raw.clearRect(q(x), q(y), q(w), q(h)); }
  drawImage(i, ...a) { const k = i.fine ? 1 : K; if (a.length === 2) this.raw.drawImage(i, q(a[0]), q(a[1]), Math.round(i.width * k), Math.round(i.height * k)); else if (a.length === 4) this.raw.drawImage(i, q(a[0]), q(a[1]), q(a[0] + a[2]) - q(a[0]), q(a[1] + a[3]) - q(a[1])); else { const s = i.fine ? q : v => v, [u, v, sw, sh, x, y, w, h] = a; this.raw.drawImage(i, s(u), s(v), s(sw), s(sh), q(x), q(y), q(x + w) - q(x), q(y + h) - q(y)); } } }
