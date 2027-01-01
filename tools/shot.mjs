// node tools/shot.mjs <나올 폴더>  → 낭인의 동작을 실제 화면에서 눌러 가며 찍고, 상태가 맞게 바뀌는지 본다
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
const out = path.resolve(process.argv[2] || 'out'), root = path.resolve(import.meta.dirname, '..'); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 390, height: 760 } }); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERR', e.message); });
await p.goto('file://' + root + '/index.html#still'); await p.waitForFunction(() => window.nangin);
const run = (n, name, want) => p.evaluate(([n]) => { for (let i = 0; i < n; i++) nangin.step(1 / 120); nangin.draw(); const h = nangin.N.pose.p[1]; return { st: nangin.st, x: +h.x.toFixed(2), z: +h.z.toFixed(2) }; }, [n]).then(async r => { await p.screenshot({ path: `${out}/${name}.png` }); const ok = r.st === want; if (!ok) bad++; console.log(ok ? 'ok ' : 'BAD', name, JSON.stringify(r)); return r; });
await run(60, '1서기', 'idle'); await p.keyboard.down('d'); await run(70, '2달리기', 'run');
await p.keyboard.press('j'); await run(16, '3달리며베기', 'cut'); await run(12, '4달리며베기', 'cut'); await run(40, '5다시달리기', 'run');
await p.keyboard.press('Space'); await run(20, '6구르기', 'roll'); await p.keyboard.up('d'); await run(90, '7서기', 'idle');
await p.keyboard.press('j'); await run(18, '8베기', 'cut'); await p.mouse.move(150, 500); await p.mouse.down(); await p.mouse.move(150, 440); await run(120, '9끌어서위로', 'run'); await p.mouse.up(); await run(40, '10멈춤', 'idle');
await b.close(); console.log(bad ? `${bad} 군데 틀림` : '모두 맞음'); process.exit(bad ? 1 : 0);
