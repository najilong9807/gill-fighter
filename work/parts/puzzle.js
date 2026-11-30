/* ===== 1.1.37 먹이사슬 퍼즐 (싱글 넷째 모드 · 떨어뜨려 먹이기) =====
   어항 위에서 손가락으로 자리를 고르고 떼면 물고기가 떨어짐 → 물리로 굴러 쌓임
   먹이사슬 규칙 하나: 한 단계 큰 물고기가 닿은 '바로 아래 단계' 물고기를 꿀꺽(같은 물고기끼리는 그냥 부딪힘)
   3마리 먹으면 한 단계 자람: 멸치 › 흰동가리 › 블루탱 › 고등어 › 참돔 › 참다랑어 › 백상아리 › 고래상어
   고래상어가 되면 바다로 떠나며 큰 점수. 떨어뜨리는 물고기는 앞 4종 중에서(다음 것 미리 보기)
   물고기가 어항 위 점선을 넘은 채 2초 넘게 있으면 끝
   저장: save.pz = {best, n(판 수), sum, tip} · 시작에 ⚡1(다른 싱글 모드와 같음) · 끝나면 진주(점수/200, 최대 150)
   부르는 것: $, T, save, persist, useEnergy, noEnergy, SPRITES, spriteDims, drawFish, byId, buzz, svSnd, nf (없으면 조용히 넘어감) */
(function(){
var TIERS=['anchovy','clownfish','bluetang','mackerel','seabream','tuna','shark','whaleshark'],
  TNAME=['멸치','흰동가리','블루탱','고등어','참돔','참다랑어','백상아리','고래상어'],
  TCOL=['#9ADCF7','#FFB27A','#7FA8FF','#9FE3C2','#FF9DB0','#B8A6FF','#C9D3DD','#FFE07A'],
  RK=[.07,.092,.118,.145,.17,.19,.22,.26],/* 반지름(어항 폭 대비) */
  EATP=[10,20,40,70,110,160,220],GROWP=[0,60,120,200,320,480,700,0],WHALE=5000,EATN=3,
  DROPW=[36,28,20,16],G=1500,DANGER_T=2;
var PZ=null,el=null,cv=null,g=null,DPR=1,L0={},pics={},raf=0,lastT=0,lbNow=null;/* lbNow: 아래 랭킹 조각이 채움(끝 화면에서 이번 주 순위 바로 받기) */
function tr(s){try{return T(s)}catch(e){return s}}
function sv(){if(!save.pz)save.pz={best:0,n:0,sum:0};return save.pz}
function pickW(w){var t=0,i;for(i=0;i<w.length;i++)t+=w[i];var r=Math.random()*t;for(i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 0}
function nfs(n){try{return nf(n)}catch(e){return String(n)}}
function snd(k){try{if(typeof svSnd==='function')svSnd(k==='merge'?'lv':k==='drop'?'hit':k)}catch(e){}}
function bz(p){try{buzz(p)}catch(e){}}
/* 물고기 그림(크기마다 한 번) */
function pic(t,sz){var k=t+':'+sz;if(pics[k])return pics[k];var L=(typeof byId==='function')&&byId(TIERS[t]);if(!L)return null;var spm=typeof SPRITES!=='undefined'&&SPRITES[L.id];
  if(!spm||!spm.ok){try{var pc=document.createElement('canvas');pc.width=pc.height=1;drawFish(pc.getContext('2d'),0,0,1,0,L,{px:1})}catch(e){}return null}
  try{var c=document.createElement('canvas'),q=2;c.width=c.height=sz*q;var cg=c.getContext('2d');cg.setTransform(q,0,0,q,0,0);var d1=spriteDims(spm,1),s=Math.min(sz*.84/d1[0],sz*.74/d1[1]);
    drawFish(cg,sz/2,sz/2,s,0,L,{phase:.8,px:s,minLw:1,noShadow:true});pics[k]=c;return c}catch(e){return null}}
/* 화면 배치: 위 점수 · 다음 / 가운데 어항 / 어항 위가 떨어뜨리는 자리 */
function lay(){var W=innerWidth,H=innerHeight;var top=Math.max(84,Math.round(H*.1));var aw=Math.min(W-36,(H-top-206)/1.3,460);var ah=aw*1.3;
  L0={W:W,H:H,aw:aw,ah:ah,ax:Math.round((W-aw)/2),ay:Math.round(top+112),line:0};L0.line=L0.ay+ah*.12;L0.dropY=L0.ay-RK[3]*aw-8;
  DPR=Math.min(2.5,window.devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
function R(t){return RK[t]*L0.aw}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/* 바닷속 그림(게임 svart 그림 그대로 · 시험판은 window.PZART 로 바꿔 끼움) */
var ART={},ARTSRC={bg:'svart/bg_coralreef.webp',bub:'svart/bubble.webp',burst:'svart/burst.webp',coral:'svart/dc_braincoral.webp',fan:'svart/dc_seafan.webp',shell:'svart/dc_shellpile.webp',star:'svart/dc_star.webp'};
function art(k){var a=ART[k];if(!a){var im=new Image();a=ART[k]={im:im,ok:false};im.onload=function(){a.ok=true};im.src=(window.PZART&&PZART[k])||ARTSRC[k]}return a.ok?a.im:null}
/* 물고기 한 마리: 물방울 속 물고기(단계 색 은은한 빛 + 그림 + 유리 물방울) */
function trash(x,y,r,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.beginPath();g.arc(0,0,r,0,7);g.fillStyle='#6E7C86';g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();g.strokeStyle='rgba(220,230,235,.7)';g.lineWidth=2;for(var k=-2;k<=2;k++){g.beginPath();g.moveTo(-r*.8,k*r*.32);g.lineTo(r*.8,k*r*.32+r*.15);g.stroke();g.beginPath();g.moveTo(k*r*.32,-r*.8);g.lineTo(k*r*.32-r*.15,r*.8);g.stroke()}g.fillStyle='#C8D2D8';rr(-r*.35,-r*.55,r*.7,r*.9,r*.12);g.fill();g.strokeStyle='#16324A';g.lineWidth=2;g.stroke();g.fillStyle='#E05555';g.fillRect(-r*.35,-r*.2,r*.7,r*.25);g.restore()}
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
      if(a.x-a.r<ax){a.x=ax+a.r;a.vx=Math.abs(a.vx)*.3}if(a.x+a.r>ax+aw){a.x=ax+aw-a.r;a.vx=-Math.abs(a.vx)*.3}if(a.y+a.r>floor){a.y=floor-a.r;if(a.vy>0)a.vy*=-.15;a.vx*=.96}
      for(j=i+1;j<B.length;j++){b=B[j];if(b.dead)continue;var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,ov=a.r+b.r-d;if(ov<=0)continue;
        if(a.t>=0&&b.t>=0&&Math.abs(a.t-b.t)===1&&!a.m&&!b.m){if(a.t>b.t)eat(a,b);else eat(b,a);if(a.dead)break;continue}
        var nx=dx/d,ny=dy/d,ma=a.r*a.r,mb=b.r*b.r,k=ov/(ma+mb);a.x-=nx*k*mb;a.y-=ny*k*mb;b.x+=nx*k*ma;b.y+=ny*k*ma;
        var rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){var imp=-(1.15)*rv/(1/ma+1/mb);a.vx-=imp*nx/ma;a.vy-=imp*ny/ma;b.vx+=imp*nx/mb;b.vy+=imp*ny/mb;var tx=-ny,ty=nx,rt=(b.vx-a.vx)*tx+(b.vy-a.vy)*ty;a.vx+=tx*rt*.05;a.vy+=ty*rt*.05;b.vx-=tx*rt*.05;b.vy-=ty*rt*.05}}}}
  var nw=performance.now();B.forEach(function(o){if(o.leave&&nw>o.leave){o.vy=-900;o.m=true;if(o.y<L0.ay-o.r*2)o.dead=true}});PZ.b=B.filter(function(o){return !o.dead})}
/* 먹기: 큰 쪽(pr)이 작은 쪽(py)을 꿀꺽 → 배부름 +1, 먹힌 물고기가 먹어 둔 것(배부름)도 통째로 넘어옴 · 3칸 찰 때마다 자람 · 고래상어는 바다로 */
function eat(pr,py){py.dead=true;py.m=true;PZ.chain=(performance.now()-PZ.lastM<900)?PZ.chain+1:1;PZ.lastM=performance.now();var cm=Math.min(5,PZ.chain);var full=py.belly||0;
  var ge=EATP[py.t]*(1+full)*cm;PZ.score+=ge;PZ.eats++;if(full)PZ.whole++;pr.belly=(pr.belly||0)+1+full;pr.gulp=performance.now();pr.vx+=(py.x-pr.x)*.6;pr.vy+=(py.y-pr.y)*.6;
  for(var q=0;q<6+full*4;q++)fx({k:'bub',x:py.x+(Math.random()-.5)*py.r,y:py.y+(Math.random()-.5)*py.r,s:3+Math.random()*5,vy:40+Math.random()*60,d:700+Math.random()*300});pr.face=py.x>pr.x?1:-1;
  fxTxt((cm>1?tr('연쇄')+' ×'+cm+'  ':'')+(full?tr('통째로 꿀꺽!'):tr('냠!'))+' +'+nfs(ge),pr.x,pr.y-pr.r-6,full||cm>1?22:18,full?'#FFB27A':'#fff');snd(full?'gem':'drop');bz(full?[14,20]:[8]);
  var grew=0;while(pr.belly>=EATN&&pr.t<TIERS.length-1){pr.belly-=EATN;pr.t++;grew++;PZ.score+=GROWP[pr.t]*cm;PZ.grows++}
  if(grew){pr.r=R(pr.t);pr.m=false;PZ.top=Math.max(PZ.top,pr.t);fx({k:'burst',x:pr.x,y:pr.y,r:pr.r*2.2,d:520});
    if(pr.t>=4&&pr.t>PZ.seen){PZ.seen=pr.t;fxTxt(tr(TNAME[pr.t])+'!',pr.x,pr.y+pr.r+20,22,'#FFE07A')}else fxTxt(grew>1?tr('쑥쑥 자랐어요!')+' ×'+grew:tr('쑥 자랐어요!'),pr.x,pr.y+pr.r+18,grew>1?20:16,'#9FE3C2');snd('merge');bz(pr.t>=5?[18,24]:[12]);
    /* 자라면서 닿은 쓰레기를 치움 */PZ.b.forEach(function(o){if(o.t<0&&!o.dead&&Math.hypot(o.x-pr.x,o.y-pr.y)<pr.r+o.r+6){o.dead=true;PZ.trashOut++;PZ.score+=100*cm;fx({k:'ring',x:o.x,y:o.y,r:o.r*1.3,d:420,col:'#C9D3DD'});fxTxt(tr('쓰레기 치움!')+' +'+nfs(100*cm),o.x,o.y,16,'#E6EEF5')}});
    if(pr.t>=TIERS.length-1){pr.belly=0;pr.leave=performance.now()+900;var gw=WHALE*cm;PZ.score+=gw;PZ.whale++;fx({k:'ring',x:pr.x,y:pr.y,r:pr.r*2,d:900,col:'#FFE07A'});fxTxt(tr('고래상어가 바다로!')+' +'+nfs(gw),pr.x,pr.y,24,'#FFE07A');snd('gem');bz([30,40,60]);
      /* 고래상어가 떠나며 어항 쓰레기를 모두 치움 */PZ.b.forEach(function(o){if(o.t<0&&!o.dead){o.dead=true;PZ.trashOut++;fx({k:'ring',x:o.x,y:o.y,r:o.r*1.3,d:420,col:'#C9D3DD'})}})}}}
function fx(o){o.t0=performance.now()+(o.dl||0);PZ.fx.push(o)}
function fxTxt(s,x,y,sz,col){fx({k:'txt',s:s,x:x,y:y,sz:sz||20,col:col,d:950})}
/* 갈수록 섞임: 30번까지 앞 4종 → 80번까지 참돔 조금 → 그 뒤 더 */
function dropW(){var d=PZ.drops;return d<30?DROPW:d<80?[32,27,21,14,6]:[29,25,21,15,10]}
/* 떨어질 자리: 곧장 아래로 내려가 처음 닿는 곳(물리 굴러감 전) · 닿는 물고기 */
function landAt(x,r){var y=L0.ay+L0.ah-r,hit=null;PZ.b.forEach(function(o){if(o.leave||o.dead)return;var dx=Math.abs(o.x-x),rr2=r+o.r;if(dx>=rr2)return;var yy=o.y-Math.sqrt(rr2*rr2-dx*dx);if(yy<y){y=yy;hit=o}});return {y:y,hit:hit}}
/* 보관: 지금 물고기를 맡기거나 맡긴 것과 바꿈(한 번 떨어뜨릴 때마다 한 번) */
function keepSwap(){if(!PZ||PZ.end||PZ.swapped)return;if(PZ.keep<0){PZ.keep=PZ.cur;PZ.cur=PZ.nxt;PZ.nxt=pickW(dropW())}else{var k=PZ.keep;PZ.keep=PZ.cur;PZ.cur=k}PZ.swapped=true;PZ.keeps++;snd('tap');bz([8])}
function keepPos(){var cw=150,ty=Math.max(34,L0.ay-166);return {x:Math.max(86,L0.W/2-cw/2-42),y:ty+20,r:30}}
function drop(){if(!PZ||PZ.end||PZ.cool>0)return;var t=PZ.cur,r=R(t),x=Math.max(L0.ax+r,Math.min(L0.ax+L0.aw-r,PZ.aim));
  PZ.b.push({x:x,y:L0.dropY,vx:0,vy:40,r:r,t:t,face:Math.random()<.5?-1:1,ph:Math.random()*6,age:0,m:false,belly:0});PZ.cur=PZ.nxt;PZ.nxt=pickW(dropW());PZ.swapped=false;
  /* 쓰레기: 25번째부터, 처음엔 14번마다 → 갈수록 7번마다까지. 아무도 못 먹고 쌓임 · 옆에서 물고기가 자라면 치워짐 */if(PZ.drops+1>=PZ.trashAt){var tr0=R(1)*1.05,tx=L0.ax+tr0+Math.random()*(L0.aw-tr0*2);PZ.b.push({x:tx,y:L0.dropY-20,vx:(Math.random()-.5)*60,vy:60,r:tr0,t:-1,face:1,ph:0,age:0,m:true,belly:0,rot:Math.random()*6});PZ.trashIn++;PZ.trashAt=PZ.drops+1+Math.max(7,14-Math.floor(PZ.drops/30))}PZ.cool=.45;PZ.drops++;snd('drop');bz([6])}
function frame(now){if(!PZ)return;var dt=Math.min(.033,(now-(lastT||now))/1000);lastT=now;
  if(!PZ.end){if(PZ.cool>0)PZ.cool-=dt;var sub=4;for(var s=0;s<sub;s++)step(dt/sub);
    /* 넘침: 떨어진 지 1초 넘은 물고기가 점선 위에 있으면 시간 셈 */var over=PZ.b.some(function(o){return o.age>1&&o.y-o.r<L0.line});PZ.danger=over?PZ.danger+dt:Math.max(0,PZ.danger-dt*2);if(PZ.danger>DANGER_T)end()}
  draw(now);raf=requestAnimationFrame(frame)}
function cover(im,x,y,w,h){var k=Math.max(w/im.width,h/im.height),dw=im.width*k,dh=im.height*k;g.drawImage(im,x+(w-dw)/2,y+h-dh,dw,dh)}
function uiCard(x,y,w,h,r){g.save();rr(x,y+3,w,h,r);g.fillStyle='#16324A';g.fill();rr(x,y,w,h,r);g.fillStyle='#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();g.restore()}
function draw(now){var W=L0.W,H=L0.H,i;g.setTransform(DPR,0,0,DPR,0,0);
  /* 배경: 산호초 그림 + 위쪽 살짝 어둡게(글씨 잘 보이게) */var bgi=art('bg');if(bgi){g.fillStyle='#2BA6C9';g.fillRect(0,0,W,H);cover(bgi,0,0,W,H)}else{var gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2BA6C9');gr.addColorStop(1,'#0F5E8C');g.fillStyle=gr;g.fillRect(0,0,W,H)}
  var sh=g.createLinearGradient(0,0,0,H);sh.addColorStop(0,'rgba(8,40,90,.6)');sh.addColorStop(.35,'rgba(8,40,90,.3)');sh.addColorStop(1,'rgba(8,30,70,.45)');g.fillStyle=sh;g.fillRect(0,0,W,H);
  /* 빛줄기 */g.save();g.globalCompositeOperation='lighter';for(i=0;i<4;i++){var lx=W*(.15+i*.25)+Math.sin(now/2600+i)*20;var lg=g.createLinearGradient(0,0,0,H*.8);lg.addColorStop(0,'rgba(255,255,255,.10)');lg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=lg;g.beginPath();g.moveTo(lx-14,0);g.lineTo(lx+14,0);g.lineTo(lx+70,H*.8);g.lineTo(lx-10,H*.8);g.closePath();g.fill()}g.restore();
  /* 위: 점수 카드(가운데) · 다음(오른쪽) */var ty=Math.max(34,L0.ay-166);var cw=150;uiCard(W/2-cw/2,ty-8,cw,56,18);g.textAlign='center';g.fillStyle='#16324A';g.font='900 28px Jua,sans-serif';g.fillText(nfs(Math.round(PZ.shown)),W/2,ty+24);g.font='700 12px Jua,sans-serif';g.fillStyle='#E08A1E';g.fillText('👑 '+nfs(Math.max(sv().best,PZ.score)),W/2,ty+41);
  var nx=Math.min(W-86,W/2+cw/2+42),ny=ty+20;g.save();g.beginPath();g.arc(nx,ny+3,30,0,7);g.fillStyle='#16324A';g.fill();g.beginPath();g.arc(nx,ny,30,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();g.restore();fish(nx,ny+3,PZ.nxt,20,1);g.fillStyle='#16324A';g.font='900 11px Jua,sans-serif';g.fillText(tr('다음'),nx,ny-17);
  var KP=keepPos();g.save();g.globalAlpha=PZ.swapped?.55:1;g.beginPath();g.arc(KP.x,KP.y+3,30,0,7);g.fillStyle='#16324A';g.fill();g.beginPath();g.arc(KP.x,KP.y,30,0,7);g.fillStyle=PZ.keep<0?'#FFF4D6':'#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();if(PZ.keep>=0)fish(KP.x,KP.y+3,PZ.keep,20,1);else{g.fillStyle='rgba(22,50,74,.45)';g.font='900 20px sans-serif';g.fillText('⇅',KP.x,KP.y+10)}g.fillStyle='#16324A';g.font='900 11px Jua,sans-serif';g.fillText(tr('보관'),KP.x,KP.y-17);g.restore();
  /* 어항: 테두리(진한 선 + 흰 테) · 유리 · 모래 · 장식 */var ax=L0.ax,ay=L0.ay,aw=L0.aw,ah=L0.ah;g.save();
  rr(ax-9,ay-9+4,aw+18,ah+18,26);g.fillStyle='rgba(22,50,74,.9)';g.fill();rr(ax-9,ay-9,aw+18,ah+18,26);g.fillStyle='#EAF7FF';g.fill();g.lineWidth=3;g.strokeStyle='#16324A';g.stroke();
  rr(ax,ay,aw,ah,18);g.save();g.clip();var wg=g.createLinearGradient(0,ay,0,ay+ah);wg.addColorStop(0,'#2F86C4');wg.addColorStop(.55,'#1C5E9E');wg.addColorStop(1,'#123F74');g.fillStyle=wg;g.fillRect(ax,ay,aw,ah);
  if(bgi){g.globalAlpha=.16;cover(bgi,ax,ay,aw,ah);g.globalAlpha=1}
  var sy=ay+ah-22;var sg=g.createLinearGradient(0,sy,0,ay+ah);sg.addColorStop(0,'#F6E2AE');sg.addColorStop(1,'#E0BE7C');g.fillStyle=sg;g.beginPath();g.moveTo(ax,sy+6);for(var sx=0;sx<=aw;sx+=aw/8)g.quadraticCurveTo(ax+sx-aw/16,sy-4+(sx/aw*8|0)%2*6,ax+sx,sy+4);g.lineTo(ax+aw,ay+ah);g.lineTo(ax,ay+ah);g.closePath();g.fill();
  var dc=[['coral',.02,.2],['fan',.78,.2],['shell',.4,.15],['star',.62,.09]];dc.forEach(function(q){var im=art(q[0]);if(!im)return;var w=aw*q[2],h=w*im.height/im.width;g.drawImage(im,ax+aw*q[1],ay+ah-h-4,w,h)});
  g.globalAlpha=.18;g.fillStyle='#fff';g.fillRect(ax+aw*.06,ay+8,aw*.035,ah-40);g.fillRect(ax+aw*.11,ay+8,aw*.012,ah-40);g.globalAlpha=1;g.restore();g.restore();
  /* 넘침 선 */g.save();g.setLineDash([10,8]);g.lineWidth=3;var dz=PZ.danger>0;g.strokeStyle=dz?'rgba(255,70,100,'+(.55+.45*Math.sin(now/90))+')':'rgba(255,255,255,.55)';g.beginPath();g.moveTo(ax+6,L0.line);g.lineTo(ax+aw-6,L0.line);g.stroke();g.restore();
  /* 겨누기: 지금 물고기 + 떨어질 길 */if(!PZ.end){var r=R(PZ.cur),x=Math.max(ax+r,Math.min(ax+aw-r,PZ.aim));g.save();g.setLineDash([3,8]);g.lineCap='round';g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;var LA=landAt(x,r);g.beginPath();g.moveTo(x,L0.dropY+r+4);g.lineTo(x,Math.max(L0.dropY+r+4,LA.y-r-2));g.stroke();g.restore();
    var h=LA.hit,rel=h&&h.t>=0?(h.t===PZ.cur+1?'eaten':h.t===PZ.cur-1?'eat':''):'';g.save();g.globalAlpha=.4;fish(x,LA.y,PZ.cur,r,1,1);g.restore();g.save();g.setLineDash([6,5]);g.lineWidth=3;g.strokeStyle=rel?'#7CFFB0':'rgba(255,255,255,.65)';g.beginPath();g.arc(x,LA.y,r,0,7);g.stroke();g.restore();
    if(rel){var pulse=1+.08*Math.sin(now/120);g.save();g.lineWidth=4;g.strokeStyle='#7CFFB0';g.beginPath();g.arc(h.x,h.y,h.r*pulse+3,0,7);g.stroke();var mx=(x+h.x)/2,my=(LA.y+h.y)/2;g.font='900 13px Jua,sans-serif';var lb=tr('냠!'),lw=g.measureText(lb).width+14;g.fillStyle='#16324A';rr(mx-lw/2,my-11,lw,22,11);g.fill();g.fillStyle='#7CFFB0';g.textAlign='center';g.fillText(lb,mx,my+5);g.restore()}
    fish(x,L0.dropY+Math.sin(now/300)*3,PZ.cur,r,1,PZ.cool>0?.5:1)}
  for(i=0;i<PZ.b.length;i++){var o=PZ.b[i],gk=o.gulp?Math.max(0,1-(now-o.gulp)/260):0,tl=o.t<0?o.rot:Math.sin(now/600+o.ph)*.08;fish(o.x,o.y,o.t,o.r*(1+gk*.14),o.face,1,tl);
    if(o.belly){for(var d=0;d<EATN-1;d++){var bx3=o.x-o.r*.16+d*o.r*.32,by3=o.y+o.r*.74,br=Math.max(3.5,o.r*.12);g.beginPath();g.arc(bx3,by3,br+1.5,0,7);g.fillStyle='#16324A';g.fill();g.beginPath();g.arc(bx3,by3,br,0,7);g.fillStyle=d<o.belly?'#FF8A3D':'#fff';g.fill()}}}
  PZ.fx=PZ.fx.filter(function(f){var k=(now-f.t0)/f.d;if(k<0)return true;if(k>=1)return false;g.save();
    if(f.k==='txt'){g.globalAlpha=1-k*k;g.fillStyle=f.col||'#fff';g.font='900 '+f.sz+'px Jua,sans-serif';g.textAlign='center';g.lineJoin='round';g.lineWidth=6;g.strokeStyle='#16324A';g.strokeText(f.s,f.x,f.y-k*36);g.fillText(f.s,f.x,f.y-k*36)}
    else if(f.k==='ring'){g.globalAlpha=1-k;g.strokeStyle=f.col||'#FFE07A';g.lineWidth=5*(1-k)+1;g.beginPath();g.arc(f.x,f.y,f.r*(.6+k*.7),0,7);g.stroke()}
    else if(f.k==='bub'){g.globalAlpha=(1-k)*.9;var bi=art('bub'),yy=f.y-f.vy*k,ss=f.s*(1+k*.5);if(bi)g.drawImage(bi,f.x-ss,yy-ss,ss*2,ss*2);else{g.beginPath();g.arc(f.x,yy,ss,0,7);g.strokeStyle='#fff';g.stroke()}}
    else if(f.k==='burst'){var bu=art('burst');g.globalAlpha=1-k;g.globalCompositeOperation='lighter';var rs=f.r*(.6+k*.8);if(bu)g.drawImage(bu,f.x-rs,f.y-rs,rs*2,rs*2)}g.restore();return true});
  /* 아래: 먹이사슬 줄 — 누가 누구를 먹는지 */var fs=Math.min(30,(W-64)/TIERS.length-6),pw=TIERS.length*(fs+6)+24,fy=Math.min(H-30,ay+ah+52);g.save();rr(W/2-pw/2,fy-fs/2-26,pw,fs+36,16);g.fillStyle='rgba(8,40,80,.55)';g.fill();g.restore();g.fillStyle='#fff';g.font='700 12px Jua,sans-serif';g.textAlign='center';g.fillText(tr('한 단계 큰 물고기가 바로 아래 물고기를 먹어요'),W/2,fy-fs/2-9);
  for(i=0;i<TIERS.length;i++){var fx0=W/2+(i-(TIERS.length-1)/2)*(fs+6);fish(fx0,fy+2,i,fs/2,1,i<=PZ.top?1:.35);if(i<TIERS.length-1){g.fillStyle='rgba(255,255,255,.7)';g.font='900 11px sans-serif';g.fillText('›',fx0+fs/2+3,fy+6)}}
  if(PZ.shown<PZ.score)PZ.shown=Math.min(PZ.score,PZ.shown+Math.max(1,(PZ.score-PZ.shown)*.18))}
/* 손가락: 어디든 누르고 좌우로 움직여 겨누기 · 떼면 떨어뜨림 */
function pt(e){var t=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0]||e;return {x:t.clientX,y:t.clientY}}
function down(e){if(!PZ||PZ.end)return;if(e.target&&e.target.tagName==='BUTTON')return;var q0=pt(e),KP=keepPos();if(Math.hypot(q0.x-KP.x,q0.y-KP.y)<KP.r+10){keepSwap();e.preventDefault();return}PZ.hold=true;PZ.aim=pt(e).x;e.preventDefault()}
function mv(e){if(!PZ||!PZ.hold)return;PZ.aim=pt(e).x;e.preventDefault()}
function up(e){if(!PZ||!PZ.hold)return;PZ.hold=false;PZ.aim=pt(e).x;drop();e.preventDefault()}
function end(){if(!PZ||PZ.end)return;PZ.end=true;var s=sv(),nb=PZ.score>s.best;s.n++;s.sum+=PZ.score;if(nb)s.best=PZ.score;var pr=Math.min(150,Math.floor(PZ.score/200));try{save.pearls+=pr}catch(e){}try{persist()}catch(e){}bz([40,60]);
  /* 랭킹 '퍼즐' 탭: 이번 주 최고는 save.wk.puz, 역대 최고는 save.pz.best → gf_submit(_week) mode 'puz' */try{if(nb){s.bt=PZ.top;persist()}wkBest('puz',PZ.score,TIERS[PZ.top])}catch(e){}/* s.bt = 최고 기록 판에서 가장 크게 키운 단계(랭킹에 나오는 물고기) */
  var box=document.createElement('div');box.className='pzEnd';box.innerHTML='<div class="pzCard"><h3>'+(nb?tr('새 기록!'):tr('어항이 넘쳤어요'))+'</h3><b class="pzSc">'+nfs(PZ.score)+'</b><p>'+tr('최고')+' '+nfs(s.best)+' · '+tr('가장 큰 물고기')+' <i class="pzTop"></i> '+tr(TNAME[PZ.top])+'</p><p class="pzPr">'+tr('진주')+' +'+nfs(pr)+'</p><div class="pzRk"><span class="pzRkT"></span><button type="button" class="pzRkB" id="pzRank">🏆 '+tr('랭킹')+' ›</button></div><div class="pzBtns"><button type="button" class="btn ghost" id="pzHome">'+tr('나가기')+'</button><button type="button" class="btn" id="pzAgain">'+tr('다시 하기')+'</button></div></div>';
  el.appendChild(box);var tp=box.querySelector('.pzTop'),pc=pic(PZ.top,40);if(pc){var im=new Image();im.src=pc.toDataURL();im.width=40;im.height=40;tp.appendChild(im)}
  box.querySelector('#pzHome').onclick=close;box.querySelector('#pzRank').onclick=function(){close();setTimeout(function(){try{lbPer='week';showTab('rec');lbShow('puz')}catch(e){}},0)};
  /* 이번 주 순위: 바로 올리고 받은 순위를 끝 화면에(인터넷 없으면 단추만) */try{lbNow(function(x){var t=box.querySelector('.pzRkT');if(t&&x&&x.rank)t.textContent=T('내 순위 ')+nfs(x.rank)+T('위')+(x.total?T(' / 이번 주 ')+nfs(x.total)+T('명'):'')})}catch(e){}try{lbSync()}catch(e){}
  box.querySelector('#pzAgain').onclick=function(){box.remove();start()};
  /* 판 기록(오류 아님 · kind 'pz'): 하루 6판까지 · 서버 gf_crash 에 쌓임 */try{if(!save.dev){var dk=new Date().toISOString().slice(0,10);if(save.pzLogD!==dk){save.pzLogD=dk;save.pzLogN=0}if((save.pzLogN|0)<6){save.pzLogN=(save.pzLogN|0)+1;save.crashQ=(save.crashQ||[]).concat([{kind:'pz',v:APP_VER,at:Date.now(),sc:PZ.score,dr:PZ.drops,ea:PZ.eats,gr:PZ.grows,wo:PZ.whole,ti:PZ.trashIn,to:PZ.trashOut,kp:PZ.keeps,top:PZ.top,wh:PZ.whale,t:Math.round((Date.now()-PZ.t0)/1000),n:s.n}]).slice(-40);persist();setTimeout(function(){try{crashSend()}catch(_){}},1500)}}}catch(e){}}
function build(){if(el)return;var st=document.createElement('style');st.textContent='#pzl{position:fixed;inset:0;z-index:60;background:#0b2a55;touch-action:none;-webkit-user-select:none;user-select:none}#pzl canvas{position:absolute;left:0;top:0}#pzX{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;color:#16324A;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}#pzHelp{position:absolute;right:calc(12px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;color:#16324A;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}'+
    '.pzEnd,.pzTip{position:absolute;inset:0;display:grid;place-items:center;background:rgba(4,16,36,.55);z-index:3}.pzCard{background:#FFF8E8;border:3px solid #16324A;border-radius:22px;box-shadow:0 6px 0 #16324A;padding:22px 20px;width:min(86vw,340px);text-align:center;font-family:Jua,sans-serif;color:#16324A}.pzCard h3{margin:0 0 6px;font-size:24px}.pzSc{display:block;font-size:46px;color:#FF7A3D;margin:4px 0}.pzCard p{margin:6px 0;font-size:16px}.pzTop img{vertical-align:middle}.pzPr{color:#1F84C9}.pzBtns{display:flex;gap:10px;justify-content:center;margin-top:14px}.pzRk{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:8px;font-size:15px}.pzRkT:empty{display:none}.pzRkT{color:#16324A}.pzRkB{border:2px solid #16324A;border-radius:12px;background:#FFE07A;color:#16324A;font:inherit;font-size:15px;padding:5px 12px;box-shadow:0 2px 0 #16324A}.pzBtns .btn{flex:1}.pzTip ul{text-align:left;padding-left:20px;margin:8px 0;line-height:1.45;font-size:15px}';document.head.appendChild(st);
  el=document.createElement('div');el.id='pzl';el.hidden=true;el.innerHTML='<canvas></canvas><button type="button" id="pzX" aria-label="'+tr('나가기')+'">✕</button><button type="button" id="pzHelp" aria-label="'+tr('방법')+'">?</button>';document.body.appendChild(el);cv=el.querySelector('canvas');g=cv.getContext('2d');
  cv.addEventListener('touchstart',down,{passive:false});cv.addEventListener('touchmove',mv,{passive:false});cv.addEventListener('touchend',up,{passive:false});cv.addEventListener('touchcancel',function(){if(PZ)PZ.hold=false});
  cv.addEventListener('mousedown',down);addEventListener('mousemove',function(e){if(PZ&&PZ.hold)mv(e)});addEventListener('mouseup',function(e){if(PZ&&PZ.hold)up(e)});
  el.querySelector('#pzX').onclick=function(){if(PZ&&!PZ.end&&PZ.drops>0){if(!confirm(tr('그만할까요? 지금 점수로 끝나요')))return;end();return}close()};el.querySelector('#pzHelp').onclick=help;
  addEventListener('resize',function(){if(el&&!el.hidden)lay()})}
function help(){var b=document.createElement('div');b.className='pzTip';b.innerHTML='<div class="pzCard"><h3>'+tr('먹이사슬 퍼즐')+'</h3><ul><li>'+tr('손가락을 좌우로 움직여 자리를 고르고, 떼면 물고기가 떨어져요')+'</li><li>'+tr('한 단계 큰 물고기가 바로 아래 물고기를 꿀꺽 먹어요')+'</li><li>'+tr('3마리 먹으면 쑥 자라요 · 고래상어가 되면 바다로!')+'</li><li>'+tr('배부른 물고기를 먹으면 배부름까지 통째로 넘어와요')+'</li><li>'+tr('쓰레기는 아무도 못 먹어요 · 옆에서 물고기가 자라면 치워져요')+'</li><li>'+tr('같은 물고기끼리는 그냥 부딪혀요')+'</li><li>'+tr('보관 칸을 누르면 지금 물고기를 맡겨 두고 나중에 꺼내 써요')+'</li><li>'+tr('떨어질 자리가 미리 보여요 · 초록 표시면 먹고 먹혀요')+'</li><li>'+tr('물고기가 점선 위로 넘치면 끝')+'</li></ul><div class="pzBtns"><button type="button" class="btn">'+tr('좋아요')+'</button></div></div>';el.appendChild(b);b.querySelector('button').onclick=function(){b.remove()}}
function start(){build();if(typeof useEnergy==='function'&&!useEnergy()){try{noEnergy()}catch(e){}return}
  try{var mp=$('modePick');if(mp)mp.hidden=true}catch(e){}el.hidden=false;lay();
  PZ={b:[],fx:[],score:0,shown:0,drops:0,eats:0,grows:0,whale:0,whole:0,trashIn:0,trashOut:0,trashAt:25,keep:-1,swapped:false,keeps:0,top:0,seen:3,chain:0,lastM:0,cool:0,danger:0,hold:false,end:false,aim:L0.W/2,t0:Date.now(),cur:pickW([1,1]),nxt:pickW(DROPW)};
  cancelAnimationFrame(raf);lastT=0;raf=requestAnimationFrame(frame);if(!sv().n&&!sv().tip){sv().tip=1;help()}}
function close(){if(el){el.hidden=true;var e=el.querySelector('.pzEnd');if(e)e.remove()}cancelAnimationFrame(raf);PZ=null;try{if(typeof energyUI==='function')energyUI()}catch(e){}try{if(typeof hudHome==='function')hudHome()}catch(e){}}
/* 싱글 모드 고르기 창에 넷째 카드 */
function card(){var mp=document.getElementById('modePick');if(!mp||document.getElementById('mpPuz'))return;if(!document.getElementById('pzCss')){var cs=document.createElement('style');cs.id='pzCss';cs.textContent='#modePick .mcard.puz{grid-column:1/-1;background:radial-gradient(circle at 88% 20%,rgba(255,255,255,.3) 0 7%,transparent 7.5%),radial-gradient(circle at 79% 36%,rgba(255,255,255,.2) 0 4%,transparent 4.5%),linear-gradient(165deg,#C9B5FF 0%,#8A6CF0 55%,#5B3FC4 100%)}#modePick .mcard.puz .mc-tx b,#modePick .mcard.puz .mc-sub{color:#fff}';document.head.appendChild(cs)}var row=mp.querySelector('.mpick > .row');if(!row)return;
  var b=document.createElement('button');b.className='mcard puz';b.id='mpPuz';b.type='button';
  b.innerHTML='<i class="mc-ico" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="34" rx="7" fill="#DFF3FF" stroke="#16324A" stroke-width="3"/><circle cx="16" cy="34" r="5" fill="#9ADCF7" stroke="#16324A" stroke-width="2.5"/><circle cx="27" cy="31" r="8" fill="#FFB27A" stroke="#16324A" stroke-width="2.5"/><circle cx="20" cy="18" r="4" fill="#9ADCF7" stroke="#16324A" stroke-width="2.5"/><path d="M20 24v3" stroke="#16324A" stroke-width="2.5" stroke-linecap="round"/></svg></i><span class="mc-tx"><b>'+tr('먹이사슬 퍼즐')+'</b><span class="mc-sub">'+tr('작은 물고기를 먹여 고래상어까지 키워요')+'</span></span><i class="mc-go" aria-hidden="true">›</i><span class="mc-foot"><em class="mc-meta" id="mpPuzMeta"></em><em class="mc-cost">⚡1</em></span><em class="mcbeta">'+tr('새 모드')+'</em>';
  row.parentNode.insertBefore(b,row);b.addEventListener('click',start);meta()}
function meta(){var m=document.getElementById('mpPuzMeta');if(m){var s=sv();m.textContent=s.best>0?tr('최고 기록')+' '+nfs(s.best):tr('처음 도전해 보세요')}}
function hook(){card();var mp=document.getElementById('modePick');if(mp&&!mp.__pz){mp.__pz=1;new MutationObserver(function(){if(!mp.hidden){card();meta()}}).observe(mp,{attributes:true,attributeFilter:['hidden']})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else setTimeout(hook,0);
/* ===== 랭킹 보드 다섯째 탭 '퍼즐'(mode 'puz') =====
   싱글 · 대전 · 심해 탐험 · 심해 생존 뒤에 붙임. 이번 주 / 역대 둘 다 있음(싱글처럼)
   본문 함수(lbShow · lbBest · lbVal · lbFish · lbSync · lbSyncWeek)를 감싸서 덧붙임 → 본문은 그대로
   서버: gf_submit · gf_submit_week · gf_top_week · gf_rank(_week) 가 'puz' 를 받아야 기록이 올라감(DB 함수 바꾸기, 승인 필요) */
(function(){
var M='puz';
function best(){try{var s=save.pz;return s&&s.best>0?Math.round(s.best):0}catch(e){return 0}}
function tab(){var seg=document.querySelector('.lbseg:not(.lbper)');if(!seg||document.getElementById('lbT-puz'))return;
  var b=document.createElement('button');b.type='button';b.id='lbT-puz';b.setAttribute('aria-pressed','false');b.textContent=(typeof LANG!=='undefined'&&LANG==='en')?'Puzzle':(typeof LANG!=='undefined'&&LANG==='ja')?'パズル':tr('퍼즐');seg.appendChild(b);
  b.addEventListener('click',function(){try{lbShow(M)}catch(e){}});
  if(!document.getElementById('lbPuzCss')){var st=document.createElement('style');st.id='lbPuzCss';
    /* 다섯 칸: 글자 조금 작게 · 심해 두 칸만 조금 넓게 */
    st.textContent='.lbseg:not(.lbper) button{font-size:clamp(11.5px,3.35vw,15px)!important;padding-left:2px!important;padding-right:2px!important;letter-spacing:-.03em}.lbseg:not(.lbper) button#lbT-puz{flex-grow:.95}';
    document.head.appendChild(st)}}
var oBest=lbBest,oVal=lbVal,oFish=lbFish,oShow=lbShow,oSync=lbSync;
lbBest=function(m){return m===M?best():oBest(m)};
lbVal=function(m,v){return m===M?nfs(v)+tr('점'):oVal(m,v)};
function fishBest(){try{var t=save.pz&&save.pz.bt;return TIERS[t>=0?t:7]||'whaleshark'}catch(e){return 'whaleshark'}}
function fishWeek(){try{return (save.wk&&save.wk.f&&save.wk.f[M])||fishBest()}catch(e){return fishBest()}}
lbFish=function(m){return m===M?fishBest():oFish(m)};
function fixMe(){if(lbMode!==M)return;var me=$('lbMe');if(!me)return;var t=me.textContent;
  if(t===T('대전을 한 판 하면 내 순위가 나와요')||t===T('이번 주에 한 판 하면 내 순위가 나와요'))me.textContent=tr('퍼즐을 한 번 하면 내 순위가 나와요')}
lbShow=function(m){tab();oShow(m);var b=$('lbT-puz');if(b)b.setAttribute('aria-pressed',m===M?'true':'false');
  if(m!==M)return;var wk=lbPer==='week',sub=$('lbSub');if(sub)sub.textContent=tr('퍼즐 점수 · ')+(wk?T('매주 월요일에 새로 시작해요'):T('모든 사람의 최고 기록이에요'));fixMe();
  var me=$('lbMe');if(me&&!me.__pz){me.__pz=1;new MutationObserver(fixMe).observe(me,{childList:true,characterData:true,subtree:true})}};
/* 올리기: 본문 lbSync 가 네 모드를 올린 뒤 퍼즐도(역대 · 이번 주) */
lbSync=function(){oSync();try{var nick=netClean(save.nick||''),v=best();if(!save.lbSent)save.lbSent={};var sent=save.lbSent[M]||{};
  if(v>0&&!(sent.v===v&&sent.n===nick))setTimeout(function(){lbReq('rpc/gf_submit',{p_pid:lbPid(),p_mode:M,p_nick:nick,p_fish:lbFish(M),p_score:v}).then(function(r){var x=r&&r[0];if(x&&+x.best<v-.05)return;save.lbSent[M]={v:v,n:nick};persist();if(x)LB.cache[M+'_me']=x;delete LB.cache[M];if(lbMode===M&&$('rec')&&!$('rec').hidden)lbShow(M)}).catch(function(){})},2000);
  var w=wkId(),wv=wkBest(M);if(!save.lbSentW)save.lbSentW={};
  if(wv>0)setTimeout(function(){var sw=save.lbSentW[M]||{};if(sw.w===w&&sw.v===wv&&sw.n===nick)return;/* 끝 화면이 먼저 올렸으면 건너뜀 */lbReq('rpc/gf_submit_week',{p_pid:lbPid(),p_mode:M,p_nick:nick,p_fish:fishWeek(),p_score:wv}).then(function(r){var x=r&&r[0];if(x&&+x.best<wv-.05)return;save.lbSentW[M]={w:w,v:wv,n:nick};persist();if(x)LB.cache[M+'_week_me']=x;delete LB.cache[M+'_week'];if(lbMode===M&&lbPer==='week'&&$('rec')&&!$('rec').hidden)lbShow(M)}).catch(function(){})},2400)}catch(e){}};
/* 끝 화면용: 이번 주 기록을 바로 올리고 순위를 돌려줌(서버가 'puz'를 아직 안 받으면 조용히 실패) */
lbNow=function(cb){var nick=netClean(save.nick||''),w=wkId(),wv=wkBest(M);if(!(wv>0))return;if(!save.lbSentW)save.lbSentW={};
  lbReq('rpc/gf_submit_week',{p_pid:lbPid(),p_mode:M,p_nick:nick,p_fish:fishWeek(),p_score:wv}).then(function(r){var x=r&&r[0];if(!x)return;if(+x.best>=wv-.05){save.lbSentW[M]={w:w,v:wv,n:nick};persist()}LB.cache[M+'_week_me']=x;delete LB.cache[M+'_week'];cb(x)}).catch(function(){})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tab);else setTimeout(tab,0);
})();
window.__pz={keep:function(){keepSwap()},land:function(x){return PZ&&landAt(x,R(PZ.cur))},pic:function(t,sz){var c=pic(t,sz);return c&&c.toDataURL()},start:start,close:close,st:function(){return PZ},L:function(){return L0},drop:function(x){if(!PZ)return;PZ.aim=x;drop()},end:end};
})();
