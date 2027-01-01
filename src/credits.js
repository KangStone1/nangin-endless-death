// 저작권과 출처. 첫 화면 아래 줄을 누르면 펼쳐진다. 자료를 더하거나 빼면 여기와 CREDITS.md 를 함께 고친다
import MIT from '../licenses/three.txt'; import OFL from '../fonts/Galmuri-LICENSE.txt';
const BY3 = ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'], OGA = ['OGA-BY 3.0', 'https://static.opengameart.org/OGA-BY-3.0.txt'], CC0 = ['CC0 1.0', 'https://creativecommons.org/publicdomain/zero/1.0/'], oga = s => 'https://opengameart.org/content/' + s;
export const OWNER = '© 2027 KangStone1';
// [갈래, 덧붙이는 말, [이름, 만든 이, 주소, 라이선스]...]
export const CREDITS = [
  ['때리고 맞는 소리', '아래 녹음을 자르고 겹쳐서 새로 만들었다', ['Fleshy Fight Sounds', 'Will Leamon', oga('fleshy-fight-sounds'), OGA], ["Punch, slap, n' kick", 'CGEffex', oga('punch-slap-n-kick'), BY3], ['11 male human pain/death sounds', 'Michel Baradari', oga('11-male-human-paindeath-sounds'), BY3], ['20 Sword Sound Effects', 'StarNinjas', oga('20-sword-sound-effects-attacks-and-clashes'), CC0], ['Battle Sound Effects', 'artisticdude', oga('battle-sound-effects'), CC0], ['Impact', 'qubodup', oga('impact'), CC0], ['12 wet towel sounds', 'qubodup', oga('12-wet-towel-hittingfallingpunching-floor-sounds'), CC0], ['Squish Sounds Effects', 'EZduzziteh', oga('squish-sounds-effects'), CC0]],
  ['동작과 기본 몸', '', ['Universal Animation Library 1, 2', 'Quaternius', oga('universal-animation-library'), CC0]],
  ['글꼴', '', ['Galmuri', 'Lee Minseo', 'https://github.com/quiple/galmuri', ['SIL OFL 1.1', 'https://openfontlicense.org']]],
  ['음악', 'ACE-Step 1.5 로 만들었다', ['ACE-Step 1.5', 'ACE-Step', 'https://github.com/ace-step/ACE-Step-1.5', ['MIT', 'https://opensource.org/license/mit']]],
  ['3D 그리기', '', ['three.js', 'three.js authors', 'https://threejs.org', ['MIT', 'https://opensource.org/license/mit']]]];
const a = (t, u) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`, safe = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;'), flat = t => safe(t).replace(/([^\n])\n(?=[^\n])/g, '$1 ');
export const credits = () => `<h3>낭인: 끝없는 죽음</h3><p>${OWNER}. All rights reserved.<br>허락 없이 복사하거나 고치거나 다시 배포할 수 없다.</p>${CREDITS.map(([t, n, ...L]) => `<h4>${t}</h4>${n ? `<p>${n}</p>` : ''}${L.map(([k, by, u, l]) => `<div>${a(k, u)}<span>${by} · ${a(l[0], l[1])}</span></div>`).join('')}`).join('')}<h4>라이선스 전문</h4><details><summary>three.js · MIT</summary><pre>${flat(MIT)}</pre></details><details><summary>Galmuri · SIL OFL 1.1</summary><pre>${flat(OFL)}</pre></details>`;
