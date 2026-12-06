// 1.1.42 선명도 시험: node sharp_t.js <출력폴더> — 큰 마을을 375x812@3 으로 열고 dq 0~3 을 차례로 걸어 thin(주민 절반) · DPR · image-rendering · 그린 주민 수 · 오류를 보고, 단계마다 사진
const {open}=require('./lib.js');const fs=require('fs');const OUT=process.argv[2]||'.';
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang='ko';const city=fs.readFileSync(__dirname+'/bigtown.json','utf8');
const {b,p,errs}=await open({w:375,h:812,dpr:3,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});localStorage.setItem('gfcity.q','1');sessionStorage.s=1}`});
const perr=[];p.on('pageerror',e=>perr.push(e.message));
await p.goto('http://app.local/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('tab-city').click()});
let f;for(let i=0;i<60&&!f;i++){f=p.frames().find(x=>x.url().includes('city.html'));await p.waitForTimeout(100)}
await f.waitForFunction(()=>window.__cv,null,{timeout:30000});const ev=s=>f.evaluate(src=>window.__cv(src),s);
console.log('migrated from gfcity.q=1 ->',await ev('JSON.stringify(__cityQ())'));
await ev(`(function(){var o=drawWalker;window.__wn=0;drawWalker=function(){__wn++;return o.apply(this,arguments)};document.querySelectorAll('.ov,.modal,#pro').forEach(function(e){e.style.display='none'});cam.z=1.1;return 1})()`);
await p.waitForTimeout(8000);
for(const q of [0,1,2,3]){await ev(`(__cityQ(${q},true),__wn=0,1)`);await p.waitForTimeout(3000);
  const r=await ev(`JSON.stringify(Object.assign(__cityQ(),{walkCalls:__wn,skip:WALK.filter(function(w){return w._h!=null&&w._h<.5}).length,wrapped:/THIN/.test(String(drawWalker))||null,WALK:WALK.length,cvw:cv.width}))`);console.log('dq',q,r);
  await p.screenshot({path:`${OUT}/dq${q}.png`,clip:{x:60,y:250,width:220,height:220}})}
for(const q of [2,3]){await ev(`(__cityQ(${q},true),cv.style.imageRendering='',1)`);await p.waitForTimeout(1500);await p.screenshot({path:`${OUT}/old${q}.png`,clip:{x:60,y:250,width:220,height:220}})} /* 1.1.41 처럼 번지게 늘린 것 */
console.log('pageerrors',JSON.stringify(perr.slice(0,5)),'libErrs',JSON.stringify((errs||[]).slice(0,5)));await b.close()})();
