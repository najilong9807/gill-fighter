// 싱글 저장하고 나가기 → 이어하기 시험: node hold_t.js
const {open}=require('./lib.js');const fs=require('fs');const OUT=__dirname+'/hold';fs.mkdirSync(OUT,{recursive:true});const LG=process.argv[2]||'ko';
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang=LG;
const {b,p,errs}=await open({w:390,h:844,dpr:2,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
const sv=()=>p.evaluate(()=>{var s=JSON.parse(localStorage.getItem('fishproto.save2'));return {pearls:s.pearls,hold:!!s.sHold,cm:s.sHold&&s.sHold.p&&s.sHold.p.cm}});
const en0=await p.evaluate(()=>JSON.parse(localStorage.getItem('fishproto.save2')).en);
await p.evaluate(()=>{document.getElementById('modePick').hidden=false;document.getElementById('mpRec').click()});await p.waitForTimeout(9000);
await p.evaluate(()=>document.getElementById('pauseBtn').click());await p.waitForTimeout(600);await p.screenshot({path:OUT+'/pause.png'});
console.log('holdBtn visible',await p.evaluate(()=>!document.getElementById('holdBtn').hidden));
await p.evaluate(()=>document.getElementById('holdBtn').click());await p.waitForTimeout(1200);console.log('after hold',JSON.stringify(await sv()),await p.evaluate(()=>!!localStorage.getItem('gf.run')||Object.keys(localStorage).filter(k=>/run/i.test(k)).join()));
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{if(o.id!=='modePick')o.hidden=true});document.getElementById('modePick').hidden=false});await p.waitForTimeout(400);await p.screenshot({path:OUT+'/pick.png'});
await p.evaluate(()=>document.getElementById('mpRec').click());await p.waitForTimeout(500);await p.screenshot({path:OUT+'/sheet.png'});
await p.evaluate(()=>document.getElementById('hdGo').click());await p.waitForTimeout(1500);await p.screenshot({path:OUT+'/resumed.png'});
console.log('resumed state',await p.evaluate(()=>document.getElementById('hud')&&!document.getElementById('hud').hidden),JSON.stringify(await sv()));
// 다시 저장 → 새로 시작
await p.evaluate(()=>document.getElementById('pauseBtn').click());await p.waitForTimeout(500);await p.evaluate(()=>document.getElementById('holdBtn').click());await p.waitForTimeout(800);
const before=await sv();await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('modePick').hidden=false;document.getElementById('mpRec').click()});await p.waitForTimeout(400);
await p.evaluate(()=>document.getElementById('hdNew').click());await p.waitForTimeout(1500);console.log('new: before',JSON.stringify(before),'after',JSON.stringify(await sv()),'hud',await p.evaluate(()=>!document.getElementById('hud').hidden));
console.log('errs',errs.slice(0,5));await b.close()})();
