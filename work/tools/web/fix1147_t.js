// 1.1.47 시험: ① 수족관 → 마을 넘어갈 때 본게임 그림 비움 · 0.7초 늦게 붙임 · rs=1 (홈에서 올 때는 그대로)
//               ② 자동 화질 2단계(가벼운 모드 · 1단계에서도 계속 느리면 1배) · 끊김 기록 cd
//               ③ 첫 판 가볍게(FGLITE) 동안 고화질 그림 바꿔 끼우기 멈춤 — node fix1147_t.js
const {open}=require('/home/claude/gill-fighter/work/tools/web/lib.js');const fs=require('fs');
const seed=JSON.parse(fs.readFileSync('/home/claude/gill-fighter/work/tools/web/seed.json','utf8'));seed.lang='ko';
let bad=0;const ok=(n,c,x)=>{console.log((c?'PASS':'FAIL').padEnd(5),n,x===undefined?'':JSON.stringify(x));if(!c)bad++};
async function boot(extra){const o=await open({w:375,h:812,dpr:3,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(Object.assign({},seed,extra||{})))});sessionStorage.s=1}`});
  await o.p.goto('http://app.local/index.html');await o.p.waitForTimeout(4000);return o}
const R=(p,src)=>p.evaluate(s=>window.__crown.run(s),src);
(async()=>{
 // ① 수족관에서 마을
 {const {b,p,errs}=await boot();
  const r=await p.evaluate(async()=>{window.__fgAt=Date.now()-60000;document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});
    document.getElementById('tab-tank').click();await new Promise(r=>setTimeout(r,2500));
    const live0=window.__crown.run("var n=0;for(var k in SPRITES)if(SPRITES[k]&&SPRITES[k]._live)n++;n");
    document.getElementById('tab-city').click();const at0=!!document.querySelector('#cityOv iframe');
    const live1=window.__crown.run("var n=0;for(var k in SPRITES)if(SPRITES[k]&&SPRITES[k]._live)n++;n");
    await new Promise(r=>setTimeout(r,400));const at400=!!document.querySelector('#cityOv iframe');
    await new Promise(r=>setTimeout(r,800));const f=document.querySelector('#cityOv iframe');
    return {live0,live1,at0,at400,at1200:!!f,src:f&&f.src.split('?')[1]}});
  ok('수족관→마을: 그림 조각 비움',r.live1===0&&r.live0>0,[r.live0,r.live1]);
  ok('수족관→마을: 바로 안 붙음(0 · 0.4초)',!r.at0&&!r.at400);ok('수족관→마을: 1.2초엔 붙음',r.at1200);ok('수족관→마을: rs=1',/rs=1/.test(r.src||''));
  // 같은 사람이 곧바로 다시: 닫고 수족관 → 마을
  const r2=await p.evaluate(async()=>{document.getElementById('tab-tank').click();await new Promise(r=>setTimeout(r,1500));document.getElementById('tab-city').click();await new Promise(r=>setTimeout(r,1500));return {on:!!document.querySelector('#cityOv iframe')}});
  ok('두 번째 수족관→마을',r2.on);ok('오류 0',errs.length===0,errs.slice(0,3));await b.close()}
 // 홈에서 마을: 예전처럼 바로
 {const {b,p,errs}=await boot();
  const r=await p.evaluate(async()=>{window.__fgAt=Date.now()-60000;document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('tab-city').click();const f=document.querySelector('#cityOv iframe');return {at0:!!f,src:f&&f.src.split('?')[1]}});
  ok('홈→마을: 바로 붙음 · rs 없음',r.at0&&!/rs=1/.test(r.src||''),r);ok('오류 0',errs.length===0,errs.slice(0,3));await b.close()}
 // ② 자동 화질 2단계
 {const {b,p,errs}=await boot({lite:true,runs:20});
  const r=await R(p,`(function(){var o={};aqReset();o.d0=dpr;AQ.n=300;AQ.ema=40;AQ.slow2=3.2;AQ.lv=0;
     /* aqLoop 한 장면 흉내 대신 조건 그대로 */ if(AQ.lv===1||(AQ.lv===0&&save.lite)){if(AQ.slow2>3&&AQ.n>240)aqSet(2)}
     o.lv=AQ.lv;o.d2=dpr;resize();o.dr=dpr;aqSet(0);o.d3=dpr;return JSON.stringify(o)})()`);
  const o=JSON.parse(r);ok('2단계 → 1배',o.lv===2&&o.d2===1&&o.dr===1,o);ok('끝나면 가벼운 모드 1.5배로',o.d3===1.5,o);
  // 실제 장면 고리로: state=play 에서 느린 프레임 흉내
  const r3=await R(p,`(function(){aqReset();state='play';AQ.lv=0;AQ.n=300;AQ.ema=60;AQ.slow2=0;var t0=performance.now(),busy=setInterval(function(){var e=performance.now()+45;while(performance.now()<e){}},0);window.__b=busy;return 1})()`);
  await p.waitForTimeout(6000);const r4=await R(p,`(function(){clearInterval(window.__b);var v=AQ.lv+'/'+dpr;state='home';aqReport&&(AQ.on=false);aqSet(0);return v})()`);
  ok('느린 장면 고리로 2단계 도달',r4==='2/1',r4);
  const src=fs.readFileSync('/home/claude/gill-fighter/work/index.html','utf8');ok('끊김 기록에 cd',/cd:Math\.round\(dpr\*100\)\/100/.test(src));
  ok('오류 0',errs.length===0,errs.slice(0,3));await b.close()}
 // ③ FGLITE
 {const {b,p,errs}=await boot({runs:0});const r=await R(p,`typeof FGLITE==='function'?String(FGLITE()):'none'`);ok('새 설치 첫 60초 FGLITE',r==='true',r);ok('오류 0',errs.length===0,errs.slice(0,3));await b.close()}
 console.log(bad?'SOME FAIL':'ALL PASS');process.exit(bad?1:0)})();
