// 1.1.43 번개 최대 5: 8개 가진 사람은 유지 → 쓰면 줄고 → 5 밑에서 5까지만 참, 가득 채우기 보석 5
const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.en={n:8,t:Date.now()-3600e3};seed.en10=1;seed.firstAt=Date.now()-5*864e5;seed.enPlus=0;
const {b,p,errs}=await open({init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(3500);
const r=await p.evaluate(()=>{const H=window.__en43,o={};o.max=H.E.max;o.price=H.E.refill.price;o.n0=H.EN().n;H.use();o.n1=H.EN().n;
 for(let i=0;i<4;i++)H.use();o.n5=H.EN().n;H.save().en.t=Date.now()-3*3600e3;o.regen=H.EN().n;
 H.save().en={n:0,t:Date.now()};H.save().gems=100;return o});
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
await p.click('#playBtn').catch(e=>console.log('play',e.message.slice(0,60)));await p.waitForTimeout(1200);await p.getByText('기록 도전').first().click().catch(e=>console.log('rec',e.message.slice(0,60)));await p.waitForTimeout(1200);
r.sheet=await p.evaluate(()=>{const t=document.body.innerText;return /최대 5개/.test(t)&&/보석 5개/.test(t)});
await p.screenshot({path:'/tmp/claude-0/-home-claude-gill-fighter/53cf278a-3f2c-5999-bef0-05fb97ed7256/scratchpad/en5.png'});
console.log(JSON.stringify(r),'errs',errs);const ok=r.max===5&&r.price===5&&r.n0===8&&r.n1===7&&r.n5===3&&r.regen===5&&r.sheet;console.log(ok?'PASS':'FAIL');await b.close()})();
