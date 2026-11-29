/* ===== 1.1.37 먹이사슬 퍼즐 (싱글 넷째 모드 · '잇어서 먹기') =====
   6×6 판에 물고기를 한 마리씩 놓음(지금 · 다음 미리 보기 · 보관 칸 1개)
   ① 같은 물고기 3마리 이상 이어지면 → 놓은 자리에 한 단계 큰 물고기 한 마리로 합쳐짐
   ② 물고기는 옆(위아래양옆)에 붙은 '한 단계 작은' 물고기를 꿀꺽. 작은 물고기를 큰 물고기 옆에 놓으면 큰 물고기가 먹음
   ③ 3마리를 먹으면 한 단계 자람 → 다시 ①② (연쇄) · 고래상어가 되면 둘레 3×3 을 한 입에 먹고 떠남
   ④ 바위: 몇 수마다 빈 칸에 바위가 떨어짐(갈수록 자주). 바로 옆에서 합치기가 일어나면 깨지고, 고래상어는 둘레 바위도 먹음
   판이 꽉 차면 끝. 저장: save.pz = {best, n(판 수), sum} · 시작에 ⚡1 · 끝나면 진주(점수/60, 최대 150)
   부르는 것: $, T, save, persist, useEnergy, noEnergy, SPRITES, spriteDims, drawFish, byId, buzz, svSnd, nf (없으면 조용히 넘어감) */
(function(){
var N=6,TIERS=['anchovy','clownfish','bluetang','mackerel','seabream','tuna','shark','whaleshark'],WH=TIERS.length-1,
  TCOL=['#9ADCF7','#FFB27A','#7FA8FF','#9FE3C2','#FF9DB0','#B8A6FF','#C9D3DD','#FFE07A'],EATN=3,D4=[[1,0],[-1,0],[0,1],[0,-1]];
var PZ=null,el=null,cv=null,g=null,DPR=1,L0={},pics={},raf=0;
function tr(s){try{return T(s)}catch(e){return s}}
function sv(){if(!save.pz)save.pz={best:0,n:0,sum:0};return save.pz}
function pickW(w){var t=0,i;for(i=0;i<w.length;i++)t+=w[i];var r=Math.random()*t;for(i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 0}
function tierW(){var s=PZ?PZ.score:0;return s<1500?[46,30,16,8]:s<6000?[40,30,18,9,3]:[34,28,20,12,6]}
function newFish(){return pickW(tierW())}
/* 물고기 그림(칸 크기마다 한 번) */
function pic(t,sz){var k=t+':'+sz;if(pics[k])return pics[k];var L=(typeof byId==='function')&&byId(TIERS[t]);if(!L)return null;var spm=typeof SPRITES!=='undefined'&&SPRITES[L.id];
  if(!spm||!spm.ok){try{var pc=document.createElement('canvas');pc.width=pc.height=1;drawFish(pc.getContext('2d'),0,0,1,0,L,{px:1})}catch(e){}return null}
  try{var c=document.createElement('canvas'),q=2;c.width=c.height=sz*q;var cg=c.getContext('2d');cg.setTransform(q,0,0,q,0,0);var d1=spriteDims(spm,1),s=Math.min(sz*.84/d1[0],sz*.74/d1[1]);
    drawFish(cg,sz/2,sz/2,s,0,L,{phase:.8,px:s,minLw:1,noShadow:true});pics[k]=c;return c}catch(e){return null}}
function lay(){var W=innerWidth,H=innerHeight;var bs=Math.min(W-28,H*.5,480);var c=Math.floor(bs/N),top=Math.max(120,Math.round(H*.17));
  L0={W:W,H:H,c:c,bx:Math.round((W-c*N)/2),by:top};L0.sl=Math.min(86,Math.round(c*1.25));L0.sy=L0.by+c*N+30;
  DPR=Math.min(2.5,window.devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
/* 아래 칸 세 개: 보관(0) · 지금(1) · 다음(2) */
function slot(i){var sl=L0.sl,big=i===1?sl:Math.round(sl*.72),cx=L0.W/2+(i-1)*(sl+24);return {x:cx-big/2,y:L0.sy+(sl-big)/2+14,s:big}}
function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function tile(x,y,s,t,al){g.save();g.globalAlpha=al==null?1:al;rr(x+1,y+1,s-2,s-2,s*.2);g.fillStyle=TCOL[t];g.fill();g.lineWidth=Math.max(1.5,s*.05);g.strokeStyle='rgba(22,50,74,.55)';g.stroke();
  g.fillStyle='rgba(255,255,255,.35)';rr(x+s*.12,y+s*.1,s*.76,s*.18,s*.09);g.fill();var p=pic(t,Math.round(s));if(p)g.drawImage(p,x,y,s,s);g.restore()}
/* 배부름 점(먹은 수 / 3) */
function dots(x,y,s,n){if(!n)return;for(var i=0;i<EATN-1;i++){g.beginPath();g.arc(x+s*.22+i*s*.14,y+s*.84,s*.055,0,7);g.fillStyle=i<n?'#FF7A3D':'rgba(22,50,74,.25)';g.fill()}}
function draw(){if(!PZ)return;var c=L0.c,bx=L0.bx,by=L0.by,x,y,i,now=performance.now();g.setTransform(DPR,0,0,DPR,0,0);
  var gr=g.createLinearGradient(0,0,0,L0.H);gr.addColorStop(0,'#1d5fa8');gr.addColorStop(1,'#0b2a55');g.fillStyle=gr;g.fillRect(0,0,L0.W,L0.H);
  var fz=Math.round(Math.min(44,c*.6));g.fillStyle='#fff';g.textAlign='center';g.font='900 '+fz+'px Jua,sans-serif';g.fillText(nfs(Math.round(PZ.shown)),L0.W/2,by-22);
  g.font='700 14px Jua,sans-serif';g.fillStyle='#FFE27A';g.fillText('👑 '+nfs(Math.max(sv().best,PZ.score)),L0.W/2,by-26-fz);
  rr(bx-8,by-8,c*N+16,c*N+16,18);g.fillStyle='rgba(6,24,52,.75)';g.fill();
  for(y=0;y<N;y++)for(x=0;x<N;x++){var v=PZ.b[y][x];if(v===-2){rock(bx+x*c,by+y*c,c)}else if(v<0){var hv=PZ.hov&&PZ.hov[0]===x&&PZ.hov[1]===y;g.fillStyle=hv?'rgba(255,255,255,.2)':'rgba(255,255,255,.07)';rr(bx+x*c+3,by+y*c+3,c-6,c-6,c*.18);g.fill();if(hv)tile(bx+x*c,by+y*c,c,PZ.cur,.45)}else{tile(bx+x*c,by+y*c,c,v);dots(bx+x*c,by+y*c,c,PZ.f[y][x])}}
  PZ.fx=PZ.fx.filter(function(f){var k=(now-f.t0)/f.d;if(k<0)return true;if(k>=1)return false;g.save();
    if(f.k==='pop'){g.globalAlpha=1-k;var s=c*(1+k*.5);tile(f.x-s/2,f.y-s/2,s,f.t,1-k)}
    else if(f.k==='fly'){var e=k*k*(3-2*k),s2=c*(1-e*.6);tile(f.x+(f.tx-f.x)*e-s2/2,f.y+(f.ty-f.y)*e-s2/2,s2,f.t,1-e*.7)}
    else if(f.k==='txt'){g.globalAlpha=1-k*k;g.fillStyle=f.col||'#fff';g.font='900 '+f.sz+'px Jua,sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(10,30,60,.8)';g.strokeText(f.s,f.x,f.y-k*40);g.fillText(f.s,f.x,f.y-k*40)}
    else if(f.k==='ring'){g.globalAlpha=1-k;g.strokeStyle=f.col||'#FFE07A';g.lineWidth=6*(1-k)+1;g.beginPath();g.arc(f.x,f.y,c*(.4+k*(f.r||1.4)),0,7);g.stroke()}g.restore();return true});
  /* 보관 · 지금 · 다음 */var lab=[tr('보관'),tr('지금'),tr('다음')],val=[PZ.hold,PZ.cur,PZ.nxt];for(i=0;i<3;i++){var S=slot(i);g.fillStyle='rgba(255,255,255,.75)';g.font='700 13px Jua,sans-serif';g.textAlign='center';g.fillText(lab[i],S.x+S.s/2,S.y-8);
    if(val[i]>=0)tile(S.x,S.y,S.s,val[i],i===2?.85:i===0&&PZ.swap?.5:1);else{rr(S.x+2,S.y+2,S.s-4,S.s-4,S.s*.2);g.setLineDash([5,5]);g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=2;g.stroke();g.setLineDash([])}
    if(i===1){g.save();g.strokeStyle='#FFE07A';g.lineWidth=3;rr(S.x-3,S.y-3,S.s+6,S.s+6,S.s*.24);g.stroke();g.restore()}}
  var fy=L0.H-Math.max(34,(window.__sab||0)+34),fs=Math.min(30,(L0.W-40)/TIERS.length-6);for(i=0;i<TIERS.length;i++){var fx0=L0.W/2+(i-(TIERS.length-1)/2)*(fs+6)-fs/2;tile(fx0,fy-fs/2,fs,i,i<=PZ.top?1:.3);if(i<TIERS.length-1){g.fillStyle='rgba(255,255,255,.5)';g.font='700 10px sans-serif';g.textAlign='center';g.fillText('›',fx0+fs+3,fy+4)}}
  if(PZ.shown<PZ.score)PZ.shown=Math.min(PZ.score,PZ.shown+Math.max(1,(PZ.score-PZ.shown)*.18));
  raf=requestAnimationFrame(draw)}
function nfs(n){try{return nf(n)}catch(e){return String(n)}}
function cxy(x,y){return {x:L0.bx+x*L0.c+L0.c/2,y:L0.by+y*L0.c+L0.c/2}}
function fx(o){o.t0=performance.now()+(o.dl||0);PZ.fx.push(o)}
function fxTxt(s,x,y,sz,col,dl){fx({k:'txt',s:s,x:x,y:y,sz:sz||22,col:col,d:950,dl:dl})}
function inb(a,b){return a>=0&&b>=0&&a<N&&b<N}
function group(x,y){var t=PZ.b[y][x],seen={},st=[[x,y]],out=[];seen[x+','+y]=1;while(st.length){var q=st.pop();out.push(q);D4.forEach(function(d){var a=q[0]+d[0],b=q[1]+d[1];if(!inb(a,b)||seen[a+','+b]||PZ.b[b][a]!==t)return;seen[a+','+b]=1;st.push([a,b])})}return out}
function snd(k){try{if(typeof svSnd==='function')svSnd(k==='merge'?'lv':k==='eat'?'hit':k)}catch(e){}}
function bz(p){try{buzz(p)}catch(e){}}
function clr(a,b){PZ.b[b][a]=-1;PZ.f[b][a]=0}
/* 한 자리(x,y)에서 합치기 · 먹기 · 자라기를 더 일어날 게 없을 때까지 */
function resolve(x,y){var chain=1,dl=0,guard=0;while(guard++<40){var t=PZ.b[y][x];if(t<0)return;var p0=cxy(x,y);
    if(t>=WH){var n=0;for(var b=y-1;b<=y+1;b++)for(var a=x-1;a<=x+1;a++)if(inb(a,b)&&PZ.b[b][a]!==-1&&!(a===x&&b===y)){var pp=cxy(a,b);if(PZ.b[b][a]>=0)fx({k:'fly',x:pp.x,y:pp.y,tx:p0.x,ty:p0.y,t:PZ.b[b][a],d:420,dl:dl});else fx({k:'ring',x:pp.x,y:pp.y,d:400,col:'#C9D3DD',r:.6,dl:dl});clr(a,b);n++}
      clr(x,y);var gw=Math.round((500+n*80)*chain);PZ.score+=gw;PZ.whale++;PZ.top=WH;fx({k:'pop',x:p0.x,y:p0.y,t:WH,d:900,dl:dl+300});fx({k:'ring',x:p0.x,y:p0.y,d:800,r:3,dl:dl});fxTxt(tr('고래상어가 한 입에!')+' +'+nfs(gw),p0.x,p0.y,24,'#FFE07A',dl);snd('gem');bz([30,40,60]);return}
    var G=group(x,y);if(G.length>=3){var gm=10*(t+1)*G.length*chain;G.forEach(function(q){if(q[0]===x&&q[1]===y)return;var pp=cxy(q[0],q[1]);fx({k:'fly',x:pp.x,y:pp.y,tx:p0.x,ty:p0.y,t:t,d:300,dl:dl});clr(q[0],q[1])});
      PZ.b[y][x]=t+1;PZ.f[y][x]=0;PZ.score+=gm;PZ.merges++;D4.forEach(function(d){var a=x+d[0],b=y+d[1];if(inb(a,b)&&PZ.b[b][a]===-2){var pr=cxy(a,b);clr(a,b);PZ.rocks++;PZ.score+=30*chain;fx({k:'ring',x:pr.x,y:pr.y,d:420,col:'#C9D3DD',r:.7,dl:dl+200});fxTxt(tr('바위 깨짐!'),pr.x,pr.y,16,'#E6EEF5',dl+200)}});PZ.top=Math.max(PZ.top,t+1);fx({k:'ring',x:p0.x,y:p0.y,d:520,dl:dl+200});fxTxt((chain>1?tr('연쇄')+' ×'+chain+'  ':'')+'+'+nfs(gm),p0.x,p0.y-12,chain>1?24:20,'#FFE07A',dl+200);snd('merge');bz([15]);chain++;dl+=260;continue}
    var E=[];if(t>0)D4.forEach(function(d){var a=x+d[0],b=y+d[1];if(inb(a,b)&&PZ.b[b][a]===t-1)E.push([a,b])});
    if(E.length){var ge=15*t*E.length*chain;E.forEach(function(q){var pp=cxy(q[0],q[1]);fx({k:'fly',x:pp.x,y:pp.y,tx:p0.x,ty:p0.y,t:t-1,d:320,dl:dl});clr(q[0],q[1])});PZ.score+=ge;PZ.eats+=E.length;
      fxTxt((E.length>1?tr('냠냠'):tr('냠!'))+' +'+nfs(ge),p0.x,p0.y-14,20,'#fff',dl+150);snd('eat');bz([12]);PZ.f[y][x]+=E.length;dl+=220}
    if(PZ.f[y][x]>=EATN){PZ.f[y][x]-=EATN;PZ.b[y][x]=t+1;PZ.top=Math.max(PZ.top,t+1);PZ.score+=20*(t+1)*chain;fx({k:'ring',x:p0.x,y:p0.y,d:520,col:'#9FE3C2',dl:dl});fxTxt(tr('쑥 자랐어요!'),p0.x,p0.y+18,18,'#9FE3C2',dl);chain++;dl+=260;continue}
    return}}
function full(){return PZ.b.every(function(r){return r.every(function(v){return v!==-1})})}
/* 바위 떨어지기: 처음 8수는 없음 · 그 뒤 9수마다 → 25수마다 한 수씩 줄어 3수마다까지 */
function rockGap(){return Math.max(3,9-Math.floor(PZ.moves/25))}
function dropRock(){var E=[];for(var y=0;y<N;y++)for(var x=0;x<N;x++)if(PZ.b[y][x]===-1)E.push([x,y]);if(E.length<2)return;var q=E[Math.floor(Math.random()*E.length)];PZ.b[q[1]][q[0]]=-2;PZ.f[q[1]][q[0]]=0;var pp=cxy(q[0],q[1]);fx({k:'ring',x:pp.x,y:pp.y,d:500,col:'#C9D3DD',r:.5});bz([8])}
function rock(x,y,s){g.save();rr(x+3,y+3,s-6,s-6,s*.3);g.fillStyle='#8E9AA8';g.fill();g.lineWidth=Math.max(1.5,s*.05);g.strokeStyle='rgba(22,50,74,.6)';g.stroke();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(x+s*.38,y+s*.36,s*.16,s*.09,-.5,0,7);g.fill();g.fillStyle='rgba(22,50,74,.25)';g.beginPath();g.ellipse(x+s*.62,y+s*.66,s*.12,s*.07,.3,0,7);g.fill();g.restore()}
function place(x,y){if(!PZ||PZ.end||!inb(x,y)||PZ.b[y][x]!==-1)return false;var t=PZ.cur;PZ.b[y][x]=t;PZ.f[y][x]=0;PZ.score+=1;PZ.moves++;PZ.swap=false;
  if(group(x,y).length<3){/* 옆에 한 단계 큰 물고기가 있으면 그 물고기가 먹음(가장 배부른 쪽) */var big=null;D4.forEach(function(d){var a=x+d[0],b=y+d[1];if(inb(a,b)&&PZ.b[b][a]===t+1&&(!big||PZ.f[b][a]>PZ.f[big[1]][big[0]]))big=[a,b]});
    if(big){var p=cxy(x,y),q=cxy(big[0],big[1]);fx({k:'fly',x:p.x,y:p.y,tx:q.x,ty:q.y,t:t,d:320});clr(x,y);PZ.f[big[1]][big[0]]+=1;PZ.score+=15*(t+1);PZ.eats++;fxTxt(tr('냠!'),q.x,q.y-14,20);snd('eat');bz([12]);resolve(big[0],big[1])}else resolve(x,y)}else resolve(x,y);
  PZ.cur=PZ.nxt;PZ.nxt=newFish();if(PZ.moves>=8&&PZ.moves>=PZ.rockAt){dropRock();PZ.rockAt=PZ.moves+rockGap()}if(full())setTimeout(over,700);return true}
function hold(){if(!PZ||PZ.end||PZ.swap)return;if(PZ.hold<0){PZ.hold=PZ.cur;PZ.cur=PZ.nxt;PZ.nxt=newFish()}else{var h=PZ.hold;PZ.hold=PZ.cur;PZ.cur=h}PZ.swap=true;snd('tap')}
/* 손가락: 판 칸 누르면 놓기(누른 칸에서 뗄 때) · 보관 칸 누르면 바꾸기 */
function pt(e){var t=e.touches&&e.touches[0]||e.changedTouches&&e.changedTouches[0]||e;return {x:t.clientX,y:t.clientY}}
function cellAt(q){var a=Math.floor((q.x-L0.bx)/L0.c),b=Math.floor((q.y-L0.by)/L0.c);return inb(a,b)?[a,b]:null}
function down(e){if(!PZ||PZ.end)return;var q=pt(e),S=slot(0);if(q.x>S.x-12&&q.x<S.x+S.s+12&&q.y>S.y-26&&q.y<S.y+S.s+12){hold();e.preventDefault();return}PZ.hov=cellAt(q);if(PZ.hov)e.preventDefault()}
function mv(e){if(!PZ||!PZ.hov)return;PZ.hov=cellAt(pt(e));e.preventDefault()}
function up(e){if(!PZ)return;var h=PZ.hov;PZ.hov=null;if(!h)return;var c2=cellAt(pt(e));if(c2&&c2[0]===h[0]&&c2[1]===h[1])place(h[0],h[1]);e.preventDefault()}
function over(){if(!PZ||PZ.end)return;PZ.end=true;var s=sv(),nb=PZ.score>s.best;s.n++;s.sum+=PZ.score;if(nb)s.best=PZ.score;var pr=Math.min(150,Math.floor(PZ.score/60));try{save.pearls+=pr}catch(e){}try{persist()}catch(e){}
  var box=document.createElement('div');box.className='pzEnd';box.innerHTML='<div class="pzCard"><h3>'+(nb?tr('새 기록!'):tr('빈 칸이 다 찼어요'))+'</h3><b class="pzSc">'+nfs(PZ.score)+'</b><p>'+tr('최고')+' '+nfs(s.best)+' · '+tr('가장 큰 물고기')+' <i class="pzTop"></i></p><p class="pzPr">'+tr('진주')+' +'+nfs(pr)+'</p><div class="pzBtns"><button type="button" class="btn ghost" id="pzHome">'+tr('나가기')+'</button><button type="button" class="btn" id="pzAgain">'+tr('다시 하기')+'</button></div></div>';
  el.appendChild(box);var tp=box.querySelector('.pzTop'),pc=pic(PZ.top,40);if(pc){var im=new Image();im.src=pc.toDataURL();im.width=40;im.height=40;tp.appendChild(im)}
  box.querySelector('#pzHome').onclick=close;box.querySelector('#pzAgain').onclick=function(){box.remove();start()};
  /* 판 기록(오류 아님 · kind 'pz'): 하루 6판까지 · 서버 gf_crash 에 쌓임 */try{if(!save.dev){var dk=new Date().toISOString().slice(0,10);if(save.pzLogD!==dk){save.pzLogD=dk;save.pzLogN=0}if((save.pzLogN|0)<6){save.pzLogN=(save.pzLogN|0)+1;save.crashQ=(save.crashQ||[]).concat([{kind:'pz',v:APP_VER,at:Date.now(),sc:PZ.score,mv:PZ.moves,ea:PZ.eats,mg:PZ.merges,rk:PZ.rocks,top:PZ.top,wh:PZ.whale,n:s.n}]).slice(-40);persist();setTimeout(function(){try{crashSend()}catch(_){}},1500)}}}catch(e){}}
function build(){if(el)return;var st=document.createElement('style');st.textContent='#pzl{position:fixed;inset:0;z-index:60;background:#0b2a55;touch-action:none;-webkit-user-select:none;user-select:none}#pzl canvas{position:absolute;left:0;top:0}#pzX{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;color:#16324A;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}#pzHelp{position:absolute;right:calc(12px + env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));width:44px;height:44px;border-radius:14px;border:2.5px solid #16324A;background:#fff;color:#16324A;font:900 20px sans-serif;box-shadow:0 3px 0 #16324A;z-index:2}'+
    '.pzEnd,.pzTip{position:absolute;inset:0;display:grid;place-items:center;background:rgba(4,16,36,.55);z-index:3}.pzCard{background:#FFF8E8;border:3px solid #16324A;border-radius:22px;box-shadow:0 6px 0 #16324A;padding:22px 20px;width:min(86vw,340px);text-align:center;font-family:Jua,sans-serif;color:#16324A}.pzCard h3{margin:0 0 6px;font-size:24px}.pzSc{display:block;font-size:46px;color:#FF7A3D;margin:4px 0}.pzCard p{margin:6px 0;font-size:16px}.pzTop img{vertical-align:middle}.pzPr{color:#1F84C9}.pzBtns{display:flex;gap:10px;justify-content:center;margin-top:14px}.pzBtns .btn{flex:1}.pzTip ul{text-align:left;padding-left:20px;margin:8px 0;line-height:1.45;font-size:15px}'+
    '';document.head.appendChild(st);
  el=document.createElement('div');el.id='pzl';el.hidden=true;el.innerHTML='<canvas></canvas><button type="button" id="pzX" aria-label="'+tr('나가기')+'">✕</button><button type="button" id="pzHelp" aria-label="'+tr('방법')+'">?</button>';document.body.appendChild(el);cv=el.querySelector('canvas');g=cv.getContext('2d');
  el.addEventListener('touchstart',down,{passive:false});el.addEventListener('touchmove',mv,{passive:false});el.addEventListener('touchend',up,{passive:false});el.addEventListener('touchcancel',function(){if(PZ)PZ.hov=null});
  el.addEventListener('mousedown',down);el.addEventListener('mousemove',mv);el.addEventListener('mouseup',up);
  el.querySelector('#pzX').onclick=function(){if(PZ&&!PZ.end&&PZ.moves>0){if(!confirm(tr('그만할까요? 지금 점수로 끝나요')))return;over();return}close()};el.querySelector('#pzHelp').onclick=help;
  addEventListener('resize',function(){if(el&&!el.hidden)lay()})}
function help(){var b=document.createElement('div');b.className='pzTip';b.innerHTML='<div class="pzCard"><h3>'+tr('먹이사슬 퍼즐')+'</h3><ul><li>'+tr('빈 칸을 눌러 물고기를 한 마리씩 놓아요')+'</li><li>'+tr('같은 물고기 3마리가 이어지면 한 단계 큰 물고기로 합쳐져요')+'</li><li>'+tr('물고기는 옆에 붙은 한 단계 작은 물고기를 꿀꺽 먹어요')+'</li><li>'+tr('3마리를 먹으면 쑥 자라요 · 고래상어는 둘레를 한 입에!')+'</li><li>'+tr('가끔 바위가 떨어져요 · 바로 옆에서 합치면 깨져요')+'</li><li>'+tr('보관 칸을 누르면 지금 물고기를 맡겨 둘 수 있어요')+'</li><li>'+tr('빈 칸이 다 차면 끝')+'</li></ul><div class="pzBtns"><button type="button" class="btn">'+tr('좋아요')+'</button></div></div>';el.appendChild(b);b.querySelector('button').onclick=function(){b.remove()}}
function start(){build();if(typeof useEnergy==='function'&&!useEnergy()){try{noEnergy()}catch(e){}return}
  var b=[];for(var y=0;y<N;y++){b.push([]);for(var x=0;x<N;x++)b[y].push(-1)}var f=b.map(function(r){return r.map(function(){return 0})});PZ={b:b,f:f,score:0,shown:0,moves:0,eats:0,merges:0,whale:0,top:0,rocks:0,rockAt:8,fx:[],hov:null,hold:-1,swap:false,end:false};PZ.cur=newFish();PZ.nxt=newFish();
  try{var mp=$('modePick');if(mp)mp.hidden=true}catch(e){}el.hidden=false;lay();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);if(!sv().n&&!sv().tip){sv().tip=1;help()}}
function close(){if(el){el.hidden=true;var e=el.querySelector('.pzEnd');if(e)e.remove()}cancelAnimationFrame(raf);PZ=null;try{if(typeof energyUI==='function')energyUI()}catch(e){}try{var p=document.getElementById('pearlN')||null}catch(e){}try{if(typeof hudHome==='function')hudHome()}catch(e){}}
/* 싱글 모드 고르기 창에 넷째 카드 */
function card(){var mp=document.getElementById('modePick');if(!mp||document.getElementById('mpPuz'))return;if(!document.getElementById('pzCss')){var cs=document.createElement('style');cs.id='pzCss';cs.textContent='#modePick .mcard.puz{grid-column:1/-1;background:radial-gradient(circle at 88% 20%,rgba(255,255,255,.3) 0 7%,transparent 7.5%),radial-gradient(circle at 79% 36%,rgba(255,255,255,.2) 0 4%,transparent 4.5%),linear-gradient(165deg,#C9B5FF 0%,#8A6CF0 55%,#5B3FC4 100%)}#modePick .mcard.puz .mc-tx b,#modePick .mcard.puz .mc-sub{color:#fff}';document.head.appendChild(cs)}var row=mp.querySelector('.mpick > .row');if(!row)return;
  var b=document.createElement('button');b.className='mcard puz';b.id='mpPuz';b.type='button';
  b.innerHTML='<i class="mc-ico" aria-hidden="true"><svg viewBox="0 0 48 48"><rect x="8" y="8" width="14" height="14" rx="4" fill="#9ADCF7" stroke="#16324A" stroke-width="3"/><rect x="26" y="8" width="14" height="14" rx="4" fill="#FFB27A" stroke="#16324A" stroke-width="3"/><rect x="8" y="26" width="14" height="14" rx="4" fill="#FFB27A" stroke="#16324A" stroke-width="3"/><rect x="26" y="26" width="14" height="14" rx="4" fill="#B8A6FF" stroke="#16324A" stroke-width="3"/></svg></i><span class="mc-tx"><b>'+tr('먹이사슬 퍼즐')+'</b><span class="mc-sub">'+tr('같은 물고기는 합치고, 작은 물고기는 먹어요')+'</span></span><i class="mc-go" aria-hidden="true">›</i><span class="mc-foot"><em class="mc-meta" id="mpPuzMeta"></em><em class="mc-cost">⚡1</em></span><em class="mcbeta">'+tr('새 모드')+'</em>';
  row.parentNode.insertBefore(b,row);b.addEventListener('click',start);meta()}
function meta(){var m=document.getElementById('mpPuzMeta');if(m){var s=sv();m.textContent=s.best>0?tr('최고 기록')+' '+nfs(s.best):tr('처음 도전해 보세요')}}
function hook(){card();var mp=document.getElementById('modePick');if(mp&&!mp.__pz){mp.__pz=1;new MutationObserver(function(){if(!mp.hidden){card();meta()}}).observe(mp,{attributes:true,attributeFilter:['hidden']})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else setTimeout(hook,0);
window.__pz={pic:function(t,sz){var c=pic(t,sz);return c&&c.toDataURL()},start:start,close:close,st:function(){return PZ},place:function(x,y){return place(x,y)},hold:hold,over:over,set:function(b,cur,nxt){if(!PZ)return;if(b){PZ.b=b;PZ.f=b.map(function(r){return r.map(function(){return 0})})}if(cur!=null)PZ.cur=cur;if(nxt!=null)PZ.nxt=nxt}};
})();
