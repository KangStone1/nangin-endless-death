// 나설 수 있는 사람. hp 처음 체력, mv 걸음 배, food 주먹밥 배, rage 체력이 없을 때까지 늘어나는 피해, way 무기 갈래마다 피해 배
export const WHO = [
  { id: 'ronin', ko: '낭인', start: 'katana', hp: 100, mv: 1, food: 1, rage: 0, way: {}, line: ['다녀와. 여기는 내가 볼 테니.', '칼은 갈아 두었다.'], say: ['모든 무기를 고르게 쓴다'] },
  { id: 'brute', ko: '광전사', start: 'hatchet', hp: 140, mv: .9, food: .5, rage: .5, way: { axe: 1.15, great: 1.15, sword: .8, dual: .8 }, line: ['피 냄새가 나는군. 나를 데려가라.', '아직 덜 죽었다.'], say: ['체력이 많다. 줄어들수록 세게 때린다', '도끼, 몽둥이, 큰 칼이 세고 가벼운 칼은 약하다', '걸음이 느리고 주먹밥이 절반만 찬다'],
    // 해금: 체력 30% 아래에서 적을 모두 100 쓰러뜨린다(여러 판을 더한다). 예전 조건(brink)으로 연 사람은 그대로 둔다. 단서는 의뢰를 둘 끝낸 마을 사람이 하나씩 말한다
    has: s => (s.done.low || 0) >= EDGE || (s.done.brink || 0) > 0, far: s => `${Math.min(EDGE, s.done.low || 0)} / ${EDGE}`, clue: { smith: '그 사내는 피투성이가 되고서야 도끼를 제대로 휘둘렀지.', seer: '피가 거의 마를 때, 비로소 눈을 뜨는 자가 있다.', keeper: "기록에는 '체력이 3할도 남지 않은 채 백을 베었다'고 적혀 있습니다." } }];
export const BRINK = .3, TOLD = 2, EDGE = 100;
export const free = (s, i) => !WHO[i].has || WHO[i].has(s), mine = s => free(s, s.who) ? s.who : 0;
// 의뢰를 둘 끝낸 마을 사람이 아직 안 한 단서가 있으면 한마디 돌려주고, 들은 것으로 적는다
export function hear(s, k) { if ((s.quest[k]?.n || 0) < TOLD || s.told.includes(k)) return null; const t = WHO.find((w, i) => w.clue?.[k] && !free(s, i))?.clue[k]; if (t) s.told.push(k); return t || null; }
export const clues = (s, i) => s.told.map(k => WHO[i].clue?.[k]).filter(Boolean);
