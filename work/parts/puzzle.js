/* ===== 1.1.37 먹이사슬 퍼즐 (싱글 넷째 모드 · 어항 조각 놓기) =====
   둥근 어항 판(9×9 에서 귀퉁이가 빠진 69칸) · 지금 조각 하나를 끌어다 놓기(다음 2개 미리 보기 · ↻ 돌리기)
   가로/세로 한 줄(어항 안 칸 전부)이 꽉 차면 그 줄 물고기가 헤엄쳐 빠져나감
   ① 지운 줄이 모두 같은 물고기면 '떼 보너스' ×3
   ② 지운 물고기만큼 내 물고기가 먹고 자람(멸치 → … → 고래상어, 위쪽) · 자랄수록 점수 배수 +0.25
   지금 조각을 어떻게 돌려도 놓을 곳이 없으면 끝
   저장: save.pz = {best, n(판 수), sum} · 시작에 ⚡1(다른 싱글 모드와 같음) · 끝나면 진주(점수/60, 최대 150)
   부르는 것: $, T, save, persist, useEnergy, noEnergy, SPRITES, spriteDims, drawFish, byId, buzz, svSnd, nf (없으면 조용히 넘어감) */
(function(){
var N=9,CUT=[2,1,0,0,0,0,0,1,2],/* 줄마다 양쪽에서 빠지는 칸 수 → 둥근 어항 */
  TIERS=['anchovy','clownfish','bluetang','mackerel','seabream','tuna','shark','whaleshark'],
  TNAME=['멸치','흰동가리','블루탱','고등어','참돔','참다랑어','백상아리','고래상어'],
  TCOL=['#9ADCF7','#FFB27A','#7FA8FF','#9FE3C2','#FF9DB0','#B8A6FF','#C9D3DD','#FFE07A'],KINDS=5,
  SHAPES=[[[0,0]],[[0,0],[1,0]],[[0,0],[1,0],[2,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0],[4,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],
   [[0,0],[0,1],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[1,0],[1,1],[1,2],[0,2]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1],[0,2]],[[1,0],[0,1],[1,1],[2,1],[1,2]]],
  SW=[3,4,5,4,1,4,.5,5,3,3,4,3,3,1,.5];
var PZ=null,el=null,cv=null,g=null,DPR=1,L0={},pics={},raf=0;
function tr(s){try{return T(s)}catch(e){return s}}
function sv(){if(!save.pz)save.pz={best:0,n:0,sum:0};return save.pz}
function pickW(w){var t=0,i;for(i=0;i<w.length;i++)t+=w[i];var r=Math.random()*t;for(i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 0}
/* 내 물고기가 다음 단계로 자라는 데 필요한 먹이(지운 칸 수) */
function growNeed(st){return 16+st*12}
function ok(x,y){return y>=0&&y<N&&x>=CUT[y]&&x<N-CUT[y]}
function norm(sh){var mx=1e9,my=1e9;sh.forEach(function(q){mx=Math.min(mx,q[0]);my=Math.min(my,q[1])});return sh.map(function(q){return [q[0]-mx,q[1]-my]})}
function rot(sh){return norm(sh.map(function(q){return [-q[1],q[0]]}))}
function newPiece(){var sh=SHAPES[pickW(SW)],k=Math.floor(Math.random()*4);while(k--)sh=rot(sh);return {sh:sh,t:Math.floor(Math.random()*KINDS)}}
function fits(sh,x,y){for(var i=0;i<sh.length;i++){var a=x+sh[i][0],b=y+sh[i][1];if(!ok(a,b)||PZ.b[b][a]>=0)return false}return true}
function anyFit(sh){for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(fits(sh,x,y))return true;return false}
function anyFitRot(sh){for(var k=0;k<4;k++){if(anyFit(sh))return true;sh=rot(sh)}return false}
/* 첫 조각만: 놓을 수 있는 걸로 뽑음. 그 뒤는 미리 보여 준 순서 그대로(다음 2개를 보고 계획) */
function fair(){var p,n=0;do{p=newPiece();n++}while(n<12&&!anyFitRot(p.sh));return p}
function advance(){PZ.cur=PZ.q.shift();PZ.q.push(newPiece())}
/* 물고기 그림(칸 크기마다 한 번) */
function pic(t,sz){var k=t+':'+sz;if(pics[k])return pics[k];var L=(typeof byId==='function')&&byId(TIERS[t]);if(!L)return null;var spm=typeof SPRITES!=='undefined'&&SPRITES[L.id];
  if(!spm||!spm.ok){try{var pc=document.createElement('canvas');pc.width=pc.height=1;drawFish(pc.getContext('2d'),0,0,1,0,L,{px:1})}catch(e){}return null}
  try{var c=document.createElement('canvas'),q=2;c.width=c.height=sz*q;var cg=c.getContext('2d');cg.setTransform(q,0,0,q,0,0);var d1=spriteDims(spm,1),s=Math.min(sz*.84/d1[0],sz*.74/d1[1]);
    drawFish(cg,sz/2,sz/2,s,0,L,{phase:.8,px:s,minLw:1,noShadow:true});pics[k]=c;return c}catch(e){return null}}
function lay(){var W=innerWidth,H=innerHeight,sat=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat'))||0;var top=Math.max(150,Math.round(H*.2));var bs=Math.min(W-48,H-top-210,500);var c=Math.floor(bs/N);
  L0={W:W,H:H,c:c,bx:Math.round((W-c*N)/2),by:top};L0.ty=L0.by+c*N+34;L0.tc=Math.round(c*.78);
  DPR=Math.min(2.5,window.devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/* 물고기 거품(둥근 칸) */
function bub(x,y,s,t,al,ang){g.save();g.globalAlpha=al==null?1:al;var cx=x+s/2,cy=y+s/2,r=s*.47;var gr=g.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);gr.addColorStop(0,'#fff');gr.addColorStop(.35,TCOL[t]);gr.addColorStop(1,TCOL[t]);
  g.beginPath();g.arc(cx,cy,r,0,7);g.fillStyle=gr;g.fill();g.lineWidth=Math.max(1.5,s*.05);g.strokeStyle='rgba(22,50,74,.5)';g.stroke();
  var p=pic(t,Math.round(s));if(p){if(ang){g.translate(cx,cy);g.rotate(ang);g.translate(-cx,-cy)}g.drawImage(p,x+s*.06,y+s*.06,s*.88,s*.88)}g.restore()}
function pieceBox(sh){var mx=0,my=0;sh.forEach(function(q){mx=Math.max(mx,q[0]);my=Math.max(my,q[1])});return [mx+1,my+1]}
/* 아래: 지금 조각(가운데 크게) · 다음 2개(오른쪽 작게) · ↻(왼쪽) */
function curArea(){var s=L0.tc,bb=pieceBox(PZ.cur.sh),cx=L0.W/2,cy=L0.ty+s*1.6;return {x:cx-bb[0]*s/2,y:cy-bb[1]*s/2,s:s,cx:cx,cy:cy}}
function rotBtn(){var r=26;return {x:Math.max(40,L0.W/2-L0.tc*2.9),y:L0.ty+L0.tc*1.6,r:r}}
function draw(){if(!PZ)return;var c=L0.c,bx=L0.bx,by=L0.by,x,y,i,now=performance.now();g.setTransform(DPR,0,0,DPR,0,0);
  var gr=g.createLinearGradient(0,0,0,L0.H);gr.addColorStop(0,'#1f6fb8');gr.addColorStop(.55,'#0f3f7a');gr.addColorStop(1,'#08224a');g.fillStyle=gr;g.fillRect(0,0,L0.W,L0.H);
  /* 위: 내 물고기 · 먹이 막대 · 점수 */var top=Math.max(60,by-100),ps=64,mx0=L0.W/2-120;g.save();g.beginPath();g.arc(mx0+ps/2,top+ps/2,ps/2+4,0,7);g.fillStyle='rgba(255,255,255,.14)';g.fill();g.restore();var mp=pic(PZ.st,ps);var bob=Math.sin(now/500)*3;if(mp)g.drawImage(mp,mx0,top+bob,ps,ps);
  g.textAlign='left';g.fillStyle='#fff';g.font='900 19px Jua,sans-serif';g.fillText(tr('내 물고기')+' · '+tr(TNAME[PZ.st]),mx0+ps+12,top+22);
  var bw=Math.min(170,L0.W-mx0-ps-30),bx2=mx0+ps+12,by2=top+32,k2=PZ.st>=TIERS.length-1?1:Math.min(1,PZ.food/growNeed(PZ.st));rr(bx2,by2,bw,10,5);g.fillStyle='rgba(255,255,255,.18)';g.fill();if(k2>0){rr(bx2,by2,Math.max(10,bw*k2),10,5);g.fillStyle='#9FE3C2';g.fill()}
  g.font='700 13px Jua,sans-serif';g.fillStyle='rgba(255,255,255,.8)';g.fillText(nfs(Math.round(PZ.shown))+tr('점')+(PZ.st>0?'  ·  ×'+mult().toFixed(2).replace(/0$/,''):'')+'   '+tr('최고')+' '+nfs(Math.max(sv().best,PZ.score)),bx2,by2+30);
  /* 어항 */g.save();g.beginPath();g.ellipse(bx+c*N/2,by+c*N/2,c*N/2+14,c*N/2+14,0,0,7);g.fillStyle='rgba(6,24,52,.6)';g.fill();g.lineWidth=4;g.strokeStyle='rgba(180,225,255,.35)';g.stroke();g.restore();
  for(y=0;y<N;y++)for(x=0;x<N;x++){if(!ok(x,y))continue;var v=PZ.b[y][x];if(v<0){g.beginPath();g.arc(bx+x*c+c/2,by+y*c+c/2,c*.4,0,7);g.fillStyle='rgba(255,255,255,.08)';g.fill()}else bub(bx+x*c,by+y*c,c,v)}
  /* 끌고 있는 조각: 놓일 자리 미리보기 + 채워질 줄 반짝 */
  var D=PZ.drag;if(D){var p=PZ.cur,gx=Math.round((D.x-bx)/c),gy=Math.round((D.y-by)/c);D.gx=gx;D.gy=gy;D.ok=fits(p.sh,gx,gy);
    if(D.ok){var ln=linesIf(p.sh,gx,gy);g.fillStyle='rgba(255,240,150,.18)';ln.r.forEach(function(r){g.fillRect(bx+CUT[r]*c,by+r*c,c*(N-2*CUT[r]),c)});ln.c.forEach(function(q){g.fillRect(bx+q*c,by+CUT[q]*c,c,c*(N-2*CUT[q]))});p.sh.forEach(function(q){bub(bx+(gx+q[0])*c,by+(gy+q[1])*c,c,p.t,.4)})}}
  PZ.fx=PZ.fx.filter(function(f){var k=(now-f.t0)/f.d;if(k<0)return true;if(k>=1)return false;g.save();
    if(f.k==='swim'){var e=k*k,dx=f.dir*e*L0.W*.6;g.globalAlpha=1-k;bub(f.x-c/2+dx,f.y-c/2-Math.sin(k*3)*6,c*(1-k*.2),f.t,1-k,f.dir<0?Math.PI:0)}
    else if(f.k==='txt'){g.globalAlpha=1-k*k;g.fillStyle=f.col||'#fff';g.font='900 '+f.sz+'px Jua,sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(10,30,60,.8)';g.strokeText(f.s,f.x,f.y-k*40);g.fillText(f.s,f.x,f.y-k*40)}
    else if(f.k==='ring'){g.globalAlpha=1-k;g.strokeStyle='#FFE07A';g.lineWidth=6*(1-k)+1;g.beginPath();g.arc(f.x,f.y,(f.r||40)*(.5+k),0,7);g.stroke()}g.restore();return true});
  /* 아래: 지금 · 다음 · 돌리기 */var A=curArea();if(!D){var fitNow=anyFit(PZ.cur.sh);PZ.cur.sh.forEach(function(q){bub(A.x+q[0]*A.s,A.y+q[1]*A.s,A.s,PZ.cur.t,fitNow?1:.45)})}else PZ.cur.sh.forEach(function(q){bub(D.x+q[0]*c,D.y+q[1]*c,c,PZ.cur.t,.95)});
  var R=rotBtn();g.beginPath();g.arc(R.x,R.y,R.r,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#16324A';g.stroke();g.fillStyle='#16324A';g.font='900 26px sans-serif';g.textAlign='center';g.fillText('↻',R.x,R.y+9);
  g.fillStyle='rgba(255,255,255,.7)';g.font='700 12px Jua,sans-serif';g.fillText(tr('다음'),L0.W-56,L0.ty+6);for(i=0;i<2;i++){var q=PZ.q[i],s2=Math.round(L0.tc*.5),bb=pieceBox(q.sh),qx=L0.W-56-bb[0]*s2/2,qy=L0.ty+16+i*(s2*3+14)+(3-bb[1])*s2/2;q.sh.forEach(function(z){bub(qx+z[0]*s2,qy+z[1]*s2,s2,q.t,.85)})}
  if(PZ.shown<PZ.score)PZ.shown=Math.min(PZ.score,PZ.shown+Math.max(1,(PZ.score-PZ.shown)*.18));
  raf=requestAnimationFrame(draw)}
function nfs(n){try{return nf(n)}catch(e){return String(n)}}
function full(r,isCol,tmp){for(var k=0;k<N;k++){var x=isCol?r:k,y=isCol?k:r;if(!ok(x,y))continue;if(PZ.b[y][x]<0&&!(tmp&&tmp[x+','+y]))return false}return true}
function linesIf(sh,x,y){var tmp={};sh.forEach(function(q){tmp[(x+q[0])+','+(y+q[1])]=1});var r=[],c=[];for(var j=0;j<N;j++){if(full(j,false,tmp))r.push(j);if(full(j,true,tmp))c.push(j)}return {r:r,c:c}}
function cxy(x,y){return {x:L0.bx+x*L0.c+L0.c/2,y:L0.by+y*L0.c+L0.c/2}}
function fxTxt(s,x,y,sz,col){PZ.fx.push({k:'txt',s:s,x:x,y:y,sz:sz||22,col:col,t0:performance.now(),d:900})}
function mult(){return 1+.25*PZ.st}
function clearLines(){var r=[],c=[],j;for(j=0;j<N;j++){if(full(j,false))r.push(j);if(full(j,true))c.push(j)}
  var n=r.length+c.length;if(!n)return 0;var kill={},mono=0;
  r.forEach(function(j){var t0=-1,same=true;for(var i=CUT[j];i<N-CUT[j];i++){kill[i+','+j]='r';var v=PZ.b[j][i];if(t0<0)t0=v;else if(v!==t0)same=false}if(same)mono++});
  c.forEach(function(i){var t0=-1,same=true;for(var j=CUT[i];j<N-CUT[i];j++){if(!kill[i+','+j])kill[i+','+j]='c';var v=PZ.b[j][i];if(t0<0)t0=v;else if(v!==t0)same=false}if(same)mono++});
  var ks=Object.keys(kill);ks.forEach(function(k){var q=k.split(','),x=+q[0],y=+q[1],t=PZ.b[y][x],p=cxy(x,y);PZ.fx.push({k:'swim',x:p.x,y:p.y,t:t,dir:(x+y)%2?1:-1,t0:performance.now()+((x+y)*25),d:700});PZ.b[y][x]=-1});
  PZ.combo++;var gain=Math.round(ks.length*10*n*(1+.5*(PZ.combo-1))*(mono?1+2*mono:1)*mult());PZ.score+=gain;PZ.lines+=n;PZ.mono+=mono;var mid=cxy(4,4);if(mono)fxTxt(tr('떼 보너스')+' ×'+(1+2*mono),mid.x,mid.y-44,22,'#9FE3C2');feed(ks.length);
  fxTxt((n>1?tr('냠냠')+' ×'+n:tr('냠!'))+'  +'+nfs(gain),mid.x,mid.y,n>1?30:24,n>2?'#FF9DB0':'#fff');snd(n>1?'gem':'eat');bz(n>1?[20,30,40]:[18]);return n}
function feed(n){if(PZ.st>=TIERS.length-1)return;PZ.food+=n;var grew=false;while(PZ.st<TIERS.length-1&&PZ.food>=growNeed(PZ.st)){PZ.food-=growNeed(PZ.st);PZ.st++;grew=true}
  if(grew){var top=Math.max(60,L0.by-100);fxTxt(tr('쑥 자랐어요!'),L0.W/2-88,top+86,20,'#FFE07A');PZ.fx.push({k:'ring',x:L0.W/2-88,y:top+32,r:44,t0:performance.now(),d:700});setTimeout(function(){snd('merge')},250);bz([20,30])}}
function snd(k){try{if(typeof svSnd==='function')svSnd(k==='merge'?'lv':k==='eat'?'hit':k)}catch(e){}}
function bz(p){try{buzz(p)}catch(e){}}
function place(gx,gy){var p=PZ.cur;if(!fits(p.sh,gx,gy))return false;p.sh.forEach(function(q){PZ.b[gy+q[1]][gx+q[0]]=p.t});PZ.score+=p.sh.length;PZ.moves++;
  if(!clearLines())PZ.combo=0;advance();
  if(!anyFitRot(PZ.cur.sh))setTimeout(over,650);return true}
function turn(){if(!PZ||PZ.end)return;PZ.cur.sh=rot(PZ.cur.sh);PZ.rots++;snd('tap');bz([8])}
/* 손가락: 지금 조각을 끌어 놓기 · ↻ 누르면 돌리기(조각을 짧게 톡 눌러도 돌림) */
function pt(e){var t=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0]||e;return {x:t.clientX,y:t.clientY}}
function down(e){if(!PZ||PZ.end)return;var q=pt(e),R=rotBtn();if(Math.hypot(q.x-R.x,q.y-R.y)<R.r+12){turn();e.preventDefault();return}
  var A=curArea(),bb=pieceBox(PZ.cur.sh);if(q.x>L0.W/2-L0.tc*2.6&&q.x<L0.W/2+L0.tc*2.6&&q.y>L0.ty-20&&q.y<L0.ty+L0.tc*3.4+20){PZ.drag={ox:bb[0]*L0.c/2,oy:bb[1]*L0.c+L0.c*1.1,x:0,y:0,sx:q.x,sy:q.y,t0:performance.now(),moved:false};mv(e);e.preventDefault()}}
function mv(e){var D=PZ&&PZ.drag;if(!D)return;var q=pt(e);if(Math.hypot(q.x-D.sx,q.y-D.sy)>10)D.moved=true;D.x=q.x-D.ox;D.y=q.y-D.oy;e.preventDefault()}
function up(e){var D=PZ&&PZ.drag;if(!D)return;PZ.drag=null;if(!D.moved&&performance.now()-D.t0<300){turn()}else if(D.ok)place(D.gx,D.gy);e.preventDefault()}
function over(){if(!PZ||PZ.end)return;PZ.end=true;var s=sv(),nb=PZ.score>s.best;s.n++;s.sum+=PZ.score;if(nb)s.best=PZ.score;var pr=Math.min(150,Math.floor(PZ.score/60));try{save.pearls+=pr}catch(e){}try{persist()}catch(e){}
  var box=document.createElement('div');box.className='pzEnd';box.innerHTML='<div class="pzCard"><h3>'+(nb?tr('새 기록!'):tr('더 놓을 곳이 없어요'))+'</h3><b class="pzSc">'+nfs(PZ.score)+'</b><p>'+tr('최고')+' '+nfs(s.best)+' · '+tr('내 물고기')+' <i class="pzTop"></i> '+tr(TNAME[PZ.st])+'</p><p class="pzPr">'+tr('진주')+' +'+nfs(pr)+'</p><div class="pzBtns"><button type="button" class="btn ghost" id="pzHome">'+tr('나가기')+'</button><button type="button" class="btn" id="pzAgain">'+tr('다시 하기')+'</button></div></div>';
  el.appendChild(box);var tp=box.querySelector('.pzTop'),pc=pic(PZ.st,40);if(pc){var im=new Image();im.src=pc.toDataURL();im.width=40;im.height=40;tp.appendChild(im)}
  box.querySelector('#pzHome').onclick=close;box.querySelector('#pzAgain').onclick=function(){box.remove();start()};
  /* 판 기록(오류 아님 · kind 'pz'): 하루 6판까지 · 서버 gf_crash 에 쌓임 */try{if(!save.dev){var dk=new Date().toISOString().slice(0,10);if(save.pzLogD!==dk){save.pzLogD=dk;save.pzLogN=0}if((save.pzLogN|0)<6){save.pzLogN=(save.pzLogN|0)+1;save.crashQ=(save.crashQ||[]).concat([{kind:'pz',v:APP_VER,at:Date.now(),sc:PZ.score,mv:PZ.moves,ln:PZ.lines,mo:PZ.mono,st:PZ.st,ro:PZ.rots,n:s.n}]).slice(-40);persist();setTimeout(function(){try{crashSend()}catch(_){}},1500)}}}catch(e){}}
function build(){if(el)return;var st=document.createElement('style');st.textContent='#pzl{position:fixed;inset:0;z-index:60;background:#0b2a55;touch-action:none;-webkit-user-select:none;user-select:none}#pzl canvas{position:absolute;left:0;top:0}#pzX{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;color:#16324A;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}#pzHelp{position:absolute;right:calc(12px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;color:#16324A;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}'+
    '.pzEnd,.pzTip{position:absolute;inset:0;display:grid;place-items:center;background:rgba(4,16,36,.55);z-index:3}.pzCard{background:#FFF8E8;border:3px solid #16324A;border-radius:22px;box-shadow:0 6px 0 #16324A;padding:22px 20px;width:min(86vw,340px);text-align:center;font-family:Jua,sans-serif;color:#16324A}.pzCard h3{margin:0 0 6px;font-size:24px}.pzSc{display:block;font-size:46px;color:#FF7A3D;margin:4px 0}.pzCard p{margin:6px 0;font-size:16px}.pzTop img{vertical-align:middle}.pzPr{color:#1F84C9}.pzBtns{display:flex;gap:10px;justify-content:center;margin-top:14px}.pzBtns .btn{flex:1}.pzTip ul{text-align:left;padding-left:20px;margin:8px 0;line-height:1.45;font-size:15px}';document.head.appendChild(st);
  el=document.createElement('div');el.id='pzl';el.hidden=true;el.innerHTML='<canvas></canvas><button type="button" id="pzX" aria-label="'+tr('나가기')+'">✕</button><button type="button" id="pzHelp" aria-label="'+tr('방법')+'">?</button>';document.body.appendChild(el);cv=el.querySelector('canvas');g=cv.getContext('2d');
  el.addEventListener('touchstart',down,{passive:false});el.addEventListener('touchmove',mv,{passive:false});el.addEventListener('touchend',up,{passive:false});el.addEventListener('touchcancel',function(){if(PZ)PZ.drag=null});
  el.addEventListener('mousedown',down);addEventListener('mousemove',function(e){if(PZ&&PZ.drag)mv(e)});addEventListener('mouseup',function(e){if(PZ&&PZ.drag)up(e)});
  el.querySelector('#pzX').onclick=function(){if(PZ&&!PZ.end&&PZ.moves>0){if(!confirm(tr('그만할까요? 지금 점수로 끝나요')))return;over();return}close()};el.querySelector('#pzHelp').onclick=help;
  addEventListener('resize',function(){if(el&&!el.hidden)lay()})}
function help(){var b=document.createElement('div');b.className='pzTip';b.innerHTML='<div class="pzCard"><h3>'+tr('먹이사슬 퍼즐')+'</h3><ul><li>'+tr('아래 물고기 떼 조각을 끌어다 어항에 놓아요')+'</li><li>'+tr('↻ 를 누르거나 조각을 톡 누르면 돌아가요')+'</li><li>'+tr('가로나 세로 한 줄이 꽉 차면 물고기가 헤엄쳐 나가요')+'</li><li>'+tr('한 줄이 모두 같은 물고기면 떼 보너스 ×3')+'</li><li>'+tr('지운 물고기를 먹고 내 물고기가 자라요 · 클수록 점수가 커져요')+'</li><li>'+tr('조각을 더 놓을 곳이 없으면 끝')+'</li></ul><div class="pzBtns"><button type="button" class="btn">'+tr('좋아요')+'</button></div></div>';el.appendChild(b);b.querySelector('button').onclick=function(){b.remove()}}
function start(){build();if(typeof useEnergy==='function'&&!useEnergy()){try{noEnergy()}catch(e){}return}
  var b=[];for(var y=0;y<N;y++){b.push([]);for(var x=0;x<N;x++)b[y].push(-1)}PZ={b:b,score:0,shown:0,combo:0,moves:0,lines:0,mono:0,st:0,food:0,rots:0,fx:[],drag:null,end:false,q:[newPiece(),newPiece()]};PZ.cur=fair();
  try{var mp=$('modePick');if(mp)mp.hidden=true}catch(e){}el.hidden=false;lay();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);if(!sv().n&&!sv().tip){sv().tip=1;help()}}
function close(){if(el){el.hidden=true;var e=el.querySelector('.pzEnd');if(e)e.remove()}cancelAnimationFrame(raf);PZ=null;try{if(typeof energyUI==='function')energyUI()}catch(e){}try{if(typeof hudHome==='function')hudHome()}catch(e){}}
/* 싱글 모드 고르기 창에 넷째 카드 */
function card(){var mp=document.getElementById('modePick');if(!mp||document.getElementById('mpPuz'))return;if(!document.getElementById('pzCss')){var cs=document.createElement('style');cs.id='pzCss';cs.textContent='#modePick .mcard.puz{grid-column:1/-1;background:radial-gradient(circle at 88% 20%,rgba(255,255,255,.3) 0 7%,transparent 7.5%),radial-gradient(circle at 79% 36%,rgba(255,255,255,.2) 0 4%,transparent 4.5%),linear-gradient(165deg,#C9B5FF 0%,#8A6CF0 55%,#5B3FC4 100%)}#modePick .mcard.puz .mc-tx b,#modePick .mcard.puz .mc-sub{color:#fff}';document.head.appendChild(cs)}var row=mp.querySelector('.mpick > .row');if(!row)return;
  var b=document.createElement('button');b.className='mcard puz';b.id='mpPuz';b.type='button';
  b.innerHTML='<i class="mc-ico" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="25" r="19" fill="#DFF3FF" stroke="#16324A" stroke-width="3"/><circle cx="17" cy="20" r="5.5" fill="#9ADCF7" stroke="#16324A" stroke-width="2.5"/><circle cx="29" cy="20" r="5.5" fill="#FFB27A" stroke="#16324A" stroke-width="2.5"/><circle cx="17" cy="31" r="5.5" fill="#FFB27A" stroke="#16324A" stroke-width="2.5"/><circle cx="29" cy="31" r="5.5" fill="#B8A6FF" stroke="#16324A" stroke-width="2.5"/></svg></i><span class="mc-tx"><b>'+tr('먹이사슬 퍼즐')+'</b><span class="mc-sub">'+tr('물고기 떼를 놓아 줄을 지우고 내 물고기를 키워요')+'</span></span><i class="mc-go" aria-hidden="true">›</i><span class="mc-foot"><em class="mc-meta" id="mpPuzMeta"></em><em class="mc-cost">⚡1</em></span><em class="mcbeta">'+tr('새 모드')+'</em>';
  row.parentNode.insertBefore(b,row);b.addEventListener('click',start);meta()}
function meta(){var m=document.getElementById('mpPuzMeta');if(m){var s=sv();m.textContent=s.best>0?tr('최고 기록')+' '+nfs(s.best):tr('처음 도전해 보세요')}}
function hook(){card();var mp=document.getElementById('modePick');if(mp&&!mp.__pz){mp.__pz=1;new MutationObserver(function(){if(!mp.hidden){card();meta()}}).observe(mp,{attributes:true,attributeFilter:['hidden']})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else setTimeout(hook,0);
window.__pz={pic:function(t,sz){var c=pic(t,sz);return c&&c.toDataURL()},start:start,close:close,st:function(){return PZ},place:function(x,y){return place(x,y)},fits:function(x,y){return PZ&&fits(PZ.cur.sh,x,y)},turn:turn,over:over,ok:ok};
})();
