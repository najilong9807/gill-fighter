/* ===== 1.1.35 바닷속 느낌 (늑구 '물속 세상이라면 있어야 할 건 다 있는 거?') =====
   ① 바닥 물빛 무늬(코스틱): 두 겹이 서로 다른 쪽으로 천천히 흘러 일렁임 · 땅 위에만(건물 아래) · 밤엔 약하게
   ② 거품 줄기: 산소 펌프 · 숨샘 · 공장 · 가마 · 공방 굴뚝 · 등대 꼭대기에서 작은 거품이 줄줄이 올라감
   ③ 해파리: 화면 위를 2~3마리가 천천히 떠다니며 꿈틀(반투명)
   ④ 가오리: 1~2분마다 큰 가오리가 머리 위로 지나가며 바닥에 그림자
   ⑤ 바다 눈: 아주 작은 알갱이가 늘 천천히 떠다님
   움직임 줄이기 설정이면 ③④⑤는 멈춘 채 · ①은 흐르지 않음 */
(function(){
var RM=false;try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
/* 1.1.36 폰이 느리면 저절로 가볍게: 3초 평균 fps < 30 → 물빛 한 겹(SQ.lv 1) · < 20 → 물빛 끔 · 바다 눈 반(2). 5초 동안 55fps 넘으면 한 단계 되돌림 */
var SQ={lv:0,n:0,s:0,t0:0,lt:0,good:0};function sqTick(t){if(SQ.lt){var d=t-SQ.lt;if(d>0&&d<500){SQ.s+=d;SQ.n++}}SQ.lt=t;if(document.hidden){SQ.n=SQ.s=0;return}if(SQ.s<3000)return;var fps=1000*SQ.n/SQ.s;SQ.n=SQ.s=0;
  if(fps<20&&SQ.lv<2){SQ.lv=2;SQ.good=0}else if(fps<30&&SQ.lv<1){SQ.lv=1;SQ.good=0}else if(fps>55&&SQ.lv>0){if(++SQ.good>=2){SQ.lv--;SQ.good=0}}else SQ.good=0}
/* ① 코스틱 무늬 */
var CI=null,CP=null;function causticImg(){if(CI)return CI;var N=128,c=document.createElement('canvas');c.width=c.height=N;var g=c.getContext('2d'),d=g.createImageData(N,N);
  for(var y=0;y<N;y++)for(var x=0;x<N;x++){var u=x/N*Math.PI*2,v=y/N*Math.PI*2,a=Math.sin(u*2+Math.sin(v*3))+Math.sin(v*2+Math.sin(u*3+1))+Math.sin((u+v)*2+.5)*.6,w=Math.pow(Math.max(0,1-Math.abs(a)*.9),6),o=(y*N+x)*4;d.data[o]=255;d.data[o+1]=255;d.data[o+2]=235;d.data[o+3]=Math.round(w*255)}
  g.putImageData(d,0,0);CI=c;return c}
function drawCaustic(t){if(cam.z<.25)return;var k=1-(typeof vxNightK==='function'?vxNightK():0)*.7;if(k<=.05)return;if(!CP)CP=ctx.createPattern(causticImg(),'repeat');var R=rbUp(),o=sc(0,0),z=cam.z,s=3.2/128;
  if(SQ.lv>=2||window.CITY_LOFX)return;ctx.save();ctx.globalCompositeOperation='lighter';(SQ.lv?[[.0006,.00035,.2]]:[[.0006,.00035,.16],[-.00045,.0005,.11]]).forEach(function(L,i){var tt=RM?0:t;
    CP.setTransform(new DOMMatrix([R.ix*z*s,R.iy*z*s,R.jx*z*s,R.jy*z*s,o.x,o.y]).translate(tt*L[0]*128+i*41,tt*L[1]*128+i*17));ctx.globalAlpha=L[2]*k;ctx.fillStyle=CP;ctx.fillRect(0,0,VW,VH)});ctx.restore()}
/* ④ 가오리 그림자 · 가오리 */
var MANTA=null,mantaNext=performance.now()+20000;
function mantaShape(x,y,s,flap,al,col){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(40,0);ctx.quadraticCurveTo(10,-6-flap*4,-6,-34-flap*10);ctx.quadraticCurveTo(-10,-10,-30,0);ctx.quadraticCurveTo(-10,10,-6,34+flap*10);ctx.quadraticCurveTo(10,6+flap*4,40,0);ctx.fill();
  ctx.lineWidth=2.4;ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(-28,0);ctx.quadraticCurveTo(-48,4,-70,-2);ctx.stroke();ctx.restore()}
function mantaTick(t){if(RM)return;if(!MANTA&&t>mantaNext){var dir=Math.random()<.5?1:-1;MANTA={x:dir>0?-160:VW+160,y:VH*(.3+Math.random()*.4),dir:dir,v:(40+Math.random()*20)*dir,t0:t};mantaNext=t+60000+Math.random()*60000}
  if(!MANTA)return;var dt=Math.min(.05,(t-(MANTA.lt||t))/1000);MANTA.lt=t;MANTA.x+=MANTA.v*dt;MANTA.y+=Math.sin(t*.0006)*.15;if(MANTA.x<-260||MANTA.x>VW+260){MANTA=null;return}}
function drawMantaShadow(t){if(!MANTA)return;if(window.VXS&&VXS.on()){var sx=MANTA.x+30*MANTA.dir,sy=MANTA.y+70,gr=ctx.createRadialGradient(sx,sy,4,sx,sy,70);gr.addColorStop(0,'rgba(12,53,80,.16)');gr.addColorStop(1,'rgba(12,53,80,0)');ctx.save();ctx.translate(sx,sy);ctx.scale(1,.3);ctx.translate(-sx,-sy);ctx.fillStyle=gr;ctx.beginPath();ctx.arc(sx,sy,70,0,7);ctx.fill();ctx.restore();return}var fl=Math.sin(t*.003);ctx.save();ctx.translate(MANTA.x+30*MANTA.dir,MANTA.y+70);ctx.scale(MANTA.dir,.5);mantaShape(0,0,1.3,fl*.5,.13,'#0c3550');ctx.restore()}
function drawManta(t){if(!MANTA)return;if(window.VXS&&VXS.on()){VXS.manta(MANTA.x,MANTA.y-40,MANTA.dir,1.15,.9,t);return}var fl=Math.sin(t*.003);ctx.save();ctx.translate(MANTA.x,MANTA.y-40);ctx.scale(MANTA.dir,1);mantaShape(0,0,1,fl,.5,'#3b5f86');ctx.globalAlpha=.35;ctx.fillStyle='#d9ecf7';ctx.beginPath();ctx.ellipse(12,0,14,5,0,0,7);ctx.fill();ctx.restore()}
/* ③ 해파리 · ⑤ 바다 눈 */
var JF=[],SNOWP=[];function jfNew(init){return {x:Math.random()*VW,y:init?Math.random()*VH:VH+60,s:.7+Math.random()*.6,ph:Math.random()*6,v:8+Math.random()*8,c:['255,150,210','150,210,255','200,170,255'][Math.floor(Math.random()*3)]}}
function drawJelly(t,dt){if(cam.z<.2)return;while(JF.length<3)JF.push(jfNew(true));JF.forEach(function(j,i){if(!RM){j.y-=j.v*dt*(1+.6*Math.max(0,Math.sin(t*.002+j.ph)));j.x+=Math.sin(t*.0005+j.ph)*.2}if(j.y<-80)JF[i]=jfNew(false);
  var p=Math.sin(t*.004+j.ph),w=16*j.s*(1+.12*p),h=12*j.s*(1-.1*p);if(window.VXS&&VXS.on()){var q=j.c.split(',').map(Number),hx='#'+((1<<24)|(q[0]<<16)|(q[1]<<8)|q[2]).toString(16).slice(1);VXS.jelly(j.x,j.y,hx,j.s*1.3*(1+.08*p),.6,t,j.ph);return}ctx.save();ctx.translate(j.x,j.y);ctx.globalAlpha=.55;var g=ctx.createRadialGradient(0,-h*.3,1,0,0,w);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba('+j.c+',.5)');ctx.fillStyle=g;
  ctx.beginPath();ctx.ellipse(0,0,w,h,0,Math.PI,0);ctx.quadraticCurveTo(w*.5,h*.35,0,h*.2);ctx.quadraticCurveTo(-w*.5,h*.35,-w,0);ctx.fill();ctx.strokeStyle='rgba('+j.c+',.7)';ctx.lineWidth=1.5;
  for(var k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(k*w*.3,h*.15);ctx.quadraticCurveTo(k*w*.3+Math.sin(t*.003+k+j.ph)*5,h*1.2,k*w*.25+Math.sin(t*.002+k)*7,h*2.2);ctx.stroke()}ctx.restore()})}
function drawSnowP(t,dt){var NS=SQ.lv>=2?18:36;if(SNOWP.length>NS)SNOWP.length=NS;while(SNOWP.length<NS)SNOWP.push({x:Math.random()*VW,y:Math.random()*VH,r:.6+Math.random()*1.4,v:3+Math.random()*6,ph:Math.random()*6});ctx.save();ctx.fillStyle='rgba(235,250,255,.55)';
  SNOWP.forEach(function(s){if(!RM){s.y+=s.v*dt;s.x+=Math.sin(t*.0008+s.ph)*.12;if(s.y>VH+4){s.y=-4;s.x=Math.random()*VW}}ctx.globalAlpha=.25+.25*Math.sin(t*.002+s.ph);ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill()});ctx.restore()}
/* ② 거품 줄기 */
var BT=0;function bubbleStreams(t){if(RM||cam.z<.35||!VCHIM.length)return;if(t-BT<140)return;BT=t;var n=0;VCHIM.forEach(function(c){if(n>12||c.y<0||c.y>VH||c.x<0||c.x>VW)return;if(Math.random()<.35){n++;FX.push({k:'b',x:c.x+(Math.random()-.5)*6*cam.z,y:c.y,vx:(Math.random()-.5)*.25,vy:-.6-Math.random()*.7,r:(1.5+Math.random()*2.5)*Math.max(.6,cam.z),l:1,dl:.012})}})}
/* 끼우기: 땅 그린 뒤 코스틱 · 가오리 그림자 / 마지막에 가오리 · 해파리 · 바다 눈 */
var _dtS=drawTiles;drawTiles=function(t){var r=_dtS.apply(this,arguments);try{drawCaustic(t);mantaTick(performance.now());drawMantaShadow(performance.now())}catch(e){}return r};
var lt=0;var _dfS=drawFX;drawFX=function(){var t=performance.now(),dt=lt?Math.min(.05,(t-lt)/1000):0;lt=t;try{if(typeof LACT!=='number'||t-LACT<2500)sqTick(t);else SQ.lt=0}catch(e){} /* 1.1.41: 손 뗀 뒤 초당 30번만 그리는 동안(12/3 발열 줄이기)은 재지 않음 — 30fps 를 '느린 폰'으로 잘못 읽어 물빛을 줄이고 되돌리지 못하던 것 */try{bubbleStreams(t)}catch(e){}var r=_dfS.apply(this,arguments);try{ctx.setTransform(DPR,0,0,DPR,0,0);drawSnowP(t,dt);drawJelly(t,dt);drawManta(t)}catch(e){}return r};
window.__sea={q:function(v){if(v!=null)SQ.lv=v;return SQ.lv},manta:function(){mantaNext=0;MANTA=null},n:function(){return [JF.length,SNOWP.length,!!MANTA,VCHIM.length]}};
})();
