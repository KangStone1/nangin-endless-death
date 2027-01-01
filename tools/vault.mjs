// node tools/vault.mjs [폴더]  → 창고의 봉인, 레벨업 빛, 새 유물, 허수아비를 본다
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import http from 'http'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
const out=path.resolve(process.argv[2]||'out'), root=path.resolve(import.meta.dirname,'..'); fs.mkdirSync(out,{recursive:true}); const MIME={html:'text/html',js:'text/javascript',png:'image/png',woff2:'font/woff2',mp3:'audio/mpeg'};
const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split(/[?#]/)[0].replace(/\/$/,'/index.html')); if(!fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200,{'content-type':MIME[f.split('.').pop()]||''}); fs.createReadStream(f).pipe(r);}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}), p=await b.newPage({viewport:{width:390,height:800},hasTouch:true,deviceScaleFactor:1}); let bad=0; const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'ok  ':'틀림',n,x);}; p.on('pageerror',e=>{bad++;console.log('오류',e.message,e.stack?.split('\n')[1])});
await p.addInitScript(()=>{window.requestAnimationFrame=()=>0; localStorage.endless_save=JSON.stringify({coin:9000,seen:1,arms:['katana','hwando','long','hatchet','spear','staff','flail','dagger','tachi','blood']});});
await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForFunction(()=>window.nangin); await p.waitForTimeout(900); await p.click('#go');
const snap=n=>p.screenshot({path:`${out}/${n}.png`}), wait=s=>p.evaluate(s=>{for(let i=0;i<s*120;i++)nangin.V.step(1/120);nangin.V.render();},s);
await p.evaluate(()=>nangin.home(-5.6,-1)); await wait(.3); await snap('1마을'); ok('창고지기가 가깝다',await p.evaluate(()=>nangin.V.T.near?.id)==='store');
await p.dispatchEvent('#a','pointerdown',{pointerId:5}); await wait(1); await p.waitForSelector('#store',{state:'visible'}); await p.waitForTimeout(800); await snap('2창고');
for(const i of [1,4,6,7]) await p.click(`#storeL .cell:nth-child(${i})`); await p.waitForTimeout(700); await snap('3봉인'); ok('세 칸까지만',await p.evaluate(()=>nangin.save.seal.length)===3);
ok('창고에는 무기만',await p.isHidden('#storeTabs')&&await p.isHidden('#shard5')); await p.evaluate(()=>{const q=nangin; q.save.rel=q.D.RELIC.map(r=>r.id);}); await p.click('#storeB'); await p.click('#storeL .cell:nth-child(5)'); ok('칸을 늘려 더 묶는다',await p.evaluate(()=>nangin.save.seal.length===4&&nangin.save.coin===8900));
await p.evaluate(()=>{nangin.save.seal.push('spear','r.orbit');}); await p.click('#store .back');
ok('봉인한 것은 안 나온다',await p.evaluate(()=>{const q=nangin; q.begin(0); q.G.inv=1e9; const s=q.save.seal; for(let i=0;i<3000;i++){const w=q.D.make(i%8,q.G.up); if(s.includes(w.id)) return false; if(i<800&&q.offers().some(r=>s.includes('r.'+r.id))) return false;} return true;}));
// 레벨업 빛
await p.evaluate(()=>{const q=nangin;q.G.xp=1e3;}); for(const [n,t] of [['5빛1',.05],['5빛2',.25],['5빛3',.35],['5빛4',.25]]){await p.evaluate(t=>{const q=nangin;q.G.xp=q.G.lv>1?q.G.xp:q.D.needXp(1); if(!q.G.pend&&!q.G.rise){q.G.pend=1;} for(let i=0;i<t*120&&q.mode==='play';i++)q.step(1/120); q.render();q.hud();},t); await snap(n);}
const t=await p.evaluate(()=>{let n=0;while(nangin.mode==='play'&&n<300){nangin.step(1/120);n++;}return [nangin.mode,n/120];}); ok('빛이 사라질 때쯤 유물 창',t[0]==='level'&&t[1]<.5,t[1].toFixed(2)); await snap('6고르기');
// 새 유물
const rel=await p.evaluate(()=>{const q=nangin,G=q.G,o={}; q.begin(0); G.spawn=1e9;G.foes.length=0; const hurt=q.test.hurt; G.relic={gourd:1}; G.inv=0; G.hp=1; hurt(50); o.gourd=G.hp>40&&!G.over; G.inv=0; G.hp=1; hurt(50); o.once=G.hp<=0;
 q.begin(0); G.spawn=1e9; G.foes.length=0; G.relic={bell:1}; G.inv=0; G.t=1; const a=G.hp; hurt(9); o.bell=G.hp===a; G.inv=0; hurt(9); o.bell2=G.hp<a;
 G.relic={mask:2}; G.hp=10; const m=q.might(); G.relic={}; o.mask=Math.abs(m/q.might()-1.4)<.01; return o;}); for(const k in rel) ok('유물 '+k,rel[k]);
// 허수아비
await p.evaluate(()=>nangin.home(8.5,2.3)); await wait(.3); await snap('7허수아비'); ok('허수아비가 가깝다',await p.evaluate(()=>nangin.V.T.near?.id)==='dummy'); const before=await p.evaluate(()=>JSON.stringify(nangin.save));
await p.dispatchEvent('#a','pointerdown',{pointerId:5}); await wait(1); await p.waitForSelector('#dummy',{state:'visible'}); await p.waitForTimeout(700); await p.click('#dumG button:nth-child(5)'); await snap('8고르기'); await p.click('#dumGo'); await p.waitForTimeout(350);
const hitFor=(s,mix)=>p.evaluate(([s,mix])=>{const q=nangin;q.inp.z=-.5;for(let i=0;i<s*120;i++){if(i>30)q.inp.z=0;if(i%18===0)q.press(mix&&(i/18)%3===2?'B':'A');q.step(1/120);if(q.mode!=='play')return q.mode;}q.render();q.hud();return q.force();},[s,mix]);
const f1=await hitFor(1.2); await snap('9치기'); const f2=await hitFor(6,1); await snap('9전투력'); ok('전투력을 잰다',f2[0]>5&&f2[1]>0,f1+' '+f2); ok('허수아비는 그대로다',await p.evaluate(()=>nangin.G.foes.length===1&&!nangin.G.foes[0].dead&&Math.abs(nangin.G.foes[0].x-8.5)<.01),await p.evaluate(()=>nangin.G.foes.length+' '+nangin.G.foes[0]?.x));
await p.dispatchEvent('#stop','click'); ok('그만두면 마을',await p.evaluate(()=>nangin.mode==='town')); await wait(.3); await snap('10돌아옴'); const after=await p.evaluate(()=>JSON.stringify(nangin.save)); ok('기록은 그대로다',before===after,before===after?'':after.slice(0,900));
await p.dispatchEvent('#a','pointerdown',{pointerId:5}); await wait(1); await p.waitForTimeout(500); ok('최고를 남긴다',/최고/.test(await p.textContent('#dumB')),await p.textContent('#dumB')); await p.click('#dummy .back');
await p.evaluate(()=>{nangin.save.forge.atk=0;}); ok('창고지기 의뢰',await p.evaluate(()=>{nangin.home(-5.6,-1);return 1;})===1); await wait(.3); await p.dispatchEvent('#b','pointerdown',{pointerId:5}); await wait(1); await p.waitForTimeout(600); await snap('11의뢰');
await b.close(); srv.close(); console.log(bad?`${bad} 군데 틀림`:'모두 맞음'); process.exit(bad?1:0);
