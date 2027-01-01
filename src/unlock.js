// 유물 해금: 조건을 채우면 그때부터 유물이 나온다. 여기 없는 유물은 처음부터 나온다. 이미 골라 본 유물은 늘 열려 있다
const n = k => s => s.done[k] || 0, kills = s => Object.values(s.kill).reduce((a, v) => a + v, 0), far = s => Math.floor(Math.max(0, ...Object.values(s.far)) / 60);
export const NEED = {
  coins: ['정예 1마리 쓰러뜨리기', 1, n('elite')], bell: ['한 방에서 3분 버티기', 3, far], claw: ['적 500 쓰러뜨리기', 500, kills], puppet: ['레벨 12 달성하기', 12, n('lv')],
  lamp: ['레벨 15 달성하기', 15, n('lv')], scroll: ['커맨드 100번 쓰기', 100, n('cmd')], beads: ['스킬 60번 쓰기', 60, n('skill')], burr: ['싸움터에 5번 나가기', 5, n('run')],
  reed: ['적 2000 쓰러뜨리기', 2000, kills], mask: ['체력 30% 아래에서 적 30 쓰러뜨리기', 30, n('low')], stone: ['무기 10번 합성하기', 10, n('fuse')], top: ['한 판에 적 1000 쓰러뜨리기', 1000, n('spree')], gourd: ['한 방에서 8분 버티기', 8, far],
  crow: ['싸움터의 사건 3번 이기기', 3, n('event')], frost: ['한 방에서 5분 버티기', 5, far], ball: ['적 1000 쓰러뜨리기', 1000, kills], rain: ['레벨 18 달성하기', 18, n('lv')], cloud: ['커맨드 250번 쓰기', 250, n('cmd')], totem: ['정예 8마리 쓰러뜨리기', 8, n('elite')] };
export const loose = (s, id) => !NEED[id] || s.rel.includes(id) || s.paid?.includes(id) || NEED[id][2](s) >= NEED[id][1];
export const went = (s, id) => [Math.min(NEED[id][1], NEED[id][2](s)), NEED[id][1]];
