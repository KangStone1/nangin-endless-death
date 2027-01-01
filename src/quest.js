// 의뢰: 마을 사람에게 B 로 말을 걸면 하나씩 받는다. get 이 to 에 닿으면 끝. add 가 있으면 받은 뒤로 한 만큼만 센다
import { total } from './book.js'; import { ROOMS, opened } from './rooms.js';
const kills = s => Object.values(s.kill).reduce((a, n) => a + n, 0), did = k => s => s.done[k] || 0, most = o => Math.max(0, ...Object.values(o)), sum = o => Object.values(o).reduce((a, n) => a + n, 0);
export const QUEST = {
  smith: [
    { ko: '날 시험', say: '새로 벼린 날이다. 얼마나 드는지 보고 와.', goal: '적 300 쓰러뜨리기', to: 300, add: 1, get: kills, pay: 100 },
    { ko: '첫 담금질', say: '쇠는 두드려야 는다. 겁내지 마.', goal: '강화 5번 하기', to: 5, add: 1, get: did('forge'), pay: 150 },
    { ko: '하나로 녹이기', say: '같은 쇠 둘이면 더 좋은 쇠가 된다.', goal: '무기 10번 합성하기', to: 10, add: 1, get: did('fuse'), pay: 250 },
    { ko: '큰 놈들', say: '무리를 끄는 놈이 있어. 그놈 갑옷이 필요하다.', goal: '정예 5마리 쓰러뜨리기', to: 5, add: 1, get: did('elite'), pay: 400 },
    { ko: '무쇠 장수의 투구', say: '그 투구는 내 스승이 만들었다. 이제 쉬게 해 줘.', goal: '무쇠 장수 2번 쓰러뜨리기', to: 2, add: 1, get: s => s.kill.iron || 0, pay: 800 }],
  seer: [
    { ko: '손끝의 길', say: '네 손가락이 아직 길을 모르는구나.', goal: '커맨드 50번 쓰기', to: 50, add: 1, get: did('cmd'), pay: 100 },
    { ko: '숨은 힘', say: '칼 속에 잠든 것을 깨워라.', goal: '스킬 60번 쓰기', to: 60, add: 1, get: did('skill'), pay: 150 },
    { ko: '첫 조화', say: '무기가 부르는 소리를 들어 보아라.', goal: '조화 한 번 이루기', to: 1, add: 1, get: did('mate'), pay: 250 },
    { ko: '긴 밤', say: '여덟 번째 종이 울릴 때까지 살아 있어라.', goal: '한 방에서 8분 버티기', to: 480, time: 1, get: s => most(s.far), pay: 400 },
    { ko: '다섯 번의 끝', say: '끝을 보았느냐. 아직 모자라다.', goal: '5번 클리어하기', to: 5, get: s => sum(s.clear), pay: 800 }],
  store: [
    { ko: '빈 선반', say: '선반이 텅 비었어요. 새 무기를 들여 주세요!', goal: '무기 2가지 해금하기', to: 2, add: 1, get: s => s.arms.length, pay: 150 },
    { ko: '가벼운 손', say: '안 쓰는 건 과감히 버리세요. 꾸욱 누르면 돼요.', goal: '무기 10번 버리기', to: 10, add: 1, get: did('chuck'), pay: 200 },
    { ko: '전설을 보다', say: '전설은 저도 한 번밖에 못 봤어요.', goal: '합성으로 전설 만들기', to: 1, add: 1, get: did('legend'), pay: 300 },
    { ko: '유물 장부', say: '장부에 빈칸이 많아요. 채워 주실래요?', goal: '도감에 유물 20가지 채우기', to: 20, get: s => new Set(s.rel).size, pay: 400 },
    { ko: '끝을 넘은 것', say: '스승님도 평생 못 만든 게 있대요.', goal: '합성으로 초월 만들기', to: 1, add: 1, get: did('beyond'), pay: 1000 }],
  digger: [
    { ko: '깨진 조각', say: '센 놈들이 옛 물건을 지니고 있네. 조각이라도 좋아.', goal: '유물 조각 3개 줍기', to: 3, add: 1, get: did('shard'), pay: 150 },
    { ko: '다시 붙이기', say: '자네 손으로 하나 살려 보겠나.', goal: '유물 복원하기', to: 1, get: s => sum(s.dug), pay: 200 },
    { ko: '늘 지니던 것', say: '복원한 걸 품고 싸워 보게. 옛사람처럼.', goal: '복원한 유물을 지니고 3판 하기', to: 3, add: 1, get: did('carry'), pay: 300 },
    { ko: '온전한 하나', say: '금 하나 없이 온전한 걸 보고 싶네.', goal: '유물 하나를 3단계까지 복원하기', to: 3, get: s => most(s.dug), pay: 600 },
    { ko: '천 년의 상자', say: '다섯이면 박물관을 열 수 있지.', goal: '유물 5가지 복원하기', to: 5, get: s => Object.keys(s.dug).length, pay: 1000 }],
  keeper: [
    { ko: '빈 책장', say: '쓸 것이 없어 먹이 말랐습니다.', goal: '도감 15칸 채우기', to: 15, get: s => total(s)[0], pay: 100 },
    { ko: '닫힌 방', say: '저 동굴의 다음 방에는 무엇이 있습니까.', goal: '방 3개 열기', to: 3, get: s => ROOMS.filter((_, i) => opened(s, i)).length, pay: 200 },
    { ko: '절반', say: '이제 절반이 눈앞입니다.', goal: '도감 35칸 채우기', to: 35, get: s => total(s)[0], pay: 350 },
    { ko: '여섯 가지 조화', say: '여섯이 모두 있다고 들었습니다.', goal: '도감에 조화 6가지 채우기', to: 6, get: s => new Set(s.mates).size, pay: 500 },
    { ko: '마지막 쪽', say: '거의 다 찼습니다. 마지막까지 보고 싶군요.', goal: '도감 65칸 채우기', to: 65, get: s => total(s)[0], pay: 1000 }] };
const at = (s, who) => s.quest[who] || { n: 0 };
// 지금 그 사람의 의뢰. on 받았는가, have 한 만큼, done 다 했는가. 모두 끝냈으면 q 가 없다
export const now = (s, who) => { const { n, on, from = 0 } = at(s, who), q = QUEST[who][n]; if (!q) return { n, all: QUEST[who].length }; const have = on ? Math.max(0, Math.min(q.to, q.get(s) - from)) : 0; return { q, n, all: QUEST[who].length, on: !!on, have, done: !!on && have >= q.to }; };
export const accept = (s, who) => { const { n } = at(s, who), q = QUEST[who][n]; s.quest[who] = { n, on: 1, from: q.add ? q.get(s) : 0 }; };
export const finish = (s, who) => { const { q, n, done } = now(s, who); if (!done) return 0; s.coin += q.pay; s.quest[who] = { n: n + 1 }; return q.pay; };
// 머리 위 표시: 받을 것이 있으면 !, 다 했으면 ?
export const mark = (s, who) => { if (!QUEST[who]) return ''; const c = now(s, who); return !c.q ? '' : !c.on ? '!' : c.done ? '?' : ''; };
