/* ===== 1.1.46 첫 3분 개편 — 12/25 늑구 '사람들이 잘 안 해, 전체 다시 생각해 보자' → '진행해'
   [근거 45일, 신규 약 240명] 첫 판 중간 61초에 먹혀 끝남 · 이긴 판 2% 미만 · 2 · 3판은 45 · 37초 · 다시 온 사람 16%
   원인: 나보다 큰 물고기가 늘 '내 크기의 1.15~1.8배'로 새로 나와서, 커져도 바다가 같이 커짐 → 커진 느낌 · 역전이 없음
   ① 천적 사다리(처음 10판 · 싱글 기록 도전만): 나보다 큰 물고기는 시작 크기 × 1.45^k 의 정해진 단을 쓰고, 단마다 어종을 하나로 고정.
      한 단을 넘어서면 방금까지 쫓던 그 물고기가 먹이가 된다 → '이제 ○○도 먹을 수 있어요!'
   · 처음 10판은 나보다 큰 물고기의 35%를 먹이 크기로 바꿔 수를 줄임(시뮬: 큰 물고기가 많으면 첫 판이 오히려 짧아짐)
   ③ 처음 3판: 자라는 속도 1.3배 · 천적이 쫓는 힘 15% 약하게 · 시즌 보스 아귀(루돌프 · 호박, 내 2배)는 45~60초 → 150~180초에 등장(시뮬 · 실제 기록 모두 첫 판 주요 사망 원인). 결과 화면에 '이번 판에 넘어선 천적: 멸치 → ○○ → ○○'
   ② 복수: 나를 먹은 물고기(단 · 어종)를 기억해 다음 판 그 단에 그 어종을 내보내고, 넘어서면 '복수할 시간!', 먹으면 '복수 성공!' ===== */
(function(){
window.F3CFG=window.F3CFG||{runs:10,step:1.45,thin:.35,early:3,grow:1.3,slow:.15};
function f3On(){try{return mode==='single'&&!P.camp&&!P.surv&&!fair()&&(save.runs|0)<=F3CFG.runs&&!(typeof TUT!=='undefined'&&TUT&&TUT.on)}catch(e){return false}}
function tx(ko,en){return LANG==='ko'?ko:en}
function tier(k){return P.startS*Math.pow(F3CFG.step,k)}
function bigText(t){for(var j=texts.length-1;j>=0;j--)if(texts[j].big)texts.splice(j,1);texts.push({x:P.x,y:P.y-P.s*2.4-40/zoom,txt:t,life:1.8,big:1})}
function pop(col){rings.push({x:P.x,y:P.y,r:P.s*3.4,life:.6,max:.6,col:col||'255,214,90'});rings.push({x:P.x,y:P.y,r:P.s*2,life:.45,max:.45,col:'255,255,255'});shake=reduce?0:Math.max(shake,.12);buzz([20,30,45]);try{MUS.sfx('big',1)}catch(e){}}

var srO=startRun;startRun=function(){var r=srO.apply(this,arguments);
  try{P.f3=null;if(f3On()){P.f3={sp:{},done:{},nem:null,early:(save.runs|0)<=F3CFG.early};if(P.f3.early){if(P.k)P.k.grow*=F3CFG.grow;try{if(typeof XMB!=='undefined'&&XMB)XMB.next=Math.max(XMB.next||0,rnd(150,180))}catch(e){}try{if(typeof HWB!=='undefined'&&HWB)HWB.next=Math.max(HWB.next||0,rnd(150,180))}catch(e){}}var n=save.f3nem;if(n&&n.id&&n.k>0){var L=byId(n.id);if(L){P.f3.sp[n.k]=L;P.f3.nem={id:n.id,k:n.k,name:L.name}}}for(var q=0;q<fish.length;q++)ladder(fish[q])}}catch(e){P.f3=null}
  return r};

function ladder(f){if(f.bot||f.f3k||!(f.s>P.s*1.15))return;if(Math.random()<F3CFG.thin){f.s=P.s*rnd(.5,.85);return}var k=1;while(tier(k)<P.s*1.2&&k<40)k++;
  f.s=tier(k)*rnd(.96,1.04);f.f3k=k;if(P.f3.early&&f.chase)f.chase*=1-F3CFG.slow;
  if(!P.f3.sp[k]&&f.look&&f.look.id!==P.look.id)P.f3.sp[k]=f.look;if(P.f3.sp[k])f.look=P.f3.sp[k]}
var sfO=spawnFish;spawnFish=function(initial,prey){var n0=fish.length,r=sfO.apply(this,arguments);
  try{if(P.f3&&fish.length>n0)ladder(fish[fish.length-1])}catch(e){}
  return r};

var grO=grow;grow=function(preyS,x,y){var r=grO.apply(this,arguments);
  try{if(P.f3&&!P.dead){var eR=eatRatio();for(var k in P.f3.sp){if(P.f3.done[k])continue;if(P.s*eR>=tier(+k)*1.05){P.f3.done[k]=1;var L=P.f3.sp[k],nm=L&&L.name||'';
      if(P.f3.nem&&P.f3.nem.k==k){bigText(tx('복수할 시간! '+nm+' 잡아먹기','Payback time! Eat the '+nm));pop('255,107,90')}
      else{bigText(tx('이제 '+nm+'도 먹을 수 있어요!','Now you can eat the '+nm+'!'));pop()}
      try{crumb('f3up:'+k)}catch(e){}}}}}catch(e){}
  return r};

var csO=consume;consume=function(f,i){
  try{if(P.f3&&P.f3.nem&&f&&f.f3k&&f.look&&f.look.id===P.f3.nem.id&&!P.f3.paid){P.f3.paid=1;save.f3nem=null;try{persist()}catch(e){}
    setTimeout(function(){bigText(tx('복수 성공! 꺼-억!','Payback! Gulp!'));pop('255,107,90')},0);try{crumb('f3pay')}catch(e){}}}catch(e){}
  return csO.apply(this,arguments)};

var erO=endRun;endRun=function(win,quit,by){var st=state,f3=P.f3;var r=erO.apply(this,arguments);
  try{if(st==='play'&&f3&&!win&&!quit&&by&&by.f3k&&by.look&&!by.bot){save.f3nem={id:by.look.id,k:by.f3k};try{persist()}catch(e){}
    var o=$('over'),pn=o&&o.querySelector('.panel');if(pn){var old=pn.querySelector('.f3nem');if(old)old.remove();var d=document.createElement('div');d.className='f3nem';
      d.textContent=tx('다음 판엔 '+by.look.name+'보다 커져서 복수해요!','Next time, grow bigger than the '+by.look.name+' and get payback!');
      var row=pn.querySelector('.orow')||pn.querySelector('.row');if(row)pn.insertBefore(d,row);else pn.appendChild(d)}}
    else{var o2=$('over'),od=o2&&o2.querySelector('.f3nem');if(od)od.remove()}
    var o3=$('over'),pn3=o3&&o3.querySelector('.panel'),oc=pn3&&pn3.querySelector('.f3chain');if(oc)oc.remove();
    if(st==='play'&&f3&&pn3){var ks=Object.keys(f3.done).map(Number).sort(function(a,b){return a-b}),nm=[P.look.name];ks.forEach(function(k){var L=f3.sp[k];if(L)nm.push(L.name)});
      if(nm.length>1){var c=document.createElement('div');c.className='f3chain';c.textContent=tx('이번 판에 넘어선 천적: ','Predators you outgrew: ')+nm.join(' → ');
        var nb=pn3.querySelector('.f3nem'),rw=pn3.querySelector('.orow')||pn3.querySelector('.row');if(nb)pn3.insertBefore(c,nb);else if(rw)pn3.insertBefore(c,rw);else pn3.appendChild(c)}}}catch(e){}
  return r};

try{var cs=document.createElement('style');cs.textContent='.f3chain{margin:8px auto 0;max-width:300px;color:#9a5b00;font-weight:800;font-size:13px;line-height:1.4;text-align:center;word-break:keep-all}.f3nem{margin:8px auto 4px;padding:8px 12px;max-width:300px;border-radius:12px;background:#ffe3de;border:2px solid #ff8f7e;color:#b3261e;font-weight:800;font-size:14px;line-height:1.35;text-align:center;word-break:keep-all}';document.head.appendChild(cs)}catch(e){}
})();
