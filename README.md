# 낭인: 끝없는 죽음

휴대폰 브라우저 게임. 지금은 낭인 하나가 서고, 달리고, 베고, 구르는 화면까지만 있고 게임 규칙은 아직 없습니다.

- `index.html`을 열면 바로 움직일 수 있습니다. 화면을 끌면 이동, 단추로 베기와 구르기. 키보드는 WASD, J, 스페이스.
- `src/main.js` 화면과 조작 / `kit/` 낭인의 모습과 동작(「낭인: 방랑하는 검귀」에서 그대로 가져옴) / `foes/` 구워 둔 적과 보스 그림(아직 쓰지 않음)
- `npm install && npm run build` → `nangin.js` 다시 만들기, `npm test` → 동작 점검과 화면 찍기

## 사용한 자료
- 동작과 기본 몸: Quaternius, Universal Animation Library 1·2 (CC0)
- 글꼴: [Galmuri](https://github.com/quiple/galmuri) (SIL OFL 1.1)
- [three.js](https://threejs.org) (MIT)
