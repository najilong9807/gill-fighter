// 1.1.43 마을 끊김 재기(12/12): node prof_town_dq3.js [건물 수=40] [dq=3] — 375x812 · CPU 4배 느리게 12초 · 한 화면 시간(frameB) · 함수별 시간. 헤드리스라 숫자는 전후 비교용
// 375x812 · 건물 N개 · DQ 고정 · CPU 4배 느리게 → 한 화면 시간 + 함수별 시간
const {open}=require('/home/claude/gill-fighter/work/tools/web/lib.js');const fs=require('fs');
const N=+process.argv[2]||40,DQ=process.argv[3]||'3',OUT=process.argv[4]||'';
(async()=>{const W='/home/claude/gill-fighter/work/tools/web/';const seed=JSON.parse(fs.readFileSync(W+'seed.json','utf8'));seed.lang='ko';
const city=JSON.parse(fs.readFileSync(W+'bigtown.json','utf8'));city.b=city.b.slice(0,N);
const {b,c,p,errs}=await open({w:375,h:812,dpr:3,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(JSON.stringify(city))});localStorage.setItem('gfcity.q2','${DQ}');sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('tab-city').click()});
let f;for(let i=0;i<60&&!f;i++){f=p.frames().find(x=>x.url().includes('city.html'));await p.waitForTimeout(100)}
await f.waitForFunction(()=>window.__cv,null,{timeout:30000});const ev=s=>f.evaluate(src=>window.__cv(src),s);
await p.waitForTimeout(8000);
const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await ev(`(function(){var o=frameB;window.__h={n:0,big:0,max:0,ms:0};frameB=function(){var t=performance.now();var r=o.apply(this,arguments);var d=performance.now()-t;__h.n++;__h.ms+=d;if(d>50)__h.big++;if(d>__h.max)__h.max=d;return r};return 1})()`);
await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});await cdp.send('Profiler.start');
await p.waitForTimeout(12000);
const {profile}=await cdp.send('Profiler.stop');
console.log('N',N,'DQ',DQ,await ev(`JSON.stringify({frames:__h.n,avg:(__h.ms/__h.n).toFixed(1),over50:__h.big,max:__h.max.toFixed(0),q:window.__cityQ&&__cityQ()})`));
// self time per function
const byId={};profile.nodes.forEach(n=>byId[n.id]=n);const self={};const dt=profile.timeDeltas;const tot=dt.reduce((a,b)=>a+b,0);
profile.samples.forEach((s,i)=>{const n=byId[s];const k=(n.callFrame.functionName||'(anon)')+' '+(n.callFrame.url.split('/').pop())+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+(dt[i]||0)});
Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,25).forEach(([k,v])=>console.log((v/tot*100).toFixed(1)+'%',k));
if(OUT)fs.writeFileSync(OUT,JSON.stringify(profile));
console.log('errs',errs.length,errs.slice(0,3));await b.close()})();
