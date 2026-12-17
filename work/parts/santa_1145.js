/* 1.1.45 산타 썰매 (늑구 '산타할아버지 뒤로 간다 체크 · 위에서만 아니고 배경 아무 곳에서나 지나가게')
   ① 홈: 늘 화면 위쪽(21%)으로만 지나가서 위 단추 줄 · 알림 띠 뒤로 들어가 잘 안 보였음
      → 지나갈 때마다 단추 · 카드에 안 가린 높이(12~78%)를 재서 그중 하나로 지나감. 덜 가린 줄 여러 개 중에서 골라 매번 높이가 바뀜
   ② 판(싱글): 위쪽 20% 고정 → 지나갈 때마다 16~45% 사이 아무 높이 (아래 조이스틱 · 스킬 단추는 피함)
   ③ 썰매 그림(svart/xm_santa.webp)이 아직 안 읽혔을 때 쓰는 코드 그림은 해마가 뒤에 달려 거꾸로 가는 것처럼 보였음 → 방향을 뒤집어 해마가 앞에서 끌게
   ④ 썰매 뒤로 무지개가 나와 시간이 지나면 넓게 퍼지며 옅어져 사라짐(4초) — 반짝이 꼬리(xmTrail) 대신
   (그림이 읽힌 뒤의 썰매 · 마을 블록 썰매는 루돌프 · 물고기가 앞에서 끄는 것을 화면으로 확인함) */
(function(){
  /* 무지개: 썰매 뒤 점들을 모아 6색 띠로 이음 · 오래된 점일수록 띠가 넓어지고 옅어짐 */
  var RBC=['255,70,70','255,150,40','255,225,60','90,210,100','70,170,255','140,100,255'],RBP=[],RBL=4;
  function rbAdd(A,x,y,s){var L=A[A.length-1];if(L&&t<L.t){A.length=0;L=null}if(!L||Math.abs(x-L.x)+Math.abs(y-L.y)>5*s)A.push({x:x,y:y,t:t})}
  function rbDraw(c,A,s){if(A.length&&t<A[A.length-1].t)A.length=0;while(A.length&&t-A[0].t>RBL)A.shift();if(A.length<2)return;var n=RBC.length,bw=2.6*s;
    c.save();c.lineCap='round';for(var k=0;k<n;k++){c.strokeStyle='rgb('+RBC[k]+')';for(var i=1;i<A.length;i++){var a=A[i-1],b=A[i],u=(t-b.t)/RBL;if(u>=1)continue;var g=1+u*.8,off=(k-(n-1)/2)*bw*g;
      c.globalAlpha=(1-u)*(1-u)*.75;c.lineWidth=bw*1.2*g;c.beginPath();c.moveTo(a.x,a.y+off);c.lineTo(b.x,b.y+off);c.stroke()}}c.restore()}
  /* 화면에서 (x,y) 가 단추 · 카드에 가리지 않고 바다 그림이 보이는지 */
  function free(cv,R,x,y){var e=document.elementFromPoint(R.left+x*R.width/cw,R.top+y*R.height/ch);return e===cv}
  function pickY(s){try{var cv=ctx.canvas,R=cv.getBoundingClientRect();if(!R.width)return null;
      var hh=150*s*.55,best=-1,L=[],y,i,k;
      for(y=ch*.12;y<=ch*.78;y+=ch*.02){var n=0;for(i=1;i<=6;i++)for(k=0;k<3;k++)if(free(cv,R,cw*(i-.5)/6,y+hh*[-.42,-.1,.25][k]))n++;L.push([y,n]);if(n>best)best=n}
      if(best<=0)return null;var ok=L.filter(function(q){return q[1]>=best-2});return ok[Math.floor(Math.random()*ok.length)][0]}catch(e){return null}}
  var homeOld=xmHomeSanta;
  xmHomeSanta=function(c){try{var P0=18,cyc=Math.floor(t/P0),ph=(t%P0)/P0,sm=Math.min(cw,ch),s=sm/400*1.55;XMH.rb=XMH.rb||[];rbDraw(c,XMH.rb,s);
    if(XMH.yc!==cyc&&ph<=.5){XMH.yc=cyc;var y0=pickY(s);XMH.y=y0==null?ch*(.15+.55*Math.random()):y0}
    if(ph>.5||XMH.y==null)return homeOld.apply(this,arguments);
    for(var i=XMH.drops.length-1;i>=0;i--){var d=XMH.drops[i];d.y+=d.vy*.016;d.vy=Math.min(d.vy+.5,38);d.a-=.004;if(d.a<=0||d.y>Math.max(ch*.62,d.y0+ch*.25)){XMH.drops.splice(i,1);continue}
      c.save();c.globalAlpha=Math.max(0,d.a);c.globalCompositeOperation='lighter';c.drawImage(glow('255,215,110'),d.x-14,d.y-14,28,28);c.restore();c.save();c.globalAlpha=Math.max(0,d.a);c.translate(d.x,d.y);c.rotate(Math.sin(t*2+d.x)*.3);c.fillStyle='#E8303A';c.strokeStyle='#0B2C4A';c.lineWidth=1.6;c.fillRect(-6,-5,12,10);c.strokeRect(-6,-5,12,10);c.fillStyle='#FFD23F';c.fillRect(-1.5,-5,3,10);c.restore()}
    var f=ph/.5,dir=cyc%2?1:-1,x=dir>0?cw*(-.25+1.5*f):cw*(1.25-1.5*f),y=XMH.y+ch*.025*Math.sin(f*Math.PI*2+cyc)+Math.sin(t*1.7)*5;
    if(XMH.last!==cyc){XMH.last=cyc;try{if(state==='home'&&!document.hidden)svSnd('jingle')}catch(e){}XMH.dropAt=.35+.3*h2(cyc,5,1);XMH.dropped=0}
    if(!XMH.dropped&&f>XMH.dropAt){XMH.dropped=1;XMH.drops.push({x:x+dir*14*s,y:y-6*s,y0:y,vy:6,a:1})}
    rbAdd(XMH.rb,x-dir*62*s,y+4*s,s);xmSanta(c,x,y,s,dir,t)}catch(e){return homeOld.apply(this,arguments)}};
  /* 판: 지나갈 때마다 높이를 새로 고름 — xmPlaySanta 는 y 를 ch*.2 로 그리므로, 이번 지나감 동안만 ch 를 높이에 맞춰 보는 대신 그리기 · 선물 위치를 같이 옮김 */
  var playOld=xmPlaySanta;
  xmPlaySanta=function(){var was=XMP.on;try{
    if(!XMP.on){if(RBP.length){var c0=ctx;c0.save();c0.setTransform(dpr,0,0,dpr,0,0);rbDraw(c0,RBP,Math.min(cw,ch)/400*1.45);c0.restore()}playOld.apply(this,arguments);if(XMP.on&&!was)XMP.yk=.16+.29*Math.random();return}
    if(!xmPlayOk()||P.time==null)return;var tm=P.time,f=(tm-XMP.t0)/6;if(f>=1){XMP.on=0;XMP.next=tm+rnd(28,40);return}
    var sm=Math.min(cw,ch),s=sm/400*1.45,x=XMP.dir>0?cw*(-.2+1.4*f):cw*(1.2-1.4*f),y=ch*(XMP.yk||.2)+Math.sin(f*Math.PI*2)*ch*.02;
    if(!XMP.dropped&&f>.45&&x>cw*.15&&x<cw*.85&&(P.candyN|0)<CANDY_MAX){XMP.dropped=1;var wx=cam.x+(x-cw/2)/zoom,wy=cam.y+(y-ch/2)/zoom;
      plank.push({x:wx,y:clamp(wy,H*.005,H*.995),s:Math.max(4,P.s*.34),ph:Math.random()*6,col:0,candy:1,xmDrop:1});P.candyAt=P.time;
      if(!save.xmSantaTip){save.xmSantaTip=1;persist();banner(T('산타가 선물을 떨어뜨렸어요!'),T('판이 끝나면 진주를 더 받고 선물 상자가 모여요'))}}
    var c=ctx;c.save();c.setTransform(dpr,0,0,dpr,0,0);rbDraw(c,RBP,s);rbAdd(RBP,x-XMP.dir*58*s,y+4*s,s);xmSanta(c,x,y,s,XMP.dir,t);c.restore()}catch(e){}};
  /* 코드 그림(그림 안 읽혔을 때)은 해마가 -x 쪽에 있어 방향을 뒤집어야 해마가 앞 */
  var sprOld=xmSanta;
  xmSanta=function(c,x,y,s,dir,tt){if(!xmSpr('xm_santa'))return xmSantaCD.call(this,c,x,y,s,-dir,tt);return sprOld.apply(this,arguments)};
})();
/* news_1145 */try{(function(){var K=["🎅 산타 썰매가 화면 곳곳을 지나가며 잠깐 무지개를 남겨요"];NEWS['1.1.45']=K.map(function(k){return T(k)}).concat(NEWS['1.1.45']||[])})()}catch(e){}
