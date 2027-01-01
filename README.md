# 낭인: 끝없는 죽음

휴대폰 세로 화면으로 하는 뱀서류 게임. 마을에서 준비하고, 북쪽 문을 나서면 적이 몰려온다.

- **싸움** 화면을 끌면 이동. 적이 칼 닿는 곳에 들면 저절로 벤다. A, B, 커맨드, 스킬 셋이 무기마다 모두 다르다(`style.js`). 커맨드는 왼쪽 위에 늘 보이고, 줄을 눌러도 나간다. 무기는 셋까지 지니고 둥근 화살표로 바꾼다. 같은 등급 둘은 저절로 합성되어 다음 등급의 무작위 무기가 된다(영웅까지). 혼을 모아 레벨이 오르면 유물을 고르고, 무기가 부르는 유물 셋을 모두 모으면 조화가 이루어져 A와 B가 달라진다(`data.js` 의 `MATE`). 정예는 상자를 남긴다.
- **동굴** 마을 북쪽 문 너머. 방 일곱이 저마다 다른 땅으로 이어진다. 대숲만 열려 있고 나머지는 조건을 채우면 열린다(`rooms.js`). 깊은 방일수록 적이 세고 노잣돈이 많다. 3·6·8분에 정예, 10분에 방마다 정해진 보스가 온다. 쓰러뜨리면 클리어이고 적이 쏟아져 판이 끝난다. 12분까지 못 쓰러뜨려도 쏟아진다(`data.js` 의 `END`).
- **무기** 25종. 처음에는 일곱 가지만 떨어지고, 나머지는 대장장이에게 돈을 내고 해금한다. 아주 드물게 요도 여덟 자루 가운데 하나가 나온다.
- **마을** 대장장이는 무기를 강화한다. 결과는 성공, 유지, 하락이고, 유지와 하락은 확정 게이지를 채우며 한 번 하락하면 다음 하락을 막아 준다. 점술사는 무기마다 스킬을 가르치고 강화한다. 도서관의 사서는 도감을 펼쳐 준다. 우편함에는 패치노트가 온다. A는 각자의 일, B는 대화이고 의뢰를 하나씩 받는다(`quest.js`).
- **첫 화면** 시작과 로그인. 로그인하면 기록이 서버에도 남아 다른 기기에서 이어서 한다. 로그인하지 않으면 기기에만 남는다. 서버 설정은 [firebase/README.md](firebase/README.md).
- 키보드: WASD 이동, J A, K B, 스페이스 구르기, 마을에서는 J로 말 걸기.

## 파일
- `index.html` 화면 틀, `src/` 게임: `data.js` 모든 숫자, `game.js` 싸움, `town.js` 마을, `cave.js` `rooms.js` 동굴과 방, `book.js` 도감, `style.js` 무기마다의 기술, `arms.js` 무기, `hero.js` 낭인, `lands.js` `land.js` 땅, `fx.js` 유물 이펙트, `main.js` 화면과 조작
- `kit/` 모습과 동작(「낭인: 방랑하는 검귀」에서 가져옴), `foes/` 구워 둔 적과 마을 그림
- `npm install && npm run build` → `nangin.js`, `npm run one` → 모두 든 html 하나(`out/nangin.html`), `npm run bake` → `foes/`, `node tools/icon.mjs` → 아이콘, `npm test` → 동작 점검과 화면 찍기(Playwright 필요)

## 사용한 자료
- 동작과 기본 몸: Quaternius, Universal Animation Library 1·2 (CC0)
- 소리와 음악: [audio/CREDITS.md](audio/CREDITS.md)
- 글꼴: [Galmuri](https://github.com/quiple/galmuri) (SIL OFL 1.1)
- [three.js](https://threejs.org) (MIT)
