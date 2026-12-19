/* ===== 1.1.43 랭킹 물고기: 기록 당시 꾸미기 + 제자리 헤엄(입체감) — 12/13 늑구 '랭킹보드에 올라갈 때 기록 세운 당시 물고기 꾸미기 반영 · 가만히 있지 말고 제자리에서 헤엄치게, 약간 3d처럼'
   ① 기록 당시 꾸미기: 새 최고 기록(역대 · 이번 주)이 생기면 그 순간(판 끝나고 랭킹 올리기 직전) 그 물고기에 입힌 꾸미기를 save.lk · save.lkW 에 찍어 둠
      → 서버 rpc gf_set_look(서버 기록과 점수 · 물고기가 같을 때만 받음) · 랭킹은 rpc gf_top_cc3(cc2 + lk) — sql/gf_look.sql. 서버 준비 전이면 예전처럼(cc2)
      1.1.43 전에 세운 기록은 당시 꾸미기를 몰라서 꾸미기 없이 보임(지금 꾸미기를 대신 붙이지 않음)
   ② 제자리 헤엄: 랭킹 줄 · 지난주 시상대의 물고기 그림을 작은 캔버스로 바꿔 꼬리 · 몸 물결 + 천천히 몸을 돌리는 듯한 가로 폭 변화(입체감) + 위아래 둥실 + 바닥 그림자
      랭킹 화면이 열려 있을 때만 그림(닫히면 멈춤). 움직임 줄이기 설정이면 한 장면만 ===== */
(function(){
var MODES=['single','multi','camp','surv'];
function lkQ(fid){try{var q=accOf(fid);if(!q)return null;var o={},n=0;['head','face','fx','pet','cape'].forEach(function(k){if(q[k]&&/^[a-z0-9_]{1,24}$/.test(q[k])){o[k]=q[k];n++}});return n?o:null}catch(e){return null}}
function same(a,b){return Math.abs((+a||0)-(+b||0))<.05}
/* 처음 1.1.43을 켰을 때 이미 있는 기록은 'old'로 표시(당시 꾸미기를 모름 → 올리지 않음) */
function snap(){try{var first=!save.lk;if(!save.lk)save.lk={};if(!save.lkW||save.lkW.w!==wkId())save.lkW={w:wkId()};var ch=0;
  MODES.forEach(function(m){var v=lbBest(m);if(!(v>0))return;var o=save.lk[m];if(o&&same(o.v,v))return;var f=lbFish(m);save.lk[m]={v:v,f:f,q:first?null:lkQ(f),old:first?1:0,up:0};ch=1});
  ['single','multi'].forEach(function(m){var v=wkBest(m);if(!(v>0))return;var o=save.lkW[m];if(o&&same(o.v,v))return;var f=(save.wk&&save.wk.f&&save.wk.f[m])||lbFish(m);save.lkW[m]={v:v,f:f,q:first?null:lkQ(f),old:first?1:0,up:0};ch=1});
  if(ch)persist()}catch(e){}}
var UPB=0;
function upload(){if(UPB||!save.pid)return;var jobs=[];
  MODES.forEach(function(m){var o=save.lk&&save.lk[m];if(o&&o.q&&!o.old&&o.up!==1&&(o.up|0)>-5)jobs.push([m,false,o])});
  ['single','multi'].forEach(function(m){var o=save.lkW&&save.lkW[m];if(o&&o.q&&!o.old&&o.up!==1&&(o.up|0)>-5&&save.lkW.w===wkId())jobs.push([m,true,o])});
  if(!jobs.length)return;UPB=1;var i=0;
  (function next(){if(i>=jobs.length){UPB=0;persist();return}var j=jobs[i++],o=j[2];
    lbReq('rpc/gf_set_look',{p_pid:save.pid,p_mode:j[0],p_week:j[1],p_score:o.v,p_fish:o.f,p_q:o.q}).then(function(r){if(r===true||r==='true'){o.up=1;try{crumb('lkUp:'+j[0]+(j[1]?'W':''))}catch(e){}for(var k in LB.cache)delete LB.cache[k]}else o.up=(o.up|0)-1;next()}).catch(function(){o.up=(o.up|0)-1;next()})})()}
var syO=lbSync;lbSync=function(){snap();var r=syO.apply(this,arguments);setTimeout(upload,4500);return r};
setTimeout(function(){snap();upload()},9000);

/* ---------- ② 제자리 헤엄 ---------- */
var RM=false;try{RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}
var SW=[],raf=0,t0=performance.now();
/* 랭킹 줄 받기(왕관 조각 감싸기가 cc3 → cc2 로 받아 온 줄을 그대로 돌려줌) — 그 줄의 lk 를 모드 · 기간별로 들고 있음 */
var LKR={};var rqO=lbReq;lbReq=function(path,body){var p=String(path||''),m0=/^gf_scores\?select=nick,fish,score&mode=eq\.([a-z0-9_]+)&/.exec(p),key=null;
  if(m0)key=m0[1]+'_a';else if(p==='rpc/gf_top_week'&&body)key=body.p_mode+(body.p_prev?'_p':'_w');
  var r=rqO.apply(this,arguments);if(key&&r&&r.then)r.then(function(rows){if(Array.isArray(rows)){LKR[key]=rows;setTimeout(deco,0)}}).catch(function(){});return r};
function rowsFor(per){var m=lbMode,wk=lbPer==='week'&&!/^(camp|surv|puzs)$/.test(m);return LKR[m+(per==='p'?'_p':wk?'_w':'_a')]||[]}
function myLook(){var m=lbMode,wk=lbPer==='week'&&!/^(camp|surv)$/.test(m),o=wk?(save.lkW&&save.lkW[m]):(save.lk&&save.lk[m]);return o&&o.q&&o.f?{f:o.f,q:o.q}:null}
function nickOf2(nm){var t='';try{var c=nm.childNodes;for(var i=0;i<c.length;i++){var n=c[i];if(n.nodeType===3)t+=n.nodeValue;else if(n.classList&&n.classList.contains('lbnmrow'))t+=nickOf2(n)}}catch(e){}return t.trim()}
function put(host,fid,q,big){if(!host||host.dataset.sw===fid+'|'+JSON.stringify(q||0))return;var L=byId(fid);if(!L)return;host.dataset.sw=fid+'|'+JSON.stringify(q||0);
  var old=host.querySelector('canvas.swf');if(old)old.remove();var cv=document.createElement('canvas');cv.className='swf';cv.setAttribute('aria-hidden','true');host.appendChild(cv);
  SW.push({cv:cv,host:host,L:L,q:q,ph:Math.random()*6.28,big:!!big,ok:0});kick()}
function deco(){try{var rec=$('rec');if(!rec||rec.hidden)return;var box=$('lbList');if(!box)return;var rows=rowsFor(),myNick=netClean(save.nick||'');
  Array.prototype.forEach.call(box.querySelectorAll('li'),function(li){var th=li.querySelector('.bth');if(!th)return;var nm=li.querySelector('.bnm'),r=null,fid=null,q=null;
    if(li.classList.contains('mine')){var ml=myLook();fid=(ml&&ml.f)||save.pick||sel;q=ml&&ml.f===fid?ml.q:null}
    else{r=rows[(+li.dataset.r||0)-1];var tx=nm?nickOf2(nm):'';if(r&&tx&&netClean(r.nick)!==tx&&tx.indexOf(netClean(r.nick))<0)r=null;
      if(r){fid=r.fish;q=r.lk&&typeof r.lk==='object'?r.lk:null}else{var im=th.querySelector('img');fid=null;for(var k in SPRITE_SRC)if(im&&SPRITE_SRC[k]===im.getAttribute('src')){fid=k;break}}
      /* 내 줄인데 서버에 아직 꾸미기가 없으면 내 기기 기록으로 */if(!q&&li.classList.contains('me')){var ml2=myLook();if(ml2&&ml2.f===fid)q=ml2.q}}
    if(fid)put(th,fid,q,0)});
  var pv=$('lbPrev'),pr=rowsFor('p');if(pv&&!pv.hidden)Array.prototype.forEach.call(pv.querySelectorAll('.pd'),function(d){var k=/\bp(\d)\b/.exec(d.className),r=k&&pr[+k[1]-1],f=d.querySelector('.pd-fish');if(r&&f)put(f,r.fish,r.lk&&typeof r.lk==='object'?r.lk:null,k[1]==='1')});
  }catch(e){}}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
function frame(now){raf=0;var rec=$('rec');SW=SW.filter(function(o){return o.cv.isConnected});if(!rec||rec.hidden||!SW.length)return;
  var t=(now-t0)/1000,dp=Math.min(3,window.devicePixelRatio||1),any=0;
  SW.forEach(function(o){var W0=o.host.clientWidth,H0=o.host.clientHeight;if(!W0||!H0)return;var PX=o.big?10:8,PT=o.big?14:12,W=W0+PX*2,H=H0+PT+4;var cw=Math.round(W*dp),ch=Math.round(H*dp);if(o.cv.width!==cw||o.cv.height!==ch){o.cv.width=cw;o.cv.height=ch}
    var spr=SPRITES[o.L.id];if(!spr||!spr.ok){try{var c1=document.createElement('canvas');c1.width=c1.height=1;drawFish(c1.getContext('2d'),0,0,1,0,o.L,{px:1})}catch(e){}any=1;return}
    var c=o.cv.getContext('2d');c.setTransform(dp,0,0,dp,0,0);c.clearRect(0,0,W,H);
    var d1=spriteDims(spr,1),hq=o.q&&(o.q.head||o.q.pet||o.q.cape),lg=d1[0]/d1[1]>2.6,s=Math.min(W0*(hq?(lg?1.18:.86):.9)/d1[0],H0*(hq?.7:.78)/d1[1]); /* 1.1.44: 가늘고 긴 물고기(청새치 등)는 꾸미기가 거의 안 보여서 칸 밖으로 조금 넘치게 크게 */
    var p=t+o.ph,yaw=RM?.92:.84+.16*Math.cos(p*.85),bob=RM?0:Math.sin(p*1.6)*H*.045,tilt=RM?0:Math.sin(p*1.1)*.07,cx=W*.5+(RM?0:Math.sin(p*.85)*W0*.03),cy=PT+H0*(hq?.58:.52)+bob;
    /* 바닥 그림자: 몸이 돌면(가로 폭이 줄면) 그림자도 좁아짐 */
    c.save();c.globalAlpha=.18+.06*Math.cos(p*1.6);c.fillStyle='#0B2C4A';c.beginPath();c.ellipse(cx,PT+H0*.92,d1[0]*s*.34*yaw,Math.max(1.5,H*.05),0,0,7);c.fill();c.restore();
    c.save();c.translate(cx,cy);c.rotate(tilt);c.scale(yaw,1);
    try{var op={phase:RM?.8:p*3.2,px:s,minLw:1,noShadow:true};if(o.q){op.q=o.q;drawFishDeco(c,null,0,0,s,0,o.L,op)}else drawFish(c,0,0,s,0,o.L,op)}catch(e){}
    /* 돌 때 먼 쪽이 살짝 어두워지는 빛(입체감) */
    if(!RM){var sh=(1-yaw)/.32;if(sh>.05){c.globalCompositeOperation='source-atop';var g=c.createLinearGradient(-d1[0]*s*.5,0,d1[0]*s*.5,0);var dir=Math.sin(p*.85)>0;g.addColorStop(dir?0:1,'rgba(11,44,74,'+(.22*sh)+')');g.addColorStop(.55,'rgba(11,44,74,0)');c.fillStyle=g;c.fillRect(-d1[0]*s,-d1[1]*s*1.5,d1[0]*s*2,d1[1]*s*3)}}
    c.restore();
    if(!o.ok){o.ok=1;var im=o.host.querySelector('img');if(im)im.style.visibility='hidden'}});
  if(!RM||any)raf=requestAnimationFrame(frame)}
try{var mo=new MutationObserver(function(){setTimeout(deco,30)});['lbList','lbPrev'].forEach(function(id){var e=$(id);if(e)mo.observe(e,{childList:true})});
  var rec=$('rec');if(rec)new MutationObserver(function(){if(!rec.hidden){setTimeout(deco,30);kick()}}).observe(rec,{attributes:true,attributeFilter:['hidden']})}catch(e){}
var shO=lbShow;lbShow=function(){var r=shO.apply(this,arguments);setTimeout(deco,60);return r};
try{var st=document.createElement('style');st.textContent='.board .bth,#lbPrev .pd-fish{position:relative}.board .bth{overflow:visible}.board .bth canvas.swf{position:absolute;left:-8px;top:-12px;width:calc(100% + 16px);height:calc(100% + 16px);pointer-events:none;z-index:1}#lbPrev .pd-fish{height:42px;min-width:60px}#lbPrev .p1 .pd-fish{height:50px;min-width:72px}#lbPrev .pd-fish canvas.swf{position:absolute;left:-10px;top:-14px;width:calc(100% + 20px);height:calc(100% + 18px);pointer-events:none}';document.head.appendChild(st)}catch(e){}
window.__lb43={snap:snap,upload:upload,deco:deco,sw:function(){return SW.map(function(o){return {id:o.L.id,q:o.q,ok:o.ok}})},myLook:myLook};
})();
/* news_1143 */try{(function(){var K=["✨ 더 선명하게: 물고기 · 바다 배경 고화질, 고해상도 폰에서 또렷하게", "🏆 랭킹 물고기가 제자리에서 헤엄치고, 기록을 세울 때의 꾸미기가 보여요", "🐠 처음 몇 판이 덜 어렵게 · 대전이 더 일찍 열리고 다른 모드도 추천해요", "🏘 마을 끊김 · 꺼짐 줄임, 되돌리기 때 보석도 돌려받기 · 퍼즐 점수가 카메라에 안 가려져요"];NEWS['1.1.43']=K.map(function(k){return T(k)}).concat(NEWS['1.1.43']||[])})()}catch(e){}
