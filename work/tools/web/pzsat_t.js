// 1.1.43 퍼즐 위 줄(점수 · 바꾸기 · 다음)이 안전 영역(카메라) 아래로 오는지. 크롬은 env()가 0이라 __pzSatT 로 흉내 + X·? 단추도 같은 값만큼 내려 찍음
const {open}=require('./lib.js');const fs=require('fs');
const OUT='/tmp/claude-0/-home-claude-gill-fighter/53cf278a-3f2c-5999-bef0-05fb97ed7256/scratchpad/';
const CASES=[[393,852,59,'island'],[430,932,59,'island_max'],[375,812,47,'notch'],[375,667,20,'se'],[820,1180,24,'ipad'],[852,393,0,'land']];
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));let bad=0;
for(const [w,h,sat,nm] of CASES)for(const md of ['c','s']){
  const {b,p,errs}=await open({w,h,dpr:1,init:`window.__pzSatT=${sat};if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
  await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);
  await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true})});
  await p.evaluate(m=>window.__pz.start(m,m==='s'?1:undefined),md);await p.waitForTimeout(1500);
  await p.evaluate(s=>{document.querySelectorAll('.pzEnd,.pzTip').forEach(e=>e.remove());const st=document.createElement('style');st.textContent='#pzX,#pzHelp{top:'+(10+s)+'px!important}';document.head.appendChild(st);
    const d=document.createElement('div');d.style.cssText='position:fixed;z-index:99;left:50%;top:11px;transform:translateX(-50%);width:125px;height:'+Math.max(0,s-22)+'px;border-radius:20px;background:#000;opacity:.85';if(s>40)document.body.appendChild(d)},sat);
  await p.waitForTimeout(400);
  const L=await p.evaluate(()=>window.__pz.L());const ty=Math.max(34,Math.round((L.sat||0)+12),L.ay-166);const top=ty-8;
  const ok=top>=sat+2&&L.ay-ty>=(w>h?100:160)&&L.ay+L.ah<=h&&(w<=h||L.aw>=150);if(!ok)bad++;
  console.log(nm,md,'sat',sat,'cardTop',top,'ay',L.ay,'aw',Math.round(L.aw),'bottom',Math.round(L.ay+L.ah),ok?'ok':'BAD','errs',errs.length);
  await p.screenshot({path:OUT+'pz_'+nm+'_'+md+'.png'});await b.close()}
console.log(bad?'FAIL':'PASS')})();
