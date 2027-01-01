// node tools/bake.mjs [이름,이름]  → 적과 보스를 foes/*.png 와 foes/sheets.js 로 굽는다 (Playwright 필요)
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const only = (process.argv[2] || '').split(',').filter(Boolean), root = path.resolve(import.meta.dirname, '..');
import { build } from 'esbuild'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
const js = (await build({ entryPoints: [root + '/tools/bake-page.js'], bundle: true, write: false, format: 'iife', alias: { SRC: root + '/kit' }, plugins: [{ name: 'mute', setup(b) { b.onResolve({ filter: /\.mp3$/ }, () => ({ path: 'x', namespace: 'mute' })); b.onLoad({ filter: /.*/, namespace: 'mute' }, () => ({ contents: 'export default ""' })); } }] })).outputFiles[0].text;
const P = .04;
// 적: [몸(kin 번호), 땅 빛깔, 몸집, 공격 몸짓]
const FOE = { mangja: [0, 0, 'foe', 'claw'], runner: [0, 1, 'run', 'claw'], spear: [1, 1, 'foe', 'lunge'], water: [3, 3, 'foe', 'shoot'], fox: [2, 2, 'foe', 'pounce'], bone: [4, 4, 'foe', 'claw'], straw: [5, 5, 'big', 'claw'], fire: [10, 10, 'foe', 'shoot'], tengu: [11, 11, 'foe', 'leap'], reaper: [12, 12, 'foe', 'warp'], ogre: [0, 9, 'big', 'smash'], frost: [7, 7, 'foe', 'claw'] };
const BOSS = { iron: ['iron', [['sweep', .2, 1.9, 9], ['slam', .2, 1.9, 8]], .045, 136], tiger: [2, [['maul', .4, 1.3, 8], ['slam', .2, 1.9, 8]], .043, 136], raksha: ['raksha', [['sweep', .2, 1.9, 9], ['rain', .2, 1.9, 8]], .045, 136], yama: [9, [['sickles', .4, 1.7, 8], ['souls', .1, 2.1, 7]], .043, 152] };
const jobs = [...Object.entries(FOE).map(([n, a]) => [n, p => p.evaluate(a => window.foe(...a), [...a, P])]), ...Object.entries(BOSS).map(([n, a]) => [n, p => p.evaluate(a => window.boss(...a), a)])].filter(j => !only.length || only.includes(j[0]));
const f = root + '/foes/sheets.js', meta = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8').replace(/^[^{]*/, '').replace(/;\s*$/, '')) : {};
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await Promise.all([0, 1, 2, 3].map(async () => { const p = await b.newPage(); p.setDefaultTimeout(0); p.on('pageerror', e => console.log('ERR', e.stack.slice(0, 500))); await p.setContent('<canvas></canvas>'); await p.addScriptTag({ content: js }); let j; while ((j = jobs.shift())) { try { const r = await j[1](p); fs.writeFileSync(`${root}/foes/${j[0]}.png`, Buffer.from(r.url.split(',')[1], 'base64')); meta[j[0]] = r.meta; console.log(j[0], r.meta.w, r.meta.h); } catch (e) { console.log(j[0], e.message.slice(0, 500)); } } }));
await b.close(); fs.writeFileSync(f, '// tools/bake.mjs 가 만든다\nexport const SHEETS = ' + JSON.stringify(meta) + ';\n');
