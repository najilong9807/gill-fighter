/* ===== 1.1.37 먹이사슬 퍼즐 (싱글 넷째 모드 · 떨어뜨려 먹이기) =====
   어항 위에서 손가락으로 자리를 고르고 떼면 물고기가 떨어짐 → 물리로 굴러 쌓임
   먹이사슬 규칙 하나: 한 단계 큰 물고기가 닿은 '바로 아래 단계' 물고기를 꿀꺽(같은 물고기끼리는 그냥 부딪힘)
   3마리 먹으면 한 단계 자람: 멸치 › 흰동가리 › 블루탱 › 고등어 › 참돔 › 참다랑어 › 백상아리 › 고래상어
   고래상어가 되면 바다로 떠나며 큰 점수. 떨어뜨리는 물고기는 앞 4종 중에서(다음 것 미리 보기)
   물고기가 어항 위 점선을 넘은 채 2초 넘게 있으면 끝
   두 가지: 클래식(나갔다 와도 어항 그대로 이어 하기 · save.pzRun) · 스테이지(단계마다 목표 · 물고기 수 제한 · save.pzs={lv 깬 가장 높은 단계, st 단계별 별})
   저장: save.pz = {best, n(판 수), sum, tip, bt} · 시작에 ⚡1(다른 싱글 모드와 같음) · 끝나면 진주(점수/200, 최대 150)
   부르는 것: $, T, save, persist, useEnergy, noEnergy, SPRITES, spriteDims, drawFish, byId, buzz, svSnd, nf (없으면 조용히 넘어감) */
(function(){
var TIERS=['anchovy','clownfish','bluetang','mackerel','seabream','tuna','shark','whaleshark'],
  TNAME=['멸치','흰동가리','블루탱','고등어','참돔','참다랑어','백상아리','고래상어'],
  TCOL=['#9ADCF7','#FFB27A','#7FA8FF','#9FE3C2','#FF9DB0','#B8A6FF','#C9D3DD','#FFE07A'],
  RK=[.07,.092,.118,.145,.17,.19,.22,.26],/* 반지름(어항 폭 대비) */
  EATP=[10,20,40,70,110,160,220],GROWP=[0,60,120,200,320,480,700,0],WHALE=1500,/* 11/30 5000→1500: 고래 한 번이 랭킹을 거의 정하던 것(봇 13판: 고래 판 6.6만~8.7만 · 나머지 가운데 7,500) */EATN=3,
  DROPW=[36,28,20,16],G=1500,DANGER_T=2;
var PZ=null,el=null,cv=null,g=null,DPR=1,L0={},pics={},raf=0,lastT=0,lbNow=null;/* lbNow: 아래 랭킹 조각이 채움(끝 화면에서 이번 주 순위 바로 받기) */
function tr(s){try{return T(s)}catch(e){return s}}
function sv(){if(!save.pz)save.pz={best:0,n:0,sum:0};return save.pz}
function pickW(w){var t=0,i;for(i=0;i<w.length;i++)t+=w[i];var r=Math.random()*t;for(i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 0}
function nfs(n){try{return nf(n)}catch(e){return String(n)}}
function snd(k,r){try{if(typeof svSnd==='function')svSnd(k==='merge'?'lv':k==='drop'?'hit':k,r)}catch(e){}} /* 1.1.45 r: 연쇄마다 음 높이 */
function bz(p){try{buzz(p)}catch(e){}}
/* 12/2 늑구 '퍼즐 햅틱 있어야겠다 손맛 부족' — 예전 bz([8]) 처럼 배열을 넘기면 buzz 가 세기를 못 읽어 아이폰은 전부 가장 약한 톡(LIGHT),
   안드로이드는 6~8ms 라 거의 안 느껴졌음 → 퍼즐 전용 햅틱: 상황마다 세기 · 알림 · 연타를 따로. 설정 '진동 끄기'(save.vib===false)면 안 울림
   한 칸 = [지연ms, 'L'|'M'|'H'(톡 세기) 또는 'ok'|'warn'|'err'(알림), 안드로이드 웹 진동 ms] */
var HPAT={tick:[[0,'L',6]],drop:[[0,'L',12]],swap:[[0,'L',10]],
  land0:[[0,'L',10]],land1:[[0,'M',18]],land2:[[0,'H',28]],
  eat:[[0,'M',20]],full:[[0,'H',32]],chain2:[[0,'M',18],[70,'H',30]],chain3:[[0,'M',18],[60,'M',18],[120,'H',34]],
  grow:[[0,'H',36]],grow2:[[0,'H',36],[90,'H',40]],whale:[[0,'H',40],[100,'H',40],[220,'ok',90]],
  warn:[[0,'warn',50]],beat:[[0,'M',16]],win:[[0,'ok',60],[180,'H',40]],lose:[[0,'err',80]]},HPT=0;
function hp(k){try{if(save.vib===false)return;var P=HPAT[k];if(!P)return;var now=performance.now();var soft=/^(tick|drop|swap|land0|land1|beat)$/.test(k);if(soft&&now-HPT<(k==='tick'?70:35))return;HPT=now;/* 먹기 · 자람 · 경고 · 끝은 안 거름 */
  var Hp=typeof hapt==='function'?hapt():null;P.forEach(function(q){var f=function(){try{if(Hp){var r=q[1]==='ok'||q[1]==='warn'||q[1]==='err'?Hp.notification({type:q[1]==='ok'?'SUCCESS':q[1]==='warn'?'WARNING':'ERROR'}):Hp.impact({style:q[1]==='H'?'HEAVY':q[1]==='M'?'MEDIUM':'LIGHT'});if(r&&r.catch)r.catch(function(){})}else if(navigator.vibrate)navigator.vibrate(q[2])}catch(e){}};if(q[0])setTimeout(f,q[0]);else f()})}catch(e){}}
/* 떨어진 물고기가 처음 닿을 때(바닥 · 다른 물고기): 크고 빠를수록 세게 */
function hpLand(a,v){if(a.ld)return;a.ld=1;var t=Math.max(0,a.t),w=v/600+t/4;hp(w>1.6?'land2':w>.8?'land1':'land0')}
/* 물고기 그림(크기마다 한 번) */
function pic(t,sz){var k=t+':'+sz;if(pics[k])return pics[k];var L=(typeof byId==='function')&&byId(TIERS[t]);if(!L)return null;var spm=typeof SPRITES!=='undefined'&&SPRITES[L.id];
  if(!spm||!spm.ok){try{var pc=document.createElement('canvas');pc.width=pc.height=1;drawFish(pc.getContext('2d'),0,0,1,0,L,{px:1})}catch(e){}return null}
  try{var c=document.createElement('canvas'),q=Math.max(2,Math.min(3,Math.ceil(DPR||2)));/* 1.1.43 선명도: 화면 배율(2.5배)보다 낮은 2배로 구워 물고기가 살짝 흐리던 것 → 3배 */c.width=c.height=sz*q;var cg=c.getContext('2d');cg.setTransform(q,0,0,q,0,0);var d1=spriteDims(spm,1),s=Math.min(sz*.84/d1[0],sz*.74/d1[1]);
    drawFish(cg,sz/2,sz/2,s,0,L,{phase:.8,px:s,minLw:1,noShadow:true});pics[k]=c;return c}catch(e){return null}}
/* 화면 배치: 위 점수 · 다음 / 가운데 어항 / 어항 위가 떨어뜨리는 자리 */
/* 1.1.43: 화면 위 안전 영역(노치 · 다이내믹 아일랜드). 점수 카드 · 바꾸기 · 다음 원이 카메라에 가려지던 것 → 안전 영역 아래로, X · ? 단추와 같은 줄 */
var SATD=null;function satPx(){try{if(window.__pzSatT!=null)return window.__pzSatT;/* 시험 훅 */if(!SATD){SATD=document.createElement('div');SATD.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px)';document.body.appendChild(SATD)}return parseFloat(getComputedStyle(SATD).paddingTop)||0}catch(e){return 0}}
function lay(){var W=innerWidth,H=innerHeight,SAT=satPx();var top=Math.max(84,Math.round(H*.1),Math.round(SAT+66));/* 12/2 늑구 '퍼즐 크지 않음? 좀 더 보기 좋게' → 양옆 여백 36→28 · 최대 460→480(세로가 짧은 폰은 예전 크기 그대로)(비율 1.3 그대로라 판 크기 · 규칙은 같음) */var aw=Math.min(W-28,(H-top-206)/1.3,480);var ah=aw*1.3,ay=Math.round(top+112),land=false;
  /* 1.1.44 가로 화면: 아래 먹이사슬 줄을 어항 오른쪽으로 옮기고 어항을 세로 높이에 맞춤(전엔 393px 높이에서 어항 폭 79px) */
  if(W>H*1.15){var aw2=Math.min((H-108)/1.63,W*.42,480);if(aw2>aw){land=true;aw=aw2;ah=aw*1.3;ay=Math.round(96+.33*aw)}}
  L0={W:W,H:H,aw:aw,ah:ah,ax:Math.round((W-aw)/2),ay:ay,line:0,sat:SAT,land:land};L0.line=L0.ay+ah*.12;L0.dropY=L0.ay-RK[3]*aw-8;
  DPR=Math.min(2.5,window.devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
function R(t){return RK[t]*L0.aw}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/* 바닷속 그림(게임 svart 그림 그대로 · 시험판은 window.PZART 로 바꿔 끼움) */
var ART={},ARTSRC={bg:'svart/bg_coralreef.webp',bub:'svart/bubble.webp',burst:'svart/burst.webp',coral:'svart/dc_braincoral.webp',fan:'svart/dc_seafan.webp',shell:'svart/dc_shellpile.webp',star:'svart/dc_star.webp'};
function art(k){var a=ART[k];if(!a){var im=new Image();a=ART[k]={im:im,ok:false};im.onload=function(){a.ok=true};im.src=(window.PZART&&PZART[k])||ARTSRC[k]}return a.ok?a.im:null}
/* 물고기 한 마리: 물방울 속 물고기(단계 색 은은한 빛 + 그림 + 유리 물방울) */
/* 1.1.38 쓰레기 그림(늑구 '쓰레기 같게 퀄리티'): 한 번 크게(256) 구워 두고 돌려 그림 — 녹색 끼 낀 낡은 그물 뭉치 + 찌그러진 플라스틱 병 + 찌그러진 빨간 깡통 + 해초 한 가닥 */
var TRA=null;function trashArt(){if(TRA)return TRA;var S=256,c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d'),C=S/2,R0=S*.44,i,k;
  function blobPath(rr0,seed){x.beginPath();for(i=0;i<=40;i++){var a=i/40*Math.PI*2,q=rr0*(1+.06*Math.sin(a*3+seed)+.04*Math.sin(a*7+seed*2));var px=C+Math.cos(a)*q,py=C+Math.sin(a)*q*.92;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath()}
  /* 뒤 그물 뭉치 */blobPath(R0,1);var bg=x.createRadialGradient(C-R0*.3,C-R0*.35,R0*.1,C,C,R0);bg.addColorStop(0,'#9AA98A');bg.addColorStop(.7,'#66765E');bg.addColorStop(1,'#44523E');x.fillStyle=bg;x.fill();
  x.save();blobPath(R0-2,1);x.clip();
  /* 플라스틱 병(뒤, 비스듬히) */x.save();x.translate(C+R0*.12,C-R0*.18);x.rotate(.55);var bw=R0*1.15,bh=R0*.46;
    x.beginPath();x.moveTo(-bw/2,-bh/2+6);for(k=0;k<=6;k++){x.lineTo(-bw/2+bw*.7*k/6,-bh/2+(k%2?5:0))}x.quadraticCurveTo(bw*.28,-bh*.5,bw*.36,-bh*.2);x.lineTo(bw*.5,-bh*.16);x.lineTo(bw*.5,bh*.16);x.lineTo(bw*.36,bh*.2);x.quadraticCurveTo(bw*.28,bh*.5,bw*.2,bh/2);for(k=6;k>=0;k--){x.lineTo(-bw/2+bw*.7*k/6,bh/2-(k%2?5:0))}x.closePath();
    var pg=x.createLinearGradient(0,-bh/2,0,bh/2);pg.addColorStop(0,'rgba(220,245,255,.95)');pg.addColorStop(.5,'rgba(150,205,230,.85)');pg.addColorStop(1,'rgba(90,150,185,.9)');x.fillStyle=pg;x.fill();x.lineWidth=5;x.strokeStyle='#16324A';x.stroke();
    x.fillStyle='#F2F2EE';x.fillRect(-bw*.22,-bh/2+4,bw*.3,bh-8);x.fillStyle='#3FA34D';x.fillRect(-bw*.22,-bh*.12,bw*.3,bh*.24);
    x.fillStyle='#2E6FD1';x.beginPath();x.roundRect?x.roundRect(bw*.48,-bh*.22,bw*.1,bh*.44,4):x.rect(bw*.48,-bh*.22,bw*.1,bh*.44);x.fill();x.lineWidth=4;x.stroke();
    x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=4;x.beginPath();x.moveTo(-bw*.42,-bh*.28);x.lineTo(bw*.25,-bh*.3);x.stroke();x.restore();
  /* 찌그러진 깡통(앞) */x.save();x.translate(C-R0*.12,C+R0*.2);x.rotate(-.5);var cw=R0*.95,ch=R0*.52;
    x.beginPath();x.moveTo(-cw/2,-ch/2);x.lineTo(-cw*.05,-ch/2+3);x.lineTo(cw*.08,-ch*.28);x.lineTo(cw*.2,-ch/2+2);x.lineTo(cw/2,-ch/2);x.lineTo(cw/2,ch/2);x.lineTo(cw*.18,ch/2-2);x.lineTo(cw*.06,ch*.3);x.lineTo(-cw*.06,ch/2-3);x.lineTo(-cw/2,ch/2);x.closePath();
    var cg=x.createLinearGradient(0,-ch/2,0,ch/2);cg.addColorStop(0,'#FF7A6E');cg.addColorStop(.35,'#E2382E');cg.addColorStop(1,'#8E1A16');x.fillStyle=cg;x.fill();x.lineWidth=5;x.strokeStyle='#16324A';x.stroke();
    x.strokeStyle='#FFFFFF';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(-cw*.36,ch*.12);x.bezierCurveTo(-cw*.2,-ch*.3,-cw*.05,ch*.25,cw*.04,-ch*.12);x.stroke();
    x.strokeStyle='rgba(60,0,0,.5)';x.lineWidth=3;x.beginPath();x.moveTo(cw*.08,-ch*.28);x.lineTo(cw*.02,0);x.lineTo(cw*.06,ch*.3);x.stroke();x.strokeStyle='rgba(255,220,210,.7)';x.lineWidth=3;x.beginPath();x.moveTo(cw*.11,-ch*.26);x.lineTo(cw*.06,0);x.stroke();
    var tg=x.createLinearGradient(cw/2-8,0,cw/2+14,0);tg.addColorStop(0,'#C9D2D8');tg.addColorStop(1,'#7D8992');x.beginPath();x.ellipse(cw/2,0,ch*.2,ch/2,0,0,Math.PI*2);x.fillStyle=tg;x.fill();x.lineWidth=4;x.strokeStyle='#16324A';x.stroke();
    x.beginPath();x.ellipse(cw/2+2,-ch*.1,ch*.07,ch*.15,0,0,Math.PI*2);x.strokeStyle='#E9EEF1';x.lineWidth=3;x.stroke();
    x.beginPath();x.ellipse(-cw/2,0,ch*.14,ch/2,0,0,Math.PI*2);x.fillStyle='#A3ADB5';x.fill();x.lineWidth=4;x.strokeStyle='#16324A';x.stroke();
    x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=4;x.beginPath();x.moveTo(-cw*.4,-ch*.36);x.lineTo(cw*.36,-ch*.38);x.stroke();x.restore();
  /* 해초 한 가닥 */x.strokeStyle='#4FA34A';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(C-R0*.75,C+R0*.45);x.bezierCurveTo(C-R0*.4,C+R0*.1,C-R0*.65,C-R0*.2,C-R0*.25,C-R0*.55);x.stroke();x.strokeStyle='rgba(200,255,170,.6)';x.lineWidth=2.5;x.stroke();
  /* 그물: 굽은 밧줄 격자 + 매듭 */x.lineCap='round';for(var pass=0;pass<2;pass++){x.strokeStyle=pass?'rgba(236,224,186,.85)':'rgba(40,40,25,.4)';x.lineWidth=pass?2.6:4.5;for(k=-2;k<=2;k++){var o=k*R0*.42;x.beginPath();x.moveTo(C-R0,C+o-R0*.35);x.quadraticCurveTo(C,C+o+R0*.18,C+R0,C+o+R0*.3);x.stroke();x.beginPath();x.moveTo(C+o+R0*.3,C-R0);x.quadraticCurveTo(C+o-R0*.12,C,C+o-R0*.28,C+R0);x.stroke()}}
  for(k=-2;k<=2;k++)for(var m2=-2;m2<=2;m2++){var u=(k+2)/4,v=(m2+2)/4;var px2=C-R0+2*R0*u+(v-.5)*R0*.2,py2=C-R0+2*R0*v+(u-.5)*R0*.3;if(Math.hypot(px2-C,py2-C)>R0*.95)continue;x.beginPath();x.arc(px2,py2,3.6,0,Math.PI*2);x.fillStyle='#D8C99A';x.fill();x.lineWidth=1.5;x.strokeStyle='rgba(40,40,25,.6)';x.stroke()}
  /* 아래쪽 그늘 · 위 반짝 */var sh=x.createLinearGradient(0,C-R0,0,C+R0);sh.addColorStop(0,'rgba(255,255,255,.12)');sh.addColorStop(.55,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(10,20,10,.35)');x.fillStyle=sh;x.fillRect(0,0,S,S);x.restore();
  blobPath(R0,1);x.lineWidth=7;x.strokeStyle='#16324A';x.stroke();x.beginPath();x.ellipse(C-R0*.42,C-R0*.5,R0*.16,R0*.08,-.6,0,Math.PI*2);x.fillStyle='rgba(255,255,255,.45)';x.fill();
  return TRA=c}
function trash(x,y,r,rot){var A=trashArt();g.save();g.translate(x,y);g.rotate(rot||0);var d=r*2/.88;g.drawImage(A,-d/2,-d/2,d,d);g.restore()}
function fish(x,y,t,r,face,al,tilt){if(t<0){trash(x,y,r,tilt);return}g.save();g.globalAlpha=al==null?1:al;g.translate(x,y);
  var gl=g.createRadialGradient(0,0,r*.2,0,0,r);gl.addColorStop(0,hexA(TCOL[t],.95));gl.addColorStop(.7,hexA(TCOL[t],.8));gl.addColorStop(1,hexA(TCOL[t],.45));g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=gl;g.fill();
  var sz=Math.max(16,Math.round(r*2/8)*8),p=pic(t,sz);if(p){g.save();g.rotate(tilt||0);if(face<0)g.scale(-1,1);var d=r*2.1;g.drawImage(p,-d/2,-d/2,d,d);g.restore()}
  var bb=art('bub');if(bb){g.globalAlpha=(al==null?1:al)*.85;g.drawImage(bb,-r*1.04,-r*1.04,r*2.08,r*2.08)}else{g.beginPath();g.arc(0,0,r,0,7);g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.6)';g.stroke()}
  g.restore()}
function hexA(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'}
/* 물리: 원끼리 밀어내기 · 벽 · 바닥, 같은 단계는 합치기 */
function step(dt){var B=PZ.b,i,j,a,b,ax=L0.ax,aw=L0.aw,floor=L0.ay+L0.ah;
  for(i=0;i<B.length;i++){a=B[i];if(a.leave&&performance.now()>a.leave){a.y-=700*dt;continue}a.vy+=G*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.vx*=.995;if(Math.abs(a.vx)>25)a.face=a.vx>0?1:-1;a.age+=dt}
  for(var it=0;it<4;it++){
    for(i=0;i<B.length;i++){a=B[i];if(a.dead||(a.leave&&performance.now()>a.leave))continue;
      if(a.x-a.r<ax){a.x=ax+a.r;a.vx=Math.abs(a.vx)*.3}if(a.x+a.r>ax+aw){a.x=ax+aw-a.r;a.vx=-Math.abs(a.vx)*.3}if(a.y+a.r>floor){a.y=floor-a.r;if(!a.ld&&a.vy>80)hpLand(a,a.vy);if(a.vy>0)a.vy*=-.15;a.vx*=.96}
      for(j=i+1;j<B.length;j++){b=B[j];if(b.dead)continue;var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,ov=a.r+b.r-d;if(ov<=0)continue;
        if(a.t>=0&&b.t>=0&&Math.abs(a.t-b.t)===1&&!a.m&&!b.m){if(a.t>b.t)eat(a,b);else eat(b,a);if(a.dead)break;continue}
        var nx=dx/d,ny=dy/d,ma=a.r*a.r,mb=b.r*b.r,k=ov/(ma+mb);a.x-=nx*k*mb;a.y-=ny*k*mb;b.x+=nx*k*ma;b.y+=ny*k*ma;
        var rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<-120){if(!a.ld&&a.age>.05)hpLand(a,-rv);else if(!b.ld&&b.age>.05)hpLand(b,-rv)}if(rv<0){var imp=-(1.15)*rv/(1/ma+1/mb);a.vx-=imp*nx/ma;a.vy-=imp*ny/ma;b.vx+=imp*nx/mb;b.vy+=imp*ny/mb;var tx=-ny,ty=nx,rt=(b.vx-a.vx)*tx+(b.vy-a.vy)*ty;a.vx+=tx*rt*.05;a.vy+=ty*rt*.05;b.vx-=tx*rt*.05;b.vy-=ty*rt*.05}}}}
  var nw=performance.now();B.forEach(function(o){if(o.leave&&nw>o.leave){o.vy=-900;o.m=true;if(o.y<L0.ay-o.r*2)o.dead=true}});PZ.b=B.filter(function(o){return !o.dead})}
/* 먹기: 큰 쪽(pr)이 작은 쪽(py)을 꿀꺽 → 배부름 +1, 먹힌 물고기가 먹어 둔 것(배부름)도 통째로 넘어옴 · 3칸 찰 때마다 자람 · 고래상어는 바다로 */
function eat(pr,py){py.dead=true;py.m=true;PZ.chain=(performance.now()-PZ.lastM<1300)?PZ.chain+1:1;PZ.lastM=performance.now();var cm=Math.min(5,PZ.chain);var full=py.belly||0;
  var ge=EATP[py.t]*(1+full)*cm;PZ.score+=ge;PZ.eats++;if(full)PZ.whole++;pr.belly=(pr.belly||0)+1+full;pr.gulp=performance.now();pr.vx+=(py.x-pr.x)*.6;pr.vy+=(py.y-pr.y)*.6;
  for(var q=0;q<6+full*4;q++)fx({k:'bub',x:py.x+(Math.random()-.5)*py.r,y:py.y+(Math.random()-.5)*py.r,s:3+Math.random()*5,vy:40+Math.random()*60,d:700+Math.random()*300});pr.face=py.x>pr.x?1:-1;
  fxTxt((cm>1?tr('연쇄')+' ×'+cm+'  ':'')+(full?tr('통째로 꿀꺽!'):tr('냠!'))+' +'+nfs(ge),pr.x,pr.y-pr.r-6,full||cm>1?22:18,full?'#FFB27A':'#fff');snd(full?'gem':'drop',1+.12*(cm-1));hp(cm>=3?'chain3':cm===2?'chain2':full?'full':'eat');
  var grew=0;while(pr.belly>=EATN&&pr.t<TIERS.length-1){pr.belly-=EATN;pr.t++;grew++;PZ.score+=GROWP[pr.t]*cm;PZ.grows++;PZ.made[pr.t]=(PZ.made[pr.t]||0)+1}
  if(grew){pr.r=R(pr.t);pr.m=false;PZ.top=Math.max(PZ.top,pr.t);fx({k:'burst',x:pr.x,y:pr.y,r:pr.r*2.2,d:520});
    if(pr.t>=4&&pr.t>PZ.seen){PZ.seen=pr.t;fxTxt(tr(TNAME[pr.t])+'!',pr.x,pr.y+pr.r+20,22,'#FFE07A')}else fxTxt(grew>1?tr('쑥쑥 자랐어요!')+' ×'+grew:tr('쑥 자랐어요!'),pr.x,pr.y+pr.r+18,grew>1?20:16,'#9FE3C2');snd('merge',1+.06*Math.min(4,pr.t));hp(pr.t>=5||grew>1?'grow2':'grow');if(pr.t>=4)PZ.shk=performance.now();
    /* 자라면서 닿은 쓰레기를 치움 */PZ.b.forEach(function(o){if(o.t<0&&!o.dead&&Math.hypot(o.x-pr.x,o.y-pr.y)<pr.r+o.r+6){o.dead=true;PZ.trashOut++;PZ.score+=100*cm;fx({k:'ring',x:o.x,y:o.y,r:o.r*1.3,d:420,col:'#C9D3DD'});fxTxt(tr('쓰레기 치움!')+' +'+nfs(100*cm),o.x,o.y,16,'#E6EEF5')}});
    if(pr.t>=TIERS.length-1){pr.belly=0;pr.leave=performance.now()+900;var gw=WHALE*cm;PZ.score+=gw;PZ.whale++;fx({k:'ring',x:pr.x,y:pr.y,r:pr.r*2,d:900,col:'#FFE07A'});fxTxt(tr('고래상어가 바다로!')+' +'+nfs(gw),pr.x,pr.y,24,'#FFE07A');snd('gem');hp('whale');PZ.shk=PZ.flash=performance.now();
      /* 고래상어가 떠나며 어항 쓰레기를 모두 치움 */PZ.b.forEach(function(o){if(o.t<0&&!o.dead){o.dead=true;PZ.trashOut++;fx({k:'ring',x:o.x,y:o.y,r:o.r*1.3,d:420,col:'#C9D3DD'})}})}}}
function fx(o){o.t0=performance.now()+(o.dl||0);PZ.fx.push(o)}
function fxTxt(s,x,y,sz,col){fx({k:'txt',s:s,x:x,y:y,sz:sz||20,col:col,d:950})}
/* ===== 스테이지: 단계마다 목표 1~2개 · 떨어뜨릴 수 있는 물고기 수(lim) 안에 다 채우면 성공 · 어항이 넘치거나 물고기를 다 쓰면 실패 =====
   목표 k: make(t단계 물고기 n마리 만들기) · eat(n번 먹기) · trash(쓰레기 n개 치우기, 쓰레기가 6번째부터 trash번마다) · whole(통째로 꿀꺽 n번) · whale(고래상어 n마리 바다로) · score(n점)
   별: 남은 물고기 30% 이상 ★3 · 10% 이상 ★2 · 그 밖 ★1. 처음 깨면 진주 40+5×단계(최대 150) · 다시 깨면 10 */
var STAGES=[null,/* 떨어뜨리는 물고기는 멸치~고등어(0~3)라 '만들기' 목표는 참돔(4)부터. 마구 떨어뜨리는 봇 4번 중 깬 수(11/30): 1~4 3~4 · 5 3 · 6 1(42번일 때 → 46) · 7 3 · 8 3 · 9 2 · 10 2 · 11 2 · 12 1 — 사람은 겨눠서 이보다 잘 깸 */
  {g:[{k:'eat',n:12}],lim:25},{g:[{k:'make',t:4,n:1}],lim:30},{g:[{k:'whole',n:2}],lim:30},{g:[{k:'trash',n:2}],lim:32,trash:8},
  {g:[{k:'score',n:2500}],lim:34},{g:[{k:'make',t:4,n:2}],lim:46},{g:[{k:'make',t:5,n:1}],lim:48},{g:[{k:'eat',n:30},{k:'make',t:4,n:1}],lim:44},
  {g:[{k:'make',t:4,n:3}],lim:50},{g:[{k:'trash',n:3},{k:'make',t:4,n:1}],lim:48,trash:7},{g:[{k:'make',t:6,n:1}],lim:62},{g:[{k:'whale',n:1}],lim:80}];
function stageDef(n){if(n<STAGES.length)return STAGES[n];var L=n-STAGES.length+1,c=(L-1)%6,u=Math.floor((L-1)/6);/* 13단계부터 여섯 가지를 돌며 조금씩 어려워짐 */
  return [{g:[{k:'make',t:5,n:1+Math.floor(u/2)}],lim:48+u*6},{g:[{k:'make',t:4,n:3+u},{k:'eat',n:40+u*5}],lim:50+u*5},{g:[{k:'trash',n:4+u},{k:'make',t:5,n:1}],lim:55+u*5,trash:7},
    {g:[{k:'score',n:4000+u*800}],lim:40+u*4},{g:[{k:'make',t:6,n:1+Math.floor(u/3)}],lim:58+u*6+Math.floor(u/3)*24},{g:[{k:'whale',n:1}],lim:76+u*6}][c]} /* 1.1.44(12/16 기록: 42단계 '고래상어 2마리'에서 1명이 17번 연속 어항 넘침 — 물고기 수를 늘려도 어항이 먼저 참) → 고래상어 목표는 늘 1마리 */ /* 1.1.41(12/6 기록: 35단계 '6단계 물고기 2마리'를 1명이 5번 중 1번만 — 목표가 두 배로 뛰는데 물고기 수는 +6뿐) → 목표 수가 늘 때 물고기도 그만큼 더(6단계 1마리당 24 · 고래상어 1마리당 36) */
function pzs(){if(!save.pzs)save.pzs={lv:0,st:{}};return save.pzs}
function stageNext(){return pzs().lv+1}
function gProg(q){return q.k==='make'?(PZ.made[q.t]||0):q.k==='eat'?PZ.eats:q.k==='trash'?PZ.trashOut:q.k==='whole'?PZ.whole:q.k==='whale'?PZ.whale:PZ.score}
function goalsDone(){return PZ.goals&&PZ.goals.every(function(q){return gProg(q)>=q.n})}
/* 번역 틀: {n} · {f} · {m} 자리에 숫자/이름(언어마다 어순이 달라 통문장으로 번역) */
function fm(k,o){var t=tr(k);for(var x in o)t=t.split('{'+x+'}').join(o[x]);return t}
function gText(q){return q.k==='make'?fm('{f} {n}마리 만들기',{f:tr(TNAME[q.t]),n:q.n}):q.k==='eat'?fm('물고기 {n}번 먹기',{n:q.n}):q.k==='trash'?fm('쓰레기 {n}개 치우기',{n:q.n}):q.k==='whole'?fm('통째로 꿀꺽 {n}번',{n:q.n}):q.k==='whale'?fm('고래상어 {n}마리 바다로',{n:q.n}):fm('{n}점 넘기기',{n:nfs(q.n)})}
/* 위 카드(스테이지): 목표 아이콘 + 지금/목표 · 아래 줄에 단계 · 남은 물고기 */
function gIcon(q,x,y){if(q.k==='make')fish(x,y,q.t,10,1);else if(q.k==='whale')fish(x,y,7,10,1);else if(q.k==='trash')trash(x,y,8,0);else{g.font='15px sans-serif';g.textAlign='center';g.fillText(q.k==='eat'?'😋':q.k==='whole'?'🍽':'⭐',x,y+5)}}
/* 12/2 UI 점검: 캔버스 글자가 칸보다 길면(독일어 · 러시아어 · 프랑스어 · 아랍어, 360px 폰) 글자 크기를 줄이고 그래도 길면 … 으로 */
/* 12/3 '보관' 칸 이름이 여러 언어에서 '상점(Shop · Магазин · 商店…)'으로 나오던 것(낱말 표의 '보관'이 영어 'Store'를 거쳐 번역됨) → 퍼즐 '잠깐 맡겨 두기' 뜻으로 따로 */
var HOLD={en:'Hold',ja:'キープ',es:'Reserva',vi:'Giữ',ar:'حفظ',ca:'Reserva',cs:'Odložit',da:'Gem',de:'Ablage',el:'Φύλαξη',fi:'Säilö',fr:'Réserve',he:'שמירה',hi:'होल्ड',hr:'Pretinac',hu:'Tároló',id:'Simpan',it:'Riserva',ms:'Simpan',nl:'Bewaar',no:'Lagre',pl:'Schowek',pt:'Reserva',ro:'Rezervă',ru:'Отложить',sk:'Odložiť',sv:'Spara',th:'ช่องเก็บ',tr:'Sakla',uk:'Відкласти',zhs:'暂存',zht:'暫存'};
function holdLb(){try{var l=(typeof SUBL!=='undefined'&&SUBL)||(typeof LANG!=='undefined'?LANG:'ko');return l==='ko'?'보관':HOLD[l]||HOLD.en}catch(e){return '보관'}}
var FT={};function fitT(t,mw,wt,sz,mn){var fk=t+'|'+mw+'|'+wt+'|'+sz+'|'+mn,c=FT[fk];if(c){g.font=c[1];return c[0]}var r=fitT0(t,mw,wt,sz,mn);FT[fk]=[r,g.font];return r}
function fitT0(t,mw,wt,sz,mn){var f=sz;g.font=wt+' '+f+'px Jua,sans-serif';while(f>(mn||9)&&g.measureText(t).width>mw){f-=.5;g.font=wt+' '+f+'px Jua,sans-serif'}if(g.measureText(t).width>mw){while(t.length>1&&g.measureText(t+'…').width>mw)t=t.slice(0,-1);t+='…'}return t}
function goalCard(cx,ty){var G=PZ.goals,n=G.length,cw=n>1?66:110;G.forEach(function(q,i){var x=cx+(i-(n-1)/2)*cw,v=Math.min(gProg(q),q.n),ok=v>=q.n,txt=q.k==='score'?nfs(v):v+'/'+q.n;g.font='900 '+(q.k==='score'||n>1?16:20)+'px Jua,sans-serif';var tw=g.measureText(txt).width;
    gIcon(q,x-tw/2-6,ty+17);g.fillStyle=ok?'#2BAA5B':'#16324A';g.textAlign='left';g.fillText((ok?'✓':'')+txt,x-tw/2+7,ty+23)});
  var left=PZ.lim-PZ.drops;g.textAlign='center';g.fillStyle=left<=5?'#E0405A':'#E08A1E';var gt=fm('{n}단계 · 남은 물고기 {m}',{n:PZ.lv,m:left}),gf=fitT(gt,hudCW()-12,700,12,9);if(gf!==gt)gf=fitT('#'+PZ.lv+' · 🐟 '+left,hudCW()-12,700,12,9);/* 다 안 들어가면 숫자 꼴(남은 물고기 수가 잘리지 않게) */g.fillText(gf,cx,ty+41)}
/* 단계 시작 안내 */
function goalTip(){var b=document.createElement('div');b.className='pzTip';b.innerHTML='<div class="pzCard"><h3>'+fm('스테이지 {n}',{n:PZ.lv})+'</h3><p class="pzGoalH">'+tr('목표')+'</p><ul class="pzGoals">'+PZ.goals.map(function(q){return '<li>'+gText(q)+'</li>'}).join('')+'</ul>'+(hasTrash()?'<p class="pzTrR"><canvas class="pzTrI" width="64" height="64"></canvas><span>'+tr('쓰레기는 아무도 못 먹어요 · 옆에서 물고기가 자라면 치워져요')+'</span></p>':'')+'<p>'+tr('떨어뜨릴 수 있는 물고기')+' <b>'+PZ.lim+'</b></p><p class="pzStarR"><b>★★★</b> '+fm('남은 물고기 {n}마리 이상',{n:Math.ceil(PZ.lim*.3)})+'<br><b>★★<i>★</i></b> '+fm('남은 물고기 {n}마리 이상',{n:Math.ceil(PZ.lim*.1)})+'</p><div class="pzBtns"><button type="button" class="btn">'+tr('시작')+'</button></div></div>';
  el.appendChild(b);var ti=b.querySelector('.pzTrI');if(ti){var g0=g;try{g=ti.getContext('2d');trash(32,32,26,-.25)}catch(e){}g=g0}b.querySelector('.btn').onclick=function(){b.remove();trashHint()}}
/* 1.1.38 늑구 '지우개는 뭐 하는 건지': 쓰레기를 누가 봐도 쓰레기(그물에 걸린 찌그러진 깡통)로 · 시작할 때 쓰레기 위에 말풍선으로 규칙 · 쓰레기를 누르면 다시 */
function hasTrash(){return PZ&&PZ.b&&PZ.b.some(function(o){return o.t<0&&!o.dead})||PZ&&PZ.goals&&PZ.goals.some(function(q){return q.k==='trash'})}
/* 1.1.41(12/6 기록: 처음 한 사람이 102초 동안 29마리를 떨어뜨리고 한 번도 못 자람) 처음 몇 판(클래식 판 수 + 깬 단계 3 미만)에서만:
   10마리 떨어뜨리도록 아무도 못 먹으면 '한 단계 큰 물고기가 바로 아래를 먹어요', 18마리까지 한 번도 안 자라면 '3마리 먹으면 쑥 자라요' 말풍선을 가장 큰 물고기 위에(판마다 한 번씩, 이미 번역된 문구) */
function eatHint(){if(!PZ||PZ.end)return;if(((sv().n|0)+(pzs().lv|0))>=3)return;var k=null;if(!PZ.hE&&PZ.drops>=10&&!PZ.eats){PZ.hE=1;k='한 단계 큰 물고기가 바로 아래 물고기를 먹어요'}else if(!PZ.hG&&PZ.drops>=18&&!PZ.grows){PZ.hG=1;k='3마리 먹으면 쑥 자라요 · 고래상어가 되면 바다로!'}if(!k)return;
  var o=null;PZ.b.forEach(function(q){if(q.t>=0&&!q.dead&&!q.leave&&q.age>.6&&(!o||q.t>o.t||(q.t===o.t&&q.y<o.y)))o=q});if(!o)return;var sz=15,mw=Math.max(140,L0.aw-40),tx=[];g.font='900 '+sz+'px Jua,sans-serif';tr(k).split(/\s*[·・•]\s*/).forEach(function(l){var u;if(/\s/.test(l))u=l.split(/(\s+)/);else{try{u=Array.from(new Intl.Segmenter(undefined,{granularity:'word'}).segment(l),function(q){return q.segment})}catch(_e){u=l.match(/.[\u0300-\u036f\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]*/g)||[l]}}var cur=''; /* 띄어쓰기 없는 말(태국어 · 중국어 · 일본어)은 낱말 단위로 · 위아래 점은 앞 글자에 붙여 */u.forEach(function(w){if(cur&&g.measureText((cur+w).trim()).width>mw){tx.push(cur.trim());cur=w.trim()}else cur+=w});if(cur.trim())tx.push(cur.trim())});fx({k:'tip',ls:tx.slice(0,4),o:o,x:o.x,y:o.y-o.r,sz:sz,d:4500})} /* 좁은 화면 · 긴 언어는 말풍선 안에서 줄바꿈 */
function trashHint(o){if(!PZ)return;o=o||PZ.b.filter(function(q){return q.t<0&&!q.dead})[0];if(!o)return;var y=o.y-o.r-10,x=Math.max(L0.ax+90,Math.min(L0.ax+L0.aw-90,o.x));var tx=tr('쓰레기는 아무도 못 먹어요 · 옆에서 물고기가 자라면 치워져요').split(/\s*[·・•]\s*/);if(tx.length<2)tx=[tx[0]];fx({k:'tip',ls:tx,o:o,x:o.x,y:o.y-o.r,sz:tx.length>1?15:13,d:4200})}
/* 단계 끝: 성공(별 · 진주 · 다음 단계) / 실패(넘침 · 물고기 다 씀 → 다시 하기) */
function sEnd(win,why){if(!PZ||PZ.end)return;PZ.end=true;var S=pzs(),n=PZ.lv,left=PZ.lim-PZ.drops,star=0,pr=0,first=false;
  if(win){star=left>=Math.ceil(PZ.lim*.3)?3:left>=Math.ceil(PZ.lim*.1)?2:1;first=n>S.lv;if(first)S.lv=n;S.st[n]=Math.max(S.st[n]||0,star);pr=Math.floor((first?Math.min(150,40+5*n):10)*(typeof rsLv==='function'?1+.04*rsLv('pz'):1));try{save.pearls+=pr}catch(e){}snd('gem');hp('win')}else hp('lose');
  try{persist()}catch(e){}if(win)try{lbSync()}catch(e){}
  var box=document.createElement('div');box.className='pzEnd';box.innerHTML='<div class="pzCard"><h3>'+(win?fm('스테이지 {n} 성공!',{n:n}):tr('아쉬워요'))+'</h3>'+(win?'<b class="pzStars">'+'★★★'.slice(0,star)+'<i>'+'★★★'.slice(star)+'</i></b>':'<p>'+(why==='over'?tr('어항이 넘쳤어요'):tr('물고기를 다 썼어요'))+'</p>')+
    '<ul class="pzGoals">'+PZ.goals.map(function(q){var v=gProg(q);return '<li class="'+(v>=q.n?'ok':'')+'">'+(v>=q.n?'✓ ':'')+gText(q)+(v>=q.n?'':' ('+(q.k==='score'?nfs(v):v)+')')+'</li>'}).join('')+'</ul>'+(pr?'<p class="pzPr">'+tr('진주')+' +'+nfs(pr)+'</p>':'')+
    '<div class="pzBtns"><button type="button" class="btn ghost" id="pzHome">'+tr('나가기')+'</button><button type="button" class="btn" id="pzAgain">'+(win?tr('다음 단계'):tr('다시 하기'))+'</button></div></div>';
  el.appendChild(box);box.querySelector('#pzHome').onclick=close;box.querySelector('#pzAgain').onclick=function(){box.remove();start('s',win?n+1:n)};
  /* 판 기록(오류 아님 · kind 'pz' · md 's'): 하루 6번까지(클래식과 함께 셈) */try{if(!save.dev){var dk=new Date().toISOString().slice(0,10);if(save.pzLogD!==dk){save.pzLogD=dk;save.pzLogN=0}if((save.pzLogN|0)<6){save.pzLogN=(save.pzLogN|0)+1;save.crashQ=(save.crashQ||[]).concat([{kind:'pz',md:'s',v:APP_VER,at:Date.now(),lv:n,win:win?1:0,why:win?'':why,star:star,sc:PZ.score,dr:PZ.drops,lim:PZ.lim,ea:PZ.eats,top:PZ.top,t:Math.round((Date.now()-PZ.t0)/1000)}]).slice(-40);persist();setTimeout(function(){try{crashSend()}catch(_){}},1500)}}}catch(e){}}
/* 12/2 늑구 '퍼즐 완성도 높이자' → 스테이지 고르기: 깬 단계는 다시 해서 별을 더 받을 수 있게(다시 깨면 진주 10, 원래 규칙 그대로) · 다음 단계는 금빛 · 그 뒤는 안 보임 */
function stageMap(){build();menuClose();var S=pzs(),N=S.lv+1,i,h='';mnu=document.createElement('div');mnu.className='overlay pzMenu';mnu.setAttribute('role','dialog');mnu.setAttribute('aria-modal','true');
  for(i=1;i<=N;i++){var st=S.st[i]||0;h+='<button type="button" class="pzSB'+(i===N?' nx':'')+'" data-n="'+i+'"><b>'+i+'</b><span>'+(i===N?'▶':'★★★'.slice(0,st)+'<i>'+'★★★'.slice(st)+'</i>')+'</span></button>'}
  mnu.innerHTML='<div class="panel pzMPanel"><h1>'+tr('스테이지 고르기')+'</h1><div class="pzSG">'+h+'</div><div class="row"><button type="button" class="btn pzMX">'+tr('닫기')+'</button></div></div>';
  document.body.appendChild(mnu);mnu.querySelector('.pzMX').onclick=function(){menu()};mnu.onclick=function(e){if(e.target===mnu)menuClose()};
  mnu.querySelectorAll('.pzSB').forEach(function(b){b.onclick=function(){var n=+b.getAttribute('data-n');menuClose();start('s',n)}});
  var nx=mnu.querySelector('.pzSB.nx');if(nx)try{nx.scrollIntoView({block:'center'})}catch(e){}}
/* 고르기 창: 클래식(이어 하기 · 새로 시작) · 스테이지(다음 단계) */
var mnu=null;function menuClose(){if(mnu){mnu.remove();mnu=null}}
function menu(){build();menuClose();var s=sv(),S=pzs(),run=save.pzRun&&save.pzRun.s;mnu=document.createElement('div');mnu.className='overlay pzMenu';mnu.setAttribute('role','dialog');mnu.setAttribute('aria-modal','true');/* 1.1.38 늑구 '메뉴칸 생긴 거 통일': 다른 창과 같은 판(금테 · 빨간 리본 제목 · 아래 닫기) */
  mnu.innerHTML='<div class="panel pzMPanel"><h1>'+tr('먹이사슬 퍼즐')+'</h1><p class="lead">'+tr('작은 물고기를 먹여 고래상어까지 키워요')+'</p>'+
    '<button type="button" class="pzMB c" id="pzMC"><b>'+tr('클래식')+'</b><span>'+(run?tr('이어 하기')+' · '+nfs(run.score)+tr('점'):s.best>0?'👑 '+nfs(s.best):tr('어항이 넘칠 때까지 · 나가도 이어서'))+'</span></button>'+
    (run?'<button type="button" class="pzMNew" id="pzMNew">'+tr('새로 시작')+'</button>':'')+
    '<button type="button" class="pzMB s" id="pzMS"><b>'+fm('스테이지 {n}',{n:S.lv+1})+'</b><span>'+(S.lv?fm('깬 단계 {n}',{n:S.lv})+' · ★'+Object.keys(S.st).reduce(function(a,k){return a+(S.st[k]||0)},0):tr('목표를 채우고 다음 단계로'))+'</span></button><div class="row"><button type="button" class="btn pzMX">'+tr('닫기')+'</button></div></div>';
  document.body.appendChild(mnu);mnu.querySelector('.pzMX').onclick=menuClose;mnu.onclick=function(e){if(e.target===mnu)menuClose()};
  mnu.querySelector('#pzMC').onclick=function(){start('c')};mnu.querySelector('#pzMS').onclick=function(){if(S.lv>0)stageMap();else start('s',1)};
  var nw=mnu.querySelector('#pzMNew');if(nw)nw.onclick=function(){if(!confirm(tr('지금 어항은 이 점수로 끝나요. 새로 시작할까요?')))return;start('c');setTimeout(end,60)}}

/* 갈수록 섞임: 30번까지 앞 4종 → 80번까지 참돔 조금 → 그 뒤 더 */
function dropW(){var d=PZ.drops;return d<30?DROPW:d<80?[32,27,21,14,6]:[29,25,21,15,10]}
/* 떨어질 자리: 곧장 아래로 내려가 처음 닿는 곳(물리 굴러감 전) · 닿는 물고기 */
function landAt(x,r){var y=L0.ay+L0.ah-r,hit=null;PZ.b.forEach(function(o){if(o.leave||o.dead)return;var dx=Math.abs(o.x-x),rr2=r+o.r;if(dx>=rr2)return;var yy=o.y-Math.sqrt(rr2*rr2-dx*dx);if(yy<y){y=yy;hit=o}});return {y:y,hit:hit}}
/* 보관: 지금 물고기를 맡기거나 맡긴 것과 바꿈(한 번 떨어뜨릴 때마다 한 번) */
function keepSwap(){if(!PZ||PZ.end||PZ.swapped)return;if(PZ.keep<0){PZ.keep=PZ.cur;PZ.cur=PZ.nxt;PZ.nxt=pickW(dropW())}else{var k=PZ.keep;PZ.keep=PZ.cur;PZ.cur=k}PZ.swapped=true;PZ.keeps++;snd('tap');hp('swap')}
/* 위 점수 카드 폭: 좁은 폰(360px)에선 보관 · 다음 동그라미와 안 겹치게 줄임 */
function hudCW(){return Math.max(110,Math.min(150,L0.W-244))}
function hudTy(){return Math.max(34,Math.round((L0.sat||0)+12),L0.ay-166)}
function keepPos(){var cw=hudCW(),ty=hudTy();return {x:Math.max(86,L0.W/2-cw/2-42),y:ty+20,r:30}}
function drop(){if(!PZ||PZ.end||PZ.cool>0)return;if(PZ.md==='s'&&PZ.drops>=PZ.lim)return;var t=PZ.cur,r=R(t),x=Math.max(L0.ax+r,Math.min(L0.ax+L0.aw-r,PZ.aim));
  PZ.b.push({x:x,y:L0.dropY,vx:0,vy:40,r:r,t:t,face:Math.random()<.5?-1:1,ph:Math.random()*6,age:0,m:false,belly:0});PZ.cur=PZ.nxt;PZ.nxt=pickW(dropW());PZ.swapped=false;
  /* 쓰레기: 25번째부터, 처음엔 14번마다 → 갈수록 7번마다까지. 아무도 못 먹고 쌓임 · 옆에서 물고기가 자라면 치워짐 */if(PZ.drops+1>=PZ.trashAt){var tr0=R(1)*1.05,tx=L0.ax+tr0+Math.random()*(L0.aw-tr0*2);var tro={x:tx,y:L0.dropY-20,vx:(Math.random()-.5)*60,vy:60,r:tr0,t:-1,face:1,ph:0,age:0,m:true,belly:0,rot:Math.random()*6};PZ.b.push(tro);if(!PZ.trHint){PZ.trHint=1;var pz0=PZ;setTimeout(function(){if(PZ===pz0&&!tro.dead)trashHint(tro)},1300)}PZ.trashIn++;PZ.trashAt=PZ.drops+1+(PZ.trGap||Math.max(7,14-Math.floor(PZ.drops/30)))}PZ.cool=.45;PZ.drops++;try{eatHint()}catch(_e){}snd('drop');hp('drop');if(PZ.md==='c'&&PZ.drops%5===0)snap()}
function frame(now){if(!PZ)return;var dt=Math.min(.033,(now-(lastT||now))/1000);lastT=now;
  if(!PZ.end){if(PZ.cool>0)PZ.cool-=dt;var sub=4;for(var s=0;s<sub;s++)step(dt/sub);
    /* 넘침: 떨어진 지 1초 넘은 물고기가 점선 위에 있으면 시간 셈 */var over=PZ.b.some(function(o){return o.age>1&&o.y-o.r<L0.line});var dz0=PZ.danger;PZ.danger=over?PZ.danger+dt:Math.max(0,PZ.danger-dt*2);if(over&&dz0<=0)hp('warn');else if(over&&Math.floor(PZ.danger/.45)>Math.floor(dz0/.45))hp('beat');if(PZ.danger>DANGER_T)end();
    if(PZ.md==='s'&&!PZ.end){if(goalsDone())sEnd(true);else if(PZ.drops>=PZ.lim&&!PZ.b.some(function(o){return o.age<1.6&&!o.leave}))sEnd(false,'moves')}}
  draw(now);raf=requestAnimationFrame(frame)}
function cover(im,x,y,w,h){var k=Math.max(w/im.width,h/im.height),dw=im.width*k,dh=im.height*k;g.drawImage(im,x+(w-dw)/2,y+h-dh,dw,dh)}
function uiCard(x,y,w,h,r){g.save();rr(x,y+3,w,h,r);g.fillStyle='#16324A';g.fill();rr(x,y,w,h,r);g.fillStyle='#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();g.restore()}
/* 구운 배경: BK.a = 바다 배경, BK.b = 어항(테두리 · 물 · 모래 · 장식 · 유리 빛). 크기 · 그림 불러옴이 바뀔 때만 다시 그림 */
var BK={};function bake(W,H){var ks=['bg','coral','fan','shell','star'],key=W+'x'+H+'@'+DPR+':'+ks.map(function(k){return art(k)?1:0}).join('')+':'+L0.ax+','+L0.ay+','+L0.aw;if(BK.key===key)return;BK.key=key;
  function mk(){var c=document.createElement('canvas');c.width=Math.round(W*DPR);c.height=Math.round(H*DPR);var x=c.getContext('2d');x.setTransform(DPR,0,0,DPR,0,0);return {c:c,x:x}}var g0=g,A=mk(),B=mk();
  try{g=A.x;var bgi=art('bg');if(bgi){g.fillStyle='#2BA6C9';g.fillRect(0,0,W,H);cover(bgi,0,0,W,H)}else{var gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2BA6C9');gr.addColorStop(1,'#0F5E8C');g.fillStyle=gr;g.fillRect(0,0,W,H)}
  var sh=g.createLinearGradient(0,0,0,H);sh.addColorStop(0,'rgba(8,40,90,.6)');sh.addColorStop(.35,'rgba(8,40,90,.3)');sh.addColorStop(1,'rgba(8,30,70,.45)');g.fillStyle=sh;g.fillRect(0,0,W,H);
  g=B.x;var ax=L0.ax,ay=L0.ay,aw=L0.aw,ah=L0.ah;g.save();
  rr(ax-9,ay-9+4,aw+18,ah+18,26);g.fillStyle='rgba(22,50,74,.9)';g.fill();rr(ax-9,ay-9,aw+18,ah+18,26);g.fillStyle='#EAF7FF';g.fill();g.lineWidth=3;g.strokeStyle='#16324A';g.stroke();
  rr(ax,ay,aw,ah,18);g.save();g.clip();var wg=g.createLinearGradient(0,ay,0,ay+ah);wg.addColorStop(0,'#2F86C4');wg.addColorStop(.55,'#1C5E9E');wg.addColorStop(1,'#123F74');g.fillStyle=wg;g.fillRect(ax,ay,aw,ah);
  if(bgi){g.globalAlpha=.16;cover(bgi,ax,ay,aw,ah);g.globalAlpha=1}
  var sy=ay+ah-22;var sg=g.createLinearGradient(0,sy,0,ay+ah);sg.addColorStop(0,'#F6E2AE');sg.addColorStop(1,'#E0BE7C');g.fillStyle=sg;g.beginPath();g.moveTo(ax,sy+6);for(var sx=0;sx<=aw;sx+=aw/8)g.quadraticCurveTo(ax+sx-aw/16,sy-4+(sx/aw*8|0)%2*6,ax+sx,sy+4);g.lineTo(ax+aw,ay+ah);g.lineTo(ax,ay+ah);g.closePath();g.fill();
  var dc=[['coral',.02,.2],['fan',.78,.2],['shell',.4,.15],['star',.62,.09]];dc.forEach(function(q){var im=art(q[0]);if(!im)return;var w=aw*q[2],h=w*im.height/im.width;g.drawImage(im,ax+aw*q[1],ay+ah-h-4,w,h)});
  g.globalAlpha=.18;g.fillStyle='#fff';g.fillRect(ax+aw*.06,ay+8,aw*.035,ah-40);g.fillRect(ax+aw*.11,ay+8,aw*.012,ah-40);g.globalAlpha=1;g.restore();g.restore();}finally{g=g0}BK.a=A.c;BK.b=B.c}
function draw(now){var W=L0.W,H=L0.H,i;g.setTransform(DPR,0,0,DPR,0,0);var shk=PZ&&PZ.shk?1-(performance.now()-PZ.shk)/240:0;if(shk>0)g.translate((Math.random()-.5)*8*shk,(Math.random()-.5)*8*shk);else if(PZ)PZ.shk=0; /* 1.1.45 큰 물고기 · 고래상어 때 살짝 흔들림 */
  /* 12/2 늑구 '퍼즐 렉걸려' → 안 움직이는 배경 · 어항은 한 번만 그려 두고 매 프레임엔 붙이기만(그림 확대 · 그라데이션을 매번 다시 그리던 것) */var bgi=art('bg');bake(W,H);g.drawImage(BK.a,0,0,W,H);
  /* 빛줄기 */g.save();g.globalCompositeOperation='lighter';for(i=0;i<4;i++){var lx=W*(.15+i*.25)+Math.sin(now/2600+i)*20;var lg=g.createLinearGradient(0,0,0,H*.8);lg.addColorStop(0,'rgba(255,255,255,.10)');lg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=lg;g.beginPath();g.moveTo(lx-14,0);g.lineTo(lx+14,0);g.lineTo(lx+70,H*.8);g.lineTo(lx-10,H*.8);g.closePath();g.fill()}g.restore();
  /* 위: 점수 카드(가운데) · 다음(오른쪽) */var ty=hudTy();var cw=hudCW();uiCard(W/2-cw/2,ty-8,cw,56,18);g.textAlign='center';if(PZ.md==='s')goalCard(W/2,ty);else{g.fillStyle='#16324A';g.font='900 28px Jua,sans-serif';g.fillText(nfs(Math.round(PZ.shown)),W/2,ty+24);g.font='700 12px Jua,sans-serif';g.fillStyle='#E08A1E';g.fillText('👑 '+nfs(Math.max(sv().best,PZ.score)),W/2,ty+41)}
  var nx=Math.min(W-86,W/2+cw/2+42),ny=ty+20;g.save();g.beginPath();g.arc(nx,ny+3,30,0,7);g.fillStyle='#16324A';g.fill();g.beginPath();g.arc(nx,ny,30,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();g.restore();fish(nx,ny+3,PZ.nxt,20,1);g.fillStyle='#16324A';g.fillText(fitT(tr('다음'),34,900,11,7),nx,ny-17);
  var KP=keepPos();g.save();g.globalAlpha=PZ.swapped?.55:1;g.beginPath();g.arc(KP.x,KP.y+3,30,0,7);g.fillStyle='#16324A';g.fill();g.beginPath();g.arc(KP.x,KP.y,30,0,7);g.fillStyle=PZ.keep<0?'#FFF4D6':'#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();if(PZ.keep>=0)fish(KP.x,KP.y+3,PZ.keep,20,1);else{g.fillStyle='rgba(22,50,74,.45)';g.font='900 20px sans-serif';g.fillText('⇅',KP.x,KP.y+10)}g.fillStyle='#16324A';g.fillText(fitT(holdLb(),34,900,11,7),KP.x,KP.y-17);g.restore();
  /* 어항(구워 둔 것) */var ax=L0.ax,ay=L0.ay,aw=L0.aw,ah=L0.ah;g.drawImage(BK.b,0,0,W,H);
  /* 넘침 선 */g.save();g.setLineDash([10,8]);g.lineWidth=3;var dz=PZ.danger>0;g.strokeStyle=dz?'rgba(255,70,100,'+(.55+.45*Math.sin(now/90))+')':'rgba(255,255,255,.55)';g.beginPath();g.moveTo(ax+6,L0.line);g.lineTo(ax+aw-6,L0.line);g.stroke();g.restore();
  /* 겨누기: 지금 물고기 + 떨어질 길 */if(!PZ.end){var r=R(PZ.cur),x=Math.max(ax+r,Math.min(ax+aw-r,PZ.aim));g.save();g.setLineDash([3,8]);g.lineCap='round';g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;var LA=landAt(x,r);g.beginPath();g.moveTo(x,L0.dropY+r+4);g.lineTo(x,Math.max(L0.dropY+r+4,LA.y-r-2));g.stroke();g.restore();
    var h=LA.hit,rel=h&&h.t>=0?(h.t===PZ.cur+1?'eaten':h.t===PZ.cur-1?'eat':''):'';g.save();g.globalAlpha=.4;fish(x,LA.y,PZ.cur,r,1,1);g.restore();g.save();g.setLineDash([6,5]);g.lineWidth=3;g.strokeStyle=rel?'#7CFFB0':'rgba(255,255,255,.65)';g.beginPath();g.arc(x,LA.y,r,0,7);g.stroke();g.restore();
    if(rel){var pulse=1+.08*Math.sin(now/120);g.save();g.lineWidth=4;g.strokeStyle='#7CFFB0';g.beginPath();g.arc(h.x,h.y,h.r*pulse+3,0,7);g.stroke();var mx=(x+h.x)/2,my=(LA.y+h.y)/2;g.font='900 13px Jua,sans-serif';var lb=tr('냠!'),lw=g.measureText(lb).width+14;g.fillStyle='#16324A';rr(mx-lw/2,my-11,lw,22,11);g.fill();g.fillStyle='#7CFFB0';g.textAlign='center';g.fillText(lb,mx,my+5);g.restore()}
    fish(x,L0.dropY+Math.sin(now/300)*3,PZ.cur,r,1,PZ.cool>0?.5:1)}
  for(i=0;i<PZ.b.length;i++){var o=PZ.b[i],gk=o.gulp?Math.max(0,1-(now-o.gulp)/260):0,tl=o.t<0?o.rot:Math.sin(now/600+o.ph)*.08;fish(o.x,o.y,o.t,o.r*(1+gk*.14),o.face,1,tl);
    if(o.belly){for(var d=0;d<EATN-1;d++){var bx3=o.x-o.r*.16+d*o.r*.32,by3=o.y+o.r*.74,br=Math.max(3.5,o.r*.12);g.beginPath();g.arc(bx3,by3,br+1.5,0,7);g.fillStyle='#16324A';g.fill();g.beginPath();g.arc(bx3,by3,br,0,7);g.fillStyle=d<o.belly?'#FF8A3D':'#fff';g.fill()}}}
  PZ.fx=PZ.fx.filter(function(f){var k=(now-f.t0)/f.d;if(k<0)return true;if(k>=1)return false;g.save();
    if(f.k==='tip'){if(f.o&&!f.o.dead){f.x=f.o.x;f.y=f.o.y-f.o.r}var ka=k<.85?1:1-(k-.85)/.15;g.globalAlpha=ka;g.font='900 '+f.sz+'px Jua,sans-serif';g.textAlign='center';var lw2=0;f.ls.forEach(function(t1){lw2=Math.max(lw2,g.measureText(t1).width)});var bh=f.ls.length*(f.sz+6)+12,bw=lw2+24,bx=Math.max(L0.ax+4,Math.min(L0.ax+L0.aw-bw-4,f.x-bw/2)),by=f.y-bh-10;g.fillStyle='rgba(255,250,236,.97)';rr(bx,by,bw,bh,12);g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();g.beginPath();var tx2=Math.max(bx+14,Math.min(bx+bw-14,f.x));g.moveTo(tx2-7,by+bh-1);g.lineTo(tx2,by+bh+9);g.lineTo(tx2+7,by+bh-1);g.closePath();g.fillStyle='rgba(255,250,236,.97)';g.fill();g.stroke();g.fillStyle='rgba(255,250,236,1)';g.fillRect(tx2-6,by+bh-3,12,3);f.ls.forEach(function(t1,i){g.fillStyle=i?'#3D5A70':'#C0392B';g.fillText(t1,bx+bw/2,by+6+(i+1)*(f.sz+6)-6)})}else if(f.k==='txt'){g.globalAlpha=1-k*k;g.fillStyle=f.col||'#fff';g.font='900 '+f.sz+'px Jua,sans-serif';g.textAlign='center';g.lineJoin='round';g.lineWidth=6;g.strokeStyle='#16324A';g.strokeText(f.s,f.x,f.y-k*36);g.fillText(f.s,f.x,f.y-k*36)}
    else if(f.k==='ring'){g.globalAlpha=1-k;g.strokeStyle=f.col||'#FFE07A';g.lineWidth=5*(1-k)+1;g.beginPath();g.arc(f.x,f.y,f.r*(.6+k*.7),0,7);g.stroke()}
    else if(f.k==='bub'){g.globalAlpha=(1-k)*.9;var bi=art('bub'),yy=f.y-f.vy*k,ss=f.s*(1+k*.5);if(bi)g.drawImage(bi,f.x-ss,yy-ss,ss*2,ss*2);else{g.beginPath();g.arc(f.x,yy,ss,0,7);g.strokeStyle='#fff';g.stroke()}}
    else if(f.k==='burst'){var bu=art('burst');g.globalAlpha=1-k;g.globalCompositeOperation='lighter';var rs=f.r*(.6+k*.8);if(bu)g.drawImage(bu,f.x-rs,f.y-rs,rs*2,rs*2)}g.restore();return true});
  /* 아래: 먹이사슬 줄 — 누가 누구를 먹는지 *//* 12/2 먹이사슬 줄 크게: 물고기 아이콘 30→최대 42 · 지금까지 키운 가장 큰 단계에 금빛 테 · 아직 못 키운 단계는 흐리게 *//* 1.1.44 가로 화면: 어항 오른쪽에 4개씩 두 줄 */
  var land=L0.land,gap=8,per=land?4:TIERS.length,fs,pw,ph,cx,top0;
  if(land){fs=Math.max(22,Math.min(42,(W-(ax+aw)-52)/per-gap));pw=per*(fs+gap)+20;ph=2*(fs+14)+40;cx=Math.min(W-16-pw/2,(ax+aw+W)/2);top0=Math.round(ay+ah/2-ph/2)}
  else{fs=Math.max(22,Math.min(42,(W-40)/TIERS.length-gap,H-(ay+ah)-62));pw=TIERS.length*(fs+gap)+20;ph=fs+44;cx=W/2;top0=ay+ah+12}
  g.save();rr(cx-pw/2,top0,pw,ph,18);g.fillStyle='rgba(6,34,70,.62)';g.fill();g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.22)';g.stroke();g.restore();
  g.fillStyle='#fff';g.textAlign='center';g.fillText(fitT(tr('한 단계 큰 물고기가 바로 아래 물고기를 먹어요'),pw-24,700,13,9),cx,top0+19);
  for(i=0;i<TIERS.length;i++){var cI=i%per,rI=Math.floor(i/per),fx0=cx+(cI-(per-1)/2)*(fs+gap),fy=top0+30+fs/2+rI*(fs+14),got=i<=PZ.top;
    if(i===PZ.top){g.save();g.beginPath();g.arc(fx0,fy+2,fs/2+4,0,7);g.fillStyle='rgba(255,224,122,.28)';g.fill();g.lineWidth=2.5;g.strokeStyle='#FFE07A';g.stroke();g.restore()}
    fish(fx0,fy+2,i,fs/2,1,got?1:.32);
    if(i<TIERS.length-1&&cI<per-1){g.fillStyle=got&&i<PZ.top?'rgba(255,255,255,.9)':'rgba(255,255,255,.45)';g.font='900 13px sans-serif';g.fillText('›',fx0+fs/2+gap/2,fy+7)}}
  if(PZ.flash){var fa=1-(performance.now()-PZ.flash)/380;if(fa>0){g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='rgba(255,255,255,'+(.55*fa).toFixed(3)+')';g.fillRect(0,0,W,H)}else PZ.flash=0} /* 1.1.45 고래상어: 화면 번쩍 */
  if(PZ.shown<PZ.score)PZ.shown=Math.min(PZ.score,PZ.shown+Math.max(1,(PZ.score-PZ.shown)*.18))}
/* 손가락: 어디든 누르고 좌우로 움직여 겨누기 · 떼면 떨어뜨림 */
function pt(e){var t=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0]||e;return {x:t.clientX,y:t.clientY}}
function down(e){if(!PZ||PZ.end)return;if(e.target&&e.target.tagName==='BUTTON')return;var q0=pt(e),KP=keepPos();var tq=PZ.b&&PZ.b.filter(function(o){return o.t<0&&!o.dead&&Math.hypot(o.x-q0.x,o.y-q0.y)<o.r+4})[0];if(tq&&!(PZ.tht>Date.now())){PZ.tht=Date.now()+3600;trashHint(tq)}if(Math.hypot(q0.x-KP.x,q0.y-KP.y)<KP.r+10){keepSwap();e.preventDefault();return}PZ.hold=true;PZ.aim=pt(e).x;PZ.aimC=null;e.preventDefault()}
function mv(e){if(!PZ||!PZ.hold)return;PZ.aim=pt(e).x;var st=Math.max(14,R(PZ.cur)),cell=Math.floor(PZ.aim/st);if(PZ.aimC!=null&&cell!==PZ.aimC)hp('tick');PZ.aimC=cell;e.preventDefault()}
function up(e){if(!PZ||!PZ.hold)return;PZ.hold=false;PZ.aim=pt(e).x;drop();e.preventDefault()}
function end(){if(!PZ||PZ.end)return;if(PZ.md==='s'){sEnd(false,'over');return}PZ.end=true;delete save.pzRun;var s=sv(),nb=PZ.score>s.best;s.n++;s.sum+=PZ.score;if(nb)s.best=PZ.score;var pr=Math.floor(Math.min(150,PZ.score/200)*(typeof rsLv==='function'?1+.04*rsLv('pz'):1));/* 바다 연구 '퍼즐 손재주' */try{save.pearls+=pr}catch(e){}try{persist()}catch(e){}hp('lose');
  /* 랭킹 '퍼즐' 탭: 이번 주 최고는 save.wk.puz, 역대 최고는 save.pz.best → gf_submit(_week) mode 'puz' */try{if(nb){s.bt=PZ.top;persist()}wkBest('puz',PZ.score,TIERS[PZ.top])}catch(e){}/* s.bt = 최고 기록 판에서 가장 크게 키운 단계(랭킹에 나오는 물고기) */
  var box=document.createElement('div');box.className='pzEnd';box.innerHTML='<div class="pzCard"><h3>'+(nb?tr('새 기록!'):tr('어항이 넘쳤어요'))+'</h3><b class="pzSc">'+nfs(PZ.score)+'</b><p>'+tr('최고')+' '+nfs(s.best)+' · '+tr('가장 큰 물고기')+' <i class="pzTop"></i> '+tr(TNAME[PZ.top])+'</p><p class="pzPr">'+tr('진주')+' +'+nfs(pr)+'</p><div class="pzRk"><span class="pzRkT"></span><button type="button" class="pzRkB" id="pzRank">🏆 '+tr('랭킹')+' ›</button></div><div class="pzBtns"><button type="button" class="btn ghost" id="pzHome">'+tr('나가기')+'</button><button type="button" class="btn" id="pzAgain">'+tr('다시 하기')+'</button></div></div>';
  el.appendChild(box);var tp=box.querySelector('.pzTop'),pc=pic(PZ.top,40);if(pc){var im=new Image();im.src=pc.toDataURL();im.width=40;im.height=40;tp.appendChild(im)}
  box.querySelector('#pzHome').onclick=close;box.querySelector('#pzRank').onclick=function(){close();setTimeout(function(){try{lbPer='week';showTab('rec');lbShow('puz')}catch(e){}},0)};
  /* 이번 주 순위: 바로 올리고 받은 순위를 끝 화면에(인터넷 없으면 단추만) */try{lbNow(function(x){var t=box.querySelector('.pzRkT');if(t&&x&&x.rank)t.textContent=T('내 순위 ')+nfs(x.rank)+T('위')+(x.total?T(' / 이번 주 ')+nfs(x.total)+T('명'):'')})}catch(e){}try{lbSync()}catch(e){}
  box.querySelector('#pzAgain').onclick=function(){box.remove();start('c')};
  /* 판 기록(오류 아님 · kind 'pz'): 하루 6판까지 · 서버 gf_crash 에 쌓임 */try{if(!save.dev){var dk=new Date().toISOString().slice(0,10);if(save.pzLogD!==dk){save.pzLogD=dk;save.pzLogN=0}if((save.pzLogN|0)<6){save.pzLogN=(save.pzLogN|0)+1;save.crashQ=(save.crashQ||[]).concat([{kind:'pz',md:'c',v:APP_VER,at:Date.now(),sc:PZ.score,dr:PZ.drops,ea:PZ.eats,gr:PZ.grows,wo:PZ.whole,ti:PZ.trashIn,to:PZ.trashOut,kp:PZ.keeps,top:PZ.top,wh:PZ.whale,t:Math.round((Date.now()-PZ.t0)/1000),n:s.n}]).slice(-40);persist();setTimeout(function(){try{crashSend()}catch(_){}},1500)}}}catch(e){}}
function build(){if(el)return;var st=document.createElement('style');st.textContent='#pzl{position:fixed;inset:0;z-index:60;background:#0b2a55;touch-action:none;-webkit-user-select:none;user-select:none}#pzl canvas{position:absolute;left:0;top:0}#pzX{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;color:#16324A;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}#pzHelp{position:absolute;right:calc(12px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;color:#16324A;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}'+
    '.pzEnd,.pzTip{position:absolute;inset:0;display:grid;place-items:center;background:rgba(4,16,36,.55);z-index:3}.pzCard{background:#FFF8E8;border:3px solid #16324A;border-radius:22px;box-shadow:0 6px 0 #16324A;padding:22px 20px;width:min(86vw,340px);text-align:center;font-family:Jua,sans-serif;color:#16324A}.pzCard h3{margin:0 0 6px;font-size:24px}.pzSc{display:block;font-size:46px;color:#FF7A3D;margin:4px 0}.pzCard p{margin:6px 0;font-size:16px}.pzTrR{display:flex;align-items:center;gap:8px;text-align:left;background:#EEF5FB;border-radius:14px;padding:6px 10px;font-size:14px!important}.pzTrR .pzTrI{position:static!important;inset:auto!important;width:40px!important;height:40px!important;flex:none;touch-action:auto}.pzTop img{vertical-align:middle}.pzPr{color:#1F84C9}.pzBtns{display:flex;gap:10px;justify-content:center;margin-top:14px}.pzRk{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:8px;font-size:15px}.pzRkT:empty{display:none}.pzRkT{color:#16324A}.pzRkB{border:2px solid #16324A;border-radius:12px;background:#FFE07A;color:#16324A;font:inherit;font-size:15px;padding:5px 12px;box-shadow:0 2px 0 #16324A}.pzBtns .btn{flex:1}.pzTip ul{text-align:left;padding-left:20px;margin:8px 0;line-height:1.45;font-size:15px}.pzGoals{list-style:none;padding:0!important;margin:8px 0;text-align:center!important;font-size:17px}.pzGoals li{margin:4px 0}.pzGoals li.ok{color:#2BAA5B}.pzGoalH{color:#E08A1E;margin-bottom:0!important}.pzStars{display:block;font-size:40px;color:#FFB800;letter-spacing:4px;margin:2px 0;-webkit-text-stroke:1.5px #16324A}.pzStars i{font-style:normal;color:#D8D2C4}'+
    '.pzMenu{z-index:61;place-items:center}.pzMPanel{max-width:420px}.pzMPanel .row{margin-top:14px}.pzMenu .pzCard{position:relative}.pzMB{display:block;width:100%;margin:10px 0 0;padding:14px 10px;border:0;border-radius:22px;box-shadow:0 0 0 3px #0B2C4A,0 5px 0 3px #0B2C4A,inset 0 3px 0 rgba(255,255,255,.45);color:#fff;font-family:Jua,sans-serif;text-align:center}.pzMB b{display:block;font-size:24px;font-weight:400;text-shadow:0 2px 0 #16324A,0 0 3px #16324A}.pzMB span{display:block;font-size:14px;margin-top:2px;text-shadow:0 1px 2px rgba(22,50,74,.8)}.pzMB.c{background:linear-gradient(165deg,#C9B5FF,#5B3FC4)}.pzMB.s{background:linear-gradient(165deg,#9FE3C2,#1F9E6E)}.pzSG{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-height:52vh;overflow-y:auto;padding:6px 4px 10px;margin-top:6px}.pzSB{border:0;border-radius:16px;padding:8px 2px 6px;background:linear-gradient(165deg,#9FE3C2,#1F9E6E);box-shadow:0 0 0 2.5px #0B2C4A,0 4px 0 2.5px #0B2C4A,inset 0 2px 0 rgba(255,255,255,.45);color:#fff;font-family:Jua,sans-serif}.pzSB b{display:block;font-size:22px;font-weight:400;text-shadow:0 2px 0 #16324A}.pzSB span{display:block;font-size:13px;color:#FFE07A;text-shadow:0 1px 0 #16324A;letter-spacing:1px}.pzSB span i{font-style:normal;color:rgba(255,255,255,.35)}.pzSB.nx{background:linear-gradient(165deg,#FFE58A,#F0A01E)}.pzSB.nx span{color:#fff}.pzStarR{font-size:13px;line-height:1.7;color:#56627C}.pzStarR b{color:#F0A01E;letter-spacing:1px}.pzStarR i{font-style:normal;color:#D8D2C4}.pzMNew{margin:8px auto 0;display:block;border:0;background:none;color:#5B3FC4;font:inherit;font-size:14px;text-decoration:underline}';document.head.appendChild(st);
  try{if(typeof COV!=='undefined'&&COV.ids.indexOf('pzl')<0)COV.ids.push('pzl')}catch(e){}el=document.createElement('div');el.id='pzl';el.hidden=true;el.innerHTML='<canvas></canvas><button type="button" id="pzX" aria-label="'+tr('나가기')+'">✕</button><button type="button" id="pzHelp" aria-label="'+tr('방법')+'">?</button>';document.body.appendChild(el);cv=el.querySelector('canvas');g=cv.getContext('2d');
  cv.addEventListener('touchstart',down,{passive:false});cv.addEventListener('touchmove',mv,{passive:false});cv.addEventListener('touchend',up,{passive:false});cv.addEventListener('touchcancel',function(){if(PZ)PZ.hold=false});
  cv.addEventListener('mousedown',down);addEventListener('mousemove',function(e){if(PZ&&PZ.hold)mv(e)});addEventListener('mouseup',function(e){if(PZ&&PZ.hold)up(e)});
  el.querySelector('#pzX').onclick=function(){if(PZ&&!PZ.end&&PZ.md==='s'&&PZ.drops>0&&!confirm(tr('그만할까요? 이 단계는 처음부터 다시 해야 해요')))return;close()};
  document.addEventListener('visibilitychange',function(){if(document.hidden)snap()});el.querySelector('#pzHelp').onclick=help;
  addEventListener('resize',function(){if(el&&!el.hidden)lay()})}
function help(){var b=document.createElement('div');b.className='pzTip';b.innerHTML='<div class="pzCard"><h3>'+tr('먹이사슬 퍼즐')+'</h3><ul><li>'+tr('손가락을 좌우로 움직여 자리를 고르고, 떼면 물고기가 떨어져요')+'</li><li>'+tr('한 단계 큰 물고기가 바로 아래 물고기를 꿀꺽 먹어요')+'</li><li>'+tr('3마리 먹으면 쑥 자라요 · 고래상어가 되면 바다로!')+'</li><li>'+tr('배부른 물고기를 먹으면 배부름까지 통째로 넘어와요')+'</li><li>'+tr('쓰레기는 아무도 못 먹어요 · 옆에서 물고기가 자라면 치워져요')+'</li><li>'+tr('같은 물고기끼리는 그냥 부딪혀요')+'</li><li>'+tr('보관 칸을 누르면 지금 물고기를 맡겨 두고 나중에 꺼내 써요')+'</li><li>'+tr('떨어질 자리가 미리 보여요 · 초록 표시면 먹고 먹혀요')+'</li><li>'+tr('물고기가 점선 위로 넘치면 끝')+'</li></ul><div class="pzBtns"><button type="button" class="btn">'+tr('좋아요')+'</button></div></div>';el.appendChild(b);b.querySelector('button').onclick=function(){b.remove()}}
/* 시작: md 'c' 클래식(이어 하기가 있으면 ⚡ 없이 이어서) · 's' 스테이지 lv단계(⚡1) */
/* 1.1.41(12/6 기록: 한 판 3307초 · 1464초) 판 시간에 앱을 내려 둔 시간까지 들어가던 것 → 화면이 꺼져 있던 동안은 빼고 셈 */
var pzHid=0;document.addEventListener('visibilitychange',function(){try{if(document.hidden){pzHid=Date.now()}else{if(pzHid&&PZ&&!PZ.end&&PZ.t0)PZ.t0+=Date.now()-pzHid;pzHid=0}}catch(e){}});
function fresh(md,lv){var o={md:md||'c',lv:lv||0,b:[],fx:[],score:0,shown:0,drops:0,eats:0,grows:0,whale:0,whole:0,trashIn:0,trashOut:0,trashAt:25,trGap:0,keep:-1,swapped:false,keeps:0,top:0,seen:3,chain:0,lastM:0,cool:0,danger:0,hold:false,end:false,aim:L0.W/2,t0:Date.now(),cur:pickW([1,1]),nxt:pickW(DROPW),made:[],goals:null,lim:0};
  if(o.md==='s'){var d=stageDef(o.lv);o.goals=d.g;o.lim=d.lim;if(d.trash){o.trashAt=6;o.trGap=d.trash}}return o}
function start(md,lv){build();md=md||'c';var run=md==='c'&&save.pzRun&&save.pzRun.s?save.pzRun:null;
  if(!run&&pzFree()){save.pzFreeD=pzDay();try{persist()}catch(e){}try{crumb('pzFree')}catch(e){}} /* 1.1.44 하루 첫 판은 ⚡ 없이 */
  else if(!run&&typeof useEnergy==='function'&&!useEnergy()){try{noEnergy()}catch(e){}return}
  try{var mp=$('modePick');if(mp)mp.hidden=true}catch(e){}menuClose();el.hidden=false;lay();
  PZ=fresh(md,md==='s'?(lv||stageNext()):0);if(run)restore(run);
  cancelAnimationFrame(raf);lastT=0;raf=requestAnimationFrame(frame);
  if(md==='s')goalTip();else if(!sv().n&&!sv().tip){sv().tip=1;help()}}
/* 클래식 이어 하기: 어항 속 물고기 자리(어항 폭 기준) · 점수 · 보관/다음 · 센 것들 */
function snap(){if(!PZ||PZ.md!=='c'||PZ.end||!L0.aw)return;try{var k=['score','drops','eats','grows','whale','whole','trashIn','trashOut','trashAt','keep','keeps','top','seen','cur','nxt','made'],o={};k.forEach(function(q){o[q]=PZ[q]});o.el=Date.now()-PZ.t0;
  save.pzRun={v:1,at:Date.now(),s:o,b:PZ.b.filter(function(q){return !q.leave&&!q.dead}).map(function(q){return [Math.round((q.x-L0.ax)/L0.aw*1e4)/1e4,Math.round((q.y-L0.ay)/L0.aw*1e4)/1e4,q.t,q.belly||0,q.face||1,Math.round((q.rot||0)*100)/100]})};persist()}catch(e){}}
function restore(run){try{var o=run.s;Object.keys(o).forEach(function(q){if(q!=='el')PZ[q]=o[q]});PZ.made=o.made||[];PZ.t0=Date.now()-(o.el||0);PZ.shown=PZ.score;
  PZ.b=run.b.map(function(a){var t=a[2];return {x:L0.ax+a[0]*L0.aw,y:L0.ay+a[1]*L0.aw,vx:0,vy:0,r:t<0?R(1)*1.05:R(t),t:t,face:a[4]||1,ph:Math.random()*6,age:0,m:t<0,belly:a[3]||0,rot:a[5]||0,ld:1}})}catch(e){PZ.b=[]}}
function close(){if(PZ&&PZ.md==='c'&&!PZ.end)snap();if(el){el.hidden=true;var e=el.querySelector('.pzEnd');if(e)e.remove()}cancelAnimationFrame(raf);PZ=null;try{if(typeof energyUI==='function')energyUI()}catch(e){}try{if(typeof hudHome==='function')hudHome()}catch(e){}}
/* 싱글 모드 고르기 창에 넷째 카드 */
function card(){var mp=document.getElementById('modePick');if(!mp||document.getElementById('mpPuz'))return;if(!document.getElementById('pzCss')){var cs=document.createElement('style');cs.id='pzCss';cs.textContent='#modePick .mcard.puz{grid-column:1/-1;background:radial-gradient(circle at 88% 20%,rgba(255,255,255,.3) 0 7%,transparent 7.5%),radial-gradient(circle at 79% 36%,rgba(255,255,255,.2) 0 4%,transparent 4.5%),linear-gradient(165deg,#C9B5FF 0%,#8A6CF0 55%,#5B3FC4 100%)}#modePick .mcard.puz .mc-tx b,#modePick .mcard.puz .mc-sub{color:#fff}';document.head.appendChild(cs)}var row=mp.querySelector('.mpick > .row');if(!row)return;
  var b=document.createElement('button');b.className='mcard puz';b.id='mpPuz';b.type='button';
  b.innerHTML='<i class="mc-ico" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="34" rx="7" fill="#DFF3FF" stroke="#16324A" stroke-width="3"/><circle cx="16" cy="34" r="5" fill="#9ADCF7" stroke="#16324A" stroke-width="2.5"/><circle cx="27" cy="31" r="8" fill="#FFB27A" stroke="#16324A" stroke-width="2.5"/><circle cx="20" cy="18" r="4" fill="#9ADCF7" stroke="#16324A" stroke-width="2.5"/><path d="M20 24v3" stroke="#16324A" stroke-width="2.5" stroke-linecap="round"/></svg></i><span class="mc-tx"><b>'+tr('먹이사슬 퍼즐')+'</b><span class="mc-sub">'+tr('작은 물고기를 먹여 고래상어까지 키워요')+'</span></span><i class="mc-go" aria-hidden="true">›</i><span class="mc-foot"><em class="mc-meta" id="mpPuzMeta"></em><em class="mc-cost">⚡1</em></span><em class="mcbeta">'+tr('새 모드')+'</em>';
  row.parentNode.insertBefore(b,row);b.addEventListener('click',menu);meta()}
function pzDay(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function pzFree(){return save.pzFreeD!==pzDay()}
function meta(){try{var cc=document.querySelector('#mpPuz .mc-cost');if(cc)cc.textContent=pzFree()?'⚡0':'⚡1'}catch(e){}var m=document.getElementById('mpPuzMeta');if(m){var s=sv(),lv=pzs().lv;m.textContent=save.pzRun&&save.pzRun.s?tr('이어 하기')+' · '+nfs(save.pzRun.s.score):s.best>0||lv?(s.best>0?tr('최고 기록')+' '+nfs(s.best):'')+(s.best>0&&lv?' · ':'')+(lv?fm('스테이지 {n}',{n:lv}):''):tr('처음 도전해 보세요')}}
function hook(){card();var mp=document.getElementById('modePick');if(mp&&!mp.__pz){mp.__pz=1;new MutationObserver(function(){if(!mp.hidden){card();meta()}}).observe(mp,{attributes:true,attributeFilter:['hidden']})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else setTimeout(hook,0);
/* ===== 랭킹 보드 다섯째 탭 '퍼즐'(mode 'puz') =====
   싱글 · 대전 · 심해 탐험 · 심해 생존 뒤에 붙임. 이번 주 / 역대 둘 다 있음(싱글처럼)
   본문 함수(lbShow · lbBest · lbVal · lbFish · lbSync · lbSyncWeek)를 감싸서 덧붙임 → 본문은 그대로
   탭 4칸: 싱글 · 대전 · 심해(안에 [탐험 | 생존], 본문 lbT-surv 는 숨김) · 퍼즐
   퍼즐 탭 안에 [클래식 | 스테이지] 줄: 클래식 = 'puz'(이번 주/역대 한 판 최고) · 스테이지 = 'puzs'(역대만 · 깬 단계 수)
   서버: gf_submit · gf_submit_week · gf_top_week · gf_rank(_week) 가 'puz' · 'puzs' 를 받아야 기록이 올라감(DB 함수 바꾸기, 승인 필요) */
(function(){
var M='puz',MS='puzs',perKeep=null;
/* 11/30 늑구: 심해 탐험 · 심해 생존을 탭 하나 '심해'로 묶고 안에서 [탐험 | 생존] (퍼즐의 [클래식 | 스테이지]와 같은 모양) */
function deepLbl(){return (typeof LANG!=='undefined'&&LANG==='en')?'Deep Sea':(typeof LANG!=='undefined'&&LANG==='ja')?'深海':tr('심해')}
function deepRow(){var r=document.getElementById('lbDeepSeg');if(r)return r;var per=document.querySelector('.lbseg.lbper:not(.lbper2)');if(!per)return null;r=document.createElement('div');r.id='lbDeepSeg';r.className='dd-seg lbseg lbper2';r.setAttribute('role','group');r.hidden=true;
  [['camp',(typeof LANG!=='undefined'&&LANG==='en')?'Expedition':tr('탐험')],['surv',(typeof LANG!=='undefined'&&LANG==='en')?'Survival':tr('생존')]].forEach(function(o){var b=document.createElement('button');b.type='button';b.id='lbD-'+o[0];b.textContent=o[1];b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){try{lbShow(o[0])}catch(e){}});r.appendChild(b)});per.parentNode.insertBefore(r,per);return r}
function lvBest(){try{return (save.pzs&&save.pzs.lv)|0}catch(e){return 0}}
function sub2(){var r=document.getElementById('lbPzSeg');if(r)return r;var per=document.querySelector('.lbseg.lbper');if(!per)return null;r=document.createElement('div');r.id='lbPzSeg';r.className='dd-seg lbseg lbper2';r.setAttribute('role','group');r.hidden=true;
  [['c',tr('클래식')],['s',tr('스테이지')]].forEach(function(o){var b=document.createElement('button');b.type='button';b.id='lbPz-'+o[0];b.textContent=o[1];b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){try{lbShow(o[0]==='s'?MS:M)}catch(e){}});r.appendChild(b)});per.parentNode.insertBefore(r,per);return r}
function best(){try{var s=save.pz;return s&&s.best>0?Math.round(s.best):0}catch(e){return 0}}
function tab(){var seg=document.querySelector('.lbseg:not(.lbper)');if(!seg||document.getElementById('lbT-puz'))return;
  var b=document.createElement('button');b.type='button';b.id='lbT-puz';b.setAttribute('aria-pressed','false');b.textContent=(typeof LANG!=='undefined'&&LANG==='en')?'Puzzle':(typeof LANG!=='undefined'&&LANG==='ja')?'パズル':tr('퍼즐');seg.appendChild(b);
  b.addEventListener('click',function(){try{lbShow(M)}catch(e){}});
  if(!document.getElementById('lbPuzCss')){var st=document.createElement('style');st.id='lbPuzCss';
    /* 다섯 칸: 글자 조금 작게 · 심해 두 칸만 조금 넓게 */
    st.textContent='#lbPzSeg,#lbDeepSeg{margin-top:6px}#lbPzSeg button,#lbDeepSeg button{flex:1 1 0}.lbseg:not(.lbper):not(.lbper2) button#lbT-surv{display:none}.lbseg:not(.lbper):not(.lbper2) button#lbT-camp{flex-grow:1}.lbseg:not(.lbper):not(.lbper2) button{font-size:clamp(11.5px,3.35vw,15px)!important;padding-left:2px!important;padding-right:2px!important;letter-spacing:-.03em}.lbseg:not(.lbper) button#lbT-puz{flex-grow:.95}';
    document.head.appendChild(st)}}
var oBest=lbBest,oVal=lbVal,oFish=lbFish,oShow=lbShow,oSync=lbSync;
lbBest=function(m){return m===M?best():m===MS?lvBest():oBest(m)};
lbVal=function(m,v){return m===M?nfs(v)+tr('점'):m===MS?fm('스테이지 {n}',{n:nfs(v)}):oVal(m,v)};
function fishBest(){try{var t=save.pz&&save.pz.bt;return TIERS[t>=0?t:7]||'whaleshark'}catch(e){return 'whaleshark'}}
function fishWeek(){try{return (save.wk&&save.wk.f&&save.wk.f[M])||fishBest()}catch(e){return fishBest()}}
lbFish=function(m){return m===M?fishBest():m===MS?fishBest():oFish(m)};
function fixMe(){if(lbMode!==M&&lbMode!==MS)return;var me=$('lbMe');if(!me)return;var t=me.textContent;
  if(lbMode===MS){if(t===T('대전을 한 판 하면 내 순위가 나와요')||t===T('이번 주에 한 판 하면 내 순위가 나와요'))me.textContent=tr('스테이지를 깨면 내 순위가 나와요');return}
  if(t===T('대전을 한 판 하면 내 순위가 나와요')||t===T('이번 주에 한 판 하면 내 순위가 나와요'))me.textContent=tr('퍼즐을 한 번 하면 내 순위가 나와요')}
lbShow=function(m){tab();if(m===MS){if(perKeep==null)perKeep=lbPer;lbPer='all'}else if(perKeep!=null){lbPer=perKeep;perKeep=null}oShow(m);var b=$('lbT-puz');if(b)b.setAttribute('aria-pressed',m===M||m===MS?'true':'false');var dp=m==='camp'||m==='surv',tc=$('lbT-camp');if(tc){tc.textContent=deepLbl();tc.setAttribute('aria-pressed',dp?'true':'false')}var dr=deepRow();if(dr){dr.hidden=!dp;['camp','surv'].forEach(function(k){var x=$('lbD-'+k);if(x)x.setAttribute('aria-pressed',k===m?'true':'false')})}var r2=sub2();if(r2){r2.hidden=!(m===M||m===MS);['c','s'].forEach(function(k){var x=$('lbPz-'+k);if(x)x.setAttribute('aria-pressed',(k==='s')===(m===MS)?'true':'false')})}
  if(m===MS){var sg=document.querySelector('.lbseg.lbper:not(.lbper2)');if(sg)sg.hidden=true;var sb=$('lbSub');if(sb)sb.textContent=tr('스테이지 · 깬 단계가 많은 순서');fixMe();return}
  if(m!==M)return;var wk=lbPer==='week',sub=$('lbSub');if(sub)sub.textContent=tr('퍼즐 점수 · ')+(wk?T('매주 월요일에 새로 시작해요'):T('모든 사람의 최고 기록이에요'));fixMe();
  var me=$('lbMe');if(me&&!me.__pz){me.__pz=1;new MutationObserver(fixMe).observe(me,{childList:true,characterData:true,subtree:true})}};
/* 올리기: 본문 lbSync 가 네 모드를 올린 뒤 퍼즐도(역대 · 이번 주) */
lbSync=function(){oSync();try{var nick=netClean(save.nick||''),v=best();if(!save.lbSent)save.lbSent={};var sent=save.lbSent[M]||{};
  if(v>0&&!(sent.v===v&&sent.n===nick))setTimeout(function(){lbReq('rpc/gf_submit',{p_pid:lbPid(),p_mode:M,p_nick:nick,p_fish:lbFish(M),p_score:v}).then(function(r){var x=r&&r[0];if(x&&+x.best<v-.05)return;save.lbSent[M]={v:v,n:nick};persist();if(x)LB.cache[M+'_me']=x;delete LB.cache[M];if(lbMode===M&&$('rec')&&!$('rec').hidden)lbShow(M)}).catch(function(){})},2000);
  var lv=lvBest(),sl=save.lbSent[MS]||{};if(lv>0&&!(sl.v===lv&&sl.n===nick))setTimeout(function(){lbReq('rpc/gf_submit',{p_pid:lbPid(),p_mode:MS,p_nick:nick,p_fish:lbFish(MS),p_score:lv}).then(function(r){var x=r&&r[0];if(x&&+x.best<lv-.05)return;save.lbSent[MS]={v:lv,n:nick};persist();if(x)LB.cache[MS+'_me']=x;delete LB.cache[MS];if(lbMode===MS&&$('rec')&&!$('rec').hidden)lbShow(MS)}).catch(function(){})},2800);
  var w=wkId(),wv=wkBest(M);if(!save.lbSentW)save.lbSentW={};
  if(wv>0)setTimeout(function(){var sw=save.lbSentW[M]||{};if(sw.w===w&&sw.v===wv&&sw.n===nick)return;/* 끝 화면이 먼저 올렸으면 건너뜀 */lbReq('rpc/gf_submit_week',{p_pid:lbPid(),p_mode:M,p_nick:nick,p_fish:fishWeek(),p_score:wv}).then(function(r){var x=r&&r[0];if(x&&+x.best<wv-.05)return;save.lbSentW[M]={w:w,v:wv,n:nick};persist();if(x)LB.cache[M+'_week_me']=x;delete LB.cache[M+'_week'];if(lbMode===M&&lbPer==='week'&&$('rec')&&!$('rec').hidden)lbShow(M)}).catch(function(){})},2400)}catch(e){}};
/* 끝 화면용: 이번 주 기록을 바로 올리고 순위를 돌려줌(서버가 'puz'를 아직 안 받으면 조용히 실패) */
lbNow=function(cb){var nick=netClean(save.nick||''),w=wkId(),wv=wkBest(M);if(!(wv>0))return;if(!save.lbSentW)save.lbSentW={};
  lbReq('rpc/gf_submit_week',{p_pid:lbPid(),p_mode:M,p_nick:nick,p_fish:fishWeek(),p_score:wv}).then(function(r){var x=r&&r[0];if(!x)return;if(+x.best>=wv-.05){save.lbSentW[M]={w:w,v:wv,n:nick};persist()}LB.cache[M+'_week_me']=x;delete LB.cache[M+'_week'];cb(x)}).catch(function(){})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tab);else setTimeout(tab,0);
})();
window.__pz={trashArt:function(){return trashArt()},menu:menu,snap:snap,pzs:pzs,run:function(){return save.pzRun},keep:function(){keepSwap()},land:function(x){return PZ&&landAt(x,R(PZ.cur))},pic:function(t,sz){var c=pic(t,sz);return c&&c.toDataURL()},start:start,close:close,st:function(){return PZ},L:function(){return L0},drop:function(x){if(!PZ)return;PZ.aim=x;drop()},end:end};
})();
