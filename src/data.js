// 수치를 모은 곳. 세기나 값을 바꾸려면 이 파일만 고치면 된다
import { ARMS } from './arms.js';
export const START = 'katana', HP = 100, MOVE = 3.9, SWING = 1.5;
// 무기 등급. 마지막 요도는 아래 DEMON 에 적힌 것만 나온다. fx 는 붙는 특수 효과의 수, glow 는 칼자국 색
export const GRADE = [{ ko: '일반', col: '#c5c8cc', k: 1, opt: 0, glow: 0 }, { ko: '고급', col: '#46c05a', k: 1.3, opt: 1, glow: 11 }, { ko: '희귀', col: '#3f8cff', k: 1.7, opt: 1, glow: 22 }, { ko: '영웅', col: '#a864ff', k: 2.3, opt: 2, glow: 33 }, { ko: '전설', col: '#ff8c2e', k: 2.9, opt: 2, fx: 1, glow: 34 }, { ko: '신화', col: '#ffc814', k: 3.6, opt: 3, fx: 2, glow: 35 }, { ko: '초월', col: '#6fe8ff', k: 4.5, opt: 3, fx: 3, glow: 37 }, { ko: '요도', col: '#ff4a36', k: 4, opt: 2, glow: 36 }], YODO = 7;
// 떨어질 확률: 적 하나마다, 그리고 떨어졌을 때의 등급 무게
export const DROP = { foe: .01, big: .08, odds: [56, 28.6, 11, 3, .4, 0, 0, 1], elite: [0, 40, 40, 15, 3, 0, 0, 2] };
// 떨어지는 무기를 해금하는 값. 0 은 처음부터 떨어진다. 요도는 그 무기를 해금해야 나온다
export const ARM_COST = { katana: 0, hwando: 0, long: 0, hatchet: 0, spear: 0, staff: 0, flail: 0, dagger: 150, tachi: 150, twin: 250, club: 250, axe: 300, trident: 300, glaive: 200, pike: 400, great: 500, longflail: 500, fiend: 600, blood: 700, scythe: 800, double: 800, ghost: 900, halberd: 1000, horse: 1200, chainball: 1400,
  mace: 0, hammer: 0, cleaver: 0, pillar: 0, saw: 600, anchor: 1000, bell: 1300,
  pistol: 0, triple: 0, musket: 0, blunder: 0, duo: 400, repeater: 700, rocket: 800, sniper: 900, mortar: 1100, cannon: 1400 };
export const FREE = Object.keys(ARM_COST).filter(k => !ARM_COST[k]);
// 특수 효과. 전설은 하나, 신화는 둘, 초월은 셋이 무작위로 붙는다. 수치는 game.js 의 '특수 효과'에 있다
export const FX = { zap: ['번개', '벨 때마다 번개가 둘에게 옮겨붙는다'], ember: ['불씨', '쓰러진 적 넷마다 터진다'], frost: ['서리', '공격할 때 30% 확률로 적이 1초 언다'], leech: ['흡혈', '벨 때마다 체력 +1'], crit: ['급소', '20% 확률로 두 배로 벤다'], exec: ['처형', '체력이 바닥난 적은 바로 쓰러진다'], quake: ['지진', '공격할 때 30% 확률로 땅이 터진다'], shade: ['잔상', '벤 자리를 잔상이 한 번 더 벤다'], swift: ['질풍', '적을 쓰러뜨리면 3초 동안 공격 속도 +40'], guard: ['수호', '12초마다 피해를 한 번 막는다'], flow: ['기세', '공격 피해가 20% 오른다'] };
// 말도 안 되게 좋은 무기. 규칙을 하나씩 깬다. 저마다 특수 효과도 둘(fx)씩 정해져 있다
export const DEMON = [
  { id: 'wolgwang', ko: '월광', arm: 'tachi', fx: ['shade', 'swift'], say: '휘두를 때마다 초승달이 날아간다' },
  { id: 'noemyeong', ko: '뇌명', arm: 'katana', fx: ['crit', 'swift'], say: '벨 때마다 번개가 다섯에게 옮겨붙는다' },
  { id: 'cheongeom', ko: '천검', arm: 'twin', fx: ['guard', 'crit'], say: '칼 여덟 자루가 둘레를 돌며 벤다' },
  { id: 'eophwa', ko: '업화', arm: 'longflail', fx: ['quake', 'flow'], say: '쓰러진 적이 터져 둘레를 태운다' },
  { id: 'baekgwi', ko: '백귀', arm: 'blood', fx: ['leech', 'exec'], say: '쓰러진 적이 원혼이 되어 다른 적을 문다' },
  { id: 'chalna', ko: '찰나', arm: 'hwando', fx: ['frost', 'flow'], say: '공격할 때 30% 확률로 시간이 2초 멈춘다' },
  { id: 'gwancheon', ko: '관천', arm: 'pike', fx: ['exec', 'crit'], say: '찌르기가 화면 끝까지 꿰뚫는다' },
  { id: 'hwangcheon', ko: '황천', arm: 'scythe', fx: ['guard', 'quake'], say: '적을 끌어모으고, 벨 때마다 체력이 찬다' },
  { id: 'bungak', ko: '붕악', arm: 'axe', fx: ['crit', 'swift'], say: '칠 때마다 땅이 앞으로 길게 갈라진다' },
  { id: 'cheonbeol', ko: '천벌', arm: 'hammer', fx: ['quake', 'guard'], say: '공격할 때 30% 확률로 큰 벼락이 떨어진다' },
  { id: 'agwi', ko: '아귀', arm: 'horse', fx: ['leech', 'exec'], say: '체력이 줄어들수록 칼이 커진다' },
  { id: 'seongun', ko: '성운', arm: 'pistol', fx: ['swift', 'crit'], say: '총알이 적을 쫓아간다' },
  { id: 'gumiho', ko: '구미호', arm: 'musket', fx: ['exec', 'flow'], say: '총알이 적에서 적으로 다섯 번 튄다' },
  { id: 'yeomra', ko: '염라', arm: 'cannon', fx: ['quake', 'guard'], say: '포탄이 터진 자리가 계속 불탄다' }];
// 무기의 무게(kg). 쥔 무기의 무게가 공격력, 공격 속도, 이동 속도를 정한다. 카타나가 기준이다
export const KG = { dagger: .4, hatchet: .9, hwando: 1.1, katana: 1.2, staff: 1.3, tachi: 1.5, fiend: 1.6, spear: 1.8, twin: 1.8, flail: 1.9, blood: 2.3, trident: 2.4, long: 2.5, ghost: 2.7, scythe: 2.8, pike: 2.8, longflail: 2.9, glaive: 3.4, club: 4.2, halberd: 4.4, axe: 4.8, double: 5.5, great: 6.2, chainball: 6.8, horse: 8.7,
  mace: 3.8, cleaver: 4.6, hammer: 5.2, saw: 5.8, anchor: 7.4, bell: 7.8, pillar: 8,
  pistol: .9, duo: 1.7, triple: 2.1, blunder: 2.9, musket: 3.2, sniper: 4.4, repeater: 4.8, rocket: 5.2, mortar: 6, cannon: 7.6 };
// kg 을 손에 느껴지는 무게 1~10 으로 바꾼다. 무거운 쪽은 완만해서 참마검도 쓸 만하다
const FEEL = [[.4, 1], [1.2, 3], [1.9, 4], [2.5, 5], [2.9, 6], [3.4, 7], [4.6, 8], [6.2, 9], [8.7, 10]];
export const heft = id => { const k = KG[id], i = Math.max(1, FEEL.findIndex(f => f[0] >= k)), [a, x] = FEEL[i - 1], [b, y] = FEEL[i]; return x + (y - x) * (k - a) / (b - a); };
// 느껴지는 무게가 1 늘 때마다 피해 dmg 배가 오르고, 공격 속도 as 와 이동 속도 mv 배가 준다
export const HEFT = { dmg: .04, as: 3, mv: .025 }, tread = id => 1 - HEFT.mv * (heft(id) - 3);
// 무거울수록 세게 밀어내고 숨을 오래 고른다
export const push = id => .7 + .06 * heft(id), rest = id => .75 + .05 * heft(id);
// 무게까지 넣은 무기의 바탕 공격력과 공격 속도
export const force = id => ARMS[id].k * (1 + HEFT.dmg * (heft(id) - 3)), haste = id => Math.round(ARMS[id].as - HEFT.as * (heft(id) - 3));
// 무기에 붙는 능력치: 이름과 [최소, 최대]. 등급이 오를수록 커진다
export const OPT = { atk: ['공격력', 2, 4], as: ['공격 속도', 10, 20], far: ['공격 거리', 2, 4], mv: ['이동 속도', 6, 12], art: ['스킬 공격력', 6, 12], kill: ['처치 10번마다 체력', 1, 3], def: ['방어력', 1, 2] };
// 합쳐진 무기: 두 무기의 특수 효과를 물려받고 그 등급의 것을 하나 더 얻는다. 전설 하나, 신화 둘, 초월 셋
export const heir = (w, L) => { const n = GRADE[w.g].fx || 0, old = [...new Set(L.flatMap(q => q.fx))].sort(() => Math.random() - .5).slice(0, Math.max(0, n - 1)), rest = Object.keys(FX).filter(k => !old.includes(k)); w.fx = old; while (w.fx.length < n) w.fx.push(...rest.splice(Math.random() * rest.length | 0, 1)); return w; };
// 이 등급부터(초월과 요도) 등에 메고 있어도 특수 효과가 이어진다
export const LAST = 6;
const PRE = ['낡은', '벼린', '푸른 서리', '밤울음', '용울음', '하늘 가른', '끝을 넘은'];
const r = (a, b) => a + Math.random() * (b - a), pick = L => L[Math.random() * L.length | 0];
// 무기 하나를 만든다. up 은 대장간 단계, min 은 지난 분
export function make(g, up, min = 0, arm, demon) { const own = up.arms || Object.keys(ARMS); /* 요도가 될 무기를 모두 봉인했으면 전설이 대신 나온다 */ if (g === YODO && !demon && !DEMON.some(d => own.includes(d.arm))) g = 4; const D = g === YODO ? demon || pick(DEMON.filter(d => own.includes(d.arm))) : null, id = D ? D.arm : arm || pick(own), G = GRADE[g], A = ARMS[id], w = { id, g, demon: D?.id, ko: D ? D.ko : `${PRE[g]} ${A.ko}`, say: D?.say, fx: D ? [...D.fx] : [], atk: Math.max(1, Math.round(10 * G.k * (1 + .07 * min) * (arm ? 1 : r(.92, 1.1)) * force(id))), as: haste(id) + 3 * up.as, far: (up.far || 0) / 2, opt: {} }; const keys = Object.keys(OPT); while (Object.keys(w.opt).length < G.opt) { const k = pick(keys), [, a, b] = OPT[k]; w.opt[k] ??= Math.round(r(a, b) * (1 + .5 * (D ? 4 : g))); } const L = Object.keys(FX); while (!D && w.fx.length < (G.fx || 0)) w.fx.push(...L.splice(Math.random() * L.length | 0, 1)); return w; }
// 무기에 적는 효과들: [이름, 하는 일]. 요도는 제 효과가 맨 앞에 온다
export const powers = w => [...(w.say ? [[w.ko, w.say]] : []), ...w.fx.map(k => FX[k])];
export function draw(odds, up) { let x = Math.random() * odds.reduce((a, b) => a + b, 0), g = odds.findIndex(v => (x -= v) < 0); if (g < 0) g = 0; /* 운은 쌓였다가 100이 되면 한 번 쓴다 */ up.n = (up.n || 0) + (up.luck || 0); if (up.n >= 100 && g < 3) { up.n -= 100; g++; } return g; }
// 대장간: 떨어지는 무기와 처음 드는 무기에 모두 붙는다
const price = k => l => Math.round((80 + 50 * l + 4 * l * l) * k / 10) * 10, n2 = v => +v.toFixed(2);
export const FORGE = [
  { id: 'atk', ko: '날 세우기', max: 40, cost: price(1.2), say: l => `공격력 +${12 * l}%` },
  { id: 'as', ko: '무게 덜기', max: 40, cost: price(1.1), say: l => `공격 속도 +${3 * l}` },
  { id: 'far', ko: '날 늘이기', max: 40, cost: price(.8), say: l => `공격 거리 +${n2(l / 2)}` },
  { id: 'luck', ko: '좋은 쇠', max: 40, cost: price(1.5), say: l => `한 등급 높게 나올 확률 +${l}%` },
  { id: 'auto', ko: '손에 익은 칼', r: 'orbit', max: 40, cost: price(.9), say: l => `자동공격 피해 ${n2(80 + l / 2)}%` },
  { id: 'hp', ko: '속갑옷', r: 'hp', max: 40, cost: price(1), say: l => `체력 +${6 * l}` },
  { id: 'def', ko: '어깨 보호대', r: 'def', max: 40, cost: price(1), say: l => `방어력 +${n2(l / 4)}` },
  { id: 'mv', ko: '쇠징 신', r: 'mv', max: 40, cost: price(.8), say: l => `이동 속도 +${l}` },
  { id: 'pull', ko: '밝은 눈', r: 'pull', max: 40, cost: price(.6), say: l => `줍는 거리 +${4 * l}%` },
  { id: 'xp', ko: '혼 그릇', r: 'lamp', max: 40, cost: price(1), say: l => `얻는 혼 +${l}%` },
  { id: 'gold', ko: '돈주머니', r: 'coins', max: 40, cost: price(.9), say: l => `줍는 노잣돈 +${2 * l}%` }];
// 특수 강화: 실패가 없고 몇 단계뿐이지만 비싸다. 껐다 켤 수 있고, 모두 물러 돈을 돌려받을 수 있다. say 는 한 단계의 효과
export const SPEC = [
  { id: 'heal', icon: 32, ko: '약탕기', max: 5, base: 600, say: '1초마다 체력 0.2 회복' }, { id: 'cd', icon: 33, ko: '모래시계', max: 5, base: 900, say: '스킬 쿨타임 -4%' }, { id: 'dur', icon: 34, ko: '향로', max: 3, base: 700, say: '스킬과 효과의 지속 시간 +15%' }, { id: 'fast', icon: 35, ko: '깃 달린 살', max: 3, base: 500, say: '공격 속도 +5%' },
  { id: 'shot', icon: 36, ko: '여벌의 칼', max: 1, base: 8000, say: '유물의 투사체 수 +1' }, { id: 'life', icon: 37, ko: '붉은 심장', max: 1, base: 7000, say: '한 판에 한 번, 죽으면 체력 50%로 살아난다' }, { id: 'rip', icon: 38, ko: '익어 가는 감', max: 5, base: 1500, say: '레벨 1마다 공격력 +0.2%' }, { id: 'ripe', icon: 44, ko: '여물어 가는 밤', max: 5, base: 1500, say: '레벨 1마다 최대 체력 +0.2%' }, { id: 'wise', icon: 39, ko: '닳은 책', max: 3, base: 1200, say: '레벨 1마다 얻는 혼 +0.5%' },
  { id: 'roll', icon: 40, ko: '새로고침', max: 3, base: 900, say: '유물 선택지를 다시 뽑는다. 한 판에 +2번' }, { id: 'skip', icon: 41, ko: '건너뛰기', max: 2, base: 400, say: '유물을 안 고르고 혼을 받는다. 한 판에 +2번' }, { id: 'ban', icon: 42, ko: '지우기', max: 3, base: 600, say: '고른 유물이 그 판에 안 나온다. 한 판에 +2번' }, { id: 'curse', icon: 43, ko: '저주', max: 5, base: 1500, say: '적 체력과 수 +10%, 속도 +5%. 대신 혼과 노잣돈 +10%' }];
export const specCost = (u, l) => u.base * (l + 1);
// 예전 단계(공격 20, 속도 10, 거리 8, 좋은 쇠 6까지)를 효과가 같은 새 단계로 옮긴다
export const regrade = f => ({ ...f, as: Math.round((f.as || 0) * 5 / 3), far: (f.far || 0) * 2, luck: [0, 10, 13, 17, 20, 25, 33][f.luck || 0] });
// 강화의 가망(%): 처음에는 늘 되고, 마지막 한 단계는 성공 5, 유지 5, 하락 90
export const odds = (u, l) => { const x = l / (u.max - 1), ok = Math.round(5 + 95 * (1 - x) ** 1.6), drop = Math.round((100 - ok) * x ** 1.3 * 18 / 19); return { ok, keep: 100 - ok - drop, drop }; };
// 확정 게이지의 칸 수. 0 은 늘 되는 단계
export const gauge = (u, l) => l >= u.max || odds(u, l).ok > 99 ? 0 : 4;
// 강화 한 번. s 는 { forge 단계, miss 찬 칸, ward 하락 보호 }. 유지는 한 칸, 하락은 두 칸에 줄어든 한 칸까지 모두 세 칸 가까워진다
// 한 번 하락하면 다음 하락 하나를 막아 준다
export function temper(u, s, r = Math.random() * 100) { const k = u.id, l = s.forge[k], o = odds(u, l), n = s.miss[k] || 0, m = gauge(u, l); if (r < o.ok || m && n >= m) { s.forge[k]++; s.miss[k] = 0; return 'ok'; } if (r >= o.ok + o.keep && !s.ward[k]) { s.forge[k]--; s.ward[k] = 1; s.miss[k] = Math.max(0, n + 3 - m + gauge(u, l - 1)); return 'drop'; } const held = r >= o.ok + o.keep; if (held) s.ward[k] = 0; s.miss[k] = Math.min(m, n + 1); return held ? 'ward' : 'keep'; }
// 오래 버틴 값: 1분에 15
export const wage = t => Math.floor(t / 4);
// 처음 보는 무기에 다가갔을 때: 다가가는 때, 머무는 때, 풀리는 때(초), 시간이 흐르는 빠르기, 다가가는 배율, 알아보는 거리
export const MEET = { into: .28, hold: 1.15, out: .4, slow: .1, zoom: 1.5, near: 1.7 };
// 등에 메는 무기 수, 바닥 무기와 합성할 수 있는 가장 높은 등급(신화 둘이면 초월이 나온다. 요도는 떨어져야만 얻는다)
export const BACK = 2, FUSE = 5;
// 땅 어딘가에 생기는 주먹밥과 자석: every 초마다 하나, near~far 떨어진 곳에. heal 주먹밥이 채우는 체력. 지도는 view 미터까지 보인다
export const AID = { first: 30, every: 40, near: 9, far: 16, max: 4, heal: 30 }, MAP = { view: 22 };
// 손맛. LAG: 한 글쇠만 거듭 누를 때 마지막 동작 뒤에 숨 고르는 때(초). 커맨드로 이어지면 없다. a 는 A 셋째, b 는 B, same 은 BB 처럼 한 글쇠로 된 커맨드
// STEP: 벨 때 걸음(칼이 나가는 동안, 거둘 때, 자동공격할 때)
export const LAG = { a: .28, b: .24, same: .3 }, STEP = { cut: .4, rest: .6, auto: 1 };
// 커맨드. gap 이만큼 쉬어도 누른 차례를 기억한다, roll 구른 뒤의 차례, hold 누르고 있으면 거듭 나가기까지, idle 손을 떼고 자동공격이 나가기까지, hurry 다음 글쇠를 이미 눌렀을 때 A 와 B 의 빠르기
export const KEYS = { gap: .8, roll: .45, hold: .32, idle: .3, hurry: 1.3 };
// 달리며 자동공격할 때 몸이 가는 쪽에서 돌아가는 가장 큰 각
export const TWIST = 1.25;
// 저절로 베기와 A. 세기 [첫째, 둘째, 셋째], rate 빠르기, rest 세 번 벤 뒤 쉬는 때(초)
export const AUTO = { rate: 1.05, rest: .45 };
// 피해의 기준. 한 적에게 다 맞았을 때의 합을 base(100%)에 견준다. auto 자동공격(80%에서 시작해 대장간을 끝까지 올리면 100%), a A 한 번, b B, cmd 글쇠 둘 셋 넷짜리 커맨드
export const PAR = { base: 40, a: 1.3, auto: l => .8 + .005 * l, b: 1.6, cmd: [1.8, 2.1, 2.4] };
export const par = (k, up) => k === 'A' ? PAR.a : k === 'auto' ? PAR.auto(up.auto || 0) : k === 'B' ? PAR.b : PAR.cmd[Math.min(2, k.length - 2)];
// 예전의 공용 스킬: 이름과 값. 그림 차례이기도 하고, 예전 기록의 노잣돈을 돌려줄 때 쓴다
export const OLD = { iai: 0, flash: 120, gale: 200, sever: 300, wraith: 420, petal: 560, cage: 720, rain: 950, moon: 1300, rift: 1800 };
// 스킬이 하는 일
export const SAY = { iai: '칼을 거두었다가 앞을 크게 벤다', flash: '빛처럼 꿰뚫고 지나간다', sever: '앞으로 길게 갈라 버린다', petal: '여섯 번 흩날리듯 벤다', cage: '가까운 무리를 가두고 꿰뚫는다', moon: '붉은 달이 떨어진다', dance: '잔상과 함께 쉬지 않고 벤다',
  cut: '앞을 크게 휘두른다', flurry: '쉬지 않고 몰아친다', rage: '일곱 초 동안 모든 손이 빨라진다', thrust: '빠르게 여러 번 찌른다', spin: '빙글빙글 돌며 벤다', pull: '둘레의 적을 끌어모아 벤다', dash: '꿰뚫으며 달려 나간다', fan: '칼바람을 날린다', crack: '앞으로 길게 땅을 가른다', burst: '땅을 내리쳐 터뜨린다', gore: '피를 터뜨린다', quake: '앞으로 줄지어 땅이 솟는다', quakes: '둘레의 땅이 모두 솟는다', ring: '떨림이 둥글게 퍼진다', souls: '혼이 적을 쫓아가 문다', cross: '열십자로 벤다', knives: '비수를 던진다', hurl: '무기를 던졌다가 돌려받는다', hunt: '적에서 적으로 옮겨 다니며 벤다', ghosts: '잔상이 둘레를 벤다', blades: '칼이 둥글게 꽂힌다', rift: '앞의 땅이 통째로 갈라진다', lances: '끝까지 닿는 찌르기', bolts: '벼락이 떨어진다', storm: '벼락이 쏟아진다', rain: '하늘에서 창이 쏟아진다', dragon: '푸른 용이 적을 쫓아다닌다', sweep: '길게 늘어난 봉이 한 바퀴 쓴다', stomp: '적이 선 자리마다 내리친다', gust: '회오리가 적을 휩쓴다', meteor: '하늘에서 쇳덩이가 떨어진다', drop: '하늘에서 무기가 떨어져 터진다', grind: '앞의 적을 쉬지 않고 갈아 버린다',
  shot: '앞의 적을 쏜다', salvo: '가까운 적에게 총알을 쏟아붓는다', spread: '총알이 넓게 퍼져 나간다', bomb: '폭탄을 쏘아 올려 터뜨린다', rockets: '신기전이 적을 쫓아가 터진다', mine: '밟으면 터지는 지뢰를 깐다', burn: '땅을 불바다로 만든다', beam: '한 줄에 선 적을 모두 꿰뚫는다', barrage: '하늘에서 포탄이 쏟아진다' };
// 스킬 강화: 한 단계마다 그 스킬을 쓸 때의 공격력이 오르고, 5와 10단계에서 1초 빨리 돌아온다
export const ART = { max: 10, atk: l => 3 * l, cd: (s, l) => s.cd - (l >= 5) - (l >= 10), cost: (s, l) => 40 + Math.round(s.cost / 100) * 10 + 35 * l };
// 바닥에 놓인 무기: life 등급마다 머무는 때(초), max 한꺼번에 놓이는 수(요도는 빼고), old 버린 것이 머무는 때, tall 가장 큰 키(도트)
export const LIE = { life: [14, 20, 40, 60, 90, 120, 180, 180], max: 4, old: 5, tall: 40 };
// 유물. icon 은 img/relics.png 의 칸
export const RELIC = [
  { id: 'atk', icon: 0, ko: '귀신 잡는 칼', max: 8, say: '공격력 +3' }, { id: 'as', icon: 10, ko: '바람 부채', max: 6, say: '공격 속도 +16' }, { id: 'far', icon: 8, ko: '긴 손', max: 5, say: '공격 거리 +2' }, { id: 'mv', icon: 11, ko: '마른 짚신', max: 5, say: '이동 속도 +12' },
  { id: 'hp', icon: 14, ko: '백골 염주', max: 6, say: '최대 체력 +25' }, { id: 'def', icon: 12, ko: '누더기 도포', max: 5, say: '방어력 +2' }, { id: 'heal', icon: 13, ko: '약초', max: 5, say: '5초마다 체력 +2' }, { id: 'pull', icon: 15, ko: '매의 눈', max: 4, say: '더 멀리서 혼을 줍는다' },
  { id: 'cd', icon: 9, ko: '그늘 삿갓', max: 4, say: '스킬이 1초 빨리 돌아온다' }, { id: 'orbit', icon: 2, ko: '떠도는 단검', max: 5, say: '둘레를 도는 단검 +1' }, { id: 'fire', icon: 4, ko: '여우불', max: 5, say: '3초마다 적을 쫓는 불 +1' }, { id: 'moon', icon: 1, ko: '달 조각', max: 4, say: '공격할 때 30% 확률로 초승달 +1' },
  { id: 'bolt', icon: 6, ko: '벼락 부적', max: 5, say: '공격할 때 25% 확률로 벼락 +2' }, { id: 'blast', icon: 5, ko: '핏덩이', max: 4, say: '열 번째로 쓰러진 적마다 터진다' }, { id: 'hook', icon: 7, ko: '사슬 갈고리', max: 4, say: '구르며 지나간 적을 벤다' }, { id: 'echo', icon: 3, ko: '쌍둥이 칼', max: 4, say: '공격할 때 25% 확률로 둘레를 한 번 더 벤다' },
  { id: 'claw', icon: 16, ko: '범의 발톱', max: 5, say: '두 배로 벨 확률 +8%' }, { id: 'bell', icon: 17, ko: '놋쇠 방울', max: 4, say: '20초마다 피해를 한 번 막는다. 겹칠수록 3초 빨리' }, { id: 'mask', icon: 18, ko: '도깨비 탈', max: 4, say: '체력이 절반 아래면 공격력 +20%' }, { id: 'coins', icon: 19, ko: '엽전 꾸러미', max: 4, say: '노잣돈 +25%' },
  { id: 'lamp', icon: 20, ko: '혼불 등', max: 5, say: '혼을 15% 더 얻는다' }, { id: 'burr', icon: 21, ko: '밤송이', max: 4, say: '다치면 둘레의 적을 찌른다' }, { id: 'scroll', icon: 22, ko: '비전서', max: 5, say: '스킬 피해 +20%' }, { id: 'gourd', icon: 23, ko: '환생 호리병', max: 1, say: '쓰러지면 한 번 다시 일어난다' },
  { id: 'knack', icon: 24, ko: '손때 묻은 목검', max: 6, say: '공격 피해 +12%' }, { id: 'stone', icon: 29, ko: '피 먹은 숫돌', max: 3, say: '공격으로 쓰러뜨리면 체력 +1' }, { id: 'beads', icon: 30, ko: '무념의 구슬', max: 4, say: '안 다치면 공격이 점점 세진다. 최대 +10%' }, { id: 'top', icon: 31, ko: '팽이', max: 3, say: '공격할 때 25% 확률로 둘레의 적을 모두 친다' },
  /* 저절로 공격하는 것(gun). 셈은 src/guns.js */
  { id: 'dart', icon: 45, gun: 1, ko: '비수 주머니', max: 5, say: '1초마다 가까운 적에게 비수 +1' }, { id: 'club', icon: 46, gun: 1, ko: '도깨비 방망이', max: 5, say: '던지면 돌아오는 방망이 +1' }, { id: 'oil', icon: 47, gun: 1, ko: '기름 항아리', max: 5, say: '떨어진 자리가 불타는 항아리 +1' }, { id: 'musk', icon: 48, gun: 1, ko: '독향 주머니', max: 5, say: '둘레의 적이 독에 계속 다친다' },
  { id: 'sash', icon: 49, gun: 1, ko: '붉은 댕기', max: 5, say: '왼쪽과 오른쪽을 번갈아 후려친다' }, { id: 'ball', icon: 50, gun: 1, ko: '쇠구슬', max: 5, say: '적 사이를 튕겨 다니는 구슬 +1' }, { id: 'crow', icon: 51, gun: 1, ko: '길들인 까마귀', max: 5, say: '적을 쪼고 돌아오는 까마귀 +1' }, { id: 'rain', icon: 52, gun: 1, ko: '화살비', max: 5, say: '4초마다 적 위로 화살이 쏟아진다' },
  { id: 'gong', icon: 53, gun: 1, ko: '범종', max: 5, say: '5초마다 종소리가 적을 밀어낸다' }, { id: 'frost', icon: 54, gun: 1, ko: '얼음꽃', max: 5, say: '6초마다 둘레의 적을 얼린다' }, { id: 'cloud', icon: 55, gun: 1, ko: '먹구름', max: 4, say: '적을 따라가 벼락을 떨구는 구름 +1' }, { id: 'totem', icon: 56, gun: 1, ko: '장승', max: 5, say: '9초마다 불을 쏘는 장승을 세운다' }];
// 공격할 때마다 확률로 듣는 것. 자동공격, A, B, 커맨드, 스킬이 모두 같다. mate 는 조화, thunder 천벌, stop 찰나
export const ODDS = { moon: .3, bolt: .25, echo: .25, top: .25, frost: .3, quake: .3, thunder: .3, stop: .3, mate: .4 };
// 무념의 구슬이 다 차는 데 걸리는 초
export const CALM = 5;
// 같은 일을 하던 유물을 하나로 합쳤다: 예전 것 → 이제 것
export const FOLD = { glove: 'as', puppet: 'echo', reel: 'far', reed: 'moon' };
// 창고의 봉인: 봉인한 무기와 유물은 나오지 않는다. free 처음 칸, max 가장 많은 칸, 값은 칸마다 오른다. arms, rel 만큼은 남겨야 한다
export const SEAL = { free: 3, max: 20, arms: 5, rel: 8, cost: n => 100 + 50 * (n - 3) };
// 타격감. stop 멈칫(초): [가벼운 공격, 센 공격, 1kg마다 더]. kick 화면이 친 쪽으로 밀리는 점 수. jolt 맞은 적이 움찔하는 점 수. gap 이보다 촘촘한 공격은 덜 멈춘다. share 이어서 칠 때 멈춰 있는 시간의 몫(많으면 게임이 느려 보인다)
export const IMPACT = { stop: [.016, .032, .0025], most: .06, kill: .008, kick: [1.5, 3.5, .25], jolt: [4, 7], gap: .13, share: .05, cuts: 7, blunt: ['staff', 'flail', 'longflail', 'chainball', 'club', 'mace', 'hammer', 'pillar', 'anchor', 'bell'] };
// 화약상의 과열. gain 커맨드 글쇠 둘, 셋, 넷에 쌓이는 수. need 가 차면 time 초 동안 피해가 pow 배, 탄이 맞은 자리에서 r 만큼 터져 둘레에 splash 몫을 준다(본디 터지는 탄은 wide 배 넓어진다). hold 초 쉬면 1초에 cool 씩 식는다
export const HEAT = { need: 10, gain: [1, 2, 3], hold: 3, cool: .8, time: 8, pow: 1.3, r: 1.2, splash: .5, wide: 1.35 };
// 유물 조각과 고고학자. elite, boss 는 쓰러뜨리면 나오는 수(boss 는 깊은 방 둘마다 +1), foe 는 여느 적이 떨어뜨릴 확률
// piece, coin 은 1, 2, 3단계로 복원하는 값. 복원한 단계만큼 지니고 판을 시작한다. free 는 조건 없이 바로 해금하는 값
export const DIG = { elite: 1, boss: 4, foe: .0008, max: 3, piece: [4, 8, 16], coin: [400, 1200, 3000], free: [8, 1000] };
export const digTop = r => Math.min(DIG.max, r.max);
// 레벨이 오르면 빛이 번쩍이고 이만큼 뒤에 유물 창이 뜬다(초)
export const RISE = 1;
// 구르기를 다시 할 수 있을 때까지(초)
export const ROLL = 2;
// 무기와 유물의 조화. 든 무기의 갈래(way)가 부르는 서로 다른 유물 셋(need)을 모두 지니면 그 무기의 공격이 달라진다. 무기를 바꾸면 조화도 바뀐다
export const MATE = [
  { id: 'echo', need: ['echo', 'as', 'orbit'], ways: ['sword', 'dual'], of: '칼', ko: '그림자 칼', col: '#58c8d4', say: '공격할 때 40% 확률로 그림자가 한 번 더 벤다', pow: 50 },
  { id: 'moon', need: ['moon', 'atk', 'hp'], ways: ['great'], of: '큰 칼', ko: '만월', col: '#ffe08a', say: '공격할 때 40% 확률로 큰 달이 모두 꿰뚫고 간다', pow: 66 },
  { id: 'blast', need: ['blast', 'atk', 'def'], ways: ['axe'], of: '도끼와 몽둥이', ko: '피꽃', col: '#ff6a4a', say: '공격할 때 40% 확률로 찍은 땅이 터진다', pow: 120 },
  { id: 'bolt', need: ['bolt', 'far', 'as'], ways: ['spear'], of: '창', ko: '뇌창', col: '#5aa8ff', say: '공격할 때 40% 확률로 찌른 줄을 따라 벼락이 떨어진다', pow: 46 },
  { id: 'fire', need: ['fire', 'far', 'mv'], ways: ['glaive', 'staff'], of: '월도와 봉', ko: '불바퀴', col: '#4f9bff', say: '공격할 때 40% 확률로 여우불이 돌며 퍼진다', pow: 32 },
  { id: 'hook', need: ['hook', 'pull', 'cd'], ways: ['flail'], of: '편곤', ko: '사슬 회오리', col: '#ff4a36', say: '공격할 때 40% 확률로 적을 끌어모아 후려친다', pow: 62 },
  { id: 'dart', need: ['dart', 'as', 'pull'], ways: ['pistol', 'duo', 'gun'], of: '총', ko: '총알 비', col: '#ffe08a', say: '공격할 때 40% 확률로 총알이 둘레로 퍼진다', pow: 34 },
  { id: 'oil', need: ['oil', 'atk', 'far'], ways: ['cannon'], of: '대포', ko: '불지옥', col: '#ff8c2e', say: '공격할 때 40% 확률로 떨어진 자리가 불바다가 된다', pow: 24 }];
// 지닌 무기가 부르는 유물이 나올 무게(다른 유물은 1). 모은 수가 0, 1, 2 일 때
export const CALL = [3, 3, 4.2];
export const mateOf = arm => MATE.find(m => m.ways.includes(ARMS[arm].way));
export const needXp = lv => Math.round(6 + lv * 4 + lv * lv * .55);
// 적. from 나오기 시작하는 때(초), reach 닿는 거리, xp 혼, r 몸집
export const FOE = {
  mangja: { from: 0, hp: 14, v: 1.5, dmg: 7, reach: .95, xp: 1, r: .36, w: 10 }, runner: { from: 30, hp: 10, v: 2.7, dmg: 6, reach: .9, xp: 1, r: .34, w: 6 }, spear: { from: 75, hp: 22, v: 1.7, dmg: 10, reach: 1.5, xp: 2, r: .36, w: 5 }, fox: { from: 130, hp: 20, v: 3, dmg: 9, reach: 1, xp: 2, r: .34, w: 5 },
  straw: { from: 170, hp: 110, v: 1.25, dmg: 18, reach: 1.5, xp: 8, r: .6, w: 1.2, big: 1 }, water: { from: 210, hp: 32, v: 1.9, dmg: 11, reach: 1, xp: 2, r: .36, w: 6 }, bone: { from: 280, hp: 42, v: 2, dmg: 13, reach: 1.1, xp: 3, r: .36, w: 6 }, fire: { from: 340, hp: 36, v: 2.6, dmg: 14, reach: 1, xp: 3, r: .36, w: 5 },
  ogre: { from: 400, hp: 200, v: 1.5, dmg: 26, reach: 1.7, xp: 14, r: .65, w: 1.4, big: 1 }, tengu: { from: 450, hp: 48, v: 3, dmg: 15, reach: 1.1, xp: 4, r: .36, w: 5 }, frost: { from: 520, hp: 66, v: 2.1, dmg: 17, reach: 1.1, xp: 4, r: .36, w: 6 }, reaper: { from: 600, hp: 80, v: 2.5, dmg: 20, reach: 1.4, xp: 5, r: .36, w: 6 },
  /* 재주(act)가 있는 것들. 셈은 src/foes.js */
  hare: { from: 45, hp: 12, v: 1.7, dmg: 5, reach: .9, xp: 1, r: .34, w: 4, act: 'hop' }, bee: { from: 95, hp: 6, v: 2.5, dmg: 3, reach: .85, xp: 1, r: .32, w: 4, act: 'swarm' }, mush: { from: 115, hp: 22, v: 1.4, dmg: 7, reach: .9, xp: 2, r: .36, w: 3, act: 'burst' }, lotus: { from: 155, hp: 24, v: 1.6, dmg: 5, reach: .9, xp: 2, r: .36, w: 2.4, act: 'shoot', far: 4.4, n: 1 },
  crab: { from: 230, hp: 90, v: 1.1, dmg: 15, reach: 1.5, xp: 8, r: .6, w: 1.2, big: 1, act: 'shell' }, coon: { from: 255, hp: 36, v: 2, dmg: 9, reach: 1, xp: 3, r: .36, w: 2.6, act: 'dig' }, jar: { from: 300, hp: 50, v: 1.5, dmg: 11, reach: 1, xp: 3, r: .36, w: 3, act: 'split' }, bride: { from: 370, hp: 40, v: 2.1, dmg: 11, reach: 1.1, xp: 4, r: .36, w: 2.8, act: 'warp' },
  deer: { from: 430, hp: 56, v: 2.2, dmg: 12, reach: 1, xp: 4, r: .36, w: 2.8, act: 'charge' }, sun: { from: 490, hp: 60, v: 1.6, dmg: 7, reach: .9, xp: 4, r: .36, w: 2, act: 'shoot', far: 4.8, n: 3 }, monk: { from: 540, hp: 200, v: 1.3, dmg: 20, reach: 1.6, xp: 14, r: .65, w: 1, big: 1, act: 'chant' } };
// 지금까지 나온 것 가운데 새로운 다섯 가지씩. [여느 적, 재주 있는 적]
export const ORDER = Object.keys(FOE).sort((a, b) => FOE[a].from - FOE[b].from), mix = t => [0, 1].map(odd => ORDER.filter(k => FOE[k].from <= t && !FOE[k].act === !odd).slice(-5));
// 재주 있는 적은 RARE 만큼의 몫으로만 섞이고, 한 가지가 한꺼번에 CROWD 를 넘지 않는다
export const RARE = .3, CROWD = { hop: 9, swarm: 12, burst: 9, shoot: 5, shell: 3, dig: 5, split: 7, warp: 5, charge: 4, chant: 2 };
export const NAME = { mangja: '망자', runner: '달음귀', spear: '죽창귀', fox: '여우귀', straw: '허수아비귀', water: '물귀신', bone: '백골', fire: '불귀신', ogre: '도깨비', tengu: '까마귀 텐구', frost: '빙귀', reaper: '저승사자', hare: '산토끼귀', bee: '벌탈', mush: '버섯귀', lotus: '연잎귀', crab: '게딱지귀', coon: '너구리귀', jar: '장독귀', bride: '동백 각시', deer: '사슴탈', sun: '해바라기귀', monk: '눈 승려' };
export const BOSS = [{ id: 'iron', ko: '무쇠 장수', hp: 900, v: 2, dmg: 20 }, { id: 'tiger', ko: '산군', hp: 1300, v: 2.9, dmg: 24 }, { id: 'raksha', ko: '나찰', hp: 1800, v: 2.5, dmg: 28 }, { id: 'yama', ko: '염라', hp: 2100, v: 2.2, dmg: 34 }];
// 보스와 중간보스의 체력. 권장 강화(edge, 날 세우기 단계)의 낭인이 want 초쯤에 잡는 만큼이다. 셀수록 덜 박히고 약할수록 더 박혀서(soft) 운이 좋든 나쁘든 시간이 모인다
// 최종보스는 날 세우기가 권장보다 낮으면 칼이 튕긴다. 하나도 안 했으면 blunt 배만 박힌다
export const STOUT = { boss: 160000, want: 85, mid: 62, soft: .6, blunt: .3, edge: [6, 10, 13, 16, 19, 22, 26] };
export const brawn = l => (1 + .12 * l) * (1 + .02 * l) / 1.93;
// 정예: 무리를 이끌고 나온다. hp 는 그대로 쓰는 값, n 은 몇 마리, pack 은 데려오는 수
export const ELITE = [{ at: 180, kind: 'straw', ko: '허수아비 대장', hp: 21500, v: 1.6, dmg: 20, n: 1, pack: 14 }, { at: 360, kind: 'ogre', ko: '도깨비 대장', hp: 33500, v: 1.9, dmg: 28, n: 1, pack: 20 }, { at: 480, kind: 'ogre', ko: '도깨비 형제', hp: 27000, v: 2.1, dmg: 30, n: 2, pack: 22 }];
// 한 판의 끝: boss 초에 보스가 나온다. 쓰러뜨리면 클리어이고 그때부터, 못 쓰러뜨려도 flood 초부터 적이 쏟아진다. warn 초 전에 알린다
// 쏟아지는 적은 버틸수록 많아지고 질겨진다. [처음, 1초마다 더하는 값, 끝]: every 나오는 사이(초), crowd 한꺼번에 있는 수, tough 체력 배, v 빠르기 배
// grow 1초마다 불어나는 피해 [못 쓰러뜨렸을 때, 클리어 뒤], more 이만큼마다 한 번에 몰려온다, pay 클리어 노잣돈
export const END = { boss: 600, flood: 720, warn: 30, every: [.12, -.0016, .02], crowd: [90, 2.5, 230], tough: [4, .15, 60], v: [1.1, .005, 1.6], grow: [.05, .03], more: 20, pay: 300 }, swell = ([a, k, b], t) => k > 0 ? Math.min(b, a + k * t) : Math.max(b, a + k * t);
// 시간이 지날수록 적이 질겨지고 아파진다
export const tough = t => 1 + t / 60 * .4 + (t / 60) ** 2 * .14, hurtful = t => 1 + t / 60 * .09, crowd = t => Math.min(150, 14 + t / 60 * 15);
