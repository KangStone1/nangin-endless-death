// 나설 수 있는 사람. hp 처음 체력, mv 걸음 배, food 주먹밥 배, rage 체력이 없을 때까지 늘어나는 피해, way 무기 갈래마다 피해 배
// arms 이 사람이 쓰는 무기(다른 무기는 나오지 않는다), cost 함께하는 데 드는 노잣돈, had 예전 조건으로 이미 연 사람
export const WHO = [
  { id: 'ronin', ko: '낭인', start: 'katana', hp: 100, mv: 1, food: 1, rage: 0, way: {}, line: ['다녀와. 여기는 내가 볼 테니.', '칼은 갈아 두었다.'], say: ['가벼운 칼부터 창과 봉까지 고르게 쓴다'],
    arms: ['katana', 'hwando', 'long', 'hatchet', 'spear', 'staff', 'flail', 'dagger', 'tachi', 'twin', 'trident', 'pike', 'longflail', 'fiend', 'blood', 'scythe', 'ghost'] },
  { id: 'brute', ko: '광전사', start: 'mace', hp: 140, mv: .9, food: .5, rage: .5, way: { axe: 1.1, great: 1.1, glaive: 1.1, flail: 1.1, staff: 1.1 }, cost: 2000, line: ['피 냄새가 나는군. 나를 데려가라.', '아직 덜 죽었다.'], say: ['무거운 무기만 쓴다', '체력이 많다. 줄어들수록 세게 때린다', '걸음이 느리고 주먹밥이 절반만 찬다'],
    arms: ['mace', 'hammer', 'cleaver', 'pillar', 'glaive', 'club', 'axe', 'great', 'saw', 'double', 'halberd', 'anchor', 'horse', 'bell', 'chainball'], had: s => (s.done.low || 0) >= 100 || (s.done.brink || 0) > 0 }];
export const free = (s, i) => { const w = WHO[i]; return !w.cost || s.folk.includes(w.id) || !!w.had?.(s); }, mine = s => WHO[s.who] && free(s, s.who) ? s.who : 0;
// 지금 나선 사람이 쓰는 무기, 그중 해금한 것
export const arms = s => WHO[mine(s)].arms, loadout = s => arms(s).filter(id => s.arms.includes(id));
