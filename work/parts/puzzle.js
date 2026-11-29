/* ===== 1.1.37 먹이사슬 퍼즐 (싱글 넷째 모드 · 블록 블라스트 느낌) =====
   8×8 판 · 아래 조각 3개를 끌어다 놓기 · 가로/세로 한 줄이 꽉 차면 냠(사라짐)
   먹이사슬: 같은 물고기가 이어져 5마리(상어 쪽 큰 물고기는 3마리) 넘게 모이면 한 단계 큰 물고기 한 마리로 합쳐짐(연쇄 가능)
   백상아리끼리 합쳐지면 고래상어가 3×3 을 한 입에. 조각 3개 중 어디에도 놓을 곳이 없으면 끝
   저장: save.pz = {best, n(판 수), sum} · 시작에 ⚡1(다른 싱글 모드와 같음) · 끝나면 진주(점수/60, 최대 150)
   부르는 것: $, T, save, persist, useEnergy, noEnergy, SPRITES, spriteDims, drawFish, byId, buzz, svSnd, nf (없으면 조용히 넘어감) */
(function(){
var N=8,TIERS=['anchovy','clownfish','bluetang','mackerel','seabream','tuna','shark','whaleshark'],
  TCOL=['#9ADCF7','#FFB27A','#7FA8FF','#9FE3C2','#FF9DB0','#B8A6FF','#C9D3DD','#FFE07A'],
  SHAPES=[[[0,0]],[[0,0],[1,0]],[[0,0],[0,1]],[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[0,1],[0,2],[0,3]],
   [[0,0],[1,0],[2,0],[3,0],[4,0]],[[0,0],[0,1],[0,2],[0,3],[0,4]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],
   [[0,0],[0,1],[1,1]],[[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1]],[[0,0],[1,0],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[1,0],[1,1],[1,2],[0,2]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[2,1]],
   [[0,0],[1,0],[2,0],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1],[0,2]],[[0,0],[1,0],[2,0],[2,1],[2,2]]],
  SW=[3,3,3,4,4,3,3,2,2,4,1,3,3,3,3,2,2,2,2,3,3,2,2,1,1];
var PZ=null,el=null,cv=null,g=null,DPR=1,L0={},pics={},raf=0;
function tr(s){try{return T(s)}catch(e){return s}}
function sv(){if(!save.pz)save.pz={best:0,n:0,sum:0};return save.pz}
function rnd(n){return Math.floor(Math.random()*n)}
function pickW(w){var t=0,i;for(i=0;i<w.length;i++)t+=w[i];var r=Math.random()*t;for(i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 0}
function tierW(){var s=PZ?PZ.score:0;return s<800?[50,32,18,0]:s<3000?[40,30,20,10]:[34,28,22,16]}
function newPiece(){return {sh:SHAPES[pickW(SW)],t:pickW(tierW()),used:false}}
function fits(sh,x,y){for(var i=0;i<sh.length;i++){var a=x+sh[i][0],b=y+sh[i][1];if(a<0||b<0||a>=N||b>=N||PZ.b[b][a]>=0)return false}return true}
function anyFit(sh){for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(fits(sh,x,y))return true;return false}
function deal(){var k,tries=0;do{PZ.tray=[newPiece(),newPiece(),newPiece()];tries++}while(tries<12&&!PZ.tray.some(function(p){return anyFit(p.sh)}));}
/* 물고기 그림(칸 크기마다 한 번) */
function pic(t,sz){var k=t+':'+sz;if(pics[k])return pics[k];var L=(typeof byId==='function')&&byId(TIERS[t]);if(!L)return null;var spm=typeof SPRITES!=='undefined'&&SPRITES[L.id];
  if(!spm||!spm.ok){try{var pc=document.createElement('canvas');pc.width=pc.height=1;drawFish(pc.getContext('2d'),0,0,1,0,L,{px:1})}catch(e){}return null}
  try{var c=document.createElement('canvas'),q=2;c.width=c.height=sz*q;var cg=c.getContext('2d');cg.setTransform(q,0,0,q,0,0);var d1=spriteDims(spm,1),s=Math.min(sz*.84/d1[0],sz*.74/d1[1]);
    drawFish(cg,sz/2,sz/2,s,0,L,{phase:.8,px:s,minLw:1,noShadow:true});pics[k]=c;return c}catch(e){return null}}
function lay(){var W=innerWidth,H=innerHeight,top=Math.max(64,(H-Math.min(W,H*.62))*.3);var bs=Math.min(W-28,H*.56,520);var c=Math.floor(bs/N);
  L0={W:W,H:H,c:c,bx:Math.round((W-c*N)/2),by:Math.round(top+58),tc:Math.floor(c*.62)};L0.ty=L0.by+c*N+Math.max(26,c*.7);L0.tw=W/3;
  DPR=Math.min(2.5,window.devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function tile(x,y,s,t,al){g.save();g.globalAlpha=al==null?1:al;rr(x+1,y+1,s-2,s-2,s*.2);g.fillStyle=TCOL[t];g.fill();g.lineWidth=Math.max(1.5,s*.05);g.strokeStyle='rgba(22,50,74,.55)';g.stroke();
  g.fillStyle='rgba(255,255,255,.35)';rr(x+s*.12,y+s*.1,s*.76,s*.18,s*.09);g.fill();var p=pic(t,Math.round(s));if(p)g.drawImage(p,x,y,s,s);g.restore()}
function trayPos(i){var p=PZ.tray[i],mx=0,my=0;p.sh.forEach(function(q){mx=Math.max(mx,q[0]);my=Math.max(my,q[1])});var s=L0.tc;return {x:L0.tw*i+L0.tw/2-(mx+1)*s/2,y:L0.ty+(Math.max(3,3)*s-(my+1)*s)/2,s:s,w:(mx+1)*s,h:(my+1)*s}}
function draw(){if(!PZ)return;var c=L0.c,bx=L0.bx,by=L0.by,x,y,i,now=performance.now();g.setTransform(DPR,0,0,DPR,0,0);
  var gr=g.createLinearGradient(0,0,0,L0.H);gr.addColorStop(0,'#1d5fa8');gr.addColorStop(1,'#0b2a55');g.fillStyle=gr;g.fillRect(0,0,L0.W,L0.H);
  /* 점수 */g.fillStyle='#fff';g.textAlign='center';g.font='900 '+Math.round(Math.min(44,c*.8))+'px Jua,sans-serif';g.fillText(nfs(Math.round(PZ.shown)),L0.W/2,by-22);
  g.font='700 14px Jua,sans-serif';g.fillStyle='#FFE27A';g.fillText('👑 '+nfs(Math.max(sv().best,PZ.score)),L0.W/2,by-22-Math.min(44,c*.8)-4);
  if(PZ.combo>1){g.fillStyle='#FF9DB0';g.font='900 16px Jua,sans-serif';g.textAlign='right';g.fillText(tr('콤보')+' ×'+PZ.combo,bx+c*N,by-8)}
  /* 판 */rr(bx-8,by-8,c*N+16,c*N+16,16);g.fillStyle='rgba(6,24,52,.75)';g.fill();
  for(y=0;y<N;y++)for(x=0;x<N;x++){var v=PZ.b[y][x];if(v<0){g.fillStyle='rgba(255,255,255,.07)';rr(bx+x*c+2,by+y*c+2,c-4,c-4,c*.18);g.fill()}else tile(bx+x*c,by+y*c,c,v)}
  /* 끌고 있는 조각: 놓일 자리 미리보기 + 채워질 줄 반짝 */
  var D=PZ.drag;if(D){var p=PZ.tray[D.i],gx=Math.round((D.x-bx)/c),gy=Math.round((D.y-by)/c);D.gx=gx;D.gy=gy;D.ok=fits(p.sh,gx,gy);
    if(D.ok){p.sh.forEach(function(q){tile(bx+(gx+q[0])*c,by+(gy+q[1])*c,c,p.t,.38)});var ln=linesIf(p.sh,gx,gy);g.fillStyle='rgba(255,240,150,.22)';ln.r.forEach(function(r){g.fillRect(bx,by+r*c,c*N,c)});ln.c.forEach(function(q){g.fillRect(bx+q*c,by,c,c*N)})}}
  /* 효과 */PZ.fx=PZ.fx.filter(function(f){var k=(now-f.t0)/f.d;if(k>=1)return false;g.save();if(f.k==='pop'){g.globalAlpha=1-k;var s=c*(1+k*.6);tile(f.x-s/2,f.y-s/2,s,f.t,1-k)}else if(f.k==='txt'){g.globalAlpha=1-k*k;g.fillStyle=f.col||'#fff';g.font='900 '+f.sz+'px Jua,sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(10,30,60,.8)';g.strokeText(f.s,f.x,f.y-k*40);g.fillText(f.s,f.x,f.y-k*40)}else if(f.k==='ring'){g.globalAlpha=1-k;g.strokeStyle='#FFE07A';g.lineWidth=6*(1-k)+1;g.beginPath();g.arc(f.x,f.y,c*(.4+k*2.2),0,7);g.stroke()}g.restore();return true});
  /* 조각 */for(i=0;i<3;i++){var P=PZ.tray[i];if(P.used||(D&&D.i===i))continue;var tp=trayPos(i),fit=anyFit(P.sh);P.sh.forEach(function(q){tile(tp.x+q[0]*tp.s,tp.y+q[1]*tp.s,tp.s,P.t,fit?1:.35)})}
  if(D){var P2=PZ.tray[D.i];P2.sh.forEach(function(q){tile(D.x+q[0]*c,D.y+q[1]*c,c,P2.t,.95)})}
  /* 먹이사슬 줄(아래) */var fy=L0.H-Math.max(30,(window.__sab||0)+30),fs=Math.min(30,(L0.W-40)/TIERS.length-6);for(i=0;i<TIERS.length;i++){var fx=L0.W/2+(i-(TIERS.length-1)/2)*(fs+6)-fs/2;tile(fx,fy-fs/2,fs,i,i<=PZ.top?1:.3);if(i<TIERS.length-1){g.fillStyle='rgba(255,255,255,.5)';g.font='700 10px sans-serif';g.textAlign='center';g.fillText('›',fx+fs+3,fy+4)}}
  if(PZ.shown<PZ.score)PZ.shown=Math.min(PZ.score,PZ.shown+Math.max(1,(PZ.score-PZ.shown)*.18));
  raf=requestAnimationFrame(draw)}
function nfs(n){try{return nf(n)}catch(e){return String(n)}}
function linesIf(sh,x,y){var tmp={};sh.forEach(function(q){tmp[(x+q[0])+','+(y+q[1])]=1});var r=[],c=[],i,j,f;for(j=0;j<N;j++){f=true;for(i=0;i<N;i++)if(PZ.b[j][i]<0&&!tmp[i+','+j]){f=false;break}if(f)r.push(j)}for(i=0;i<N;i++){f=true;for(j=0;j<N;j++)if(PZ.b[j][i]<0&&!tmp[i+','+j]){f=false;break}if(f)c.push(i)}return {r:r,c:c}}
function cxy(x,y){return {x:L0.bx+x*L0.c+L0.c/2,y:L0.by+y*L0.c+L0.c/2}}
function fxTxt(s,x,y,sz,col){PZ.fx.push({k:'txt',s:s,x:x,y:y,sz:sz||22,col:col,t0:performance.now(),d:900})}
function group(x,y){var t=PZ.b[y][x],seen={},st=[[x,y]],out=[];seen[x+','+y]=1;while(st.length){var q=st.pop();out.push(q);[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=q[0]+d[0],b=q[1]+d[1];if(a<0||b<0||a>=N||b>=N||seen[a+','+b]||PZ.b[b][a]!==t)return;seen[a+','+b]=1;st.push([a,b])})}return out}
function need(t){return t>=4?3:5}
/* 놓은 칸들(cells)에서 합치기 — 같은 물고기 무리가 need 이상이고, 이번에 놓은 칸이 아닌 칸이 하나라도 있어야 함(조각 혼자서는 안 합쳐짐) */
function merge(cells,chain){var done=false;for(var i=0;i<cells.length;i++){var x=cells[i][0],y=cells[i][1],t=PZ.b[y][x];if(t<0)continue;var G=group(x,y),own={};cells.forEach(function(q){own[q[0]+','+q[1]]=1});
    if(G.length<need(t)||!G.some(function(q){return !own[q[0]+','+q[1]]}))continue;
    var mx=0,my=0;G.forEach(function(q){mx+=q[0];my+=q[1]});mx/=G.length;my/=G.length;var tg=cells.filter(function(q){return PZ.b[q[1]][q[0]]===t}).sort(function(a,b){return Math.hypot(a[0]-mx,a[1]-my)-Math.hypot(b[0]-mx,b[1]-my)})[0];
    G.forEach(function(q){var p=cxy(q[0],q[1]);PZ.fx.push({k:'pop',x:p.x,y:p.y,t:t,t0:performance.now(),d:420});PZ.b[q[1]][q[0]]=-1});
    var nt=t+1,p0=cxy(tg[0],tg[1]),gain=10*nt*G.length*Math.max(1,chain);PZ.score+=gain;PZ.merges++;done=true;
    if(nt>=TIERS.length-1){/* 고래상어: 3×3 한 입 */var eat=0;for(var b=tg[1]-1;b<=tg[1]+1;b++)for(var a=tg[0]-1;a<=tg[0]+1;a++)if(a>=0&&b>=0&&a<N&&b<N&&PZ.b[b][a]>=0){var pp=cxy(a,b);PZ.fx.push({k:'pop',x:pp.x,y:pp.y,t:PZ.b[b][a],t0:performance.now(),d:500});PZ.b[b][a]=-1;eat++}
      PZ.score+=500+eat*80;PZ.top=Math.max(PZ.top,TIERS.length-1);PZ.whale++;fxTxt(tr('고래상어가 한 입에!'),p0.x,p0.y,26,'#FFE07A');PZ.fx.push({k:'ring',x:p0.x,y:p0.y,t0:performance.now(),d:700});snd('gem');bz([30,40,60]);return true}
    PZ.b[tg[1]][tg[0]]=nt;PZ.top=Math.max(PZ.top,nt);PZ.fx.push({k:'ring',x:p0.x,y:p0.y,t0:performance.now(),d:520});fxTxt('+'+nfs(gain),p0.x,p0.y-10,20,'#FFE07A');snd('merge');bz([15]);
    merge([tg],(chain||1)+1);return true}return done}
function clearLines(){var r=[],c=[],i,j,f;for(j=0;j<N;j++){f=true;for(i=0;i<N;i++)if(PZ.b[j][i]<0){f=false;break}if(f)r.push(j)}for(i=0;i<N;i++){f=true;for(j=0;j<N;j++)if(PZ.b[j][i]<0){f=false;break}if(f)c.push(i)}
  var n=r.length+c.length;if(!n)return 0;var kill={},sum=0;r.forEach(function(j){for(i=0;i<N;i++)kill[i+','+j]=1});c.forEach(function(i){for(j=0;j<N;j++)kill[i+','+j]=1});
  Object.keys(kill).forEach(function(k){var q=k.split(','),x=+q[0],y=+q[1],t=PZ.b[y][x];sum+=10*(t+1);var p=cxy(x,y);PZ.fx.push({k:'pop',x:p.x,y:p.y,t:t,t0:performance.now()+((x+y)*18),d:380});PZ.b[y][x]=-1});
  PZ.combo++;var gain=Math.round(sum*n*(1+.5*(PZ.combo-1)));PZ.score+=gain;PZ.lines+=n;var mid=cxy(3.5,3.5);
  fxTxt((n>1?tr('냠냠')+' ×'+n:tr('냠!'))+'  +'+nfs(gain),mid.x,mid.y,n>1?30:24,n>2?'#FF9DB0':'#fff');snd(n>1?'gem':'eat');bz(n>1?[20,30,40]:[18]);return n}
function snd(k){try{if(typeof svSnd==='function')svSnd(k==='merge'?'lv':k==='eat'?'hit':k)}catch(e){}}
function bz(p){try{buzz(p)}catch(e){}}
function place(i,gx,gy){var p=PZ.tray[i];if(!fits(p.sh,gx,gy))return false;var cells=p.sh.map(function(q){return [gx+q[0],gy+q[1]]});cells.forEach(function(q){PZ.b[q[1]][q[0]]=p.t});p.used=true;PZ.score+=cells.length;PZ.moves++;
  merge(cells,1);if(!clearLines())PZ.combo=0;
  if(PZ.tray.every(function(q){return q.used}))deal();
  if(!PZ.tray.some(function(q){return !q.used&&anyFit(q.sh)}))setTimeout(over,650);return true}
/* 손가락 */
function pt(e){var t=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0]||e;return {x:t.clientX,y:t.clientY}}
function down(e){if(!PZ||PZ.end)return;var q=pt(e);for(var i=0;i<3;i++){var P=PZ.tray[i];if(P.used)continue;var tp=trayPos(i);if(q.x>L0.tw*i&&q.x<L0.tw*(i+1)&&q.y>L0.ty-30&&q.y<L0.ty+L0.tc*5+40){var mx=0,my=0;P.sh.forEach(function(s){mx=Math.max(mx,s[0]);my=Math.max(my,s[1])});
      PZ.drag={i:i,ox:(mx+1)*L0.c/2,oy:(my+1)*L0.c+L0.c*1.1,x:0,y:0};mv(e);e.preventDefault();return}}}
function mv(e){var D=PZ&&PZ.drag;if(!D)return;var q=pt(e);D.x=q.x-D.ox;D.y=q.y-D.oy;e.preventDefault()}
function up(e){var D=PZ&&PZ.drag;if(!D)return;PZ.drag=null;if(D.ok)place(D.i,D.gx,D.gy);e.preventDefault()}
function over(){if(!PZ||PZ.end)return;PZ.end=true;var s=sv(),nb=PZ.score>s.best;s.n++;s.sum+=PZ.score;if(nb)s.best=PZ.score;var pr=Math.min(150,Math.floor(PZ.score/60));try{save.pearls+=pr}catch(e){}try{persist()}catch(e){}
  var box=document.createElement('div');box.className='pzEnd';box.innerHTML='<div class="pzCard"><h3>'+(nb?tr('새 기록!'):tr('더 놓을 곳이 없어요'))+'</h3><b class="pzSc">'+nfs(PZ.score)+'</b><p>'+tr('최고')+' '+nfs(s.best)+' · '+tr('가장 큰 물고기')+' <i class="pzTop"></i></p><p class="pzPr">'+tr('진주')+' +'+nfs(pr)+'</p><div class="pzBtns"><button type="button" class="btn ghost" id="pzHome">'+tr('나가기')+'</button><button type="button" class="btn" id="pzAgain">'+tr('다시 하기')+'</button></div></div>';
  el.appendChild(box);var tp=box.querySelector('.pzTop'),pc=pic(PZ.top,40);if(pc){var im=new Image();im.src=pc.toDataURL();im.width=40;im.height=40;tp.appendChild(im)}
  box.querySelector('#pzHome').onclick=close;box.querySelector('#pzAgain').onclick=function(){box.remove();start()};
  /* 판 기록(오류 아님 · kind 'pz'): 하루 6판까지 · 서버 gf_crash 에 쌓임 */try{if(!save.dev){var dk=new Date().toISOString().slice(0,10);if(save.pzLogD!==dk){save.pzLogD=dk;save.pzLogN=0}if((save.pzLogN|0)<6){save.pzLogN=(save.pzLogN|0)+1;save.crashQ=(save.crashQ||[]).concat([{kind:'pz',v:APP_VER,at:Date.now(),sc:PZ.score,mv:PZ.moves,ln:PZ.lines,mg:PZ.merges,top:PZ.top,wh:PZ.whale,n:s.n}]).slice(-40);persist();setTimeout(function(){try{crashSend()}catch(_){}},1500)}}}catch(e){}}
function build(){if(el)return;var st=document.createElement('style');st.textContent='#pzl{position:fixed;inset:0;z-index:60;background:#0b2a55;touch-action:none;-webkit-user-select:none;user-select:none}#pzl canvas{position:absolute;left:0;top:0}#pzX{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}#pzHelp{position:absolute;right:calc(12px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}'+
    '.pzEnd,.pzTip{position:absolute;inset:0;display:grid;place-items:center;background:rgba(4,16,36,.55);z-index:3}.pzCard{background:#FFF8E8;border:3px solid #16324A;border-radius:22px;box-shadow:0 6px 0 #16324A;padding:22px 20px;width:min(86vw,340px);text-align:center;font-family:Jua,sans-serif;color:#16324A}.pzCard h3{margin:0 0 6px;font-size:24px}.pzSc{display:block;font-size:46px;color:#FF7A3D;margin:4px 0}.pzCard p{margin:6px 0;font-size:16px}.pzTop img{vertical-align:middle}.pzPr{color:#1F84C9}.pzBtns{display:flex;gap:10px;justify-content:center;margin-top:14px}.pzBtns .btn{flex:1}.pzTip ul{text-align:left;padding-left:20px;margin:8px 0;line-height:1.45;font-size:15px}'+
    '';document.head.appendChild(st);
  el=document.createElement('div');el.id='pzl';el.hidden=true;el.innerHTML='<canvas></canvas><button type="button" id="pzX" aria-label="'+tr('나가기')+'">✕</button><button type="button" id="pzHelp" aria-label="'+tr('방법')+'">?</button>';document.body.appendChild(el);cv=el.querySelector('canvas');g=cv.getContext('2d');
  el.addEventListener('touchstart',down,{passive:false});el.addEventListener('touchmove',mv,{passive:false});el.addEventListener('touchend',up,{passive:false});el.addEventListener('touchcancel',function(){if(PZ)PZ.drag=null});
  el.addEventListener('mousedown',down);addEventListener('mousemove',function(e){if(PZ&&PZ.drag)mv(e)});addEventListener('mouseup',function(e){if(PZ&&PZ.drag)up(e)});
  el.querySelector('#pzX').onclick=function(){if(PZ&&!PZ.end&&PZ.moves>0){if(!confirm(tr('그만할까요? 지금 점수로 끝나요')))return;over();return}close()};el.querySelector('#pzHelp').onclick=help;
  addEventListener('resize',function(){if(el&&!el.hidden)lay()})}
function help(){var b=document.createElement('div');b.className='pzTip';b.innerHTML='<div class="pzCard"><h3>'+tr('먹이사슬 퍼즐')+'</h3><ul><li>'+tr('아래 조각을 끌어다 판에 놓아요')+'</li><li>'+tr('가로나 세로 한 줄이 꽉 차면 냠! 사라져요')+'</li><li>'+tr('같은 물고기가 5마리 넘게 이어지면 한 단계 큰 물고기로 합쳐져요')+'</li><li>'+tr('백상아리를 합치면 고래상어가 3×3을 한 입에!')+'</li><li>'+tr('조각을 더 놓을 곳이 없으면 끝')+'</li></ul><div class="pzBtns"><button type="button" class="btn">'+tr('좋아요')+'</button></div></div>';el.appendChild(b);b.querySelector('button').onclick=function(){b.remove()}}
function start(){build();if(typeof useEnergy==='function'&&!useEnergy()){try{noEnergy()}catch(e){}return}
  var b=[];for(var y=0;y<N;y++){b.push([]);for(var x=0;x<N;x++)b[y].push(-1)}PZ={b:b,score:0,shown:0,combo:0,moves:0,lines:0,merges:0,whale:0,top:0,fx:[],drag:null,end:false};deal();
  try{var mp=$('modePick');if(mp)mp.hidden=true}catch(e){}el.hidden=false;lay();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);if(!sv().n&&!sv().tip){sv().tip=1;help()}}
function close(){if(el){el.hidden=true;var e=el.querySelector('.pzEnd');if(e)e.remove()}cancelAnimationFrame(raf);PZ=null;try{if(typeof energyUI==='function')energyUI()}catch(e){}try{var p=document.getElementById('pearlN')||null}catch(e){}try{if(typeof hudHome==='function')hudHome()}catch(e){}}
/* 싱글 모드 고르기 창에 넷째 카드 */
function card(){var mp=document.getElementById('modePick');if(!mp||document.getElementById('mpPuz'))return;if(!document.getElementById('pzCss')){var cs=document.createElement('style');cs.id='pzCss';cs.textContent='#modePick .mcard.puz{grid-column:1/-1;background:radial-gradient(circle at 88% 20%,rgba(255,255,255,.3) 0 7%,transparent 7.5%),radial-gradient(circle at 79% 36%,rgba(255,255,255,.2) 0 4%,transparent 4.5%),linear-gradient(165deg,#C9B5FF 0%,#8A6CF0 55%,#5B3FC4 100%)}#modePick .mcard.puz .mc-tx b,#modePick .mcard.puz .mc-sub{color:#fff}';document.head.appendChild(cs)}var row=mp.querySelector('.mpick > .row');if(!row)return;
  var b=document.createElement('button');b.className='mcard puz';b.id='mpPuz';b.type='button';
  b.innerHTML='<i class="mc-ico" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="8" y="8" width="14" height="14" rx="4" fill="#9ADCF7" stroke="#16324A" stroke-width="3"/><rect x="26" y="8" width="14" height="14" rx="4" fill="#FFB27A" stroke="#16324A" stroke-width="3"/><rect x="8" y="26" width="14" height="14" rx="4" fill="#FFB27A" stroke="#16324A" stroke-width="3"/><rect x="26" y="26" width="14" height="14" rx="4" fill="#B8A6FF" stroke="#16324A" stroke-width="3"/></svg></i><span class="mc-tx"><b>'+tr('먹이사슬 퍼즐')+'</b><span class="mc-sub">'+tr('조각을 놓아 줄을 채우고 물고기를 키워요')+'</span></span><i class="mc-go" aria-hidden="true">›</i><span class="mc-foot"><em class="mc-meta" id="mpPuzMeta"></em><em class="mc-cost">⚡1</em></span><em class="mcbeta">'+tr('새 모드')+'</em>';
  row.parentNode.insertBefore(b,row);b.addEventListener('click',start);meta()}
function meta(){var m=document.getElementById('mpPuzMeta');if(m){var s=sv();m.textContent=s.best>0?tr('최고 기록')+' '+nfs(s.best):tr('처음 도전해 보세요')}}
function hook(){card();var mp=document.getElementById('modePick');if(mp&&!mp.__pz){mp.__pz=1;new MutationObserver(function(){if(!mp.hidden){card();meta()}}).observe(mp,{attributes:true,attributeFilter:['hidden']})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else setTimeout(hook,0);
window.__pz={start:start,close:close,st:function(){return PZ},place:function(i,x,y){return place(i,x,y)},fits:function(i,x,y){return PZ&&fits(PZ.tray[i].sh,x,y)},over:over,set:function(b,tray){if(!PZ)return;if(b)PZ.b=b;if(tray)PZ.tray=tray}};
})();
