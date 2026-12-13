// 1.1.43 전체 화면 훑기(390x844@3): 홈 · 판 · 결과 · 수족관 · 도감 · 상점 · 마을 · 퍼즐 — 선명도 · 조잡한 곳 찾기용 사진
const {open}=require('./lib.js');const fs=require('fs');
const OUT=process.argv[2]||'/tmp/claude-0/-home-claude-gill-fighter/53cf278a-3f2c-5999-bef0-05fb97ed7256/scratchpad/tour';fs.mkdirSync(OUT,{recursive:true});
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.runs=Math.max(seed.runs||0,20);
const {b,p,errs}=await open({w:390,h:844,dpr:3,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
const hide=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{if(!/^(rec|menu|sea|setp)$/.test(o.id))o.hidden=true});document.body.classList.remove('ovOpen')});
const shot=async n=>{await p.screenshot({path:OUT+'/'+n+'.png'});console.log('shot',n)};
await p.goto('http://app.local/index.html');await p.waitForTimeout(4000);await hide();await p.waitForTimeout(1500);await hide();await shot('01_home');
await p.click('#playBtn');await p.waitForTimeout(1200);await p.getByText('기록 도전').first().click().catch(()=>{});await p.waitForTimeout(4500);
await p.mouse.move(200,420);await p.mouse.down();await p.mouse.move(250,400,{steps:12});await p.waitForTimeout(2500);await shot('02_play');await p.mouse.up();
await p.evaluate(()=>{try{window.__sea42&&0}catch(e){}});
for(const [t,n] of [['#tab-tank','03_tank'],['#tab-dex','04_dex'],['#tab-sea','05_shop'],['#setBtn','08_set']]){await hide();await p.evaluate(id=>{const e=document.querySelector(id);e&&e.click()},t);await p.waitForTimeout(2500);await shot(n)}
await hide();await p.click('#tab-home').catch(()=>{});await p.waitForTimeout(1500);await p.click('#recBtn').catch(()=>{});await p.waitForTimeout(2000);await shot('06_rec');
await hide();await p.evaluate(()=>{const e=document.getElementById('tab-home');e&&e.click()});await p.waitForTimeout(1200);await hide();await p.evaluate(()=>document.getElementById('playBtn').click());await p.waitForTimeout(1500);await shot('09_modepick');await hide();await p.evaluate(()=>{const e=document.getElementById('tab-city');e&&e.click()});await p.waitForTimeout(9000);await shot('07_city');
console.log('errs',errs.slice(0,5));await b.close()})();
