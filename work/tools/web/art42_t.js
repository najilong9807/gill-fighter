// 1.1.42 그림체 시험: node art42_t.js <출력폴더> [마을.json] '[["이름","마을 안에서 돌릴 JS"],...]' — 큰 마을을 393x852 로 열고 단계마다 사진(공사 비계 · 산타 썰매 · 보물 방울 확인용)
const {open}=require('./lib.js');const fs=require('fs');const OUT=process.argv[2];const W=__dirname+'/';
(async()=>{const seed=JSON.parse(fs.readFileSync(W+'seed.json','utf8'));seed.lang='ko';const city=fs.readFileSync(W+(process.argv[3]||'bigtown.json'),'utf8');
const {b,p}=await open({w:393,h:852,dpr:2,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});sessionStorage.s=1}`});
const perr=[];p.on('pageerror',e=>perr.push(e.message));
await p.goto('http://app.local/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('tab-city').click()});
let f;for(let i=0;i<60&&!f;i++){f=p.frames().find(x=>x.url().includes('city.html'));await p.waitForTimeout(100)}
await f.waitForFunction(()=>window.__cv,null,{timeout:30000});const ev=s=>f.evaluate(src=>window.__cv(src),s);
await p.waitForTimeout(6000);
await ev(`(function(){document.querySelectorAll('.ov,.modal,#pro,.sheet,#panel').forEach(function(e){e.style.display='none'});return 1})()`);
const shots=JSON.parse(process.argv[4]||'[]');
for(const [name,js] of shots){await ev(js);await p.waitForTimeout(2500);await p.screenshot({path:`${OUT}/${name}.png`})}
console.log('errs',JSON.stringify(perr.slice(0,3)));await b.close()})();
