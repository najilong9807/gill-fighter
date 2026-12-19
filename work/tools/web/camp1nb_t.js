// 1.1.46 탐험 1층 초보 보호 시험: node camp1nb_t.js <html> [판 수] — 새 사람(1판 · 별 0)이 1층을 아무 조작 없이 했을 때 먹히기까지 판 시간 · 큰 물고기 비율 · 무적
const {open}=require('./lib.js');const fs=require('fs');const FILE=process.argv[2]||'index.html',N=+process.argv[3]||3;
(async()=>{const out=[];for(let k=0;k<N;k++){const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang='ko';seed.newsSeen='9.9.9';seed.runs=1;seed.firstAt=Date.now()-3600e3;seed.camp={s:{},ch:0};seed.nfOpen=1;
const {b,p,errs}=await open({w:393,h:852,dpr:1,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/'+FILE);await p.waitForTimeout(3000);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
const R=s=>p.evaluate(s=>window.__crown.run(s),s);
await R(`campFloor(1);CAMP.cur=campFloor(1);typeof campGo==='function'?'campGo':'no'`).then(x=>k||console.log('start fn',x));
await p.click('#playBtn').catch(()=>{});await p.waitForTimeout(1200);
const go=await p.evaluateHandle(()=>Array.from(document.querySelectorAll('button')).find(e=>e.offsetParent&&/^\s*출발\s*$/.test(e.textContent)));if(go.asElement())await go.asElement().click();else console.log('no 출발');
let last=null,big=[],inv10=null;for(let i=0;i<240;i++){await p.waitForTimeout(500);const s=await R(`state+'|'+(P.time||0).toFixed(1)+'|'+(P.camp?P.camp.n:'-')+'|'+fish.filter(function(f){return f.s>=P.s*1.1}).length+'|'+fish.length+'|'+(invuln()?1:0)`);const [st,t,fl,bg,nf,iv]=s.split('|');
 if(st==='play'){big.push(+bg/Math.max(1,+nf));if(+t>3&&+t<8&&inv10===null)inv10=iv;if(+t>12&&+t<16&&inv10!=null&&inv10.length<3)inv10+='/'+iv}last=s;if(st!=='play'&&i>4)break}
out.push({end:last,bigShare:(big.reduce((a,x)=>a+x,0)/Math.max(1,big.length)).toFixed(3),inv_early_late:inv10,errs:errs.length});await b.close()}
console.log(FILE,JSON.stringify(out))})();
