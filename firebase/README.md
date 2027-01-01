# 로그인 서버 여는 법
1. https://console.firebase.google.com 에서 새 프로젝트를 만든다. (전작의 프로젝트와 나눈다)
2. 빌드 → Authentication → 시작하기 → **이메일/비밀번호**를 켠다.
3. 빌드 → Realtime Database → 만들기(싱가포르, 잠금 모드) → 규칙에 `rules.json` 을 붙여 넣고 게시한다.
4. 프로젝트 설정 → 내 앱 → 웹 앱을 더하면 나오는 `apiKey` 와, 데이터베이스 주소 `databaseURL` 을 `src/server.js` 에 적고 `npm run build`.

`apiKey` 는 웹 페이지에 드러나도 되는 값이다. 지키는 일은 규칙이 한다. 비밀번호를 잊으면 되찾을 수 없다(이메일을 받지 않는다).
