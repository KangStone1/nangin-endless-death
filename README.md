# 낭인: 끝없는 죽음

휴대폰 세로 화면으로 하는 뱀서류 게임. 마을에서 준비하고, 북쪽 문을 나서면 적이 몰려온다.

- **싸움** 화면을 끌면 이동. 적이 칼 닿는 곳에 들면 저절로 베고, A는 파고들어 더 세게, B는 크게 벤다. 누르는 차례에 따라 커맨드가 나가고(처음부터 모두 쓸 수 있다), 스킬은 세 개까지 단추에 넣는다. 혼을 모아 레벨이 오르면 유물을 고른다.
- **땅** 대숲에서 시작해 벚꽃길, 단풍숲, 무덤, 눈 덮인 절, 피의 신사, 저승으로 바뀐다. 3·6·8분에 정예, 10분부터 보스가 온다.
- **무기** 25종. 처음에는 일곱 가지만 떨어지고, 나머지는 대장장이에게 돈을 내고 해금한다. 쓰러진 적이 가끔 떨어뜨리고, 주우면 바로 그 무기로 싸운다. 아주 드물게 요도 여덟 자루 가운데 하나가 나온다.
- **마을** 대장장이에게 말을 걸어 무기를, 점술사에게 말을 걸어 스킬을 배우고 강화한다. 무기 강화는 실패하면 한 단계 떨어진다.
- **첫 화면** 시작과 로그인. 로그인하면 기록이 서버에도 남아 다른 기기에서 이어서 한다. 로그인하지 않으면 기기에만 남는다. 서버 설정은 [firebase/README.md](firebase/README.md).
- 키보드: WASD 이동, J A, K B, 스페이스 구르기, 마을에서는 J로 말 걸기.

## 파일
- `index.html` 화면 틀, `src/` 게임: `data.js` 모든 숫자, `game.js` 싸움, `town.js` 마을, `arms.js` 무기, `hero.js` 낭인, `lands.js` `land.js` 땅, `fx.js` 유물 이펙트, `main.js` 화면과 조작
- `kit/` 모습과 동작(「낭인: 방랑하는 검귀」에서 가져옴), `foes/` 구워 둔 적과 마을 그림
- `npm install && npm run build` → `nangin.js`, `npm run one` → 모두 든 html 하나(`out/nangin.html`), `npm run bake` → `foes/`, `npm test` → 동작 점검과 화면 찍기(Playwright 필요)

## 사용한 자료
- 동작과 기본 몸: Quaternius, Universal Animation Library 1·2 (CC0)
- 소리와 음악: [audio/CREDITS.md](audio/CREDITS.md)
- 글꼴: [Galmuri](https://github.com/quiple/galmuri) (SIL OFL 1.1)
- [three.js](https://threejs.org) (MIT)
