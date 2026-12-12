// 1.1.43 되돌리기: 짓기/올리기 뒤 보석으로 바로 완료 → ↶ 하면 진주 · 재료 · 보석 모두 돌아오는지
const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang='ko';seed.pearls=87000;seed.gems=900;
const city=fs.readFileSync(__dirname+'/bigtown.json','utf8');
const {b,p,errs}=await open({w:393,h:852,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
await p.click('#tab-city');await p.waitForTimeout(3500);
const f=p.frames().find(x=>x.url().includes('city.html'));const ev=s=>f.evaluate(src=>window.__cv(src),s);
await ev(`(function(){var x=document.getElementById('proSkip');if(x)x.click();try{closePanel()}catch(e){}})()`);
const ST=`({p:WAL.get('pearl'),g:WAL.get('gem'),st:Math.round(G.res.stone||0),br:Math.round(G.res.brick||0),n:G.b.length})`;
let fail=0;
for(const kind of ['upgrade','build']){
 const a=await ev(ST);
 const r=await ev(kind==='upgrade'?`(function(){var b=G.b.filter(function(b){return !b.job&&B[b.k]&&b.k!=='hall'&&!isZ(b.k)&&!canStart(b.k,b.lv+1).length&&D.time(b.k,b.lv+1)>600})[0];if(!b)return 'none';pushUndo(B[b.k].n+' 업그레이드');setTimeout(endAct,0);startJob(b,b.lv+1);window.__rb=b;return b.k+' lv'+b.lv})()`
   :`(function(){var ks=Object.keys(B).filter(function(k){return !isZ(k)&&k!=='hall'&&!bOf(k)&&!canStart(k,1).length});quickBuild(ks[0]);window.__rb=G.b[G.b.length-1];return ks[0]})()`);
 await p.waitForTimeout(200);const m1=await ev(ST);
 const g=await ev(`(function(){var b=window.__rb;var left=(b.job.end-NOW())/1000;var g=D.rushGems(left);rush(b);return g})()`);await p.waitForTimeout(300);
 const ask=await ev(`(function(){var o=document.getElementById('askOv');if(o&&!o.hidden){var bt=o.querySelector('button.ok,#askYes,button');var bs=o.querySelectorAll('button');for(var i=0;i<bs.length;i++){if(/끝|네|확인|OK|좋아/.test(bs[i].textContent)){bs[i].click();return 'clicked '+bs[i].textContent}}return 'no yes btn '+o.innerText.slice(0,60)}return 'no dialog'})()`);
 await p.waitForTimeout(400);const m2=await ev(ST);const jobDone=await ev(`!window.__rb.job||window.__rb.job.end<=NOW()`);
 await ev('doUndo()');await p.waitForTimeout(400);const z=await ev(ST);
 const ok=Math.abs(z.p-a.p)<=60&&z.g===a.g&&Math.abs(z.st-a.st)<=1&&Math.abs(z.br-a.br)<=1&&z.n===a.n;if(!ok)fail++;
 console.log(kind,r,'보석',g,ask,'완료',jobDone,'\n 전',JSON.stringify(a),'\n 짓기 뒤',JSON.stringify(m1),'\n 바로완료 뒤',JSON.stringify(m2),'\n 되돌림',JSON.stringify(z),ok?'OK':'안 맞음');}
console.log(fail?'FAIL '+fail:'ALL PASS','errs',errs.slice(0,3));await b.close()})();
