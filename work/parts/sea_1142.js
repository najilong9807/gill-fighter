/* ===== 1.1.42 싱글: 판마다 다른 바다 분위기 · 숨은 희귀 생물 (늑구 '싱글은 기록 세우는 건데 맨날 똑같아서 지루 · 기록 난이도는 올라가면 안 됨') =====
   원칙: 물고기 수 · 위험 · 성장 · 시간은 하나도 안 건드림 → 기록 난이도와 예전 기록과의 공정함 그대로. 바뀌는 건 그림과 진주 · 도감뿐
   ① 분위기: 판을 시작할 때 새벽 · 한낮 · 노을 · 달밤 · 비 · 눈 · 꽃잎 · 오로라 중 하나(지난 판과 다르게). 얕은 바다일수록 진하고 깊이 내려가면 옅어짐
      - 뒤(바다 그림 위 · 물고기 아래): 색감 + 해 빛 · 오로라 띠 · 달빛 줄기 / 앞(물고기 위): 빗줄기 · 눈 · 꽃잎 · 밤 플랑크톤
      - 판 시작 2.6초 동안 화면 가운데 위에 분위기 이름. 설정 '효과'를 끄면(save.fx false) 색감만 · 움직임 줄이기면 입자 적게
   ② 희귀 생물: 판마다 한 마리가 내가 있는 바다 근처 어딘가에 숨어 있음(해마 · 나뭇잎해룡 · 개복치 · 덤보문어 …). 먹지도 먹히지도 않음 — 닿으면 '발견!'
      처음 만나면 진주 30 · 또 만나면 10(save.rare 에 마리 수). 화면 밖이지만 가까우면(3.5화면 안) 가장자리에 금색 화살표. 너무 멀어지면(5화면 · 15초) 가까이 다시 숨음(판마다 3번까지)
   ③ (12/7 늑구 '싱글 후보 더 넣기') 멀리 지나가는 볼거리: 판 시작 20~35초 뒤부터 45~75초마다 고래 · 바다거북 · 잠수함 · 정어리 떼 그림자가
      바다 그림 위 · 물고기 아래로 천천히 지나감(18~24초). 먹지도 부딪히지도 않는 그림뿐. 효과 끄기면 없음
   ④ 최고 기록 알림: 이 물고기의 싱글 최고 기록(save.best, 끝까지 키운 물고기는 빼고)의 80%를 넘으면 '최고 기록까지 n!' 한 번,
      넘으면 '🏆 최고 기록 돌파!' 한 번. 기록 규칙(끝날 때 크기)은 그대로 — 알림만
   ⑤ 희귀 생물 도감: 도감 화면 제목 밑 '✨ 희귀 생물 n / 14' 단추 → 14종 칸(만난 것은 그림 · 이름 · 만난 횟수, 못 만난 것은 그림자)
   이어하기 · 몸이 커져 바다가 늘어남(rescaleWorld)도 그대로 따라감. 시험 훅 window.__sea42 */
(function(){
var MOODS=[
  {k:'dawn',n:'🌅 새벽 바다',tint:[255,178,196],ta:.1,mul:[255,212,226],fx:'sun',sun:[255,200,170],w:1},
  {k:'noon',n:'☀️ 한낮 바다',tint:[255,250,220],ta:.06,mul:null,fx:'sun',sun:[255,252,225],w:1.2},
  {k:'sunset',n:'🌇 노을 바다',tint:[255,128,84],ta:.12,mul:[255,176,128],fx:'sun',sun:[255,160,90],w:1},
  {k:'night',n:'🌙 달밤 바다',tint:[14,24,78],ta:.2,mul:[128,148,212],fx:'moon',w:1},
  {k:'rain',n:'🌧️ 비 내리는 바다',tint:[78,96,120],ta:.12,mul:[176,188,206],fx:'rain',w:.9},
  {k:'snow',n:'❄️ 눈 내리는 바다',tint:[215,235,255],ta:.14,mul:[214,232,255],fx:'snow',w:.9},
  {k:'petal',n:'🌸 꽃잎 날리는 바다',tint:[255,196,222],ta:.1,mul:[255,222,236],fx:'petal',w:.7},
  {k:'aurora',n:'🌌 오로라 바다',tint:[22,52,88],ta:.16,mul:[150,172,224],fx:'aurora',w:.7},
  {k:'nyrise',n:'🏮 새해 등불 바다',tint:[0,0,0],ta:0,mul:null,fx:'ny',w:0,ny:1}]; /* 1.1.47 새해 이벤트 기간에만 · 자주(무게 3). 1.1.48(1/1 늑구 '일출 때 누리끼리 · 원래가 나아 · 배경에 다른 애셋만 신년 테마로'): 색은 안 입힘 — 뒤에 떠오르는 홍등, 앞에 매화 꽃잎 · 금빛 반짝이만 */
function mw(m){if(m.ny){try{return window.nyOn&&window.nyOn()?3:0}catch(e){return 0}}return m.w}
var RARE=['seahorse','pinkseahorse','seadragon','weedydragon','sunfish','dumbo','mandarinfish','banggai','frogfish','boxfish','lumpsucker','blobfish','moonjelly','seaangel'];
var S={on:false,m:null,t0:0,pt:[],lt:0,cx:0,cy:0,cr:null,rs:0,far:0,force:null};
function single(){return typeof mode!=='undefined'&&mode==='single'&&P&&!P.surv&&!P.camp}
function live(){return single()&&state==='play'&&S.on}
function lite(){return save.fx===false}
function sameSp(id){var L=byId(id);return L&&L.id===id?L:null}
function pickMood(){var last=save.mood42,tot=0,L=MOODS.filter(function(m){return m.k!==last&&mw(m)>0});L.forEach(function(m){tot+=mw(m)});var r=Math.random()*tot;for(var i=0;i<L.length;i++){r-=mw(L[i]);if(r<=0)return L[i]}return L[0]}
function pickRare(){var R=save.rare||{},ok=RARE.filter(sameSp),nw=ok.filter(function(id){return !R[id]});var pool=nw.length&&Math.random()<.7?nw:ok;return pool[Math.floor(Math.random()*pool.length)]||null}
function setup(){if(!single()){S.on=false;return}S.on=true;S.m=S.force?MOODS.filter(function(m){return m.k===S.force})[0]||pickMood():pickMood();S.quiet=!S.force&&newbRun();if(S.quiet)S.m=MOODS[1];save.mood42=S.m.k;S.t0=performance.now();S.pt=[];S.cx=cam.x;S.cy=cam.y;S.rs=0;S.far=0;S.vis=null;S.vn=S.quiet?Infinity:performance.now()+rnd(20000,35000);S.rm=null;
  try{var LL=P.look,bb=LL&&save.best?save.best[LL.id]||0:0;S.rec=LL&&bb>=2&&bb<LL.cap*.999?{b:bb,near:false,beat:false}:null}catch(e){S.rec=null}
  var id=pickRare();S.cr=id?{id:id,L:sameSp(id),st:'wait',at:performance.now()+8000,x:0,y:0,ph:Math.random()*6,ang:0,found:false}:null;try{crumb('sea42:'+S.m.k+':'+(id||'-'))}catch(e){}}
function surf(){return clamp(1-cam.y/H*1.6,0,1)}
/* ---- 희귀 생물 ---- */
function hide(c,near){var R=viewR(),zi=zoneAt(P.y),z0=H*zi/ZONES.length,z1=H*(zi+1)/ZONES.length,side=Math.random()<.5?-1:1;c.x=P.x+side*rnd(near?1.1:1.3,near?1.8:2.4)*R;c.y=clamp(P.y+rnd(-.9,.9)*R,Math.max(z0,H*.03),Math.min(z1,H*.97));c.st='hide';c.bx=c.x;c.by=c.y}
function rareTick(dt,now){var c=S.cr;if(!c||c.found)return;if(c.st==='wait'){if(now>=c.at)hide(c,false);return}
  c.ph+=dt;c.x=c.bx+Math.sin(c.ph*.35)*P.s*2.2;c.y=c.by+Math.sin(c.ph*.7)*P.s*.6;c.ang=Math.cos(c.ph*.35)>=0?0:Math.PI;
  var d=Math.hypot(c.x-P.x,c.y-P.y),R=viewR();
  if(!P.dead&&d<(P.s+P.s*1.25)*.8){found(c);return}
  if(d>5*R){S.far+=dt;if(S.far>15&&S.rs<3){S.far=0;S.rs++;hide(c,true)}}else S.far=0}
function found(c){c.found=true;var R=save.rare||(save.rare={}),first=!R[c.id];R[c.id]=(R[c.id]||0)+1;var g=first?30:10;save.pearls=(save.pearls||0)+g;persist();
  texts.push({x:c.x,y:c.y-P.s*1.8,txt:T('진주 +')+g,life:1.3});rings.push({x:c.x,y:c.y,r:P.s*4,life:.7,max:.7,col:'255,215,90'});
  S.burst={x:c.x,y:c.y,t0:performance.now()};try{snd('coin')}catch(e){}try{buzz(25)}catch(e){}
  try{banner(T('희귀 생물 발견!'),c.L.name+' · '+(first?T('처음 만났어요'):T('또 만났어요')))}catch(e){}try{crumb('rare:'+c.id+(first?':new':''))}catch(e){}}
function w2s(x,y){return {x:cw/2+(x-cam.x)*zoom,y:ch/2+(y-cam.y)*zoom}}
function rareDraw(now){var c=S.cr;if(!c)return;
  if(S.burst){var e=(now-S.burst.t0)/900;if(e>=1)S.burst=null;else{var b=w2s(S.burst.x,S.burst.y);ctx.save();ctx.globalCompositeOperation='lighter';for(var i=0;i<12;i++){var a=i/12*6.283,r=(20+e*70)*Math.max(.6,zoom*P.s/20);ctx.globalAlpha=(1-e)*.9;ctx.fillStyle=i%2?'#FFE58A':'#FFFFFF';ctx.beginPath();ctx.arc(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r,3+3*(1-e),0,7);ctx.fill()}ctx.restore()}}
  if(c.found||c.st!=='hide')return;var p=w2s(c.x,c.y),s=P.s*1.25*zoom,m=s*2.4;
  if(p.x>-m&&p.x<cw+m&&p.y>-m&&p.y<ch+m){ctx.save();
    /* 반짝이는 금빛 후광: 먹을 수 있는 물고기와 헷갈리지 않게 */
    var gl=ctx.createRadialGradient(p.x,p.y,s*.2,p.x,p.y,s*2.1),pu=.55+.25*Math.sin(now*.004);gl.addColorStop(0,'rgba(255,236,150,'+(.72*pu).toFixed(3)+')');gl.addColorStop(1,'rgba(255,236,150,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(p.x,p.y,s*2.1,0,7);ctx.fill();
    try{drawFish(ctx,p.x,p.y,s,c.ang,c.L,{alpha:1,swp:c.ph*3,sws:.3,minLw:1})}catch(e){}
    ctx.globalCompositeOperation='lighter';for(var k=0;k<4;k++){var a2=now*.0015+k*1.57,rr=s*1.5;ctx.globalAlpha=.6+.4*Math.sin(now*.006+k);ctx.fillStyle='#FFF3B0';var sx=p.x+Math.cos(a2)*rr,sy=p.y+Math.sin(a2)*rr*.7,q=Math.max(2,s*.12);ctx.beginPath();ctx.moveTo(sx,sy-q*2);ctx.lineTo(sx+q*.5,sy-q*.5);ctx.lineTo(sx+q*2,sy);ctx.lineTo(sx+q*.5,sy+q*.5);ctx.lineTo(sx,sy+q*2);ctx.lineTo(sx-q*.5,sy+q*.5);ctx.lineTo(sx-q*2,sy);ctx.lineTo(sx-q*.5,sy-q*.5);ctx.closePath();ctx.fill()}
    ctx.restore();return}
  /* 화면 밖 · 가까우면 가장자리 화살표 */
  var d=Math.hypot(c.x-P.x,c.y-P.y);if(d>3.5*viewR())return;var dx=p.x-cw/2,dy=p.y-ch/2,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,pad=34,k2=Math.min((cw/2-pad)/Math.abs(ux||1e-6),(ch/2-pad-40)/Math.abs(uy||1e-6)),ax=cw/2+ux*k2,ay=ch/2+uy*k2,an=Math.atan2(uy,ux);
  ctx.save();ctx.translate(ax,ay);ctx.globalAlpha=.75+.25*Math.sin(now*.006);ctx.fillStyle='rgba(20,40,70,.45)';ctx.beginPath();ctx.arc(0,0,17,0,7);ctx.fill();ctx.rotate(an);ctx.fillStyle='#FFD54A';ctx.strokeStyle='#7A4E00';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(-5,-8);ctx.lineTo(-1,0);ctx.lineTo(-5,8);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  ctx.save();ctx.font='700 11px Jua,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#FFF3B0';ctx.fillText('?',ax-ux*1,ay-uy*1-0);ctx.restore()}
/* ---- 분위기: 뒤 ---- */
/* ---- 1.1.48 새해: 뒤에 천천히 떠오르는 홍등(먹는 복주머니와 헷갈리지 않게 둥근 등 · 반투명 · 물고기 아래) ---- */
var LN=[],LNt=0;
function lnMk(y){return {x:Math.random(),y:y,s:.65+Math.random()*.6,ph:Math.random()*6.28,v:.018+Math.random()*.014}}
function lnDraw(now,sf){var n=reduce?3:6,dt=LNt?Math.min(.05,(now-LNt)/1000):0;LNt=now;while(LN.length<n)LN.push(lnMk(Math.random()*1.1));if(LN.length>n)LN.length=n;
  var R0=Math.min(cw,ch)*.045,al=.42+.18*sf;
  for(var i=0;i<LN.length;i++){var L=LN[i];L.y-=L.v*dt;L.ph+=dt;if(L.y<-.15){LN[i]=lnMk(1.12);continue}
    var r=R0*L.s,x=((((L.x*cw+Math.sin(L.ph*.7)*r*.8-parX*.12*L.s)%(cw+4*r))+(cw+4*r))%(cw+4*r))-2*r,y=L.y*ch,rot=Math.sin(L.ph*.9)*.08;
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);
    ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(0,0,r*.2,0,0,r*2.6);g.addColorStop(0,'rgba(255,150,90,'+(.34*al).toFixed(3)+')');g.addColorStop(1,'rgba(255,120,80,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r*2.6,0,7);ctx.fill();
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=al;
    ctx.strokeStyle='#FFC93C';ctx.lineWidth=Math.max(1,r*.08);ctx.beginPath();ctx.moveTo(0,-r*1.05);ctx.lineTo(0,-r*1.7);ctx.stroke();
    var bg=ctx.createLinearGradient(-r,0,r,0);bg.addColorStop(0,'#A8122A');bg.addColorStop(.45,'#F0404C');bg.addColorStop(1,'#A8122A');ctx.fillStyle=bg;ctx.beginPath();ctx.ellipse(0,0,r,r*.92,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(120,10,24,.55)';ctx.lineWidth=Math.max(1,r*.06);ctx.beginPath();ctx.ellipse(0,0,r*.5,r*.9,0,0,7);ctx.moveTo(0,-r*.92);ctx.lineTo(0,r*.92);ctx.stroke();
    ctx.fillStyle='#FFC93C';ctx.fillRect(-r*.5,-r*1.06,r,r*.2);ctx.fillRect(-r*.5,r*.86,r,r*.2);
    ctx.strokeStyle='#FFC93C';ctx.lineWidth=Math.max(1,r*.07);ctx.beginPath();for(var j=-1;j<=1;j++){ctx.moveTo(j*r*.2,r*1.06);ctx.lineTo(j*r*.24,r*1.6+Math.sin(L.ph*2+j)*r*.06)}ctx.stroke();
    ctx.restore()}}
function moodBack(now){var m=S.m;if(!m)return;var sf=surf(),a=m.ta*(.35+.65*sf),c=m.tint;ctx.save();if(a>0){ctx.fillStyle='rgba('+c[0]+','+c[1]+','+c[2]+','+a.toFixed(3)+')';ctx.fillRect(0,0,cw,ch)}
  if(m.fx==='ny'&&!lite())lnDraw(now,sf);
  if(!lite()&&sf>.02){
    if(m.fx==='sun'){var s=m.sun,g=ctx.createRadialGradient(cw*.82,-ch*.05,10,cw*.82,-ch*.05,ch*.75);g.addColorStop(0,'rgba('+s+','+(.38*sf).toFixed(3)+')');g.addColorStop(1,'rgba('+s+',0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch)}
    else if(m.fx==='moon'){ctx.globalCompositeOperation='lighter';for(var i=0;i<3;i++){var bx=cw*(.2+.3*i)+Math.sin(now*.0003+i)*20-((parX*.03)%cw),rg=ctx.createLinearGradient(0,0,0,ch*.8);rg.addColorStop(0,'rgba(170,200,255,'+(.12*sf).toFixed(3)+')');rg.addColorStop(1,'rgba(170,200,255,0)');ctx.fillStyle=rg;ctx.beginPath();ctx.moveTo(bx,0);ctx.lineTo(bx+cw*.06,0);ctx.lineTo(bx+cw*.2,ch*.8);ctx.lineTo(bx+cw*.08,ch*.8);ctx.closePath();ctx.fill()}}
    else if(m.fx==='aurora'){ctx.globalCompositeOperation='lighter';[['90,255,180',0],['170,120,255',1.7]].forEach(function(q,j){ctx.beginPath();for(var x=0;x<=cw+20;x+=20){var y=ch*(.1+.05*j)+Math.sin(x*.008+now*.0006+q[1])*ch*.04+Math.sin(x*.021-now*.0009)*ch*.015;if(x)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.lineWidth=ch*.07;ctx.strokeStyle='rgba('+q[0]+','+(.16*sf).toFixed(3)+')';ctx.stroke();ctx.lineWidth=ch*.025;ctx.strokeStyle='rgba('+q[0]+','+(.18*sf).toFixed(3)+')';ctx.stroke()})}}
  ctx.restore()}
/* ---- 분위기: 색 입히기(물고기까지 한 색감으로, 곱하기) — 얕을수록 진하고 깊어지면 약하게 ---- */
function moodGrade(){var m=S.m;if(!m||!m.mul)return;var sf=surf(),a=.45+.55*sf,c=m.mul;ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=a;ctx.fillStyle='rgb('+c[0]+','+c[1]+','+c[2]+')';ctx.fillRect(0,0,cw,ch);ctx.restore()}
/* ---- 분위기: 앞(입자) ---- */
var NP={rain:70,snow:50,petal:40,moon:40,aurora:30,sun:0,ny:18};
function mkP(k,top){var p={x:Math.random()*cw,y:top?-10:Math.random()*ch,ph:Math.random()*6.28,r:Math.random()};
  if(k==='rain'){p.v=ch*(.9+p.r*.6);p.l=14+p.r*18}else if(k==='snow'){p.v=18+p.r*26;p.l=1.2+p.r*2.2}else if(k==='petal'){p.v=16+p.r*18;p.l=4.5+p.r*4}else if(k==='ny'){p.v=12+p.r*16;p.l=p.r<.32?3+p.r*4:4.2+p.r*2.4}else{p.v=-(4+p.r*8);p.l=1+p.r*1.6;if(top)p.y=ch+10}return p}
function moodFront(now,dt){var m=S.m;if(!m||lite())return;var k=m.fx,n=NP[k]||0;if(!n)return;if(reduce)n=Math.round(n*.35);var sf=surf(),deepA=k==='rain'?sf:k==='moon'||k==='aurora'?1-sf*.4:.35+.65*sf;if(deepA<.03)return;
  var dx=(cam.x-S.cx)*zoom*.5,dy=(cam.y-S.cy)*zoom*.5;S.cx=cam.x;S.cy=cam.y;if(Math.abs(dx)>200||Math.abs(dy)>200)dx=dy=0;
  while(S.pt.length<n)S.pt.push(mkP(k,false));if(S.pt.length>n)S.pt.length=n;
  ctx.save();if(k==='moon'||k==='aurora')ctx.globalCompositeOperation='lighter';
  for(var i=0;i<S.pt.length;i++){var p=S.pt[i];p.x-=dx;p.y-=dy;p.ph+=dt;p.y+=p.v*dt;if(k==='snow'||k==='petal'||k==='ny')p.x+=Math.sin(p.ph*1.3)*12*dt+(k==='petal'?8*dt:0);
    if(p.y>ch+20||p.y<-30||p.x<-30||p.x>cw+30){S.pt[i]=mkP(k,true);if(p.x<-30)S.pt[i].x=cw+20;else if(p.x>cw+30)S.pt[i].x=-20;continue}
    if(k==='rain'){ctx.globalAlpha=.5*deepA;ctx.strokeStyle='#F2F8FF';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.l*.18,p.y-p.l);ctx.stroke()}
    else if(k==='snow'){ctx.globalAlpha=.75*deepA;ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(p.x,p.y,p.l,0,7);ctx.fill()}
    else if(k==='petal'){ctx.globalAlpha=.8*deepA;ctx.fillStyle=p.r>.5?'#FFC4DC':'#FFE1EC';ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.ph*1.7);ctx.scale(1,.55+.45*Math.sin(p.ph*2.3));ctx.beginPath();ctx.ellipse(0,0,p.l,p.l*.6,0,0,7);ctx.fill();ctx.restore()}
    else if(k==='ny'){if(p.r<.32){var tw=.5+.5*Math.sin(p.ph*3.1+p.r*20),q=p.l*(1+tw*.6);ctx.globalAlpha=(.35+.55*tw)*deepA;ctx.fillStyle='#FFE08A';ctx.beginPath();ctx.moveTo(p.x,p.y-q);ctx.lineTo(p.x+q*.28,p.y);ctx.lineTo(p.x,p.y+q);ctx.lineTo(p.x-q*.28,p.y);ctx.closePath();ctx.moveTo(p.x-q,p.y);ctx.lineTo(p.x,p.y+q*.28);ctx.lineTo(p.x+q,p.y);ctx.lineTo(p.x,p.y-q*.28);ctx.closePath();ctx.fill()}
      else{ctx.globalAlpha=.62*deepA;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.ph*.9);ctx.fillStyle=p.r>.66?'#FFFFFF':'#FFB3C4';for(var f=0;f<5;f++){var fa=f*1.2566;ctx.beginPath();ctx.arc(Math.cos(fa)*p.l*.62,Math.sin(fa)*p.l*.62,p.l*.5,0,7);ctx.fill()}ctx.fillStyle='#FFD34A';ctx.beginPath();ctx.arc(0,0,p.l*.32,0,7);ctx.fill();ctx.restore()}}
    else{ctx.globalAlpha=(.35+.4*Math.sin(p.ph*2.1+p.r*6))*deepA;ctx.fillStyle=k==='aurora'?'#9CFFD8':'#8FE8FF';ctx.beginPath();ctx.arc(p.x,p.y,p.l*1.6,0,7);ctx.fill()}}
  ctx.restore();
  /* 비: 수면에 빗방울 동그라미 */
  if(k==='rain'&&sf>.05){var sy=ch/2+(0-cam.y)*zoom;if(sy>-10&&sy<ch*.6){ctx.save();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;for(var j=0;j<6;j++){var e=((now*.0012+j*.37)%1),rx=((j*173.3+Math.floor(now*.0012+j*.37)*97)%1)*cw;ctx.globalAlpha=(1-e)*.7;ctx.beginPath();ctx.ellipse(rx,sy+4,4+e*16,1.5+e*4,0,0,7);ctx.stroke()}ctx.restore()}}}
function moodName(now){if(S.quiet)return;var e=(now-S.t0-600)/2600;if(e<0||e>1)return;var a=e<.15?e/.15:e>.75?(1-e)/.25:1;ctx.save();ctx.globalAlpha=a*.95;ctx.font='400 '+Math.round(Math.min(26,cw*.06))+'px "Black Han Sans",Jua,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(8,30,52,.7)';var y=ch*.24-(1-a)*8,tx=T(S.m.n);ctx.strokeText(tx,cw/2,y);ctx.fillStyle='#FFFFFF';ctx.fillText(tx,cw/2,y);ctx.restore()}
/* ---- ③ 멀리 지나가는 볼거리 (그림만) ---- */
var VIS=['whale','turtle','sub','school'];
function visTick(now){if(lite())return;if(!S.vis){if(now<S.vn)return;var last=S.vk,L=VIS.filter(function(k){return k!==last});var k=L[Math.floor(Math.random()*L.length)];S.vk=k;
    S.vis={k:k,t0:now,dur:k==='sub'?24000:k==='school'?18000:21000,dir:Math.random()<.5?1:-1,yf:rnd(.24,.52),ph:Math.random()*6,cx:cam.x};try{crumb('vis42:'+k)}catch(e){}return}
  if(now-S.vis.t0>S.vis.dur){S.vis=null;S.vn=now+rnd(45000,75000)}}
function visDraw(now){var v=S.vis;if(!v||lite())return;var e=(now-v.t0)/v.dur;if(e<0||e>1)return;var sf=surf(),dark=sf>.25,
  fade=Math.min(1,e/.12,(1-e)/.12),A=(dark?.2:.16)*fade,col=dark?'8,26,50':'130,178,222',Lp=Math.min(cw,ch)*(v.k==='whale'?.62:v.k==='sub'?.5:v.k==='turtle'?.26:.5),
  px=(v.dir>0?-.35+1.7*e:1.35-1.7*e)*cw-(cam.x-v.cx)*zoom*.06,py=ch*v.yf+Math.sin(now*.0004+v.ph)*ch*.02,t2=now*.001;
  ctx.save();ctx.translate(px,py);ctx.scale(v.dir,1);ctx.fillStyle='rgba('+col+','+A.toFixed(3)+')';ctx.strokeStyle=ctx.fillStyle;
  if(v.k==='whale'){var f=Math.sin(t2*1.4)*.06;ctx.beginPath();ctx.moveTo(Lp*.5,0);ctx.bezierCurveTo(Lp*.5,-Lp*.13,Lp*.1,-Lp*.16,-Lp*.2,-Lp*.08);ctx.quadraticCurveTo(-Lp*.38,-Lp*.03,-Lp*.42,f*Lp);ctx.quadraticCurveTo(-Lp*.38,Lp*.05,-Lp*.2,Lp*.06);ctx.bezierCurveTo(Lp*.1,Lp*.12,Lp*.45,Lp*.1,Lp*.5,0);ctx.fill();
    ctx.beginPath();ctx.moveTo(-Lp*.4,f*Lp);ctx.quadraticCurveTo(-Lp*.5,f*Lp-Lp*.09,-Lp*.58,f*Lp-Lp*.08);ctx.quadraticCurveTo(-Lp*.5,f*Lp,-Lp*.58,f*Lp+Lp*.08);ctx.quadraticCurveTo(-Lp*.5,f*Lp+Lp*.09,-Lp*.4,f*Lp);ctx.fill();
    ctx.beginPath();ctx.moveTo(Lp*.16,Lp*.07);ctx.quadraticCurveTo(Lp*.06,Lp*.2+Math.sin(t2*1.4)*Lp*.02,-Lp*.02,Lp*.17);ctx.quadraticCurveTo(Lp*.06,Lp*.1,Lp*.16,Lp*.07);ctx.fill()}
  else if(v.k==='turtle'){var fl=Math.sin(t2*2.2);ctx.beginPath();ctx.ellipse(0,0,Lp*.32,Lp*.22,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(Lp*.42,-Lp*.02,Lp*.11,Lp*.08,0,0,7);ctx.fill();
    [[.12,-1],[.12,1]].forEach(function(q){ctx.save();ctx.translate(Lp*q[0],Lp*.16*q[1]);ctx.rotate(q[1]*(.5+fl*.45));ctx.beginPath();ctx.ellipse(-Lp*.02,Lp*.14*q[1],Lp*.08,Lp*.2,-.5*q[1],0,7);ctx.fill();ctx.restore()});
    [[-.22,-1],[-.22,1]].forEach(function(q){ctx.save();ctx.translate(Lp*q[0],Lp*.15*q[1]);ctx.rotate(q[1]*(.3-fl*.3));ctx.beginPath();ctx.ellipse(-Lp*.04,Lp*.06*q[1],Lp*.08,Lp*.05,0,0,7);ctx.fill();ctx.restore()})}
  else if(v.k==='sub'){var r=Lp*.09;ctx.beginPath();ctx.moveTo(-Lp*.38,-r);ctx.lineTo(Lp*.36,-r);ctx.arc(Lp*.36,0,r,-1.571,1.571);ctx.lineTo(-Lp*.38,r);ctx.quadraticCurveTo(-Lp*.5,0,-Lp*.38,-r);ctx.fill();
    ctx.fillRect(Lp*.02,-r*2.1,Lp*.14,r*1.2);ctx.fillRect(Lp*.1,-r*3.2,Lp*.012,r*1.2);ctx.fillRect(Lp*.1,-r*3.2,Lp*.04,r*.3);ctx.beginPath();ctx.moveTo(-Lp*.46,0);ctx.lineTo(-Lp*.53,-r*.9);ctx.lineTo(-Lp*.53,r*.9);ctx.closePath();ctx.fill();
    var bl=Math.abs(Math.sin(t2*9));ctx.fillRect(-Lp*.55,-r*.9*bl,Lp*.012,r*1.8*bl);ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,226,140,'+(fade*.35).toFixed(3)+')';for(var i=0;i<3;i++){ctx.beginPath();ctx.arc(-Lp*.18+i*Lp*.15,0,r*.3,0,7);ctx.fill()}
    var sp=ctx.createRadialGradient(Lp*.47,0,0,Lp*.47,0,Lp*.5);sp.addColorStop(0,'rgba(255,240,190,'+(fade*.16).toFixed(3)+')');sp.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=sp;ctx.beginPath();ctx.moveTo(Lp*.45,0);ctx.lineTo(Lp*1.05,-Lp*.18);ctx.lineTo(Lp*1.05,Lp*.18);ctx.closePath();ctx.fill()}
  else{for(var j=0;j<46;j++){var a=j*2.39996+t2*.9,rr=Lp*.32*Math.sqrt((j+.5)/46)*(1+.12*Math.sin(t2*1.3+j)),fx=Math.cos(a)*rr*1.5,fy=Math.sin(a)*rr*.55,q=Lp*.022;ctx.beginPath();ctx.moveTo(fx+q*1.6,fy);ctx.lineTo(fx-q,fy-q*.55);ctx.lineTo(fx-q*.6,fy);ctx.lineTo(fx-q,fy+q*.55);ctx.closePath();ctx.fill()}}
  ctx.restore()}
/* ---- ④ 최고 기록 알림 (알림만, 기록 규칙 그대로) ---- */
function recTick(now){var r=S.rec;if(!r||P.dead||!((P.time||0)>4))return;var cm=cmOf(P.s);
  if(!r.beat&&cm>r.b){r.beat=r.near=true;if(typeof juOn==='function'&&juOn()){try{juGrow()}catch(e){}if(JU.bestHit){try{crumb('rec42:beat')}catch(e){}return}} /* 1.1.42 손맛(fx_1142)의 '최고 기록!' 띠 · 별가루가 대신 나옴 — 두 번 겹치지 않게 */S.rm={t0:now,a:T('🏆 최고 기록 돌파!'),c:'#FFD54A'};try{rings.push({x:P.x,y:P.y,r:P.s*5,life:.8,max:.8,col:'255,213,74'})}catch(e){}try{snd('coin')}catch(e){}try{buzz(30)}catch(e){}try{crumb('rec42:beat')}catch(e){}return}
  if(!r.near&&cm>=r.b*.8&&cm<r.b){r.near=true;S.rm={t0:now,a:T('최고 기록까지 {n}!').replace('{n}',fmt(Math.max(.1,r.b-cm))),c:'#FFF3B0'};try{crumb('rec42:near')}catch(e){}}}
function recDraw(now){var m=S.rm;if(!m)return;var e=(now-m.t0)/2400;if(e>1){S.rm=null;return}var a=e<.12?e/.12:e>.75?(1-e)/.25:1;ctx.save();ctx.globalAlpha=a;
  ctx.font='400 '+Math.round(Math.min(23,cw*.055))+'px "Black Han Sans",Jua,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(8,30,52,.75)';
  var y=ch*.3-(1-a)*6,sc=1+(e<.12?.12*(1-e/.12):0);ctx.translate(cw/2,y);ctx.scale(sc,sc);ctx.strokeText(m.a,0,0);ctx.fillStyle=m.c;ctx.fillText(m.a,0,0);ctx.restore()}
/* ---- ⑤ 희귀 생물 도감 ---- */
var RD={el:null,cvs:[]};
function rareCount(){var R=save.rare||{};return RARE.filter(function(id){return R[id]&&sameSp(id)}).length}
function rareTotal(){return RARE.filter(sameSp).length}
function rareThumb(c,L,found){var x=c.getContext('2d');if(!x)return true;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);var k=2;x.setTransform(k,0,0,k,0,0);var W=c.width/k,Hh=c.height/k;
  var spm=SPRITES[L.id],po={minLw:1.5,px:99,stun:true},big=L.kind==='sun'?16:L.kind==='horse'?26:L.kind==='manta'?20:30,cx0=W/2;
  if(spm&&spm.ok){var d1=spriteDims(spm,1);big=Math.min((W-14)/d1[0],(Hh-10)/d1[1]);po.noShadow=true}
  try{drawFish(x,cx0,Hh/2,big,0,L,po)}catch(e){}
  if(!found){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(16,34,60,.92)';x.fillRect(0,0,W,Hh);x.globalCompositeOperation='source-over'}
  return !!(spm&&spm.ok)}
function rareOpen(){rareClose();var R=save.rare||{},ov=document.createElement('div');ov.className='overlay';ov.id='rare42';ov.style.zIndex='46';
  var pn=document.createElement('div');pn.className='panel';pn.style.cssText='max-width:440px;width:100%;align-self:center;justify-self:center;margin-top:18px';
  var h=document.createElement('h1');h.textContent=T('✨ 희귀 생물')+' '+rareCount()+' / '+rareTotal();pn.appendChild(h);
  var ld=document.createElement('p');ld.className='lead';ld.textContent=T('싱글 바다에 판마다 한 마리가 숨어 있어요. 찾아서 닿으면 진주를 받아요');pn.appendChild(ld);
  var g=document.createElement('div');g.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px 10px;margin:10px 0 14px;padding:3px 3px 6px;max-height:calc(100vh - 360px);min-height:150px;overflow-y:auto;overscroll-behavior:contain';
  var todo=[];RARE.forEach(function(id){var L=sameSp(id);if(!L)return;var n=R[id]|0,cell=document.createElement('div');
    cell.style.cssText='background:'+(n?'linear-gradient(180deg,#FFF7CF,#FFE07A)':'linear-gradient(180deg,#EDF1F4,#DCE3E9)')+';box-shadow:0 0 0 2px #0B2C4A,0 3px 0 2px #0B2C4A;border-radius:14px;padding:6px 4px 7px;text-align:center;min-width:0;color:#0B2C4A';
    var c=document.createElement('canvas');c.width=232;c.height=120;c.style.cssText='width:100%;max-width:116px;height:auto;aspect-ratio:232/120;display:block;margin:0 auto';cell.appendChild(c);RD.cvs.push(c);
    var nm=document.createElement('b');nm.style.cssText='display:block;font-size:13px;line-height:1.25;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';nm.textContent=n?L.name:'? ? ?';cell.appendChild(nm);
    var sm=document.createElement('small');sm.style.cssText='display:block;font-size:11.5px;opacity:.75;line-height:1.25;overflow-wrap:anywhere';sm.textContent=n?T('{n}번 만남').replace('{n}',n):T('아직 못 만났어요');cell.appendChild(sm);
    g.appendChild(cell);if(!rareThumb(c,L,!!n))todo.push([c,L,!!n])});
  pn.appendChild(g);var bt=document.createElement('button');bt.type='button';bt.className='ach-btn';bt.textContent=T('닫기');bt.style.cssText='display:block;width:100%;min-height:48px;padding:10px 18px;font-size:18px;margin:0';bt.addEventListener('click',rareClose);pn.appendChild(bt);
  ov.appendChild(pn);ov.addEventListener('click',function(ev){if(ev.target===ov)rareClose()});document.body.appendChild(ov);RD.el=ov;try{crumb('rare42:open')}catch(e){}
  /* 그림이 아직 안 풀린 물고기는 조금 뒤 다시 그림(두 번까지) */
  var tries=0;(function again(){if(!todo.length||tries++>=2)return;setTimeout(function(){if(RD.el!==ov)return;todo=todo.filter(function(q){return !rareThumb(q[0],q[1],q[2])});again()},900)})()}
function rareClose(){if(RD.el){RD.el.remove();RD.el=null}RD.cvs.forEach(function(c){c.width=c.height=0});RD.cvs=[]}
function rareBtn(){var mn=$('menu');if(!mn)return;var h1=mn.querySelector('h1');if(!h1)return;var b=$('rare42Btn');
  if(!b){b=document.createElement('button');b.type='button';b.id='rare42Btn';b.className='achbar';b.innerHTML='<span class="ach-ico" aria-hidden="true">✨</span><b></b><small></small>';
    b.style.cssText='margin:0 0 12px;padding:8px 14px 9px 10px;border-radius:16px';var ic=b.querySelector('.ach-ico');ic.style.cssText='width:34px;height:34px;flex:none;display:grid;place-items:center;font-size:20px;border-radius:11px;background:rgba(255,255,255,.55);box-shadow:0 0 0 2px #0B2C4A';
    var bb=b.querySelector('b');bb.style.cssText='flex:1;min-width:0;font-family:var(--disp);font-size:17px;color:#0B2C4A;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';var sm=b.querySelector('small');sm.style.cssText='flex:none;font-family:var(--disp);font-size:14px;color:#fff;background:#0B2C4A;border-radius:99px;padding:3px 10px';
    b.addEventListener('click',rareOpen)}
  var anc=$('achBtn')&&$('achBtn').parentNode===h1.parentNode?$('achBtn'):h1;if(b.previousSibling!==anc)anc.parentNode.insertBefore(b,anc.nextSibling);
  b.querySelector('b').textContent=T('✨ 희귀 생물').replace('✨','').trim();b.querySelector('small').textContent=rareCount()+' / '+rareTotal()}
/* ---- 끼우기 ---- */
var _sr=startRun;startRun=function(){var r=_sr.apply(this,arguments);try{setup()}catch(e){S.on=false}return r};
try{var _rm=renderMenu;renderMenu=function(){var r=_rm.apply(this,arguments);try{rareBtn()}catch(e){}return r}}catch(e){}
try{var _st=showTab;showTab=function(){try{rareClose()}catch(e){}return _st.apply(this,arguments)}}catch(e){}
var _sw=rescaleWorld;rescaleWorld=function(){var y0=P.y,r=_sw.apply(this,arguments);try{var d=P.y-y0,c=S.cr;if(d&&c){c.y+=d;c.by+=d}if(d&&S.burst)S.burst.y+=d}catch(e){}return r};
var _zm=zoneMood;zoneMood=function(zf){var r=_zm.apply(this,arguments);try{if(live()){var nw=performance.now();moodBack(nw);visDraw(nw)}}catch(e){}return r};
var _dr=draw;draw=function(){var r=_dr.apply(this,arguments);try{if(single()&&S.on&&(state==='play'||state==='pause')){var now=performance.now(),dt=S.lt?Math.min(.05,(now-S.lt)/1000):0;S.lt=now;if(state!=='play')dt=0;ctx.setTransform(dpr,0,0,dpr,0,0);if(dt){rareTick(dt,now);visTick(now);recTick(now)}moodGrade();rareDraw(now);moodFront(now,dt);moodName(now);recDraw(now)}else S.lt=0}catch(e){}return r};
window.__sea42={vis:function(k){S.vk=null;S.vis=null;S.vn=0;VIS=k?[k]:['whale','turtle','sub','school'];visTick(performance.now());if(S.vis)S.vis.t0=performance.now()-S.vis.dur*.45;return S.vis&&S.vis.k},rec:function(){return S.rec},bestSet:function(){var L=byId(sel);save.best[L.id]=Math.min(L.cap*.5,8);return L.id+':'+save.best[L.id]},grow:function(f){var b=S.rec&&S.rec.b;P.time=6;for(var i=0;i<800&&cmOf(P.s)<b*f;i++)P.s*=1.01;return cmOf(P.s)},tab:function(k){showTab(k)},rareOpen:rareOpen,rareClose:rareClose,s:S,start:function(k){S.force=k||null;mode='single';startRun('single');P.fx.ghost=999;return state},ghost:function(){if(P&&P.fx)P.fx.ghost=999},end:function(){state='over'},P:function(){return {x:P.x,y:P.y,s:P.s,H:H,state:state,mood:S.m&&S.m.k}},moods:MOODS.map(function(m){return m.k}),force:function(k){S.force=k||null},setup:setup,rare:function(){var c=S.cr;if(c&&c.st==='wait')c.at=0;return c&&{id:c.id,st:c.st,x:c.x,y:c.y,found:c.found}},
  near:function(){var c=S.cr;if(!c)return 0;if(c.st==='wait')c.at=0;rareTick(.016,performance.now());c.bx=P.x+P.s*4;c.by=P.y;return 1},touch:function(){var c=S.cr;if(!c)return 0;if(c.st==='wait'){c.at=0;rareTick(.016,performance.now())}c.bx=P.x;c.by=P.y;c.ph=0;return 1}};
})();
