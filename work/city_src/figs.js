/* ===== 1.1.35 블록 인물 · 탈것 (늑구 '사람들도 건물 결에 맞춰야' · '물고기 아닌 애는 산소통') =====
   - 물고기 주민 · 게 일꾼 · 해류 버스 · 트램 · 거북 배달 · 수레를 블록 모형으로(vox.js vxFig · vxDrawFig) — 가는 방향으로 몸이 돌고, 마을을 돌리면 같이 돎
   - 주민 옷 · 모자는 일터에 맞춘 작업복(안전모 · 요리사 모자 · 간호 모자 · 소방 헬멧 · 경찰 모자 · 밀짚모자 …), 일터 없으면 평상복
   - 땅에서 온 손님(수달 · 펭귄 관광객): 투명 헬멧(화면에 반투명으로 그림) + 등에 산소통. 놀이공원 · 등대 · 수족관이 있으면 더 자주 옴
   - 모형은 2배 해상도(한 칸 20블록) 그대로 만듦: 앞 = +x(가는 방향) */
(function(){
var R=Math.round;
function vxShade(h,k){var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;function c(v){return Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k)))}return '#'+((1<<24)|(c(r)<<16)|(c(g)<<8)|c(b)).toString(16).slice(1)}
function hsh(h,k){var n=parseInt(h.slice(1),16);function c(v){return Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k)))}return '#'+((1<<24)|(c(n>>16)<<16)|(c(n>>8&255)<<8)|c(n&255)).toString(16).slice(1)}
var Q=3;function F(W,D,H){var m=new VModel(W*Q,D*Q,H*Q),P=VModel.prototype;m.res=20*Q;m.NRM={};
  m.set=function(x,y,z,c){x=Math.round(x);y=Math.round(y);z=Math.round(z);for(var a=0;a<Q;a++)for(var b=0;b<Q;b++)for(var d=0;d<Q;d++)P.set.call(m,x*Q+a,y*Q+b,z*Q+d,c)};
  m.get=function(x,y,z){return P.get.call(m,Math.round(x)*Q,Math.round(y)*Q,Math.round(z)*Q)};m.fine=function(X,Y,Z,c,n){P.set.call(m,X,Y,Z,c);if(n&&c){var L=Math.hypot(n[0],n[1],n[2])||1;m.NRM[(Z*m.D+Y)*m.W+X]=[n[0]/L,n[1]/L,n[2]/L]}};return m}
/* 고리(목깃): 가운데 (cx,cy,cz) · 큰 반지름 R · 굵기 r */
function torus(m,cx,cy,cz,Rr,r,col){for(var Z=Math.floor((cz-r-1)*Q);Z<=(cz+r+1)*Q;Z++)for(var Y=Math.floor((cy-Rr-r-1)*Q);Y<=(cy+Rr+r+1)*Q;Y++)for(var X=Math.floor((cx-Rr-r-1)*Q);X<=(cx+Rr+r+1)*Q;X++){var u=cc(X)-cx,v=cc(Y)-cy,w=cc(Z)-cz,d=Math.hypot(u,v),q=d-Rr;if(q*q+w*w<=r*r){var k=d?q/d:0;m.fine(X,Y,Z,col,[u*k,v*k,w+.15*r])}}}
function cc(X){return (X+.5)/Q-.5} /* 세밀 칸 → 거친 좌표 */
/* 둥근 덩이: |x|^p + |y|^p + |z|^p <= 1 (p=2 공 · 4 둥근 상자) */
function blob(m,cx,cy,cz,rx,ry,rz,col,f,pw){pw=pw||2;for(var Z=Math.floor((cz-rz-1)*Q);Z<=(cz+rz+1)*Q;Z++)for(var Y=Math.floor((cy-ry-1)*Q);Y<=(cy+ry+1)*Q;Y++)for(var X=Math.floor((cx-rx-1)*Q);X<=(cx+rx+1)*Q;X++){var u=(cc(X)-cx)/rx,v=(cc(Y)-cy)/ry,w=(cc(Z)-cz)/rz;
  if(Math.pow(Math.abs(u),pw)+Math.pow(Math.abs(v),pw)+Math.pow(Math.abs(w),pw)<=1){var nx=Math.sign(u)*Math.pow(Math.abs(u),pw-1)/rx,ny=Math.sign(v)*Math.pow(Math.abs(v),pw-1)/ry,nz=Math.sign(w)*Math.pow(Math.abs(w),pw-1)/rz;m.fine(X,Y,Z,f?f(cc(X),cc(Y),cc(Z),col):col,[nx,ny,nz+.15])}}}
function ell(m,cx,cy,cz,rx,ry,rz,col,col2,f){blob(m,cx,cy,cz,rx,ry,rz,col,f?function(x,y,z,c){return f(R(x),R(y),R(z),c,col2)}:null,2)}
function rbox(m,x0,y0,z0,x1,y1,z1,col,f){blob(m,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,(x1-x0)/2+.5,(y1-y0)/2+.5,(z1-z0)/2+.5,col,f,4)}
var HAT={quarry:'hard',kiln:'hard',factory:'chef',store:'hard',pump:'hard',zI:'hard',diner:'chef',clinic:'nurse',police:'police',fire:'fire',farm:'straw',school:'grad',port:'sailor',turtle:'sailor',train:'sailor',pearl:'beret',sew:'beret',zC:'visor',aqua:'visor'};
var UNI={quarry:'#c98a3c',kiln:'#a65a3a',factory:'#f3f3f3',store:'#c98a3c',pump:'#4f8fdc',zI:'#6d7487',diner:'#ffffff',clinic:'#7fe0c8',police:'#2c3a78',fire:'#e2483f',farm:'#7ed957',school:'#ffd25e',port:'#ffffff',turtle:'#3fae6a',train:'#5c8fe6',pearl:'#ff9fc4',sew:'#b48cff',zC:'#ff7d8f',aqua:'#2fb5a7'};
var HATC={hard:'#ffd23f',chef:'#ffffff',nurse:'#ffffff',police:'#2c3a78',fire:'#e2483f',straw:'#e8c46a',grad:'#2b2b38',sailor:'#ffffff',beret:'#d16dd6',visor:'#ff7d4d'};
function hat(m,type,cx,cy,top){var c=HATC[type];if(!c)return;var D=function(x,y,z,rx,ry,rz,col,pw){blob(m,x,y,z,rx,ry,rz,col,null,pw||2)};
  if(type==='hard'){D(cx,cy,top-.6,4.6,4,.45,c,2.5);D(cx,cy,top+.4,3.4,3.3,1.9,c);D(cx,cy,top+1.6,3,.5,.5,'#fff3b0')}
  else if(type==='chef'){D(cx,cy,top+1.6,2.5,2.5,2.4,c,3);D(cx,cy,top+4.4,3.3,3.3,1.7,c);D(cx-.9,cy-1.2,top+5.2,1.6,1.6,1.1,c);D(cx+.9,cy+1.2,top+5.2,1.6,1.6,1.1,c)}
  else if(type==='nurse'){D(cx,cy,top+.6,2.8,2.8,1.1,c,3);D(cx+2.6,cy,top+1,.25,.9,.3,'#ff3d55',3);D(cx+2.6,cy,top+1,.25,.3,.9,'#ff3d55',3)}
  else if(type==='police'){D(cx+1.6,cy,top-.5,2.6,2.8,.4,'#22304d',2.5);D(cx,cy,top+.4,3,3,1.4,c);D(cx+2.6,cy,top+.9,.4,.6,.6,'#ffd166')}
  else if(type==='fire'){D(cx-.6,cy,top-.6,4.4,4.2,.5,c,2.5);D(cx,cy,top+.6,3.3,3.3,2.1,c);D(cx+3,cy,top+1,.4,.8,.8,'#ffd166')}
  else if(type==='straw'){D(cx,cy,top,5.3,5.3,.45,c,2.5);D(cx,cy,top+1.2,2.5,2.5,1.5,c);D(cx,cy,top+.7,2.6,2.6,.45,'#e2483f',2)}
  else if(type==='grad'){D(cx,cy,top,2.7,2.7,1.1,c,3);D(cx,cy,top+1.3,3.6,3.6,.35,c,6);D(cx+2.6,cy+2.6,top+.4,.4,.4,.9,'#ffd166')}
  else if(type==='sailor'){D(cx,cy,top,3.2,3.2,1.3,c);D(cx,cy,top-.7,3.4,3.4,.4,'#3d7bff',2.5)}
  else if(type==='beret'){ell(m,cx-.5,cy,top,3.2,3.2,1.2,c);m.set(R(cx),R(cy),top+2,c)}
  else if(type==='visor'){ell(m,cx,cy,top,2.6,2.6,1.2,c);for(var x4=R(cx);x4<=R(cx+4);x4++)m.set(x4,R(cy),top-1,c)}}
/* 물고기 주민: 다리 · 몸(옷) · 팔 · 물고기 머리(꼬리 · 등지느러미 · 눈) */
function resident(fc,oc,hatT,fr){var m=F(16,14,24),cy=6.5;
  var la=fr?.8:-.2;blob(m,6.5+la,4.5,1.8,1.15,1.15,2.2,'#22304d',null,2.1);blob(m,6.5-la,8.5,1.8,1.15,1.15,2.2,'#22304d',null,2.1);blob(m,6.5+la+.3,4.5,.2,1.4,1.1,.7,'#3a2f4f',null,2.2);blob(m,6.5-la+.3,8.5,.2,1.4,1.1,.7,'#3a2f4f',null,2.2);
  blob(m,6.6,6.5,6.1,2.1,3.4,2.9,oc,null,2.6);blob(m,6.6,6.5,4.3,2.05,3.2,.6,'#6b3f22',null,2.6);
  var sw=fr?.8:-.8;blob(m,6.5+sw,2.6,6.8,1,.9,2,oc,null,2.2);blob(m,6.5-sw,10.4,6.8,1,.9,2,oc,null,2.2);ell(m,6.5+sw*1.3,2.6,4.7,.9,.9,.9,fc);ell(m,6.5-sw*1.3,10.4,4.7,.9,.9,.9,fc);
  /* 사람 머리 + 물고기 얼굴: 동그랗게 선 머리 · 앞을 보는 큰 눈 · 뾰로통 입술 · 귀 자리 지느러미 · 볼 아가미 · 정수리 작은 지느러미 */
  var dk=hsh(fc,.72),lt=hsh(fc,1.25);ell(m,7.4,cy,13.6,3.8,3.7,4.25,fc);ell(m,8.78,cy,11.76,2.53,2.76,1.73,lt);
  [[4.66],[8.34]].forEach(function(p){var o=p[0]<6;ell(m,10.5,p[0],14.64,1.15,1.32,1.5,'#ffffff');ell(m,11.37,p[0]+(o?.17:-.17),14.4,.52,.63,.75,'#22304d');ell(m,11.6,p[0]+(o?.4:-.06),14.87,.17,.17,.2,'#ffffff')});
  ell(m,11.2,cy,12.1,.86,1.38,.58,'#e86a7a');ell(m,11.31,cy,11.19,.8,1.2,.52,'#d4566a');
  blob(m,6.94,2.36,13.6,1.38,.46,1.61,dk,null,2);blob(m,6.94,10.64,13.6,1.38,.46,1.61,dk,null,2);
  [[3.86],[9.14]].forEach(function(p){for(var k=0;k<2;k++)blob(m,8.78-k*.92,p[0],12.68,.21,.23,1.04,dk,null,2)});
  blob(m,6.48,cy,18,1.84,.4,1.04,dk,null,2);
  if(hatT)hat(m,hatT,7.4,cy,17.05);return m}
/* 땅 손님: 수달 · 펭귄 — 머리 둘레 목깃 + 등에 산소통(헬멧 유리는 화면에서 반투명으로) */
function landling(kind,fr){var m=F(16,14,24),cy=6.5,la=fr?1:0,body=kind==='otter'?'#9b6b45':'#2b2b38',belly=kind==='otter'?'#d9b48a':'#ffffff',foot=kind==='otter'?'#6b4a30':'#ff9f43';
  blob(m,6.8+la,4.5,.8,1.5,1.1,.9,foot,null,2.2);blob(m,6.8-la,8.5,.8,1.5,1.1,.9,foot,null,2.2);ell(m,7,cy,7,3.2,3.2,4.2,body);ell(m,8.3,cy,7,2,2.4,3.4,belly);blob(m,6.5,2.8,7.5,.9,.9,2,body,null,3);blob(m,6.5,10.2,7.5,.9,.9,2,body,null,3);
  ell(m,7.5,cy,13,3.2,3,2.8,body);if(kind==='otter'){ell(m,10,cy,12.5,1.5,1.8,1.3,belly);ell(m,11.4,cy,13,.6,.8,.5,'#22304d');ell(m,7,3.8,15.3,.8,.8,.7,body);ell(m,7,9.2,15.3,.8,.8,.7,body);blob(m,2.6,cy,4,1,.9,1.8,body,null,2)}
  else{ell(m,11.2,cy,12.3,1.4,.9,.5,'#ff9f43');ell(m,9.6,cy,12.6,1.2,2,1,'#ffffff')}
  [[4.9],[8.1]].forEach(function(p){ell(m,10.1,p[0],14,.8,.7,.8,'#ffffff');ell(m,10.7,p[0],14,.4,.4,.45,'#22304d')});
  torus(m,7.5,cy,9.4,3.8,.75,'#c9ced8')
  blob(m,3.4,5.4,7.6,1.1,1.1,2.8,'#e8ecf2',function(x,y,z,c){return z>9.6?'#8b90a0':(z>6.6&&z<7.6?'#ff7d4d':c)},2.6);blob(m,3.4,7.8,7.6,1.1,1.1,2.8,'#e8ecf2',function(x,y,z,c){return z>9.6?'#8b90a0':(z>6.6&&z<7.6?'#ff7d4d':c)},2.6);m.set(4,6,11,'#8b90a0');m.set(4,7,11,'#8b90a0');return m}
/* 게 일꾼: 주황 몸 + 연두 조끼 + 노란 안전모 + 눈 자루 + 집게 + 다리 */
function crab(fr,m,cx,cy){m=m||F(16,16,14);cx=cx||8;cy=cy||8;ell(m,cx,cy,4,5,4,2.6,'#ff7a4d',null,function(x,y,z,c){return (y>=cy-1&&y<=cy+1&&z<=4)?'#c9ee3f':c});
  for(var s=-1;s<=1;s+=2)for(var l=0;l<3;l++){var lx=cx-2+l*2,k=((l+(s>0?1:0)+fr)%2);m.set(lx,cy+s*5,2,'#e8603a');m.set(lx,cy+s*6,1-k,'#e8603a');m.set(lx,cy+s*6,k?1:0,'#e8603a')}
  [[cx+4,cy-3],[cx+4,cy+3]].forEach(function(p,i){m.box(p[0],p[1],3,p[0]+1,p[1],4,'#ff7a4d');ell(m,p[0]+3,p[1],4+(fr&&i?1:0),1.6,1.2,1.3,'#ff7a4d');m.set(p[0]+4,p[1],5+(fr&&i?1:0),'#ffe0cf')});
  [cy-1,cy+1].forEach(function(y){m.set(cx+3,y,7,'#ff7a4d');m.set(cx+3,y,8,'#ffffff');m.set(cx+4,y,8,'#22304d')});
  ell(m,cx,cy,7,3,3,1.6,'#ffd23f');for(var x=cx;x<=cx+4;x++)m.set(x,cy,6,'#ffd23f');m.set(cx-1,cy,9,'#ffffff');return m}
/* 탈것: 버스 · 트램 · 거북 · 수레 (앞 = +x) */
function bus(tram){var L=tram?30:22,m=F(L+4,14,20),c1=tram?'#f5cf5a':'#4fc3c9',c2=tram?'#3fae9e':'#ffd7e0';
  rbox(m,2,2,3,L+1,11,11,c1);rbox(m,3,3,11.5,L,10,13,c2);for(var x=5;x<=L-2;x+=4){m.box(x,2,7,x+2,2,9,'#9fd8ff');m.box(x,11,7,x+2,11,9,'#9fd8ff')}m.box(L+1,4,6,L+1,9,9,'#9fd8ff');m.set(L+1,3,4,'#fff3b0');m.set(L+1,10,4,'#fff3b0');
  [[6,1.2],[6,11.8],[L-2,1.2],[L-2,11.8]].forEach(function(p){blob(m,p[0],p[1],1.4,1.5,.6,1.5,'#2b2b38',null,2)});if(tram){for(var z=14;z<=17;z++)m.set(R(L/2)+2,7,z,'#2b2b38');m.box(R(L/2)-1,6,18,R(L/2)+5,8,18,'#2b2b38')}return m}
/* 1.1.38(늑구 '거북이가 짐을 지고 다니는데 좀 더 택배기사님 같으면'): 파란 택배 모자(챙) · 목에 파란 스카프 · 등에 테이프 붙은 상자 두 개 + 파란 멜빵 끈 · 상자에 흰 송장. 돌아오는 길(e)은 빈 등에 끈만 */
var CUR='#2f6fd6',CUR2='#1f4f9e',BOX='#d6a565',BOX2='#b9874a',TAPE='#f3e2a6';
function turtleV(fr,e){var m=F(26,18,18);ell(m,12,9,5,8.5,6.5,4.6,'#4f9e5a',null,function(x,y,z,c){return ((x+y+z)%5===0)?'#3e8f50':c});ell(m,22,9,4,3,2.4,2.2,'#8fd18a');m.set(24,7,5,'#22304d');m.set(24,11,5,'#22304d');
  var f2=fr?1:-1;[[15,2],[15,15],[7,3],[7,14]].forEach(function(p,i){m.box(p[0]+(i%2?f2:-f2),p[1],1,p[0]+2+(i%2?f2:-f2),p[1]+1,2,'#8fd18a')});
  /* 목 스카프 */ ell(m,18.6,9,4.4,1.1,3,2.3,CUR);m.set(18,12,3,CUR2);m.set(17,12,2,CUR2);
  /* 택배 모자: 둥근 정수리 + 앞챙 + 노란 표 */ ell(m,21.2,9,6.6,2,2.2,1.1,CUR);m.box(23,8,6,24,10,6,CUR2);m.set(22,9,7,'#ffd23f');
  if(e){/* 빈 등: 멜빵 끈만 */m.box(11,3,9,12,15,9,CUR2);return m}
  /* 큰 상자 + 테이프 + 송장 */ m.box(7,5,9,15,13,12,BOX);m.box(7,5,12,15,13,12,BOX2);m.box(11,5,12,11,13,12,TAPE);m.box(7,9,12,15,9,12,TAPE);m.box(8,5,10,10,5,11,'#ffffff');m.set(9,5,10,'#22304d');
  /* 작은 상자(조금 비껴 얹힘) */ m.box(8,7,13,13,11,15,BOX);m.box(8,7,15,13,11,15,BOX2);m.box(10,7,15,10,11,15,TAPE);m.box(8,11,14,9,11,14,'#ffffff');
  /* 멜빵 끈: 상자를 감아 등껍데기 옆으로 */ m.box(14,4,8,14,4,12,CUR2);m.box(14,14,8,14,14,12,CUR2);m.box(14,4,13,14,14,13,CUR2);return m}
/* 1.1.38(늑구 '수레가 혼자 돌아다님'): 게 일꾼이 앞에서 손잡이를 끌고 감(앞 = +x). 수레는 뒤 · 끌채 두 줄 */
function cartV(fr){var m=F(38,16,16);var o=1;rbox(m,4,2+o,3,18,11+o,7,'#c07f45');m.box(5,3+o,7,17,10+o,7,'#8d5a2c');for(var x=5;x<=17;x+=3)m.box(x,3+o,8,x+1,10+o,10,x%2?'#74c95a':'#9a86b8');
  [[7,1],[7,12],[15,1],[15,12]].forEach(function(p){for(var a=0;a<10;a++){var an=a/10*Math.PI*2+(fr?.3:0);m.set(R(p[0]+Math.cos(an)*2),p[1]+o,R(2+Math.sin(an)*2),'#5b3a1f')}m.set(p[0],p[1]+o,2,'#ffd166')});
  /* 끌채 두 개 + 가로대(게가 집게로 잡음) */ m.box(18,4,5,25,4,5,'#8d5a2c');m.box(18,12,5,25,12,5,'#8d5a2c');m.box(25,4,5,25,12,5,'#6e4321');
  crab(fr,m,29,8);return m}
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
/* 입구에서 변신: 헤엄 · 두리번(물고기 그대로) → 펑 연기 뒤(.45~) 블록 주민이 작게 시작해 쑥 커짐 */
var _da=drawArrive;drawArrive=function(f,t){if(!VX_ON||f.st==='swim'||(f.g||0)<.45)return _da.apply(this,arguments);var p=sc(f.fx,f.fy),z=cam.z,k=Math.min(1,(f.g-.45)/.4),s=.35+.65*(1-Math.pow(1-k,3))+Math.sin(k*Math.PI)*.12;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,250,200,'+(.25*Math.sin(Math.min(1,f.g)*Math.PI))+')';ctx.beginPath();ctx.ellipse(p.x,p.y-20*z,46*z,30*z,0,0,7);ctx.fill();ctx.restore();
  var key='r'+f.c+f.o+'0',m=fig(key,function(){return resident(f.c,f.o,'',0)}),h=f.home,ex=h&&h.x!=null?Math.atan2(h.y+.5-f.fy,h.x+.5-f.fx):0;
  ctx.save();ctx.fillStyle='rgba(15,60,80,.18)';ctx.beginPath();ctx.ellipse(p.x,p.y+1,9*z*s,3.5*z*s,0,0,7);ctx.fill();ctx.translate(p.x,p.y);ctx.scale(s,s);ctx.translate(-p.x,-p.y);vxDrawFig(m,'fig|'+key,p.x,p.y,ex);ctx.restore();
  if(f.g<.55){var a=(.55-f.g)/.1;ctx.save();ctx.fillStyle='rgba(255,255,255,'+(.8*a)+')';[[0,-28,26],[-18,-18,18],[18,-18,18]].forEach(function(c){ctx.beginPath();ctx.arc(p.x+c[0]*z*1.3,p.y+c[1]*z,c[2]*z*1.3,0,7);ctx.fill()});ctx.restore()}};
/* 게 일꾼 */
var _cr=crabAt;crabAt=function(x,y,t,ph){if(!VX_ON)return _cr.apply(this,arguments);var fr=Math.sin(t*.02+ph)>0?1:0,m=fig('crab'+fr,function(){return crab(fr)});
  ctx.save();ctx.fillStyle='rgba(15,60,80,.2)';ctx.beginPath();ctx.ellipse(x,y+3*cam.z,15*cam.z,4*cam.z,0,0,7);ctx.fill();ctx.restore();vxDrawFig(m,'fig|crab'+fr,x,y+4*cam.z-Math.abs(Math.sin(t*.012+ph))*2*cam.z,Math.PI/2)};
/* 탈것 */
var VMOD={bus:function(){return bus(false)},tram:function(){return bus(true)},turtle:function(fr,e){return turtleV(fr,e)},cart:function(fr){return cartV(fr)}};
var _dv=drawVeh;drawVeh=function(v,t){if(!VX_ON||!VMOD[v.k])return _dv.apply(this,arguments);var q=vehPos(v),p=sc(q.i,q.j),z=cam.z;if(z<.35)return;var al=Math.min(1,q.u*2,(q.n-q.u)*2),fr=(v.k==='turtle'||v.k==='cart')&&Math.sin((v.wk||0)*1.6+v.ph)>0?1:0,
    bob=v.jam?0:v.k==='cart'?Math.abs(Math.sin((v.wk||0)*1.6+v.ph))*.5:Math.sin((v.wk||0)+v.ph)*.8,ex=Math.atan2(q.dy,q.dx),e=v.k==='turtle'&&v.e?1:0,key=v.k+fr+(e?'e':''),m=fig(key,function(){return VMOD[v.k](fr,e)});
  ctx.save();ctx.globalAlpha=Math.max(0,al);ctx.fillStyle='rgba(15,60,80,.22)';ctx.beginPath();ctx.ellipse(p.x,p.y+2,22*z,6*z,0,0,7);ctx.fill();vxDrawFig(m,'fig|'+key,p.x,p.y-bob*z,ex);ctx.restore()};
/* 땅 손님: 새 주민 중 몇은 수달 · 펭귄 관광객(🏛 Lv.3부터, 놀이공원 · 등대 · 수족관마다 더 자주) */
var _nw=newWalker;newWalker=function(){var n=WALK.length,r=_nw.apply(this,arguments);try{if(WALK.length>n&&hallLv()>=3){var pr=.05+.05*((lvOf('fair')?1:0)+(lvOf('light')?1:0)+(lvOf('aqua')?1:0));if(Math.random()<pr){var f=WALK[WALK.length-1];f.land=Math.random()<.5?'otter':'penguin';f.job=null}}}catch(e){}return r};
var LNAME={otter:'🦦 수달 관광객',penguin:'🐧 펭귄 관광객'};
var _pn=pName;pName=function(f){if(f&&f.land)return LNAME[f.land];return _pn.apply(this,arguments)};
window.__figs={visDbg:function(){var r={};for(var k in VISM)r[k]=!!VISM[k];var v=VIS;return {m:r,src:v&&v.f.src,ok:v&&VIS_IMG[v.f.id]&&VIS_IMG[v.f.id].ok,err:window.__visErr||null}},vis:function(){VIS=null;VIS_NEXT=0;visStart(NOW());return !!VIS},gz:function(z){cam.z=z;camAt(G.gate.x,G.gate.y,-20);return cam.z},job:function(k){var b=bOf(k);if(!b)return 0;var n=NOW();b.job={L:(b.lv||0)+1,start:n-20000,end:n+40000};return 1},arrive:function(){var h=bOf('hall');if(!G.gate)return 0;var f={st:'grow',fx:G.gate.x,fy:G.gate.y,dir:1,home:h,c:FISHC[1],o:OUTF[0],sp:0,ph:0,side:0,p:null,i:0,t:0,g:.3};WALK.push(f);window.__af=f;return 1},gateLook:function(){cam.z=2.2;camAt(G.gate.x,G.gate.y,-20);return window.__af&&window.__af.g},look:function(z,kind){var L=WALK.filter(function(w){return !w.st&&(!kind||w.land===kind)});var f=L[Math.floor(L.length/2)];if(!f)return null;cam.z=z;var q=walkerPos(f);camAt(q.i,q.j,0);return WALK.filter(function(w){return w.land}).length},land:function(kind){var L=WALK.filter(function(w){return !w.st}),n=0;for(var i=0;i<L.length;i+=4){L[i].land=i%8?'penguin':'otter';L[i].job=null;n++}return n},n:function(){return Object.keys(VXC).filter(function(k){return k.indexOf('fig|')===0}).length},sheet:function(){var L=[['r',resident('#ff9f43','#4f8fdc','hard',0)],['r',resident('#4fb3ff','#ffffff','chef',1)],['r',resident('#ff6b8b','#7fe0c8','nurse',0)],['r',resident('#ffd54a','#e2483f','fire',0)],['r',resident('#7ed957','#2c3a78','police',1)],['r',resident('#b48cff','#7ed957','straw',0)],
  ['l',landling('otter',0)],['l',landling('penguin',1)],['c',crab(0)],['v',bus(false)],['v',bus(true)],['v',turtleV(0)],['v',cartV(0)]];var cs=L.map(function(q){var m=q[1];m.noHD=1;m.done();return vxBake(m,4,3)});var W=cs.reduce(function(a,c){return a+c.width+10},0),H=Math.max.apply(null,cs.map(function(c){return c.height})),o=document.createElement('canvas');o.width=W;o.height=H;var g=o.getContext('2d');g.fillStyle='#dbe8d5';g.fillRect(0,0,W,H);var x=0;cs.forEach(function(c){g.drawImage(c,x,H-c.height);x+=c.width+10});return o.toDataURL()}};

/* ===== 1.1.35 바다 것들도 블록으로 (늑구 '결에 안 맞는 부분 전부') =====
   물고기(기다리는 · 헤엄쳐 오는 · 떼) · 해파리 · 가오리 · 입구 문 · 놀러 온 내 물고기(그림을 블록으로 쌓음) · 바닥 진주 · 조개 · 불가사리 */
var VU=function(){return VX_T/20*VX_DZ*VX_K*2/1.155};/* 거친 칸 1개 높이 → 화면 px(z=1) */
function scrEx(dir){var R=rbUp(),dx=R.jy,dy=-R.iy;if((dx*R.ix+dy*R.jx)*(dir||1)<0){dx=-dx;dy=-dy}return Math.atan2(dy,dx)}
function figAt(m,key,x,y,ex,k,al){if(!m)return;ctx.save();if(al!=null)ctx.globalAlpha*=al;if(k!==1){ctx.translate(x,y);ctx.scale(k,k);ctx.translate(-x,-y)}vxDrawFig(m,'fig|'+key,x,y,ex);ctx.restore()}
function dome(m,cx,cy,cz,rx,ry,rz,col,col2){for(var Z=Math.floor(cz*Q);Z<=(cz+rz+1)*Q;Z++)for(var Y=Math.floor((cy-ry-1)*Q);Y<=(cy+ry+1)*Q;Y++)for(var X=Math.floor((cx-rx-1)*Q);X<=(cx+rx+1)*Q;X++){var u=(cc(X)-cx)/rx,v=(cc(Y)-cy)/ry,w=(cc(Z)-cz)/rz;if(w>=0&&u*u+v*v+w*w<=1){var rim=u*u+v*v>.72&&w<.25;m.fine(X,Y,Z,rim&&col2?col2:col,[u/rx,v/ry,w/rz+.1])}}}
function vfish(col,fr){var m=F(11,6,7),dk=hsh(col,.75),lt=hsh(col,1.35),wg=fr?.45:-.45;
  ell(m,5.4,3,3.3,3,1.6,2.1,col);ell(m,5.8,3,2.5,2.3,1.35,1.2,lt);blob(m,1.6,3+wg,3.3,.9,.35,1.9,dk,null,2);blob(m,5,3,5.4,1.4,.3,.8,dk,null,2);
  blob(m,6,1.4,2.7,.7,.3,.45,dk,null,2);blob(m,6,4.6,2.7,.7,.3,.45,dk,null,2);
  [[1.75],[4.25]].forEach(function(p){var o=p[0]<3;ell(m,7.5,p[0],3.9,.75,.5,.75,'#ffffff');ell(m,7.85,p[0]+(o?-.35:.35),3.9,.35,.3,.42,'#22304d')});ell(m,8.4,3,3,.45,.6,.35,'#e86a7a');return m}
function vjelly(col,fr){var m=F(8,8,10),lt=hsh(col,1.4);dome(m,4,4,5.2,3,3,2.6,lt,col);
  for(var k=0;k<6;k++){var a=k/6*Math.PI*2,x0=4+Math.cos(a)*1.7,y0=4+Math.sin(a)*1.7;for(var z=5;z>=.4;z-=.35){var w=Math.sin(z*1.3+k+(fr?1.5:0))*.45;blob(m,x0+w,y0+w*.6,z,.22,.22,.25,col,null,2)}}return m}
function vmanta(fr){var m=F(17,24,6),top='#3b5f86',bel='#d9ecf7';
  for(var Z=0;Z<=6*Q;Z++)for(var Y=0;Y<24*Q;Y++)for(var X=0;X<17*Q;X++){var x=cc(X),y=cc(Y)-11.5,z=cc(Z);if(x<4||x>16.5)continue;var u=(x-4)/12.5,wsp=11*Math.pow(Math.sin(Math.PI*Math.min(1,u*1.15)),.75)*(u>.85?Math.max(0,1-(u-.85)*3):1);if(wsp<=.3||Math.abs(y)>wsp)continue;
    var e=Math.abs(y)/wsp,th=1.1*(1-e*.75)+.25,zc=2.6+(fr?1:-1)*e*e*1.9;if(Math.abs(z-zc)>th)continue;m.fine(X,Y,Z,z<zc-th*.3?bel:(e<.15&&u>.7?'#4a73a0':top),[0,y*.05,z>=zc?1:-1])}
  for(var x=0;x<4.5;x+=.3)blob(m,x,11.5,2.6+Math.sin(x)*.2,.25,.2,.2,top,null,2);blob(m,16.4,9.8,2.8,.9,.35,.45,top,null,2);blob(m,16.4,13.2,2.8,.9,.35,.45,top,null,2);
  ell(m,15.2,9.2,3.2,.35,.35,.35,'#22304d');ell(m,15.2,13.8,3.2,.35,.35,.35,'#22304d');return m}
function cyl(m,cx,cy,z0,z1,r,colf){for(var Z=Math.floor(z0*Q);Z<=z1*Q;Z++)for(var Y=Math.floor((cy-r-1)*Q);Y<=(cy+r+1)*Q;Y++)for(var X=Math.floor((cx-r-1)*Q);X<=(cx+r+1)*Q;X++){var u=cc(X)-cx,v=cc(Y)-cy;if(u*u+v*v<=r*r)m.fine(X,Y,Z,colf(cc(Z)),[u,v,.1])}}
function vgate(){var m=F(8,34,48),pk='#ff8fa3',pd='#e86f86',cr='#fffdf7',ye='#ffd54a';
  [4.5,29.5].forEach(function(y){blob(m,4,y,1.2,3,3,1.2,'#f6d9b8',null,3);cyl(m,4,y,1.5,30.5,2,function(z){return (z%7)<.8?pd:pk});ell(m,4,y,32.3,2.6,2.6,2.6,cr);
    for(var k=0;k<5;k++){var a=k/5*Math.PI*2;blob(m,4+Math.cos(a)*2.3,y+Math.sin(a)*2.3,1.6+(k%2),.5,.5,1.4+(k%3)*.6,k%2?'#5fb85a':'#3e9a4f',null,2)}});
  for(var t=0;t<=1.0001;t+=.025){var y=4.5+25*t,z=29+Math.sin(Math.PI*t)*14+(1-Math.abs(2*t-1))*0;ell(m,4,y,z,1.5,1.5,1.5,ye)}
  rbox(m,3,7,35.5,5,27,42.5,cr);blob(m,4,17,34.9,1.2,10.6,.35,'#e2d5bf',null,4);return m}
function vdeco(k){var m=F(4,4,2);if(k==='pearl'){ell(m,2,2,.9,.9,.9,.85,'#f3eee6');ell(m,1.8,1.8,1.2,.3,.3,.25,'#ffffff')}
  else if(k==='star'){for(var a=0;a<5;a++){var an=a/5*Math.PI*2;for(var r=0;r<1.8;r+=.25)blob(m,2+Math.cos(an)*r,2+Math.sin(an)*r,.35,.5-r*.18,.5-r*.18,.3,'#f29b7e',null,2)}ell(m,2,2,.5,.5,.5,.25,'#e5826a')}
  else{for(var a2=-3;a2<=3;a2++){var an2=a2*.32;for(var r2=0;r2<1.9;r2+=.25)blob(m,2+Math.cos(an2)*r2-.6,2+Math.sin(an2)*r2,.3+.15*(a2%2?0:1),.28,.28,.3,a2%2?'#f6cdb8':'#fbe3d6',null,2)}}return m}
/* 놀러 온 내 물고기: 그림 한 장을 블록으로 쌓기 — 몸 가운데는 두껍게, 가장자리는 얇게 */
var VISM={};function visModel(id,im){if(id in VISM)return VISM[id];if(!im||!im.naturalWidth)return null;var m=null;try{
  var LW=14,iw=im.naturalWidth,ih=im.naturalHeight,GW=LW*Q,GH=Math.max(4,Math.round(GW*ih/iw)),c=document.createElement('canvas');c.width=GW;c.height=GH;var g=c.getContext('2d');g.drawImage(im,0,0,GW,GH);var d=g.getImageData(0,0,GW,GH).data;
  var Hc=Math.ceil(GH/Q)+1,Dc=Math.ceil(LW*.42)+1;m=F(LW+1,Dc,Hc);var cy=Dc*Q/2,col=function(o){var r=d[o],gg=d[o+1],b=d[o+2];return '#'+((1<<24)|(r<<16)|(gg<<8)|b).toString(16).slice(1)};
  for(var X=0;X<GW;X++){var t0=-1,t1=-1;for(var Y=0;Y<GH;Y++)if(d[(Y*GW+X)*4+3]>110){if(t0<0)t0=Y;t1=Y}if(t0<0)continue;var mid=(t0+t1)/2,hh=(t1-t0)/2+.5,maxD=Math.min(hh*.55,LW*Q*.2);
    for(var Y2=t0;Y2<=t1;Y2++){var o=(Y2*GW+X)*4;if(d[o+3]<=110)continue;var e=(Y2-mid)/hh,th=Math.max(.6,maxD*Math.sqrt(Math.max(0,1-e*e))),cl=col(o),Zf=GH-1-Y2;
      for(var k=-Math.round(th);k<=Math.round(th);k++){m.fine(X,Math.round(cy+k),Zf,cl,[0,k/(th||1),-e*.6+.2])}}}
  m.noHD=1;m.res=20*Q;m.done();m.vh=Hc}catch(e){window.__visErr=String(e);m=null}VISM[id]=m;return m}
/* ===== 1.1.42 그림체 맞추기 (늑구 '마을 일할 때 아직도 옛날 코드 그림체 있나 보고 그림체 디벨롭') =====
   블록 마을인데 남아 있던 평면 그림 · 이모지를 블록 모형으로:
   ① 공사 비계: 가는 나무 선(2D) → 블록 기둥 · 발판 · 버팀목 · 묶은 끈. 건물 앞/뒤 반쪽을 화면 돌린 각도에 맞춰 나눠 그림(앞쪽은 건물 위에)
   ② 산타 썰매: 🛷 · 🎅 · 🐟🐟 이모지 → 블록 썰매(빨간 몸 · 금 썰매날 · 선물 자루) + 산타 + 블록 물고기 두 마리가 고삐로 끎
   ③ 보물 방울: 방울 속 🎁 이모지 → 천천히 도는 블록 선물 상자(빨강 · 금 리본 · 나비 매듭) */
function vsled(fr){var m=F(19,10,18),RD='#d8343c',RDd='#a8262e',G1='#ffd166',W1='#ffffff',SK='#ffd9b8';
  for(var x=1;x<=15;x++){m.set(x,2,0,G1);m.set(x,7,0,G1)}[2,7].forEach(function(y){m.set(16,y,1,G1);m.set(17,y,2,G1);m.set(17,y,3,G1);m.set(16,y,4,G1);[4,11].forEach(function(x){m.set(x,y,1,G1);m.set(x,y,2,G1)})});
  rbox(m,2,1,3,14,8,6,RD);for(var y=2;y<=7;y++)for(x=3;x<=13;x++)m.set(x,y,6,RDd);
  for(x=2;x<=14;x++){m.set(x,1,7,W1);m.set(x,8,7,W1)}for(y=1;y<=8;y++){m.set(2,y,7,W1);m.set(14,y,7,W1);m.set(15,y,8,RD);m.set(15,y,9,W1)}
  ell(m,4.5,4.5,9.5,3,3,3.2,'#a0703f');m.set(4,4,13,G1);ell(m,4.5,4.5,13.6,1.2,1.2,.8,'#8a5a30');
  ell(m,9.5,4.5,9.5,2.8,2.8,3,RD);for(y=2;y<=7;y++)for(x=7;x<=12;x++)if(m.get(x,y,9))m.set(x,y,9,'#2b2b38');m.set(12,4,9,G1);m.set(12,5,9,G1);
  ell(m,10.6,4.5,13.2,2,2,1.9,SK);ell(m,12,4.5,12,1.2,2,1.8,W1);m.set(12,3,14,'#22304d');m.set(12,6,14,'#22304d');m.set(13,4,13,'#ff8f8f');
  ell(m,10.3,4.5,14.8,2.3,2.3,.7,W1);ell(m,10,4.5,15.8,1.8,1.8,1,RD);ell(m,9.3,4.5,16.8,1.2,1.2,.9,RD);m.set(8,4,17,RD);m.set(7,4,(fr?17:16),W1);m.set(7,5,(fr?17:16),W1);
  m.set(12,1,9,RD);m.set(12,8,9,RD);m.set(13,1,10,W1);m.set(13,8,10,W1);return m}
function vgift(){var m=F(9,9,9),RB='#e2483f',GD='#ffd166';rbox(m,1,1,0,7,7,5,RB);for(var z=0;z<=6;z++)for(var a=0;a<=8;a++){if(m.get(a,4,z))m.set(a,4,z,GD);if(m.get(4,a,z))m.set(4,a,z,GD)}
  for(var y=1;y<=7;y++)for(var x=1;x<=7;x++)if(m.get(x,y,5)&&x!==4&&y!==4)m.set(x,y,5,'#ff6b5e');ell(m,2.8,4,6.6,1.4,1,1.1,GD);ell(m,5.2,4,6.6,1.4,1,1.1,GD);m.set(4,4,6,'#e8ad3a');return m}
/* 공사 비계 모형: 한 칸 20블록 · 기둥 8개(모서리 + 변 가운데) 중 mask 에 든 것만, 이웃 기둥 둘 다 들었으면 발판 · 버팀목 */
function scafPoles(W){var a=1,b=(W-2)>>1,c=W-3;return [[a,a],[b,a],[c,a],[c,b],[c,c],[b,c],[a,c],[a,b]]}
function vscaf(s,H,mask){var W=20*s+6,m=new VModel(W,W,H),P=scafPoles(W),PO='#c98a4a',PL='#e3a764',PL2='#d39050',BR='#b8763c',RP='#f1e0b0';m.res=20;
  P.forEach(function(q,i){if(!(mask>>i&1))return;for(var z=0;z<H;z++)for(var a=0;a<2;a++)for(var b=0;b<2;b++)m.set(q[0]+a,q[1]+b,z,PO)});
  function line(x0,y0,z0,x1,y1,z1,col,th){var n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0))*2+1;for(var k=0;k<=n;k++){var u=k/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u,zz=z0+(z1-z0)*u;for(var t=0;t<th;t++)m.set(x,y,zz+t,col)}}
  /* 발판은 기둥 바깥 줄(바깥 1칸 + 기둥 바깥면) 두 줄 */
  function out(v,lo){return lo?[v-1,v]:[v+1,v+2]}
  for(var i=0;i<8;i++){var j=(i+1)%8;if(!(mask>>i&1)||!(mask>>j&1))continue;var A=P[i],B=P[j],k=0,horiz=A[1]===B[1],lo=horiz?A[1]===1:A[0]===1,rows=out(horiz?A[1]:A[0],lo),x0=Math.min(A[0],B[0]),x1=Math.max(A[0],B[0])+1,y0=Math.min(A[1],B[1]),y1=Math.max(A[1],B[1])+1;
    for(var lv=8;lv<H-1;lv+=14){var col=(k++%2)?PL2:PL;rows.forEach(function(r,ri){if(horiz)line(x0,r,lv,x1,r,lv,ri?col:PL2,2);else line(r,y0,lv,r,y1,lv,ri?col:PL2,2)});
      if((i+k)%2===0&&lv+14<H){var r0=rows[0];if(horiz)line(A[0]+.5,r0,lv+2,B[0]+.5,r0,lv+13,BR,1);else line(r0,A[1]+.5,lv+2,r0,B[1]+.5,lv+13,BR,1)}
      [A,B].forEach(function(q){if(horiz)m.set(q[0]+(q[0]<W/2?-1:2),rows[0],lv+2,RP);else m.set(rows[0],q[1]+(q[1]<W/2?-1:2),lv+2,RP)})}}
  return m}
var _scV=scaffold;scaffold=function(c,s,topY,front,alpha,drop){if(!VX_ON)return _scV.apply(this,arguments);try{var z=cam.z,hT=(c.y-topY)/z;if(hT<4)return;var u=VU(),H=Math.min(240,Math.ceil(hT/u/12)*12+4),W=20*s+6,P=scafPoles(W),o=sc(0,0),mask=0;
    P.forEach(function(q,i){var p=sc((q[0]+1-W/2)/20,(q[1]+1-W/2)/20),dy=p.y-o.y;if(front?dy>=-1:dy<=1)mask|=1<<i});if(!mask)return;
    var key='scaf'+s+'|'+H+'|'+mask,m=vxFig('fig|'+key,function(){return vscaf(s,H,mask)});if(!m)return;
    ctx.save();ctx.globalAlpha*=alpha==null?1:alpha;ctx.beginPath();ctx.rect(0,topY,VW,VH);ctx.clip();vxDrawFig(m,'fig|'+key,c.x,c.y+(drop||0)*.25*z,0);ctx.restore()}catch(e){return _scV.apply(this,arguments)}};
window.VXS={on:function(){return VX_ON},
  fish:function(x,y,col,dir,k,al,t,ph){var fr=Math.sin((t||0)*.012+(ph||0))>0?1:0,key='vf'+col+fr,m=fig(key,function(){return vfish(col,fr)});figAt(m,key,x,y+3.3*VU()*cam.z*k,scrEx(dir),k,al)},
  fishS:function(x,y,col,dir,k,al,t,ph){var fr=Math.sin((t||0)*.012+(ph||0))>0?1:0,key='vf'+col+fr,m=fig(key,function(){return vfish(col,fr)});if(!m)return;var zb=vxZB(1),sp=vxSprite(m,'fig|'+key,zb,scrEx(dir));if(!sp)return;var f=k*DPR/(sp.zb*sp.sc);ctx.save();if(al!=null)ctx.globalAlpha*=al;ctx.drawImage(sp,x-sp.ox*f/DPR,y+3.3*VU()*k-sp.oy*f/DPR,sp.width*f/DPR,sp.height*f/DPR);ctx.restore()},
  jelly:function(x,y,col,k,al,t,ph){var fr=Math.sin((t||0)*.003+(ph||0))>0?1:0,key='vj'+col+fr,m=fig(key,function(){return vjelly(col,fr)});if(!m)return;var zb=vxZB(1),sp=vxSprite(m,'fig|'+key,zb,-(cam.r||0)+.6);if(!sp)return;var f=k*DPR/(sp.zb*sp.sc);ctx.save();ctx.globalAlpha*=al;ctx.drawImage(sp,x-sp.ox*f/DPR,y+5*VU()*k-sp.oy*f/DPR,sp.width*f/DPR,sp.height*f/DPR);ctx.restore()},
  manta:function(x,y,dir,k,al,t){var fr=Math.sin(t*.003)>0?1:0,key='vm'+fr,m=fig(key,function(){return vmanta(fr)});if(!m)return;var zb=vxZB(1),sp=vxSprite(m,'fig|'+key,zb,scrEx(dir)+(dir>0?-.35:.35));if(!sp)return;var f=k*DPR/(sp.zb*sp.sc);ctx.save();ctx.globalAlpha*=al;ctx.drawImage(sp,x-sp.ox*f/DPR,y+2.6*VU()*k-sp.oy*f/DPR,sp.width*f/DPR,sp.height*f/DPR);ctx.restore()},
  gate:function(p,z){var m=fig('gate',vgate);if(!m)return false;vxDrawFig(m,'fig|gate',p.x,p.y,0);return 39*VU()*z},
  deco:function(k,x,y,rot){var m=fig('dc'+k,function(){return vdeco(k)});figAt(m,'dc'+k,x,y,rot,1)},
  sled:function(x,y,dir,k,t){var fr=Math.sin(t*.008)>0?1:0,m=fig('sled'+fr,function(){return vsled(fr)});if(!m)return false;var ex=scrEx(dir),zb=vxZB(1),sp=vxSprite(m,'fig|sled'+fr,zb,ex);if(!sp)return true;
    [[58,-12,'#ff9f43',.9],[92,-20,'#8fe3ff',.95]].forEach(function(q,i){var fx=x+dir*q[0]*k,fy=y+q[1]*k+Math.sin(t*.006+i*1.7)*3*k;ctx.save();ctx.strokeStyle='rgba(255,209,102,.9)';ctx.lineWidth=1.6*k;ctx.beginPath();ctx.moveTo(x+dir*22*k,y-8*k);ctx.quadraticCurveTo(x+dir*(q[0]-14)*k,fy+6*k,fx-dir*8*k,fy);ctx.stroke();ctx.restore();VXS.fishS(fx,fy-6*k,q[2],dir,q[3]*k,1,t,i*2)});
    var f=k*DPR/(sp.zb*sp.sc);ctx.drawImage(sp,x-sp.ox*f/DPR,y+6*VU()*k-sp.oy*f/DPR,sp.width*f/DPR,sp.height*f/DPR);return true},
  gift:function(x,y,k,t){var m=fig('gift',vgift);if(!m)return false;var zb=vxZB(1),sp=vxSprite(m,'fig|gift',zb,-(cam.r||0)+t*.0011);if(!sp)return true;var f=k*DPR/(sp.zb*sp.sc);ctx.drawImage(sp,x-sp.ox*f/DPR,y+4.5*VU()*k-sp.oy*f/DPR,sp.width*f/DPR,sp.height*f/DPR);return true},
  vis:function(id,im,x,y,dir,w){var m=visModel(id,im);if(!m)return false;var z=cam.z,k=w/(14*3.4*z);figAt(m,'vis'+id,x,y+m.vh*.5*VU()*z*k,scrEx(dir),k);return true}};

var _dgV=drawGate;drawGate=function(t){if(!VX_ON||!window.VXS)return _dgV.apply(this,arguments);var g=G.gate,p=sc(g.x,g.y),z=cam.z;if(p.x<-150||p.x>VW+150||p.y<-200||p.y>VH+100)return;var h=VXS.gate(p,z);if(h===false)return _dgV.apply(this,arguments);
  ctx.save();ctx.font='400 '+(13*z)+'px "Black Han Sans","Jua",sans-serif';ctx.textAlign='center';ctx.fillStyle='#22304d';var nm=(G.name&&String(G.name).trim())||'아가미시티',tw=ctx.measureText(nm).width;if(tw>60*z)ctx.font='400 '+Math.max(8,Math.floor(13*z*60*z/tw))+'px "Black Han Sans","Jua",sans-serif';var R=rbUp(),ux=R.jx,uy=R.jy,L=Math.hypot(ux,uy)||1;ux/=L;uy/=L;if(ux<0){ux=-ux;uy=-uy}ctx.translate(p.x,p.y-h);ctx.transform(ux,uy,0,1,0,0);ctx.textBaseline='middle';ctx.fillText(nm,0,0);ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,250,200,'+(.08+.05*Math.sin(t*.003))+')';ctx.beginPath();ctx.ellipse(p.x,p.y-50*z,36*z,52*z,0,0,7);ctx.fill();ctx.restore()};
var _pfV=plainFish;plainFish=function(x,y,f,al,t){if(!VX_ON||!window.VXS)return _pfV.apply(this,arguments);var z=cam.z;ctx.save();ctx.globalAlpha=al;ctx.fillStyle='rgba(15,60,80,.14)';ctx.beginPath();ctx.ellipse(x,y+20*z,8*z,2.3*z,0,0,7);ctx.fill();ctx.restore();
  VXS.fish(x,y+Math.sin(t*.0024+(f.ph||0))*2.5*z,f.c,f.dir||1,1,al,t,f.ph)};
})();
