// 1.1.36 놀러 온 물고기 바라보는 쪽: 화면 돌려도 헤엄치는 쪽을 보는지 — node vis_dir.js
const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang='ko';const city=fs.readFileSync(__dirname+'/bigtown.json','utf8');
const {b,p,errs}=await open({w:390,h:844,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('tab-city').click()});
let f;for(let i=0;i<60&&!f;i++){f=p.frames().find(x=>x.url().includes('city.html'));await p.waitForTimeout(100)}
await f.waitForFunction(()=>window.__cv,null,{timeout:30000});const ev=s=>f.evaluate(src=>window.__cv(src),s);await p.waitForTimeout(2000);
for(const r of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
  const out=await ev(`(async function(){cam.r=${r};VIS=null;VIS_NEXT=0;var bad=0,ok=0,st={},t0=performance.now();var px=null;while(performance.now()-t0<9000){await new Promise(r=>setTimeout(r,120));if(!VIS){continue}var s=visScreen();if(px!=null&&Math.abs(s.g.x-px)>1.2){var d=s.g.x>px?1:-1;if(d===VIS.dir)ok++;else bad++;st[VIS.st]=(st[VIS.st]||0)+1}px=s.g.x}return JSON.stringify({r:${r.toFixed(2)},ok,bad,st})})()`);
  console.log(out)}
console.log('errs',errs.slice(0,3));await b.close()})();
