# python3 tools/ui.py  → img/ui/*.png : 창, 단추, 그림 표시. 한 점을 2px 로 그린다
import math, os
from PIL import Image, ImageDraw
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img', 'ui'); os.makedirs(OUT, exist_ok=True)
h = lambda s, a=255: (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), a)
K, INK, LAC, LAC2, S1, S2, S3, W = map(h, ('0a0b12', '11121a', '191b26', '232634', '454858', '878b99', 'c5c8cc', 'f6f4ec'))
W0, W1, W2, W3, W4 = map(h, ('24150f', '4a2d20', '6b4430', '8f6142', 'b98a5c')); G0, G1, G2, G3 = map(h, ('5c3f1c', '86602f', 'd09a34', 'ffe08a')); R0, R1, R2, R3 = map(h, ('4a1218', '8a2428', 'ff4a36', 'ffab7a')); P0, P1, P2, P3 = map(h, ('2c1a58', '6a3fc0', 'a77bf2', 'e9dcff')); C0, C1, C2 = map(h, ('1f6f80', '58c8d4', 'dffcf6'))
def new(w, hh=None): i = Image.new('RGBA', (w, hh or w)); return i, ImageDraw.Draw(i)
def save(i, n, k=2): i.resize((i.size[0] * k, i.size[1] * k), 0).save(f'{OUT}/{n}.png')
def cut(i, n):  # 모서리를 계단으로 깎는다
    w, H = i.size; p = i.load()
    for y in range(n):
        for x in range(n - y):
            for a, b in ((x, y), (w - 1 - x, y), (x, H - 1 - y), (w - 1 - x, H - 1 - y)): p[a, b] = (0, 0, 0, 0)
def edge(i, c, inner=False):  # 바깥 한 점 테두리
    w, H = i.size; p = i.load(); q = i.copy().load(); o = []
    for y in range(H):
        for x in range(w):
            if q[x, y][3] and any(not (0 <= x + a < w and 0 <= y + b < H) or not q[x + a, y + b][3] for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): o.append((x, y))
    for x, y in o: p[x, y] = c
def plate(n, size, c, out, line, hi, fill, lo, gold=None):
    i, d = new(size); d.rectangle((0, 0, size - 1, size - 1), fill); cut(i, c); edge(i, out); j = i.crop((1, 1, size - 1, size - 1)); cut(j, c); edge(j, line); i.paste(j, (1, 1), j); d = ImageDraw.Draw(i)
    d.line((c + 2, 2, size - 3 - c, 2), hi); d.line((c + 2, size - 3, size - 3 - c, size - 3), lo); d.line((2, c + 2, 2, size - 3 - c), hi); d.line((size - 3, c + 2, size - 3, size - 3 - c), lo)
    if gold:
        for x in (4, size - 5):
            for y in (4, size - 5): d.point((x, y), gold)
    save(i, n)
plate('row', 18, 2, K, S1, h('2f3344'), LAC, INK)
plate('rowon', 18, 2, K, G2, h('4a3d2a'), h('221f22'), INK, G3)
plate('btn', 18, 2, K, S2, h('454a60'), h('262a3a'), h('161824'))
plate('tag', 18, 2, W0, W3, W4, W2, W1, G2)
plate('tagoff', 18, 2, K, S1, h('3a3634'), h('262321'), h('1a1817'))
plate('slot', 14, 2, K, S1, INK, h('0d0e16'), h('1d2030'))
def panel():  # 옻칠한 나무 틀에 금속 모서리
    n = 40; i, d = new(n); d.rectangle((0, 0, n - 1, n - 1), K)
    for a, c in ((1, W3), (2, W2), (3, W1), (4, K)): d.rectangle((a, a, n - 1 - a, n - 1 - a), c)
    d.rectangle((5, 5, n - 6, n - 6), h('262938')); d.rectangle((6, 6, n - 7, n - 7), INK)
    cut(i, 3); p = i.load()
    for fx in (0, 1):
        for fy in (0, 1):
            def s(x, y, c): p[(n - 1 - x if fx else x), (n - 1 - y if fy else y)] = c
            for t in range(0, 12):
                for u in range(0, 5):
                    for x, y in ((t, u), (u, t)):
                        if x + y < 3: continue
                        if t > 9 and u in (0, 4) or t > 10 and u in (1, 3): continue
                        s(x, y, G0 if u == 4 or x + y == 3 or t == 11 else G3 if u == 1 else G2 if u < 3 else G1)
            for x, y in ((5, 5), (6, 5), (5, 6), (7, 5), (5, 7), (6, 6)): s(x, y, G1)
            s(6, 2, K); s(2, 6, K)
    save(i, 'panel')
panel()
def guard(n, size, petals, rim, hi, lo, core):  # 칼 코등이
    i, d = new(size); p = i.load(); m = (size - 1) / 2
    for y in range(size):
        for x in range(size):
            dx, dy = x - m, y - m; r = math.hypot(dx, dy); a = math.atan2(dy, dx); R = m - .2 - (1.7 * (1 - abs(math.cos(a * petals / 2))) ** 3 if petals else 0)
            if r > R: continue
            t = R - r; lit = (-dx - dy) / (r + .01)
            c = K if t < 1 else (hi if lit > .55 else rim if lit > -.6 else lo) if t < 3.1 else K if t < 4 else core
            if 4 <= t < 5 and lit < -.5: c = tuple(min(255, v + 14) for v in core[:3]) + (core[3],)
            p[x, y] = c
    save(i, n)
guard('a', 42, 8, S3, W, S1, h('1b1d2a', 225)); guard('aon', 42, 8, W, W, S2, h('3a3e55', 240)); guard('b', 34, 8, S2, S3, S1, h('171923', 225)); guard('bon', 34, 8, S3, W, S1, h('343850', 240))
guard('s', 30, 0, G1, G2, G0, h('14151e', 225)); guard('son', 30, 0, G2, G3, G1, h('302a30', 240)); guard('r', 26, 0, S1, S2, h('2b2e3c'), h('14151e', 215)); guard('ron', 26, 0, S2, W, S1, h('343850', 240)); guard('t', 20, 0, S1, S2, h('2b2e3c'), h('14151e', 215))
def ol(i):
    o = i.copy(); p, q = i.load(), o.load(); w, H = i.size
    for y in range(H):
        for x in range(w):
            if not p[x, y][3] and any(0 <= x + a < w and 0 <= y + b < H and p[x + a, y + b][3] for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): q[x, y] = K
    return o
def blade(d, x0, y0, x1, y1, w=2, c=(W, S2), grip=5, gold=G2, hilt=R1):  # 손잡이(0)에서 칼끝(1)까지
    L = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / L, (y1 - y0) / L; gx, gy = x0 + ux * grip, y0 + uy * grip
    d.line((gx, gy, x1, y1), c[1], w); d.line((gx - uy * .6, gy + ux * .6, x1, y1), c[0], 1); d.line((x0, y0, gx, gy), hilt, 2); d.line((gx - uy * 2, gy + ux * 2, gx + uy * 2, gy - ux * 2), gold, 1)
def arc(d, b, a0, a1, cs):
    for k, c in enumerate(cs): d.arc((b[0] + k, b[1] + k, b[2] - k, b[3] - k), a0 + k * 6, a1 - k * 6, c)
def iai(d): arc(d, (1, 2, 22, 22), 175, 330, (W, S3, S2)); blade(d, 5, 20, 20, 8)
def flash(d):
    for y, a, b, c in ((6, 9, 18, C1), (9, 4, 20, C2), (12, 1, 22, W), (13, 3, 21, C2), (16, 7, 19, C1), (19, 11, 16, C0)): d.line((a, y, b, y), c)
    d.polygon([(17, 8), (22, 12), (17, 17), (19, 12)], W)
def gale(d): arc(d, (2, 3, 21, 20), 20, 300, (R2, R1)); arc(d, (6, 7, 18, 17), 200, 480, (R3, R2)); d.rectangle((11, 11, 13, 13), W); d.polygon([(19, 2), (22, 7), (16, 7)], R2)
def sever(d): d.polygon([(11, 1), (13, 1), (14, 18), (12, 22), (10, 18)], S3); d.line((12, 1, 12, 20), W); d.polygon([(2, 12), (8, 10), (8, 16), (3, 18)], R1); d.polygon([(21, 10), (16, 9), (16, 15), (20, 17)], R1); d.line((3, 13, 7, 11), R2); d.line((17, 10, 20, 11), R2)
def wraith(d): d.polygon([(12, 2), (18, 6), (19, 14), (21, 20), (16, 18), (13, 22), (10, 18), (5, 21), (6, 13), (7, 6)], P1); d.polygon([(12, 4), (16, 7), (16, 14), (12, 16), (9, 13), (9, 7)], P2); d.rectangle((9, 9, 10, 11), K); d.rectangle((14, 9, 15, 11), K); d.rectangle((11, 13, 13, 14), P0)
def petal(d):
    for x, y, r in ((7, 7, 0), (16, 9, 1), (10, 16, 2), (18, 18, 0), (4, 15, 1)): c = (h('ffb7c5'), h('ff8fa6'), h('fff0f2')); d.polygon([(x, y - 3), (x + 3, y), (x, y + 3), (x - 3, y)], c[r % 2]); d.line((x - 1, y - 1, x + 1, y + 1), c[2])
def cage(d):
    for x in (5, 12, 19): blade(d, x, 1, x, 17 if x == 12 else 15, 2, grip=4)
    d.arc((2, 14, 21, 22), 0, 360, G2); d.arc((3, 15, 20, 21), 0, 180, G1)
def rain(d):
    for x, y in ((8, 1), (16, 3), (4, 9), (13, 11), (20, 12)): blade(d, x, y, x - 3, y + 10, 2, grip=3)
def moon(d): d.ellipse((3, 2, 20, 19), R1); d.ellipse((4, 3, 18, 17), R2); d.ellipse((6, 4, 13, 10), R3); d.rectangle((13, 12, 15, 13), R1); d.rectangle((8, 13, 9, 14), R1); d.line((1, 21, 22, 21), R1); d.line((5, 22, 18, 22), R0)
def rift(d): d.polygon([(21, 1), (23, 3), (4, 22), (1, 22), (1, 20)], K); d.line((22, 1, 1, 22), W, 2); d.line((20, 1, 1, 20), P2); d.line((22, 4, 4, 22), P2); d.line((6, 5, 9, 8), P1); d.line((15, 15, 18, 19), P1)
def f_atk(d): blade(d, 3, 21, 18, 6, 3); d.line((18, 1, 18, 5), G3); d.line((22, 5, 19, 5), G3); d.line((21, 2, 20, 3), G3)
def f_as(d): d.polygon([(20, 2), (21, 8), (15, 15), (8, 17), (8, 10), (13, 5)], S3); d.polygon([(20, 2), (13, 7), (9, 13), (8, 10), (13, 5)], W); d.line((3, 22, 17, 6), S1); d.line((11, 15, 15, 14), S2); d.line((14, 12, 18, 11), S2)
def f_far(d): blade(d, 2, 21, 21, 2, 2); d.line((13, 20, 20, 13), G2); d.line((20, 13, 17, 13), G2); d.line((20, 13, 20, 16), G2); d.line((13, 20, 13, 17), G2); d.line((13, 20, 16, 20), G2)
def f_luck(d): d.polygon([(4, 11), (9, 7), (21, 7), (16, 11)], G3); d.polygon([(4, 11), (16, 11), (18, 17), (2, 17)], G2); d.polygon([(16, 11), (21, 7), (22, 13), (18, 17)], G1); d.line((5, 15, 15, 15), G1); d.line((12, 1, 12, 4), W); d.line((6, 3, 8, 5), W); d.line((18, 3, 16, 5), W)
def sheet(n, L):
    o = Image.new('RGBA', (24 * len(L), 24))
    for k, f in enumerate(L): i, d = new(24); f(d); i = ol(i); o.paste(i, (k * 24, 0))
    save(o, n)
sheet('skill', [iai, flash, gale, sever, wraith, petal, cage, rain, moon, rift]); sheet('forge', [f_atk, f_as, f_far, f_luck])
def small(n, size, f): i, d = new(size); f(d); save(ol(i), n)
def coin(d): d.ellipse((1, 1, 10, 10), G2); d.arc((1, 1, 10, 10), 170, 300, G3); d.arc((1, 1, 10, 10), 350, 120, G1); d.rectangle((5, 5, 6, 6), K); d.rectangle((4, 4, 7, 7), None, G0)
def skull(d): d.ellipse((1, 1, 10, 8), W); d.rectangle((3, 7, 8, 10), S3); d.rectangle((3, 4, 4, 6), K); d.rectangle((7, 4, 8, 6), K); d.point((5, 10), K); d.point((7, 10), K); d.line((9, 6, 10, 5), S2)
def lock(d): d.arc((3, 1, 8, 9), 180, 360, S3); d.line((3, 5, 3, 6), S3); d.line((8, 5, 8, 6), S3); d.rectangle((1, 6, 10, 10), G2); d.line((1, 6, 10, 6), G3); d.line((1, 10, 10, 10), G1); d.rectangle((5, 7, 6, 9), K)
small('coin', 12, coin); small('kill', 12, skull); small('lock', 12, lock)
def rollic(d): arc(d, (2, 3, 17, 17), 200, 480, (W, S2)); d.polygon([(0, 9), (7, 9), (3, 14)], W); d.rectangle((8, 8, 11, 11), S3)
small('roll', 20, rollic)
def bar(n, rim, hi): i, d = new(12, 8); d.rectangle((0, 0, 11, 7), K); d.rectangle((1, 1, 10, 6), rim); d.line((1, 1, 10, 1), hi); d.rectangle((2, 2, 9, 5), K); cut(i, 1); save(i, n)
bar('bar', G1, G2)
i, d = new(20, 20)  # 레벨 염주알
d.ellipse((0, 0, 19, 19), K); d.ellipse((1, 1, 18, 18), G1); d.arc((1, 1, 18, 18), 150, 300, G3); d.ellipse((3, 3, 16, 16), K); d.ellipse((4, 4, 15, 15), h('15303a')); save(i, 'bead')
i, d = new(10, 10); d.ellipse((1, 1, 8, 8), G2); d.point((3, 3), G3); save(ol(i), 'stud')
# 마을에서 말을 걸거나 여는 단추: 검은 옻칠 현판에 금테, 양 끝에 마름모 장식
def sign(n, fill, top, rim, hi):
    w, hh = 32, 26; i, d = new(w, hh); C = lambda c: h(c)
    d.rectangle((2, 0, w - 3, hh - 1), K); d.rectangle((0, 3, w - 1, hh - 4), K); d.rectangle((1, 1, w - 2, hh - 2), K)
    for x, y in ((0, 0), (w - 1, 0), (0, hh - 1), (w - 1, hh - 1)): d.point((x, y), (0, 0, 0, 0))
    d.rectangle((3, 1, w - 4, hh - 2), C(rim)); d.rectangle((1, 4, w - 2, hh - 5), C(rim)); d.rectangle((2, 2, w - 3, hh - 3), C(rim)); d.line((3, 1, w - 4, 1), C(hi)); d.line((1, 4, 1, hh - 9), C(hi))
    d.rectangle((3, 3, w - 4, hh - 4), K); d.rectangle((4, 4, w - 5, hh - 5), C(fill)); d.rectangle((4, 4, w - 5, 7), C(top))
    for x in (3, w - 4):
        for y in (3, hh - 4): d.point((x, y), C(rim))
    for x in (1, w - 2):  # 마름모
        for k in range(4): d.line((x - 3 + k, hh // 2 - k, x + 3 - k, hh // 2 - k), C(hi) if k > 1 else C(rim)); d.line((x - 3 + k, hh // 2 + k, x + 3 - k, hh // 2 + k), C(rim))
    save(i, n)
sign('sign', '231318', '3a1c22', 'd09a34', 'ffe08a'); sign('signon', '5a1c20', '7a262a', 'ffe08a', 'fff6d0')
def say_(d): d.rectangle((2, 2, 13, 10), W); d.rectangle((1, 3, 14, 9), W); d.polygon([(4, 11), (8, 11), (4, 14)], W); d.line((2, 10, 13, 10), S2); [d.rectangle((x, 6, x + 1, 7), K) for x in (4, 7, 10)]
def mail_(d): d.rectangle((1, 3, 14, 12), W); d.line((1, 12, 14, 12), S2); d.line((1, 3, 7, 8), S2); d.line((14, 3, 8, 8), S2); d.rectangle((6, 7, 9, 10), R1); d.rectangle((6, 7, 7, 8), R2)
small('i_say', 16, say_); small('i_mail', 16, mail_)
