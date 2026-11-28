/* ===== 1.1.35 블록 인물 · 탈것 (늑구 '사람들도 건물 결에 맞춰야' · '물고기 아닌 애는 산소통') =====
   - 물고기 주민 · 게 일꾼 · 해류 버스 · 트램 · 거북 배달 · 수레를 블록 모형으로(vox.js vxFig · vxDrawFig) — 가는 방향으로 몸이 돌고, 마을을 돌리면 같이 돎
   - 주민 옷 · 모자는 일터에 맞춘 작업복(안전모 · 요리사 모자 · 간호 모자 · 소방 헬멧 · 경찰 모자 · 밀짚모자 …), 일터 없으면 평상복
   - 땅에서 온 손님(수달 · 펭귄 관광객): 투명 헬멧(화면에 반투명으로 그림) + 등에 산소통. 놀이공원 · 등대 · 수족관이 있으면 더 자주 옴
   - 모형은 2배 해상도(한 칸 20블록) 그대로 만듦: 앞 = +x(가는 방향) */
(function(){
var R=Math.round;
function F(W,D,H){return new VModel(W,D,H)}
function ell(m,cx,cy,cz,rx,ry,rz,col,col2,f){for(var z=Math.floor(cz-rz);z<=cz+rz;z++)for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++){var d=((x-cx)*(x-cx))/(rx*rx)+((y-cy)*(y-cy))/(ry*ry)+((z-cz)*(z-cz))/(rz*rz);if(d<=1)m.set(x,y,z,f?f(x,y,z,col,col2):col)}}
var HAT={quarry:'hard',kiln:'hard',factory:'chef',store:'hard',pump:'hard',zI:'hard',diner:'chef',clinic:'nurse',police:'police',fire:'fire',farm:'straw',school:'grad',port:'sailor',turtle:'sailor',train:'sailor',pearl:'beret',sew:'beret',zC:'visor',aqua:'visor'};
var UNI={quarry:'#c98a3c',kiln:'#a65a3a',factory:'#f3f3f3',store:'#c98a3c',pump:'#4f8fdc',zI:'#6d7487',diner:'#ffffff',clinic:'#7fe0c8',police:'#2c3a78',fire:'#e2483f',farm:'#7ed957',school:'#ffd25e',port:'#ffffff',turtle:'#3fae6a',train:'#5c8fe6',pearl:'#ff9fc4',sew:'#b48cff',zC:'#ff7d8f',aqua:'#2fb5a7'};
var HATC={hard:'#ffd23f',chef:'#ffffff',nurse:'#ffffff',police:'#2c3a78',fire:'#e2483f',straw:'#e8c46a',grad:'#2b2b38',sailor:'#ffffff',beret:'#d16dd6',visor:'#ff7d4d'};
function hat(m,type,cx,cy,top){var c=HATC[type];if(!c)return;
  if(type==='hard'){ell(m,cx,cy,top,3.4,3.4,2,c);for(var x=R(cx-4);x<=R(cx+4);x++)m.set(x,R(cy),top-1,c);m.set(R(cx)+4,R(cy),top-1,c)}
  else if(type==='chef'){for(var z=top;z<=top+4;z++)ell(m,cx,cy,z,2.6,2.6,.6,c);ell(m,cx,cy,top+5,3.2,3.2,1.4,c)}
  else if(type==='nurse'){for(var z2=top;z2<=top+1;z2++)ell(m,cx,cy,z2,2.8,2.8,.6,c);m.set(R(cx)+3,R(cy),top+1,'#ff3d55');m.set(R(cx)+3,R(cy),top+2,'#ff3d55')}
  else if(type==='police'){ell(m,cx,cy,top,3,3,1.2,c);for(var x2=R(cx);x2<=R(cx+4);x2++)m.set(x2,R(cy),top-1,'#22304d');m.set(R(cx)+3,R(cy),top+1,'#ffd166')}
  else if(type==='fire'){ell(m,cx,cy,top,3.4,3.4,2.2,c);for(var y=R(cy-4);y<=R(cy+4);y++)m.set(R(cx)-3,y,top-1,c);m.set(R(cx)+3,R(cy),top+1,'#ffd166')}
  else if(type==='straw'){for(var y2=R(cy-5);y2<=R(cy+5);y2++)for(var x3=R(cx-5);x3<=R(cx+5);x3++)if(Math.hypot(x3-cx,y2-cy)<=5)m.set(x3,y2,top,c);ell(m,cx,cy,top+1,2.4,2.4,1.4,c);m.set(R(cx),R(cy)+2,top+1,'#e2483f')}
  else if(type==='grad'){ell(m,cx,cy,top,2.6,2.6,1,c);m.box(R(cx-3),R(cy-3),top+1,R(cx+3),R(cy+3),top+1,c);m.set(R(cx)+3,R(cy)+3,top,'#ffd166')}
  else if(type==='sailor'){ell(m,cx,cy,top,3,3,1.2,c);for(var a=0;a<12;a++){var an=a/12*Math.PI*2;m.set(R(cx+Math.cos(an)*3),R(cy+Math.sin(an)*3),top-1,'#3d7bff')}}
  else if(type==='beret'){ell(m,cx-.5,cy,top,3.2,3.2,1.2,c);m.set(R(cx),R(cy),top+2,c)}
  else if(type==='visor'){ell(m,cx,cy,top,2.6,2.6,1.2,c);for(var x4=R(cx);x4<=R(cx+4);x4++)m.set(x4,R(cy),top-1,c)}}
/* 물고기 주민: 다리 · 몸(옷) · 팔 · 물고기 머리(꼬리 · 등지느러미 · 눈) */
function resident(fc,oc,hatT,fr){var m=F(16,14,24),cy=6.5;
  var la=fr?1:0;m.box(6+la,4,0,7+la,5,3,'#22304d');m.box(6-la,8,0,7-la,9,3,'#22304d');
  m.box(5,4,4,8,9,8,oc);m.box(5,4,4,8,9,4,'#6b3f22');
  var sw=fr?1:-1;m.box(6+sw,2,6,7+sw,3,8,oc);m.box(6-sw,10,6,7-sw,11,8,oc);m.set(6+sw,2,5,fc);m.set(6-sw,11,5,fc);
  ell(m,7.5,cy,12.5,4.4,3.1,3.4,fc);for(var y=5;y<=8;y++)m.set(11,y,12,'#f6f2e4');
  for(var z=10;z<=15;z++){var w=Math.abs(z-12.5)*.7+.5;m.box(R(2-w*.6),6,z,3,7,z,fc)}m.box(6,6,16,8,7,16,fc);m.box(7,6,17,7,7,17,fc);
  [[4],[9]].forEach(function(p){m.set(10,p[0],13,'#ffffff');m.set(10,p[0],14,'#ffffff');m.set(11,p[0],13,'#22304d')});m.set(12,6,11,'#c96a5a');m.set(12,7,11,'#c96a5a');
  if(hatT)hat(m,hatT,7.5,cy,16);return m}
/* 땅 손님: 수달 · 펭귄 — 머리 둘레 목깃 + 등에 산소통(헬멧 유리는 화면에서 반투명으로) */
function landling(kind,fr){var m=F(16,14,24),cy=6.5,la=fr?1:0,body=kind==='otter'?'#9b6b45':'#2b2b38',belly=kind==='otter'?'#d9b48a':'#ffffff',foot=kind==='otter'?'#6b4a30':'#ff9f43';
  m.box(6+la,4,0,7+la,5,2,foot);m.box(6-la,8,0,7-la,9,2,foot);ell(m,7,cy,7,3.2,3.2,4.2,body);for(var z=4;z<=9;z++)for(var y=5;y<=8;y++)m.set(10,y,z,belly);
  m.box(6,2,7,7,2,9,body);m.box(6,11,7,7,11,9,body);
  ell(m,7.5,cy,13,3.2,3,2.8,body);if(kind==='otter'){ell(m,10,cy,12.5,1.5,1.8,1.3,belly);m.set(11,6,13,'#22304d');m.set(11,7,13,'#22304d');m.set(7,4,15,body);m.set(7,9,15,body);m.box(2,6,3,3,7,5,body)}
  else{m.box(11,6,12,12,7,12,'#ff9f43');for(var y2=5;y2<=8;y2++)m.set(10,y2,12,'#ffffff')}
  m.set(10,5,14,'#ffffff');m.set(10,8,14,'#ffffff');m.set(10,5,14,'#22304d');m.set(10,8,14,'#22304d');
  for(var a=0;a<16;a++){var an=a/16*Math.PI*2;m.set(R(7.5+Math.cos(an)*4),R(cy+Math.sin(an)*4),9,'#c9ced8')}
  m.box(3,5,5,4,8,10,'#e8ecf2');m.box(3,5,10,4,8,10,'#8b90a0');m.set(4,6,11,'#8b90a0');m.box(3,5,7,3,8,7,'#ff7d4d');return m}
/* 게 일꾼: 주황 몸 + 연두 조끼 + 노란 안전모 + 눈 자루 + 집게 + 다리 */
function crab(fr){var m=F(16,16,14),cx=8,cy=8;ell(m,cx,cy,4,5,4,2.6,'#ff7a4d',null,function(x,y,z,c){return (y>=cy-1&&y<=cy+1&&z<=4)?'#c9ee3f':c});
  for(var s=-1;s<=1;s+=2)for(var l=0;l<3;l++){var lx=cx-2+l*2,k=((l+(s>0?1:0)+fr)%2);m.set(lx,cy+s*5,2,'#e8603a');m.set(lx,cy+s*6,1-k,'#e8603a');m.set(lx,cy+s*6,k?1:0,'#e8603a')}
  [[cx+4,cy-3],[cx+4,cy+3]].forEach(function(p,i){m.box(p[0],p[1],3,p[0]+1,p[1],4,'#ff7a4d');ell(m,p[0]+3,p[1],4+(fr&&i?1:0),1.6,1.2,1.3,'#ff7a4d');m.set(p[0]+4,p[1],5+(fr&&i?1:0),'#ffe0cf')});
  [cy-1,cy+1].forEach(function(y){m.set(cx+3,y,7,'#ff7a4d');m.set(cx+3,y,8,'#ffffff');m.set(cx+4,y,8,'#22304d')});
  ell(m,cx,cy,7,3,3,1.6,'#ffd23f');for(var x=cx;x<=cx+4;x++)m.set(x,cy,6,'#ffd23f');m.set(cx-1,cy,9,'#ffffff');return m}
/* 탈것: 버스 · 트램 · 거북 · 수레 (앞 = +x) */
function bus(tram){var L=tram?30:22,m=F(L+4,14,20),c1=tram?'#f5cf5a':'#4fc3c9',c2=tram?'#3fae9e':'#ffd7e0';
  m.box(2,2,3,L+1,11,11,c1);m.box(3,3,12,L,10,13,c2);for(var x=5;x<=L-2;x+=4){m.box(x,2,7,x+2,2,9,'#9fd8ff');m.box(x,11,7,x+2,11,9,'#9fd8ff')}m.box(L+1,4,6,L+1,9,9,'#9fd8ff');m.set(L+1,3,4,'#fff3b0');m.set(L+1,10,4,'#fff3b0');
  [[5,1],[5,12],[L-3,1],[L-3,12]].forEach(function(p){m.box(p[0],p[1],0,p[0]+2,p[1],2,'#2b2b38')});if(tram){for(var z=14;z<=17;z++)m.set(R(L/2)+2,7,z,'#2b2b38');m.box(R(L/2)-1,6,18,R(L/2)+5,8,18,'#2b2b38')}return m}
function turtleV(fr){var m=F(26,18,16);ell(m,12,9,5,8.5,6.5,4.6,'#4f9e5a',null,function(x,y,z,c){return ((x+y+z)%5===0)?'#3e8f50':c});ell(m,22,9,4,3,2.4,2.2,'#8fd18a');m.set(24,7,5,'#22304d');m.set(24,11,5,'#22304d');
  var f2=fr?1:-1;[[15,2],[15,15],[7,3],[7,14]].forEach(function(p,i){m.box(p[0]+(i%2?f2:-f2),p[1],1,p[0]+2+(i%2?f2:-f2),p[1]+1,2,'#8fd18a')});m.box(8,6,9,14,12,13,'#c07f45');m.box(8,6,13,14,12,13,'#8d5a2c');m.box(10,6,10,12,12,12,'#d99a5c');return m}
function cartV(fr){var m=F(24,14,16);m.box(4,2,3,18,11,7,'#c07f45');m.box(5,3,7,17,10,7,'#8d5a2c');for(var x=5;x<=17;x+=3)m.box(x,3,8,x+1,10,10,x%2?'#74c95a':'#9a86b8');
  [[7,1],[7,12],[15,1],[15,12]].forEach(function(p){for(var a=0;a<10;a++){var an=a/10*Math.PI*2+(fr?.3:0);m.set(R(p[0]+Math.cos(an)*2),p[1],R(2+Math.sin(an)*2),'#5b3a1f')}m.set(p[0],p[1],2,'#ffd166')});m.box(18,6,4,22,7,4,'#8d5a2c');return m}
var FIG={};function fig(key,fn){return vxFig('fig|'+key,fn)}
function headOff(){return 13*(VX_T/20)*VX_DZ*VX_K*2/1.155*cam.z}
/* 주민 그리기 바꿔 끼우기 */
var _dw=drawWalker;drawWalker=function(f,t){if(!VX_ON||f.st)return _dw.apply(this,arguments);var q=walkerPos(f),p=sc(q.i,q.j),z=cam.z;if(z<.4)return;
  var al=Math.min(1,q.u*2.5,(q.n-q.u)*2.5),mv=f.wait>0?0:1,fr=mv&&Math.sin(f.wk||0)>0?1:0,bob=mv?Math.abs(Math.sin(f.wk||0))*1.3*z:0,ex=Math.atan2(q.dy,q.dx),m,key;
  if(f.land){key=f.land+fr;m=fig(key,function(){return landling(f.land,fr)})}
  else{var jk=f.job||'',ht=HAT[jk]||'',oc=UNI[jk]||f.o;key='r'+f.c+oc+ht+fr;m=fig(key,function(){return resident(f.c,oc,ht,fr)})}
  ctx.save();ctx.globalAlpha=Math.max(0,al);ctx.fillStyle='rgba(15,60,80,.18)';ctx.beginPath();ctx.ellipse(p.x,p.y+1,9*z,3.5*z,0,0,7);ctx.fill();
  vxDrawFig(m,'fig|'+key,p.x,p.y-bob,ex);
  if(f.land){var hy=p.y-bob-headOff()-2*z,hr=12*z;var g=ctx.createRadialGradient(p.x-hr*.35,hy-hr*.4,hr*.1,p.x,hy,hr);g.addColorStop(0,'rgba(255,255,255,.45)');g.addColorStop(.6,'rgba(190,240,255,.16)');g.addColorStop(1,'rgba(150,220,255,.3)');
    ctx.fillStyle=g;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=Math.max(1,1.4*z);ctx.beginPath();ctx.arc(p.x,hy,hr,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.ellipse(p.x-hr*.4,hy-hr*.45,hr*.22,hr*.12,-.6,0,7);ctx.fill()}
  if(f.emo){ctx.font='400 '+Math.round(15*z+4)+'px sans-serif';ctx.textAlign='center';ctx.fillText(f.emo,p.x,p.y-60*z)}ctx.restore()};
/* 게 일꾼 */
var _cr=crabAt;crabAt=function(x,y,t,ph){if(!VX_ON)return _cr.apply(this,arguments);var fr=Math.sin(t*.02+ph)>0?1:0,m=fig('crab'+fr,function(){return crab(fr)});
  ctx.save();ctx.fillStyle='rgba(15,60,80,.2)';ctx.beginPath();ctx.ellipse(x,y+3*cam.z,15*cam.z,4*cam.z,0,0,7);ctx.fill();ctx.restore();vxDrawFig(m,'fig|crab'+fr,x,y+4*cam.z-Math.abs(Math.sin(t*.012+ph))*2*cam.z,Math.PI/2)};
/* 탈것 */
var VMOD={bus:function(){return bus(false)},tram:function(){return bus(true)},turtle:function(fr){return turtleV(fr)},cart:function(fr){return cartV(fr)}};
var _dv=drawVeh;drawVeh=function(v,t){if(!VX_ON||!VMOD[v.k])return _dv.apply(this,arguments);var q=vehPos(v),p=sc(q.i,q.j),z=cam.z;if(z<.35)return;var al=Math.min(1,q.u*2,(q.n-q.u)*2),fr=(v.k==='turtle'||v.k==='cart')&&Math.sin((v.wk||0)*1.6+v.ph)>0?1:0,
    bob=v.jam?0:v.k==='cart'?Math.abs(Math.sin((v.wk||0)*1.6+v.ph))*.5:Math.sin((v.wk||0)+v.ph)*.8,ex=Math.atan2(q.dy,q.dx),key=v.k+fr,m=fig(key,function(){return VMOD[v.k](fr)});
  ctx.save();ctx.globalAlpha=Math.max(0,al);ctx.fillStyle='rgba(15,60,80,.22)';ctx.beginPath();ctx.ellipse(p.x,p.y+2,22*z,6*z,0,0,7);ctx.fill();vxDrawFig(m,'fig|'+key,p.x,p.y-bob*z,ex);ctx.restore()};
/* 땅 손님: 새 주민 중 몇은 수달 · 펭귄 관광객(🏛 Lv.3부터, 놀이공원 · 등대 · 수족관마다 더 자주) */
var _nw=newWalker;newWalker=function(){var n=WALK.length,r=_nw.apply(this,arguments);try{if(WALK.length>n&&hallLv()>=3){var pr=.05+.05*((lvOf('fair')?1:0)+(lvOf('light')?1:0)+(lvOf('aqua')?1:0));if(Math.random()<pr){var f=WALK[WALK.length-1];f.land=Math.random()<.5?'otter':'penguin';f.job=null}}}catch(e){}return r};
var LNAME={otter:'🦦 수달 관광객',penguin:'🐧 펭귄 관광객'};
var _pn=pName;pName=function(f){if(f&&f.land)return LNAME[f.land];return _pn.apply(this,arguments)};
window.__figs={look:function(z,kind){var L=WALK.filter(function(w){return !w.st&&(!kind||w.land===kind)});var f=L[Math.floor(L.length/2)];if(!f)return null;cam.z=z;var q=walkerPos(f);camAt(q.i,q.j,0);return WALK.filter(function(w){return w.land}).length},land:function(kind){var L=WALK.filter(function(w){return !w.st}),n=0;for(var i=0;i<L.length;i+=4){L[i].land=i%8?'penguin':'otter';L[i].job=null;n++}return n},n:function(){return Object.keys(VXC).filter(function(k){return k.indexOf('fig|')===0}).length},sheet:function(){var L=[['r',resident('#ff9f43','#4f8fdc','hard',0)],['r',resident('#4fb3ff','#ffffff','chef',1)],['r',resident('#ff6b8b','#7fe0c8','nurse',0)],['r',resident('#ffd54a','#e2483f','fire',0)],['r',resident('#7ed957','#2c3a78','police',1)],['r',resident('#b48cff','#7ed957','straw',0)],
  ['l',landling('otter',0)],['l',landling('penguin',1)],['c',crab(0)],['v',bus(false)],['v',bus(true)],['v',turtleV(0)],['v',cartV(0)]];var cs=L.map(function(q){var m=q[1];m.noHD=1;m.res=20;m.done();return vxBake(m,4,4)});var W=cs.reduce(function(a,c){return a+c.width+10},0),H=Math.max.apply(null,cs.map(function(c){return c.height})),o=document.createElement('canvas');o.width=W;o.height=H;var g=o.getContext('2d');g.fillStyle='#dbe8d5';g.fillRect(0,0,W,H);var x=0;cs.forEach(function(c){g.drawImage(c,x,H-c.height);x+=c.width+10});return o.toDataURL()}};
})();
