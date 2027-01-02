// 나설 수 있는 사람. hp 처음 체력, mv 걸음 배, food 주먹밥 배, rage 체력이 없을 때까지 늘어나는 피해, way 무기 갈래마다 피해 배
// arms 이 사람이 쓰는 무기(다른 무기는 나오지 않는다), cost 함께하는 데 드는 노잣돈
export const WHO = [
  { id: 'ronin', ko: '낭인', start: 'katana', hp: 100, mv: 1, food: 1, rage: 0, way: {}, line: ['다녀와. 여기는 내가 볼 테니.', '칼은 갈아 두었다.'], say: ['가벼운 칼부터 창과 봉까지 고르게 쓴다'],
    arms: ['katana', 'hwando', 'long', 'hatchet', 'spear', 'staff', 'flail', 'dagger', 'tachi', 'twin', 'trident', 'pike', 'longflail', 'fiend', 'blood', 'scythe', 'ghost'] },
  { id: 'brute', ko: '광전사', start: 'mace', hp: 140, mv: .9, food: .5, rage: .5, way: { axe: 1.1, great: 1.1, glaive: 1.1, flail: 1.1, staff: 1.1 }, cost: 2000, line: ['피 냄새가 나는군. 나를 데려가라.', '아직 덜 죽었다.'], say: ['무거운 무기만 쓴다', '체력이 많다. 줄어들수록 세게 때린다', '걸음이 느리고 주먹밥이 절반만 찬다'],
    arms: ['mace', 'hammer', 'cleaver', 'pillar', 'glaive', 'club', 'axe', 'great', 'saw', 'double', 'halberd', 'anchor', 'horse', 'bell', 'chainball']},
  { id: 'gunner', ko: '화약상', start: 'pistol', hp: 80, mv: 1.05, food: 1, rage: 0, way: { pistol: 1.14, duo: 1.12, gun: 1.06 }, heat: 1, cost: 3000, line: ['화약 냄새 좋지? 난 이게 향수야.', '총은 거짓말을 안 해. 맞거나, 안 맞거나.', '값만 맞으면 뭐든 터뜨려 줄게.'], say: ['총과 대포만 쓴다', '멀리서 쏜다. 걸음이 빠르고 체력이 적다', '커맨드를 쓰면 총이 달아오른다. 가득 차면 과열되어 8초 동안 더 세고, 탄이 둘레까지 터진다'],
    arms: ['pistol', 'triple', 'musket', 'blunder', 'duo', 'repeater', 'rocket', 'sniper', 'mortar', 'cannon'] }];
export const free = (s, i) => { const w = WHO[i]; return !w.cost || s.folk.includes(w.id); }, mine = s => WHO[s.who] && free(s, s.who) ? s.who : 0;
// 지금 나선 사람이 쓰는 무기, 그중 해금한 것
export const arms = s => WHO[mine(s)].arms, loadout = s => arms(s).filter(id => s.arms.includes(id));
