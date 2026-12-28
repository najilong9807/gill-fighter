// 1.1.46 마을 낮은 화질 시작(rs=1) 범위 시험: 돌아온 지 1 · 5.5 · 8 · 20초, iOS 16 · 18 — node city_rs46_t.js
const {open}=require('/home/claude/gill-fighter/work/tools/web/lib.js');const fs=require('fs');
const seed=JSON.parse(fs.readFileSync('/home/claude/gill-fighter/work/tools/web/seed.json','utf8'));seed.lang='ko';
async function run(name,ago,ua){const {b,p,errs}=await open({w:375,h:812,dpr:3,init:`window.__GF_TEST=1;${ua?`Object.defineProperty(navigator,'userAgent',{get:()=>${JSON.stringify(ua)}});`:''}if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
 await p.goto('http://app.local/index.html');await p.waitForTimeout(4000);
 const r=await p.evaluate(async ago=>{window.__fgAt=Date.now()-ago;document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('tab-city').click();
   const at0=!!document.querySelector('#cityOv iframe');await new Promise(r=>setTimeout(r,3500));const f=document.querySelector('#cityOv iframe');return {attachedNow:at0,src:f&&f.src.split('?')[1]}},ago);
 console.log(name.padEnd(22),'바로 붙음',r.attachedNow,'rs=1',/rs=1/.test(r.src||''),'오류',errs.length);await b.close()}
(async()=>{await run('돌아온 지 1초',1000);await run('돌아온 지 5.5초',5500);await run('돌아온 지 8초',8000);await run('돌아온 지 20초',20000);
 await run('iOS16 아이폰 · 20초',20000,'Mozilla/5.0 (iPhone; CPU iPhone OS 16_7_16 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148');
 await run('iOS18 아이폰 · 20초',20000,'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148')})();
