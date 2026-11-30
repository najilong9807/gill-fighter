// 1.1.37 재점검: 33개 언어로 상점(탭 · 연구) · 랭킹(퍼즐 · 심해) · 퍼즐(클래식 · 스테이지) · 싱글 저장/이어하기를 돌며 오류 + 화면에 남은 한글을 모음 — node qa137.js [언어,…]
const {open}=require('./lib.js');const fs=require('fs');
const ALL='ko en ja es vi ar ca cs da de el fi fr he hi hr hu id it ms nl no pl pt ro ru sk sv th tr uk zhs zht'.split(' ');
const LS=(process.argv[2]||ALL.join(',')).split(',');
async function one(LG){const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang=LG;seed.pearls=900000;seed.gems=3000;seed.newsSeen='9.9.9';
  const {b,p,errs}=await open({w:390,h:844,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
  const out={lang:LG,steps:[],ko:{}};const hide=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{if(o.id!=='modePick')o.hidden=true});document.body.classList.remove('ovOpen');var bn=document.getElementById('banner');if(bn)bn.hidden=true});
  const grab=async n=>{if(LG==='ko')return;const t=await p.evaluate(()=>{const o=new Set();const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){const e=x.parentElement;if(!e||e.closest('[hidden]')||e.closest('script,style'))continue;const r=e.getBoundingClientRect();if(!r.width||!r.height||r.bottom<0||r.top>innerHeight)continue;const s=x.textContent.trim();if(/[가-힣]/.test(s))o.add(s.slice(0,60))}return [...o]});if(t.length)out.ko[n]=t.slice(0,12)};
  const st=async(n,f)=>{try{await f();out.steps.push(n)}catch(e){out.steps.push(n+'!'+e.message.slice(0,60))}};
  try{
  await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);await hide();
  await st('shop',async()=>{await p.evaluate(()=>document.getElementById('tab-sea').click());await p.waitForTimeout(1200);await hide();await grab('shopHot');
    for(const t of ['secGem','secRs','secBoost','secAcc','secTankBg','secHot']){await p.evaluate(t=>document.querySelector('.seanav [data-go="'+t+'"]').click(),t);await p.waitForTimeout(400);if(t==='secRs'||t==='secGem')await grab('shop_'+t)}
    await p.evaluate(()=>{document.querySelector('.seanav [data-go="secRs"]').click();document.getElementById('buyrs-mp').click()})});
  await st('rank',async()=>{await p.evaluate(()=>{document.getElementById('tab-home').click()});await p.waitForTimeout(500);await hide();await p.evaluate(()=>document.getElementById('recBtn').click());await p.waitForTimeout(700);
    await p.evaluate(()=>document.getElementById('lbT-puz').click());await p.waitForTimeout(500);await grab('rankPuz');await p.evaluate(()=>document.getElementById('lbPz-s').click());await p.waitForTimeout(400);await grab('rankStage');
    await p.evaluate(()=>document.getElementById('lbT-camp').click());await p.waitForTimeout(400);await grab('rankDeep');await p.evaluate(()=>document.getElementById('lbD-surv').click());await p.waitForTimeout(300)});
  await st('puzzle',async()=>{await p.evaluate(()=>{document.getElementById('tab-home').click()});await p.waitForTimeout(400);await hide();await p.evaluate(()=>{document.getElementById('modePick').hidden=false});await p.waitForTimeout(300);await grab('modePick');
    await p.evaluate(()=>{document.getElementById('mpPuz').click()});await p.waitForTimeout(300);await grab('pzMenu');await p.evaluate(()=>document.getElementById('pzMC').click());await p.waitForTimeout(600);await grab('pzTip');
    await p.evaluate(()=>document.querySelectorAll('.pzTip').forEach(e=>e.remove()));for(let i=0;i<8;i++){await p.evaluate(()=>{var L=window.__pz.L();window.__pz.drop(L.ax+L.aw*Math.random())});await p.waitForTimeout(470)}
    await p.evaluate(()=>window.__pz.close());await p.evaluate(()=>window.__pz.menu());await p.waitForTimeout(200);await grab('pzMenu2');await p.evaluate(()=>document.getElementById('pzMS').click());await p.waitForTimeout(500);await grab('stageTip');
    await p.evaluate(()=>{window.__pz.st().end||window.__pz.end()});await p.waitForTimeout(600);await grab('stageEnd');await p.evaluate(()=>window.__pz.close())});
  await st('hold',async()=>{await hide();await p.evaluate(()=>{document.getElementById('modePick').hidden=false;document.getElementById('mpRec').click()});await p.waitForTimeout(11000);await p.evaluate(()=>document.getElementById('pauseBtn').click());await p.waitForTimeout(400);await grab('pause');
    const v=await p.evaluate(()=>!document.getElementById('holdBtn').hidden);if(!v)throw new Error('no holdBtn');await p.evaluate(()=>document.getElementById('holdBtn').click());await p.waitForTimeout(900);
    await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('modePick').hidden=false;document.getElementById('mpRec').click()});await p.waitForTimeout(400);await grab('holdSheet');await p.evaluate(()=>document.getElementById('hdGo').click());await p.waitForTimeout(1200);
    const ok=await p.evaluate(()=>!document.getElementById('hud').hidden);if(!ok)throw new Error('not resumed')});
  }catch(e){out.steps.push('X '+e.message.slice(0,80))}
  out.errs=errs.slice(0,5);await b.close();return out}
(async()=>{const res=[];let i=0;async function w(){while(i<LS.length){const L=LS[i++];res.push(await one(L))}}await Promise.all([1,2,3,4,5].map(w));
  fs.writeFileSync(__dirname+'/qa137.json',JSON.stringify(res,null,1));
  res.forEach(r=>{const bad=r.steps.filter(s=>s.includes('!')||s.startsWith('X'));console.log(r.lang,'err',r.errs.length,bad.join(' | '),'ko:',Object.keys(r.ko).map(k=>k+'('+r.ko[k].length+')').join(' '))})})();
