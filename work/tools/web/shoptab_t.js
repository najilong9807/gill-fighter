// 상점 탭 시험: node shoptab_t.js [lang]
const {open}=require('./lib.js');const fs=require('fs');const OUT=__dirname+'/shop';fs.mkdirSync(OUT,{recursive:true});const LG=process.argv[2]||'ko';
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang=LG;seed.pearls=500000;seed.gems=2000;
const {b,p,errs}=await open({w:390,h:844,dpr:2,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
await p.evaluate(()=>document.getElementById('tab-sea').click());await p.waitForTimeout(1500);
const hideBn=()=>p.evaluate(()=>{var bn=document.getElementById('banner');if(bn)bn.hidden=true;document.querySelectorAll('.toast,#toast').forEach(e=>e.style.display='none')});
for(const t of ['secHot','secGem','secRs','secAcc','secBoost','secTankBg']){await p.evaluate(t=>document.querySelector('.seanav [data-go="'+t+'"]').click(),t);await p.waitForTimeout(700);await hideBn();await p.screenshot({path:OUT+'/tab_'+LG+'_'+t+'.png'});
  console.log(t,await p.evaluate(()=>{var s=document.getElementById('sea');return JSON.stringify({h:s.scrollHeight,vis:[...document.querySelectorAll('#sea .panel>h3.sec')].filter(e=>!e.hidden).map(e=>e.id),on:[...document.querySelectorAll('.seanav button.on')].map(b=>b.dataset.go)})}))}
// 다시 열면 마지막 탭
await p.evaluate(()=>document.getElementById('tab-home').click());await p.waitForTimeout(500);await p.evaluate(()=>document.getElementById('tab-sea').click());await p.waitForTimeout(800);
console.log('reopen',await p.evaluate(()=>[...document.querySelectorAll('#sea .panel>h3.sec')].filter(e=>!e.hidden).map(e=>e.id).join()));
console.log('errs',errs.slice(0,5));await b.close()})();
