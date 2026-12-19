// 1.1.44 다듬기: 상점 카드 이름 단어 줄바꿈 · 수족관 안내가 도감으로 가면 닫힘
const {open}=require('./lib.js');const fs=require('fs');const OUT='/tmp/claude-0/-home-claude-gill-fighter/53cf278a-3f2c-5999-bef0-05fb97ed7256/scratchpad/';
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));delete seed.tkHoldT;
const {b,p,errs}=await open({w:390,h:844,dpr:2,init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(3500);const hide=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{if(!/^(rec|menu|sea|setp)$/.test(o.id))o.hidden=true});document.body.classList.remove('ovOpen')});
await hide();await p.evaluate(()=>document.getElementById('tab-tank').click());let b1='';for(let i=0;i<40&&b1.indexOf('꾹')<0;i++){await p.waitForTimeout(250);b1=await p.evaluate(()=>{const e=document.getElementById('banner');return e&&!e.hidden?e.textContent:''})}
await p.evaluate(()=>document.getElementById('tab-dex').click());await p.waitForTimeout(400);
const b2=await p.evaluate(()=>{const e=document.getElementById('banner');return e&&!e.hidden?e.textContent:''});
console.log('tank banner:',b1.slice(0,40),'| after dex:',JSON.stringify(b2.slice(0,40)));
await hide();await p.evaluate(()=>document.getElementById('tab-sea').click());await p.waitForTimeout(1500);
const nm=await p.evaluate(()=>Array.from(document.querySelectorAll('#sea .good>b')).slice(0,8).map(b=>{const r=b.getBoundingClientRect();return b.textContent+'('+Math.round(r.height)+')'}));console.log(nm.join(' '));
const el=await p.$('#sea .good');if(el){const bb=await el.boundingBox();await p.screenshot({path:OUT+'shop44.png',clip:{x:0,y:bb.y-10,width:390,height:420}})}
console.log((b1.indexOf('꾹')>=0&&b2.indexOf('꾹')<0)?'TIP PASS':'TIP CHECK','errs',errs);await b.close()})();
