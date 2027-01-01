// node tools/one.mjs [나올 파일]  → 그림, 글꼴, 소리까지 모두 넣은 html 하나. 받아서 바로 열면 된다
import fs from 'fs'; import path from 'path'; const r = path.resolve(import.meta.dirname, '..'), out = path.resolve(process.argv[2] || r + '/out/nangin.html');
const TYPE = { png: 'image/png', mp3: 'audio/mpeg', woff2: 'font/woff2' }, uri = f => `data:${TYPE[f.split('.').pop()]};base64,${fs.readFileSync(path.join(r, f)).toString('base64')}`;
const files = {}; for (const d of ['foes', 'audio']) for (const f of fs.readdirSync(path.join(r, d))) if (/\.(png|mp3)$/.test(f)) files[`${d}/${f}`] = uri(`${d}/${f}`);
const js = fs.readFileSync(r + '/nangin.js', 'utf8').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const html = fs.readFileSync(r + '/index.html', 'utf8').replace(/url\(((?:fonts|img)\/[^)]+)\)/g, (_, f) => `url(${uri(f)})`).replace('<link rel="manifest" href="manifest.webmanifest">', '').replace(/href="(img\/icon\/[^"]+)"/g, (_, f) => `href="${uri(f)}"`).replace('</title>', () => '</title><meta name="claude:search" content="낭인: 끝없는 죽음. 휴대폰 세로 화면으로 하는 도트 그림 뱀서류 액션 게임. 마을에서 무기와 스킬을 강화하고 문을 나서 몰려오는 적을 벤다.">').replace('<script src="nangin.js"></script>', () => `<script>window.NANGIN_FILES=${JSON.stringify(files)}</script>\n<script>${js}</script>`);
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, html); console.log(out, (html.length / 1e6).toFixed(1), 'MB');
