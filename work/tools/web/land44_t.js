// 1.1.44: 퍼즐 가로 화면에서 떨어뜨리기 · 랭킹 화면에서 '마을이 열렸어요!' 말풍선이 숨는지
const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.runs=3;delete seed.cityIn;
let {b,p,errs}=await open({w:852,h:393,init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});window.__pz.start('c')});await p.waitForTimeout(1200);
await p.evaluate(()=>document.querySelectorAll('.pzEnd,.pzTip').forEach(e=>e.remove()));
const L=await p.evaluate(()=>window.__pz.L());let out=0;
for(let i=0;i<14;i++){await p.evaluate(x=>window.__pz.drop(x),L.ax+L.aw*(0.15+0.7*((i*37)%10)/10));await p.waitForTimeout(700)}
const st=await p.evaluate(()=>{const s=window.__pz.st&&window.__pz.st();return s?JSON.stringify(s).slice(0,200):''});
console.log('land aw',Math.round(L.aw),'state',st,'errs',errs.length);await b.close();
({b,p,errs}=await open({w:390,h:844,init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(3500);await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});await p.waitForTimeout(1500);
const tip=()=>p.evaluate(()=>{const t=document.getElementById('cityTip');return t?(!t.hidden&&t.offsetParent!==null):null});
const h1=await tip();await p.click('#recBtn');await p.waitForTimeout(1200);const r1=await tip();await p.click('#tab-home').catch(()=>{});await p.waitForTimeout(1500);const h2=await tip();
console.log('tip home',h1,'rec',r1,'home again',h2,'errs',errs.length,(h1&&r1===false&&h2)?'PASS':'CHECK');await b.close()})();
