/* ===== 1.1.42 싱글: 판마다 다른 바다 분위기 · 숨은 희귀 생물 (늑구 '싱글은 기록 세우는 건데 맨날 똑같아서 지루 · 기록 난이도는 올라가면 안 됨') =====
   원칙: 물고기 수 · 위험 · 성장 · 시간은 하나도 안 건드림 → 기록 난이도와 예전 기록과의 공정함 그대로. 바뀌는 건 그림과 진주 · 도감뿐
   ① 분위기: 판을 시작할 때 새벽 · 한낮 · 노을 · 달밤 · 비 · 눈 · 꽃잎 · 오로라 중 하나(지난 판과 다르게). 얕은 바다일수록 진하고 깊이 내려가면 옅어짐
      - 뒤(바다 그림 위 · 물고기 아래): 색감 + 해 빛 · 오로라 띠 · 달빛 줄기 / 앞(물고기 위): 빗줄기 · 눈 · 꽃잎 · 밤 플랑크톤
      - 판 시작 2.6초 동안 화면 가운데 위에 분위기 이름. 설정 '효과'를 끄면(save.fx false) 색감만 · 움직임 줄이기면 입자 적게
   ② 희귀 생물: 판마다 한 마리가 내가 있는 바다 근처 어딘가에 숨어 있음(해마 · 나뭇잎해룡 · 개복치 · 덤보문어 …). 먹지도 먹히지도 않음 — 닿으면 '발견!'
      처음 만나면 진주 30 · 또 만나면 10(save.rare 에 마리 수). 화면 밖이지만 가까우면(3.5화면 안) 가장자리에 금색 화살표. 너무 멀어지면(5화면 · 15초) 가까이 다시 숨음(판마다 3번까지)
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
  {k:'aurora',n:'🌌 오로라 바다',tint:[22,52,88],ta:.16,mul:[150,172,224],fx:'aurora',w:.7}];
var RARE=['seahorse','pinkseahorse','seadragon','weedydragon','sunfish','dumbo','mandarinfish','banggai','frogfish','boxfish','lumpsucker','blobfish','moonjelly','seaangel'];
var S={on:false,m:null,t0:0,pt:[],lt:0,cx:0,cy:0,cr:null,rs:0,far:0,force:null};
function single(){return typeof mode!=='undefined'&&mode==='single'&&P&&!P.surv&&!P.camp}
function live(){return single()&&state==='play'&&S.on}
function lite(){return save.fx===false}
function sameSp(id){var L=byId(id);return L&&L.id===id?L:null}
function pickMood(){var last=save.mood42,tot=0,L=MOODS.filter(function(m){return m.k!==last});L.forEach(function(m){tot+=m.w});var r=Math.random()*tot;for(var i=0;i<L.length;i++){r-=L[i].w;if(r<=0)return L[i]}return L[0]}
function pickRare(){var R=save.rare||{},ok=RARE.filter(sameSp),nw=ok.filter(function(id){return !R[id]});var pool=nw.length&&Math.random()<.7?nw:ok;return pool[Math.floor(Math.random()*pool.length)]||null}
function setup(){if(!single()){S.on=false;return}S.on=true;S.m=S.force?MOODS.filter(function(m){return m.k===S.force})[0]||pickMood():pickMood();save.mood42=S.m.k;S.t0=performance.now();S.pt=[];S.cx=cam.x;S.cy=cam.y;S.rs=0;S.far=0;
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
function moodBack(now){var m=S.m;if(!m)return;var sf=surf(),a=m.ta*(.35+.65*sf),c=m.tint;ctx.save();ctx.fillStyle='rgba('+c[0]+','+c[1]+','+c[2]+','+a.toFixed(3)+')';ctx.fillRect(0,0,cw,ch);
  if(!lite()&&sf>.02){
    if(m.fx==='sun'){var s=m.sun,g=ctx.createRadialGradient(cw*.82,-ch*.05,10,cw*.82,-ch*.05,ch*.75);g.addColorStop(0,'rgba('+s+','+(.38*sf).toFixed(3)+')');g.addColorStop(1,'rgba('+s+',0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(0,0,cw,ch)}
    else if(m.fx==='moon'){ctx.globalCompositeOperation='lighter';for(var i=0;i<3;i++){var bx=cw*(.2+.3*i)+Math.sin(now*.0003+i)*20-((parX*.03)%cw),rg=ctx.createLinearGradient(0,0,0,ch*.8);rg.addColorStop(0,'rgba(170,200,255,'+(.12*sf).toFixed(3)+')');rg.addColorStop(1,'rgba(170,200,255,0)');ctx.fillStyle=rg;ctx.beginPath();ctx.moveTo(bx,0);ctx.lineTo(bx+cw*.06,0);ctx.lineTo(bx+cw*.2,ch*.8);ctx.lineTo(bx+cw*.08,ch*.8);ctx.closePath();ctx.fill()}}
    else if(m.fx==='aurora'){ctx.globalCompositeOperation='lighter';[['90,255,180',0],['170,120,255',1.7]].forEach(function(q,j){ctx.beginPath();for(var x=0;x<=cw+20;x+=20){var y=ch*(.1+.05*j)+Math.sin(x*.008+now*.0006+q[1])*ch*.04+Math.sin(x*.021-now*.0009)*ch*.015;if(x)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.lineWidth=ch*.07;ctx.strokeStyle='rgba('+q[0]+','+(.16*sf).toFixed(3)+')';ctx.stroke();ctx.lineWidth=ch*.025;ctx.strokeStyle='rgba('+q[0]+','+(.18*sf).toFixed(3)+')';ctx.stroke()})}}
  ctx.restore()}
/* ---- 분위기: 색 입히기(물고기까지 한 색감으로, 곱하기) — 얕을수록 진하고 깊어지면 약하게 ---- */
function moodGrade(){var m=S.m;if(!m||!m.mul)return;var sf=surf(),a=.45+.55*sf,c=m.mul;ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=a;ctx.fillStyle='rgb('+c[0]+','+c[1]+','+c[2]+')';ctx.fillRect(0,0,cw,ch);ctx.restore()}
/* ---- 분위기: 앞(입자) ---- */
var NP={rain:70,snow:50,petal:40,moon:40,aurora:30,sun:0};
function mkP(k,top){var p={x:Math.random()*cw,y:top?-10:Math.random()*ch,ph:Math.random()*6.28,r:Math.random()};
  if(k==='rain'){p.v=ch*(.9+p.r*.6);p.l=14+p.r*18}else if(k==='snow'){p.v=18+p.r*26;p.l=1.2+p.r*2.2}else if(k==='petal'){p.v=16+p.r*18;p.l=4.5+p.r*4}else{p.v=-(4+p.r*8);p.l=1+p.r*1.6;if(top)p.y=ch+10}return p}
function moodFront(now,dt){var m=S.m;if(!m||lite())return;var k=m.fx,n=NP[k]||0;if(!n)return;if(reduce)n=Math.round(n*.35);var sf=surf(),deepA=k==='rain'?sf:k==='moon'||k==='aurora'?1-sf*.4:.35+.65*sf;if(deepA<.03)return;
  var dx=(cam.x-S.cx)*zoom*.5,dy=(cam.y-S.cy)*zoom*.5;S.cx=cam.x;S.cy=cam.y;if(Math.abs(dx)>200||Math.abs(dy)>200)dx=dy=0;
  while(S.pt.length<n)S.pt.push(mkP(k,false));if(S.pt.length>n)S.pt.length=n;
  ctx.save();if(k==='moon'||k==='aurora')ctx.globalCompositeOperation='lighter';
  for(var i=0;i<S.pt.length;i++){var p=S.pt[i];p.x-=dx;p.y-=dy;p.ph+=dt;p.y+=p.v*dt;if(k==='snow'||k==='petal')p.x+=Math.sin(p.ph*1.3)*12*dt+(k==='petal'?8*dt:0);
    if(p.y>ch+20||p.y<-30||p.x<-30||p.x>cw+30){S.pt[i]=mkP(k,true);if(p.x<-30)S.pt[i].x=cw+20;else if(p.x>cw+30)S.pt[i].x=-20;continue}
    if(k==='rain'){ctx.globalAlpha=.5*deepA;ctx.strokeStyle='#F2F8FF';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.l*.18,p.y-p.l);ctx.stroke()}
    else if(k==='snow'){ctx.globalAlpha=.75*deepA;ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(p.x,p.y,p.l,0,7);ctx.fill()}
    else if(k==='petal'){ctx.globalAlpha=.8*deepA;ctx.fillStyle=p.r>.5?'#FFC4DC':'#FFE1EC';ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.ph*1.7);ctx.scale(1,.55+.45*Math.sin(p.ph*2.3));ctx.beginPath();ctx.ellipse(0,0,p.l,p.l*.6,0,0,7);ctx.fill();ctx.restore()}
    else{ctx.globalAlpha=(.35+.4*Math.sin(p.ph*2.1+p.r*6))*deepA;ctx.fillStyle=k==='aurora'?'#9CFFD8':'#8FE8FF';ctx.beginPath();ctx.arc(p.x,p.y,p.l*1.6,0,7);ctx.fill()}}
  ctx.restore();
  /* 비: 수면에 빗방울 동그라미 */
  if(k==='rain'&&sf>.05){var sy=ch/2+(0-cam.y)*zoom;if(sy>-10&&sy<ch*.6){ctx.save();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;for(var j=0;j<6;j++){var e=((now*.0012+j*.37)%1),rx=((j*173.3+Math.floor(now*.0012+j*.37)*97)%1)*cw;ctx.globalAlpha=(1-e)*.7;ctx.beginPath();ctx.ellipse(rx,sy+4,4+e*16,1.5+e*4,0,0,7);ctx.stroke()}ctx.restore()}}}
function moodName(now){var e=(now-S.t0-600)/2600;if(e<0||e>1)return;var a=e<.15?e/.15:e>.75?(1-e)/.25:1;ctx.save();ctx.globalAlpha=a*.95;ctx.font='400 '+Math.round(Math.min(26,cw*.06))+'px "Black Han Sans",Jua,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(8,30,52,.7)';var y=ch*.24-(1-a)*8,tx=T(S.m.n);ctx.strokeText(tx,cw/2,y);ctx.fillStyle='#FFFFFF';ctx.fillText(tx,cw/2,y);ctx.restore()}
/* ---- 끼우기 ---- */
var _sr=startRun;startRun=function(){var r=_sr.apply(this,arguments);try{setup()}catch(e){S.on=false}return r};
var _sw=rescaleWorld;rescaleWorld=function(){var y0=P.y,r=_sw.apply(this,arguments);try{var d=P.y-y0,c=S.cr;if(d&&c){c.y+=d;c.by+=d}if(d&&S.burst)S.burst.y+=d}catch(e){}return r};
var _zm=zoneMood;zoneMood=function(zf){var r=_zm.apply(this,arguments);try{if(live())moodBack(performance.now())}catch(e){}return r};
var _dr=draw;draw=function(){var r=_dr.apply(this,arguments);try{if(single()&&S.on&&(state==='play'||state==='pause')){var now=performance.now(),dt=S.lt?Math.min(.05,(now-S.lt)/1000):0;S.lt=now;if(state!=='play')dt=0;ctx.setTransform(dpr,0,0,dpr,0,0);if(dt)rareTick(dt,now);moodGrade();rareDraw(now);moodFront(now,dt);moodName(now)}else S.lt=0}catch(e){}return r};
window.__sea42={s:S,start:function(k){S.force=k||null;mode='single';startRun('single');P.fx.ghost=999;return state},ghost:function(){if(P&&P.fx)P.fx.ghost=999},end:function(){state='over'},P:function(){return {x:P.x,y:P.y,s:P.s,H:H,state:state,mood:S.m&&S.m.k}},moods:MOODS.map(function(m){return m.k}),force:function(k){S.force=k||null},setup:setup,rare:function(){var c=S.cr;if(c&&c.st==='wait')c.at=0;return c&&{id:c.id,st:c.st,x:c.x,y:c.y,found:c.found}},
  near:function(){var c=S.cr;if(!c)return 0;if(c.st==='wait')c.at=0;rareTick(.016,performance.now());c.bx=P.x+P.s*4;c.by=P.y;return 1},touch:function(){var c=S.cr;if(!c)return 0;if(c.st==='wait'){c.at=0;rareTick(.016,performance.now())}c.bx=P.x;c.by=P.y;c.ph=0;return 1}};
})();
