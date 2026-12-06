// 1.1.42 싱글 바다 분위기 · 희귀 생물 시험: node sea42_t.js <출력폴더> — 분위기 8가지를 차례로 걸고 판을 시작해 사진, 희귀 생물 근처 · 닿기 확인, JS 오류
const {open}=require('./lib.js');const fs=require('fs');const OUT=process.argv[2]||'.';
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.newsSeen='1.1.99';seed.lang='ko';
const {b,p,errs}=await open({w:393,h:852,dpr:2,init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
const perr=[];p.on('pageerror',e=>perr.push(e.message));
await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);
const hide=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
await hide();
const moods=process.argv[3]?process.argv[3].split(','):await p.evaluate(()=>__sea42.moods);
for(const m of moods){
  await p.evaluate(k=>{__sea42.start(k);window.__gh=setInterval(__sea42.ghost,500)},m);
  await hide();await p.waitForTimeout(1200);
  await p.screenshot({path:`${OUT}/m_${m}.png`});
  await p.evaluate(()=>{clearInterval(window.__gh);__sea42.end()});await p.waitForTimeout(300)}
// 희귀 생물: 근처에 두고 사진 → 닿게 해서 발견
await p.evaluate(()=>{__sea42.start('noon');window.__gh=setInterval(__sea42.ghost,500)});await hide();await p.waitForTimeout(500);
await p.evaluate(()=>__sea42.near());await p.waitForTimeout(700);await p.screenshot({path:`${OUT}/rare_near.png`});
console.log('rare',JSON.stringify(await p.evaluate(()=>__sea42.rare())));
await p.evaluate(()=>{var c=__sea42.s.cr,q=__sea42.P();c.bx=q.x+700;c.by=q.y});await p.waitForTimeout(500);await p.screenshot({path:`${OUT}/rare_arrow.png`});
await p.evaluate(()=>__sea42.touch());await p.waitForTimeout(600);await p.screenshot({path:`${OUT}/rare_found.png`});
console.log('found',JSON.stringify(await p.evaluate(()=>({r:__sea42.rare(),p:__sea42.P(),save:JSON.parse(localStorage.getItem('fishproto.save2')).rare}))));
console.log('pageerrors',JSON.stringify(perr.slice(0,5)),'errs',JSON.stringify((errs||[]).slice(0,5)));await b.close()})();
