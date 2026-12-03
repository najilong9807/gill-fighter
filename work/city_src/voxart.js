/* ===== 1.1.35 블록 모형 (vox.js) — 건물 20종 × 단계 · 집/가게/공방 × 5단계 × 3모양 · 장식 =====
   테스터 '집인지 소방서인지 구분이 안 돼 · 다 비슷하게 생겨서' → 공공 건물은 모양 · 색 · 지붕 기호를 확실히 다르게:
   🚒 빨간 벽 + 줄무늬 차고 문 + 사이렌 + 망루 · 👮 남색 벽 + 금색 별 + 파란 경광등 · 🏥 흰 벽 + 빨간 십자 · 🎓 노란 벽 + 종탑 + 깃발 · 🍽 주황 차양 + 경단 꼬치 간판
   집(초록 계열 표시)은 분홍 · 크림 · 하늘 벽 + 뾰족 · 둥근 · 평평 지붕, 가게는 줄무늬 차양 + 상자, 공방은 벽돌 + 굴뚝 · 톱니
   좌표: x = i 방향, y = j 방향(앞), z = 위. 한 칸 = 10블록. 앞문은 y 큰 쪽(기본 화면에서 왼쪽 아래) */
(function(){
var C={sand:'#efd29b',sand2:'#e2bd7e',sandE:'#c9a067',stone:'#cbbfa6',stone2:'#b8ab90',
  st:'#9a86b8',st2:'#8a76a8',stH:'#5e4f78',cr:'#ff86c4',crL:'#ffd3ec',wood:'#c07f45',woodD:'#8d5a2c',rope:'#e2bf86',
  pink:'#ffb3c1',pinkD:'#f08aa0',cream:'#fff1dc',creamD:'#ead7b8',sky:'#bfe6ff',skyD:'#8fc8ee',mintW:'#cff3e2',
  teal:'#7fd6cf',tealD:'#4fb3ad',lav:'#c9b8ff',lavD:'#a894ee',roofR:'#e8606f',roofO:'#ff9b5a',roofB:'#5c8fe6',roofG:'#4fb36a',roofP:'#c77ae0',
  gold:'#ffd166',goldD:'#e8ad3a',brick:'#e88c5c',brickD:'#c96d42',glass:'#bff3ff',white:'#ffffff',grey:'#8e97a8',greyD:'#6d7487',dark:'#3a2f4f',
  win:'#ffe58a',winD:'#5b6f8c',door:'#9a5a35',kelp:'#74c95a',kelpD:'#4f9d3b',coral:'#ff7d8d',star:'#ff8f5e',shell:'#ffe6d6',
  fireR:'#e2483f',fireD:'#b8342e',navy:'#3e4f9c',navyD:'#2c3a78',sirB:'#3d8bff',sirR:'#ff3b3b',redX:'#ff3d55',yel:'#ffd25e',yelD:'#e8b63a',flag:'#3d7bff',
  orange:'#ff9f43',winB:'#9fd8ff',jelly:'#ffa6e3',water:'#5fc7ff',waterD:'#3aa3e0',metal:'#8b90a0',ice:'#d8f6ff',snow:'#ffffff',seal:'#9aa7b8'};
var R=Math.round;
function M(s,h){return new VModel(10*s,10*s,h||40)}
function slab(m,col,col2,inset){inset=inset==null?1:inset;for(var y=inset;y<m.D-inset;y++)for(var x=inset;x<m.W-inset;x++){m.set(x,y,0,col2||col);m.set(x,y,1,((x*7+y*13)%11===0&&col2)?col2:col)}}
function walls(m,x0,y0,x1,y1,z0,z1,col){for(var z=z0;z<=z1;z++)for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)if(x===x0||x===x1||y===y0||y===y1||z===z1)m.set(x,y,z,col)}
function block(m,x0,y0,x1,y1,z0,z1,col){m.box(x0,y0,z0,x1,y1,z1,col)}
function wins(m,x0,y0,x1,y1,z,col,step,h){step=step||3;h=h||2;for(var k=0;k<h;k++){for(var x=x0+2;x<x1-1;x+=step){m.set(x,y0,z+k,col);m.set(x,y1,z+k,col)}for(var y=y0+2;y<y1-1;y+=step){m.set(x0,y,z+k,col);m.set(x1,y,z+k,col)}}}
function door(m,x,y1,z0,w,h,col){for(var z=z0;z<z0+h;z++)for(var k=0;k<w;k++)m.set(x+k,y1,z,col)}
function pyr(m,x0,y0,x1,y1,z,col,col2,over){over=over==null?1:over;var k=0;while(x0-over+k<=x1+over-k&&y0-over+k<=y1+over-k){m.box(x0-over+k,y0-over+k,z+k,x1+over-k,y1+over-k,z+k,(k%2&&col2)?col2:col);k++}return z+k}
function gable(m,x0,y0,x1,y1,z,col,col2){var k=0;while(y0-1+k<=y1+1-k){m.box(x0-1,y0-1+k,z+k,x1+1,y1+1-k,z+k,(k%2&&col2)?col2:col);k++}return z+k}
/* 둥근 모양(돔 · 원통 · 양파 돔 · 둥근 지붕)은 2배로 잘게 나눈 뒤 그 해상도에서 바로 그림(vox.js hd → hiDraw) — 계단 없이 둥글게 */
function domeLo(m,cx,cy,z0,r,cA,cB,seg){seg=seg||8;for(var z=0;z<=r;z++){var rr=Math.sqrt(Math.max(0,r*r-z*z));for(var y=R(cy-r-1);y<=R(cy+r+1);y++)for(var x=R(cx-r-1);x<=R(cx+r+1);x++){var d=Math.hypot(x-cx,y-cy);if(d<=rr+.3){var a=Math.atan2(y-cy,x-cx);m.set(x,y,z0+z,(cB&&Math.floor((a+Math.PI)/(Math.PI*2/seg))%2)?cB:cA)}}}return z0+r}
function cylLo(m,cx,cy,z0,z1,r,col,col2,every){for(var z=z0;z<=z1;z++)for(var y=R(cy-r-1);y<=R(cy+r+1);y++)for(var x=R(cx-r-1);x<=R(cx+r+1);x++)if(Math.hypot(x-cx,y-cy)<=r+.2)m.set(x,y,z,(col2&&every&&(z-z0)%every===0)?col2:col)}
function hi(m,a){if(m.noHi)return false;(m.hi||(m.hi=[])).push(a);return true}
function dome(m,cx,cy,z0,r,cA,cB,seg){if(!hi(m,['dome',cx,cy,z0,r,cA,cB,seg||8]))domeLo(m,cx,cy,z0,r,cA,cB,seg);return z0+r}
function cyl(m,cx,cy,z0,z1,r,col,col2,every){if(!hi(m,['cyl',cx,cy,z0,z1,r,col,col2,every]))cylLo(m,cx,cy,z0,z1,r,col,col2,every)}
function onion(m,cx,cy,z0,r,h,cA,cB){if(!hi(m,['onion',cx,cy,z0,r,h,cA,cB]))domeLo(m,cx,cy,z0,r,cA,cB,6);return z0+h}
function hip(m,x0,y0,x1,y1,z0,h,col,col2){if(!hi(m,['hip',x0,y0,x1,y1,z0,h,col,col2||null]))pyr(m,x0,y0,x1,y1,z0,col,col2,1);return z0+h}
function kelp(m,x,y,h,z0){z0=z0||2;for(var z=z0;z<z0+h;z++){var o=R(Math.sin(z*.8+x)*.7);m.set(x+o,y,z,z%2?C.kelp:C.kelpD)}}
function coral(m,x,y,z0,col){z0=z0||2;col=col||C.coral;m.set(x,y,z0,col);m.set(x,y,z0+1,col);m.set(x+1,y,z0+2,col);m.set(x-1,y,z0+2,col);m.set(x,y,z0+3,col)}
function shellTop(m,x,y,z){m.set(x,y,z,C.shell);m.set(x-1,y,z,C.shell);m.set(x+1,y,z,C.shell);m.set(x,y,z+1,C.shell)}
function plus(m,cx,y,z,col,big){var r=big?2:1;for(var k=-r;k<=r;k++){m.set(cx+k,y,z,col);m.set(cx,y,z+k,col)}}
function roofCross(m,cx,cy,z,col){for(var k=-2;k<=2;k++){m.set(cx+k,cy,z,col);m.set(cx,cy+k,z,col);m.set(cx+k,cy+1,z,col);m.set(cx+1,cy+k,z,col)}}
function star5(m,cx,cy,z,col){[[0,-2],[0,-1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[0,1],[-1,2],[1,2],[1,1],[-1,1]].forEach(function(p){m.set(cx+p[0],cy+p[1],z,col)})}
var V=VXM;
/* 물고기 동상(2배 좌표에 매끈하게): 꼬리를 치켜든 물고기 — 몸통 타원 + 꼬리 + 지느러미 + 눈 */
function fishStatue(m,cx,cy,z0,L,col,col2,dir){(m.fish||(m.fish=[])).push([cx,cy,z0,L,col,col2,dir||0])}

/* 색의 쓰임 → vox.js 디테일 단계(창틀 · 문틀 · 줄눈 · 기와) */
[C.win,C.winD,C.winB].forEach(function(c){VXROLE.win[c]=1});[C.gold,C.goldD,C.shell,C.roofO,C.orange,C.roofG,'#3e8f50'].forEach(function(c){VXROLE.smooth[c]=1});[C.glass,'#9fe6ff',C.ice].forEach(function(c){VXROLE.glass[c]=1});[C.door].forEach(function(c){VXROLE.door[c]=1});
[C.brick,C.brickD,C.fireR,C.fireD].forEach(function(c){VXROLE.brick[c]=1});[C.roofR,C.roofO,C.roofB,C.roofG,C.roofP,C.navyD,C.lavD,C.sirB].forEach(function(c){VXROLE.roof[c]=1});

/* ---------- 🏛 산호궁 (3칸, 6단계): 조개 오두막 → 분홍 궁 → 금빛 조개 돔 · 탑 4개 → 용궁 ---------- */
V.hall=function(t){var m=M(3,48);slab(m,C.cream,C.creamD);var W=m.W,cx=W/2-.5,cy=W/2-.5;
  var h=[0,7,10,13,15,17,19][t],w=[0,7,9,10,11,11,12][t];
  for(var k=0;k<3;k++)m.box(cx-4+k,W-4+k,2-k+0,cx+5-k,W-4+k,2,C.shell);
  block(m,R(cx-w),R(cy-w+1),R(cx+w),R(cy+w-2),2,h,t>=4?C.pink:C.pinkD);wins(m,R(cx-w),R(cy-w+1),R(cx+w),R(cy+w-2),5,C.win,3,2);if(t>=3)wins(m,R(cx-w),R(cy-w+1),R(cx+w),R(cy+w-2),10,C.win,3,2);
  block(m,R(cx)-1,R(cy+w-2),R(cx)+1,R(cy+w-2),2,6,C.door);for(var k3=-2;k3<=2;k3++)m.set(R(cx)+k3,R(cy+w-2),7+(Math.abs(k3)<2?1:0),C.shell);m.set(R(cx)-2,R(cy+w-2),6,C.shell);m.set(R(cx)+2,R(cy+w-2),6,C.shell);
  if(t>=2){var tw=[[R(cx-w),R(cy-w+1)],[R(cx+w)-2,R(cy-w+1)],[R(cx-w),R(cy+w-2)-2],[R(cx+w)-2,R(cy+w-2)-2]],th=h+3+t;
    tw.forEach(function(p,i){if(t<4&&i>1)return;block(m,p[0],p[1],p[0]+2,p[1]+2,2,th,C.pinkD);dome(m,p[0]+1,p[1]+1,th+1,1.5,C.gold,C.goldD,6);m.set(p[0]+1,p[1]+1,th+4,C.goldD)})}
  var dr=[0,4,5,6,7,8,8.5][t];dome(m,cx,cy-1,h+1,dr,t>=3?C.gold:C.coral,t>=3?C.goldD:C.pinkD,t>=5?12:8);m.set(R(cx),R(cy-1),h+dr+2,C.crL);m.set(R(cx),R(cy-1),h+dr+3,t>=6?C.cr:C.crL);
  if(t>=6){for(var a=0;a<16;a++){var an=a/16*Math.PI*2;m.set(R(cx+Math.cos(an)*(w+1)),R(cy+Math.sin(an)*(w-1)),2,C.goldD)}}
  if(t>=2){[[R(cx)-6,W-3],[R(cx)+6,W-3]].forEach(function(p,i){m.box(p[0]-1,p[1]-1,2,p[0]+1,p[1]+1,3,C.stone);fishStatue(m,p[0],p[1],4,5+(t>=4?1:0),C.gold,C.goldD,i?2:3)})}
  kelp(m,2,W-3,6);kelp(m,W-3,W-3,7);coral(m,3,3);return m};
/* ---------- 👑 용왕 궁전 (3칸): 하얀 · 청록 궁 + 탑 3개 + 진주 ---------- */
V.palace=function(t){var m=M(3,48);slab(m,C.white,C.ice);var W=m.W,cx=W/2-.5,cy=W/2-.5;block(m,4,5,W-5,W-6,2,13+2*t,C.mintW);wins(m,4,5,W-5,W-6,5,C.winB,3,2);wins(m,4,5,W-5,W-6,10,C.winB,3,2);
  [[5,6,22+3*t],[W-8,6,22+3*t],[R(cx)-1,R(cy)-1,28+4*t]].forEach(function(p){block(m,p[0],p[1],p[0]+3,p[1]+3,2,p[2],C.teal);onion(m,p[0]+1.5,p[1]+1.5,p[2]+1,1.9,6,C.roofB,C.sirB);m.set(R(p[0]+1.5),R(p[1]+1.5),p[2]+8,C.gold)});
  dome(m,cx,cy+3,14+2*t,5,C.gold,C.goldD,10);m.set(R(cx),R(cy+3),22+2*t,C.white);door(m,R(cx)-1,W-6,2,3,6,C.goldD);return m};
/* ---------- 💨 산소 펌프 (1칸): 청록 원통 + 유리 꼭대기 + 거품 ---------- */
V.pump=function(t){var m=M(1,30);slab(m,C.greyD,C.grey);cyl(m,4.5,4.5,2,8+2*t,2.6,C.teal,C.tealD,3);cyl(m,4.5,4.5,9+2*t,11+2*t,2.2,C.glass);
  m.box(1,4,4,2,5,5,C.metal);m.box(7,4,3,8,5,4,C.metal);m.set(4,4,13+2*t,C.white);m.set(5,4,15+2*t,C.white);m.set(4,5,17+2*t,C.white);if(t>=3)cyl(m,4.5,4.5,8,8,3.4,C.gold);return m};
/* ---------- 🪨 산호 광산 (2칸): 돌 블록 산 + 분홍 수정 + 갱도 + 기중기 ---------- */
V.quarry=function(t){var m=M(2,40);slab(m,C.sand,C.sand2);var rnd=vxRnd(3);
  for(var by=2;by<16;by+=2)for(var bx=2;bx<14;bx+=2){var dx=(bx-7)/7,dy=(by-7)/7.5,d=dx*dx+dy*dy;if(d>1)continue;var h=R((1-d)*(5+2*t))*1+3;for(var z=2;z<2+h;z++){m.box(bx,by,z,bx+1,by+1,z,((bx+by)/2)%2?C.st:C.st2);if(rnd()<.15)m.set(bx,by+1,z,C.stH)}}
  [[5,5,5+t],[9,4,6+t],[7,9,4+t],[3,9,3+t],[11,8,3+t]].forEach(function(q){var top=m.top(q[0],q[1]);for(var k=0;k<q[2];k++){var w=k<q[2]*.5?1:0;m.box(q[0],q[1],top+k,q[0]+w,q[1]+w,top+k,k>q[2]-3?C.crL:C.cr)}});
  for(var z=2;z<=6;z++)for(var x=5;x<=9;x++)if((x-7)*(x-7)/4+(z-2)*(z-2)/18<1){m.set(x,14,z,C.dark);m.set(x,15,z,C.dark)}
  for(var y=15;y<20;y++){m.set(6,y,2,C.metal);m.set(8,y,2,C.metal);if(y%2)m.set(7,y,2,C.woodD)}m.box(5,17,3,9,19,5,C.wood);m.box(6,18,5,8,18,6,C.cr);
  block(m,16,4,17,5,2,12+t,C.wood);m.box(16,4,12+t,17,12,13+t,C.wood);for(z=7;z<12+t;z++)m.set(17,11,z,C.rope);m.box(16,10,5,18,12,7,C.st);kelp(m,18,17,5);return m};
/* ---------- 🌿 다시마 농장 (2칸): 물 채운 밭 + 다시마 줄 + 헛간 ---------- */
V.farm=function(t){var m=M(2,30);slab(m,C.sandE,C.sand2);m.box(1,1,2,18,18,2,C.woodD);m.box(2,2,2,17,13,2,C.waterD);
  for(var r=3;r<=12;r+=3)for(var x=3;x<=16;x+=2)kelp(m,x,r,3+t+((x+r)%3),3);
  block(m,3,14,10,18,2,7,C.wood);gable(m,3,14,10,18,8,C.roofR,C.fireD);door(m,6,18,2,2,4,C.woodD);m.box(12,15,3,13,16,4,C.wood);m.set(12,15,5,C.kelp);m.box(15,15,3,16,16,3,C.wood);
  if(t>=2){block(m,12,16,14,18,2,9,C.creamD);dome(m,13,17,10,1.5,C.roofG)}if(t>=3)cyl(m,16.5,16.5,2,12,1.5,C.creamD,C.roofG,4);return m};
/* ---------- 🦀 게 일꾼 숙소 (2칸): 주황 게 모양 지붕 + 집게 ---------- */
V.crab=function(t){var m=M(2,32);slab(m,C.sand,C.sand2);block(m,3,3,16,16,2,7+t,C.creamD);wins(m,3,3,16,16,5,C.win,3,1);door(m,8,16,2,3,4,C.door);
  dome(m,9.5,9.5,8+t,5.6,C.orange,C.roofO,6);[[2,6],[16,6]].forEach(function(p,i){var s=i?1:-1;m.box(p[0],p[1],10+t,p[0]+1,p[1]+1,12+t,C.orange);m.box(p[0]+s,p[1]-2,12+t,p[0]+1+s,p[1],14+t,C.roofO);m.set(p[0]+s,p[1]-3,14+t,C.roofO)});
  m.set(7,4,15+t,C.white);m.set(12,4,15+t,C.white);m.set(7,4,16+t,C.dark);m.set(12,4,16+t,C.dark);return m};
/* ---------- 🍡 경단 공장 (2칸): 벽돌 + 톱니 지붕 + 굴뚝 + 경단 간판 ---------- */
V.factory=function(t){var m=M(2,40);slab(m,C.grey,C.greyD);block(m,2,3,17,16,2,9+t,C.brick);for(var x=2;x<=17;x+=2)m.box(x,16,2,x,16,9+t,C.brickD);wins(m,2,3,17,16,6,C.win,3,1);door(m,4,16,2,3,5,C.door);
  for(var s=0;s<3;s++){var sx=2+s*5;for(var k=0;k<4;k++)m.box(sx,3+k,10+t+k,sx+4,3+k,10+t+k,k===3?C.glass:C.roofO);m.box(sx,7,10+t,sx+4,16,10+t,C.roofO)}
  block(m,14,12,16,14,10+t,20+2*t,C.brickD);m.set(15,13,22+2*t,C.white);m.set(16,13,24+2*t,C.white);
  [[9,17,'#ff9fb2'],[10,17,C.white],[11,17,C.kelp]].forEach(function(p,i){m.box(p[0]+i,p[1],6,p[0]+i,p[1],7,p[2])});for(var z=4;z<=8;z++)m.set(12,17,z,C.wood);return m};
/* ---------- 👕 옷 공방 (2칸): 보라 벽 + 실패 굴뚝 + 옷걸이 ---------- */
V.sew=function(t){var m=M(2,36);slab(m,C.sand,C.sand2);block(m,3,3,16,15,2,9+t,C.lav);wins(m,3,3,16,15,6,C.win,3,1);door(m,8,15,2,3,5,C.door);gable(m,3,3,16,15,10+t,C.roofP,C.lavD);
  cyl(m,14.5,6.5,10+t,16+t,1.5,C.pink,C.white,2);m.box(4,17,2,4,17,6,C.woodD);m.box(11,17,2,11,17,6,C.woodD);m.box(4,17,6,11,17,6,C.woodD);m.box(5,17,3,6,17,5,C.sky);m.box(8,17,3,9,17,5,C.pink);return m};
/* ---------- 📦 조개 창고 (2칸): 커다란 조개 지붕 창고 + 상자 더미 ---------- */
V.store=function(t){var m=M(2,32);slab(m,C.stone,C.stone2);block(m,3,4,16,15,2,8+t,C.wood);for(var x=3;x<=16;x+=3)m.box(x,15,2,x,15,8+t,C.woodD);door(m,7,15,2,5,5,C.woodD);wins(m,3,4,16,15,5,C.win,4,1);
  dome(m,9.5,9.5,9+t,5.6,C.shell,C.pink,10);[[2,17,0],[5,17,0],[16,17,0],[15,17,3]].forEach(function(p){m.box(p[0],p[1],2+p[2],p[0]+2,p[1]+1,4+p[2],C.wood);m.set(p[0]+1,p[1]+1,3+p[2],C.woodD)});return m};
/* ---------- 🐢 거북 배달소 (2칸): 거북 등껍질 지붕 + 짐 ---------- */
V.turtle=function(t){var m=M(2,30);slab(m,C.sand,C.sand2);block(m,4,4,15,15,2,6+t,C.creamD);wins(m,4,4,15,15,4,C.win,3,1);door(m,8,15,2,3,4,C.door);
  dome(m,9.5,9.5,7+t,5,C.roofG,'#3e8f50',6);for(var a=0;a<6;a++){var an=a/6*Math.PI*2;m.set(R(9.5+Math.cos(an)*4),R(9.5+Math.sin(an)*4),12+t,C.kelpD)}
  m.box(8,1,4,11,3,7,C.roofG);m.set(9,1,6,C.dark);m.set(10,1,6,C.dark);[[3,16],[14,16]].forEach(function(p){m.box(p[0],p[1],2,p[0]+2,p[1]+2,4,C.wood)});return m};
/* ---------- 🍽 식당 (2칸): 크림 벽 + 주황 줄무늬 차양 + 경단 꼬치 간판 + 테이블 ---------- */
V.diner=function(t){var m=M(2,36);slab(m,C.stone,C.stone2);block(m,3,3,16,13,2,8+t,C.cream);wins(m,3,3,16,13,5,C.win,3,2);door(m,8,13,2,3,5,C.door);
  for(var x=2;x<=17;x++){var c=x%2?C.orange:C.white;m.set(x,14,8+t,c);m.set(x,15,7+t,c)}m.box(3,3,9+t,16,13,9+t,C.roofO);
  for(var z=10+t;z<=17+t;z++)m.set(9,8,z,C.woodD);[['#ff9fb2',11],[C.white,13],[C.kelp,15]].forEach(function(q){m.box(8,7,q[1]+t,10,9,q[1]+t+1,q[0])});
  [[4,17],[13,17]].forEach(function(p){m.box(p[0],p[1],2,p[0]+2,p[1],3,C.wood);m.set(p[0]+1,p[1],4,C.white);m.set(p[0]-1,p[1],2,C.woodD);m.set(p[0]+3,p[1],2,C.woodD)});return m};
/* ---------- 🎓 학교 (2칸): 노란 벽 + 빨간 지붕 + 종탑 + 깃발 + 시계 ---------- */
V.school=function(t){var m=M(2,44);slab(m,C.sandE,C.sand2);block(m,2,4,17,14,2,9+2*t,C.yel);wins(m,2,4,17,14,5,C.winD,3,2);if(t>=2)wins(m,2,4,17,14,10,C.winD,3,2);door(m,8,14,2,3,5,C.door);
  var rz=gable(m,2,4,17,14,10+2*t,C.roofR,C.fireD);block(m,8,7,11,10,10+2*t,rz+5,C.cream);m.box(9,8,rz+2,10,9,rz+3,C.gold);dome(m,9.5,8.5,rz+6,2,C.roofR,C.fireD,8);m.set(9,8,rz+9,C.gold);
  for(var a=0;a<8;a++){var an=a/8*Math.PI*2;m.set(R(9.5+Math.cos(an)*1.6),14,R(7+2*t+Math.sin(an)*1.6),C.white)}m.set(9,14,7+2*t,C.dark);
  for(var z=2;z<=rz+6;z++)m.set(18,17,z,C.metal);m.box(18,14,rz+3,18,16,rz+6,C.flag);m.box(3,16,2,6,18,2,C.sand2);return m};
/* ---------- 🏥 병원 (2칸): 흰 벽 + 민트 띠 + 지붕 · 벽에 큰 빨간 십자 ---------- */
V.clinic=function(t){var m=M(2,40);slab(m,C.white,C.ice);block(m,3,3,16,15,2,10+2*t,C.white);for(var z=5;z<=10+2*t;z+=4)m.box(3,3,z,16,15,z,C.mintW);wins(m,3,3,16,15,6,C.winB,3,2);
  door(m,8,15,2,4,5,C.teal);m.box(7,16,6,12,17,6,C.teal);roofCross(m,9,9,11+2*t,C.redX);plus(m,10,15,12+2*t-4,C.redX,true);plus(m,3,9,12+2*t-4,C.redX,true);if(t>=3){block(m,13,4,15,6,11+2*t,14+2*t,C.white);m.set(14,5,15+2*t,C.redX)}return m};
/* ---------- 🚒 소방서 (2칸): 빨간 벽 + 흰 줄무늬 차고 문 둘 + 사이렌 + 망루 ---------- */
V.fire=function(t){var m=M(2,44);slab(m,C.grey,C.greyD);block(m,2,3,17,15,2,9+t,C.fireR);for(var z=2;z<=9+t;z+=3)m.box(2,3,z,17,15,z,C.fireD);
  [[3,8],[10,15]].forEach(function(g){for(var z=2;z<=7;z++)for(var x=g[0]+1;x<=g[1]-1;x++)m.set(x,15,z,z%2?C.white:C.grey)});m.box(2,3,10+t,17,15,10+t,C.greyD);
  m.set(6,10,11+t,C.sirB);m.set(7,10,11+t,C.sirR);m.set(8,10,11+t,C.sirB);block(m,13,4,16,7,10+t,20+2*t,C.fireR);m.box(13,4,21+2*t,16,7,21+2*t,C.white);m.box(14,5,22+2*t,15,6,22+2*t,C.sirR);
  plus(m,5,16,12,C.gold);m.box(2,17,2,17,18,2,C.grey);return m};
/* ---------- 👮 순찰소 (2칸): 남색 벽 + 금색 별 + 파란 · 빨간 경광등 ---------- */
V.police=function(t){var m=M(2,40);slab(m,C.grey,C.greyD);block(m,3,3,16,15,2,9+2*t,C.navy);wins(m,3,3,16,15,5,C.winB,3,2);door(m,8,15,2,3,5,C.sky);
  m.box(3,3,10+2*t,16,15,10+2*t,C.navyD);star5(m,9,9,11+2*t,C.gold);for(var z=7;z<=9;z++)m.box(8,16,z,11,16,z,C.gold);m.set(9,16,8,C.navyD);
  m.box(4,4,11+2*t,4,4,12+2*t,C.sirB);m.box(15,4,11+2*t,15,4,12+2*t,C.sirR);block(m,12,4,15,7,11+2*t,14+2*t,C.navy);m.set(13,5,15+2*t,C.sirB);m.set(14,5,15+2*t,C.sirR);return m};
/* ---------- 🧱 가마 (2칸): 둥근 흙가마 + 불빛 + 벽돌 더미 ---------- */
V.kiln=function(t){var m=M(2,34);slab(m,C.sandE,C.sand2);dome(m,8,8,2,Math.min(7.5,6+t),C.brick,C.brickD,8);for(var z=2;z<=5;z++)for(var x=6;x<=10;x++)if((x-8)*(x-8)/4+(z-2)*(z-2)/9<1){m.set(x,14+t,z,C.orange);m.set(x,13+t,z,C.yel)}
  block(m,12,4,14,6,4,15+2*t,C.brickD);m.set(13,5,17+2*t,C.grey);m.set(14,5,19+2*t,C.grey);[[14,14],[16,14],[15,16],[14,16]].forEach(function(p,i){m.box(p[0],p[1],2+(i>2?2:0),p[0]+1,p[1]+1,3+(i>2?2:0),C.brick)});return m};
/* ---------- 🫧 진주 양식장 (2칸): 맑은 물 연못 + 커다란 조개 + 진주 ---------- */
V.pearl=function(t){var m=M(2,26);slab(m,C.stone,C.stone2);m.box(1,1,2,18,18,2,C.shell);m.box(2,2,2,17,17,2,C.water);m.box(3,3,2,16,16,2,C.waterD);
  [[6,6],[13,6],[9,12]].forEach(function(p,i){if(i>=t+0&&i>0&&t<2)return;dome(m,p[0],p[1],3,3,C.pink,C.shell,8);m.box(p[0]-1,p[1]-1,6,p[0],p[1],7,C.white)});
  m.box(1,18,3,18,18,3,C.wood);for(var x=1;x<=18;x+=3)m.box(x,18,2,x,18,5,C.woodD);kelp(m,17,2,5);return m};
/* ---------- 🚋 해류 열차역 (2칸): 플랫폼 + 지붕 + 시계탑 + 레일 ---------- */
V.train=function(t){var m=M(2,40);slab(m,C.stone,C.stone2);for(var y=0;y<20;y++){m.set(3,y,2,C.metal);m.set(6,y,2,C.metal);if(y%2)m.box(3,y,2,6,y,2,C.woodD)}
  m.box(8,1,2,18,18,3,C.creamD);for(var y=2;y<=17;y+=5){m.box(9,y,4,9,y,10+t,C.woodD);m.box(17,y,4,17,y,10+t,C.woodD)}m.box(7,1,11+t,18,18,11+t,C.roofB);m.box(8,2,12+t,17,17,12+t,C.sirB);
  block(m,11,7,14,10,12+t,20+2*t,C.cream);m.box(12,10,17+2*t,13,10,18+2*t,C.white);dome(m,12.5,8.5,21+2*t,2,C.roofB,C.sirB,8);m.set(12,8,24+2*t,C.gold);m.box(3,8,3,6,13,6,C.teal);m.box(3,8,7,6,13,7,C.tealD);return m};
/* ---------- 🐠 아가미 수족관 (2칸): 유리 돔 안에 물고기 ---------- */
V.aqua=function(t){var m=M(2,40);slab(m,C.shell,C.pink);m.box(2,2,2,17,17,3,C.pinkD);dome(m,9.5,9.5,4,Math.min(7,6+t*.5),C.glass,'#9fe6ff',10);
  var f=[[7,8,7,C.orange],[12,10,9,C.yel],[9,12,6,C.sirR],[11,7,11,C.sky]];f.forEach(function(p){m.set(p[0],p[1],p[2],p[3]);m.set(p[0]+1,p[1],p[2],p[3]);m.set(p[0]-1,p[1],p[2],C.white)});
  door(m,8,17,2,4,3,C.gold);m.box(7,18,2,12,18,5,C.pinkD);shellTop(m,9,9,11+t);return m};
/* ---------- 🐋 고래 항구 (2칸): 부두 + 등대 + 작은 배 ---------- */
V.port=function(t){var m=M(2,44);slab(m,C.water,C.waterD,0);m.box(0,0,1,19,7,2,C.wood);for(var x=0;x<20;x+=3)m.box(x,7,0,x,7,2,C.woodD);
  cyl(m,4,3.5,3,14+2*t,1.8,C.white,C.fireR,3);m.box(3,2,15+2*t,5,5,16+2*t,C.glass);m.set(4,3,17+2*t,C.yel);
  m.box(9,10,2,17,15,4,C.wood);m.box(10,11,5,16,14,5,C.woodD);for(var z=5;z<=14+t;z++)m.set(13,12,z,C.woodD);m.box(13,8,9+t,13,12,13+t,C.white);
  m.box(10,1,3,13,4,5,C.wood);m.box(15,1,3,17,3,4,C.wood);return m};

/* ---------- 새 건물 3종 ---------- */
/* 🏪 조개 시장: 반원통 지붕 아래 아치 기둥 + 좌판 · 상자 · 깃발 */
V.market=function(t){var m=M(2,40);slab(m,C.stone,C.stone2);var h=7+t;
  for(var x=3;x<=16;x+=3){block(m,x,3,x,3,2,h,C.cream);block(m,x,16,x,16,2,h,C.cream)}block(m,3,3,3,16,2,h,C.cream);block(m,16,3,16,16,2,h,C.cream);m.box(3,3,h,16,16,h,C.creamD);
  barrel(m,3,3,16,16,h+1,['#ff8fb1','#7fd6cf','#ffd166'][t-1]||'#ff8fb1');
  [[5,6,C.kelp],[9,6,'#ff9fb2'],[13,6,C.orange],[5,11,C.shell],[9,11,C.yel],[13,11,C.sky]].forEach(function(q){m.box(q[0],q[1],2,q[0]+2,q[1]+2,3,C.wood);m.box(q[0],q[1],4,q[0]+2,q[1]+2,4,q[2])});
  for(var k=0;k<4;k++){m.set(4+k*4,17,h-1,k%2?C.sirR:C.white);m.set(4+k*4,17,h-2,k%2?C.sirR:C.white)}if(t>=2)for(var z=h+1;z<=h+8;z++)m.set(9,9,z,C.woodD);if(t>=2)m.box(10,9,h+6,12,9,h+8,C.sirB);return m};
/* 🎡 해파리 놀이공원: 해파리 관람차(둥근 바퀴 + 바구니) · 회전목마 천막 */
V.fair=function(t){var m=M(2,48);slab(m,C.sand,C.sand2);var R2=5+t,cz=R2+4,cxw=6;
  for(var a=0;a<48;a++){var an=a/48*Math.PI*2;m.set(cxw,R(9.5+Math.cos(an)*R2),R(cz+Math.sin(an)*R2),C.white)}for(var a2=0;a2<8;a2++){var an2=a2/8*Math.PI*2;for(var r=0;r<R2;r+=.5)m.set(cxw,R(9.5+Math.cos(an2)*r),R(cz+Math.sin(an2)*r),C.metal);
    var gy=R(9.5+Math.cos(an2)*R2),gz=R(cz+Math.sin(an2)*R2)-1;m.box(cxw-1,gy-1,gz-1,cxw+1,gy+1,gz,[C.jelly,C.sky,C.yel,'#c9b8ff'][a2%4])}
  for(var z=2;z<=cz;z++){m.set(cxw-1,R(9.5-z*.35+1),z,C.greyD);m.set(cxw-1,R(9.5+z*.35-1),z,C.greyD)}m.set(cxw,10,cz,C.gold);
  cyl(m,14.5,13.5,2,3,3.6,C.pinkD,C.white,1);for(var z2=4;z2<=7;z2++)m.set(14,13,z2,C.gold);[[12,12],[17,12],[14,16],[15,11]].forEach(function(p){for(var z3=4;z3<=7;z3++)m.set(p[0],p[1],z3,C.white);m.box(p[0],p[1],5,p[0],p[1],5,C.orange)});
  hip(m,11,10,18,17,8,3,C.roofR);m.set(14,13,12,C.gold);kelp(m,2,17,5);coral(m,17,3);return m};
/* 🗼 산호 등대: 나선 줄무늬 둥근 탑 + 빛나는 진주 등 + 난간 */
V.light=function(t){var m=M(2,56);slab(m,C.stone,C.stone2);var H=20+4*t;cyl(m,9.5,9.5,2,4,5,C.stone2);
  for(var z=5;z<=H;z++){var rr=3.6-(z-5)/(H-5)*1.2;cyl(m,9.5,9.5,z,z,rr,(Math.floor(z/3)%2)?C.white:C.coral)}
  cyl(m,9.5,9.5,H+1,H+1,3.6,C.greyD);for(var a=0;a<16;a++){var an=a/16*Math.PI*2;m.set(R(9.5+Math.cos(an)*3.6),R(9.5+Math.sin(an)*3.6),H+2,C.white)}
  cyl(m,9.5,9.5,H+2,H+5,1.8,'#fff3b0');dome(m,9.5,9.5,H+6,1.8,C.coral,C.pinkD,8);m.set(9,9,H+9,C.gold);door(m,9,14,2,2,3,C.door);for(var z2=8;z2<H;z2+=5)m.set(9,13,z2,C.win);return m};
/* ---------- 🏠 집 · 🛍 가게 · 🔧 공방 (1칸, 5단계 × 3모양) ---------- */
var HW=[C.pink,C.cream,C.sky,'#c9f0dc','#d9ccff','#fff0c9'],HR=[C.roofR,C.roofO,C.roofB,C.roofG,C.roofP,'#ff8f8f'],SH=['#3e8f50','#5c8fe6','#e8606f','#e8606f','#ffd166','#4fb3ad'];
function barrel(m,x0,y0,x1,y1,z0,col){hi(m,['barrel',x0,y0,x1,y1,z0,col])||gable(m,x0,y0,x1,y1,z0,col)}
V.zR=function(t,s,k){var v=+k.charAt(2)||0,m=M(1,40);m.flowers=1;m.shutter=SH[v];m.doorHood=HR[v];var wall=HW[v],h=3+t*2;
  if(t>=4)m.post2=function(m){/* 2배 좌표: 층마다 앞쪽(+y) 발코니 · 난간 */var y0=16,rail='#fbf6ec',fl='#d9c7a8';for(var z=14;z<m.H-14;z+=12){if(!m.get(9,y0-1,z))break;m.box(6,y0,z,13,y0+2,z,fl);for(var x=6;x<=13;x++){m.set(x,y0+2,z+1,rail);if(x%2===0)m.set(x,y0+2,z+2,rail)}m.box(6,y0+2,z+3,13,y0+2,z+3,rail);m.set(7,y0+1,z+1,'#ff7aa2');m.set(12,y0+1,z+1,'#5fbf4a')}};slab(m,C.sand,C.sand2,0);
  if(v===5){/* 소라 탑집: 둥근 벽 + 뾰족 소라 지붕 */var hh=t>=4?4+t*3:h;cyl(m,4.5,4.5,2,hh,3.6,wall,C.shell,3);wins(m,1,1,8,8,4,C.win,3,1);door(m,4,8,2,2,3,C.door);
    for(var q=0;q<7;q++)cyl(m,4.5,4.5,hh+1+q,hh+1+q,Math.max(.4,3.4-q*.5),q%2?HR[v]:C.shell);m.set(4,4,hh+8,C.gold);if(t>=2){kelp(m,0,9,3);coral(m,9,9)}return m}
  if(t>=4){block(m,2,2,7,7,2,4+t*3,wall);for(var z=5;z<=4+t*3;z+=3)wins(m,2,2,7,7,z,C.win,2,1);door(m,4,7,2,2,3,C.door);var rz=5+t*3;
    if(v===0)hip(m,2,2,7,7,rz,4,HR[v]);else if(v===1)dome(m,4.5,4.5,rz,2.6,HR[v],C.pinkD,8);else if(v===4)barrel(m,2,2,7,7,rz,HR[v]);
    else if(v===3){block(m,3,3,6,6,rz,rz+2,wall);m.box(2,2,rz,7,7,rz,C.greyD);hip(m,3,3,6,6,rz+3,2,HR[v])}
    else{m.box(1,1,rz,8,8,rz,C.greyD);kelp(m,3,3,3,rz+1);coral(m,6,6,rz+1)}
    return m}
  block(m,1,1,8,8,2,h,wall);wins(m,1,1,8,8,4,C.win,3,t>=3?2:1);door(m,4,8,2,2,3,C.door);
  if(v===0)hip(m,1,1,8,8,h+1,4,HR[v]);else if(v===1){dome(m,4.5,4.5,h+1,3.3,C.pink,C.pinkD,8);m.set(4,4,h+5,C.gold)}else if(v===2){gable(m,1,1,8,8,h+1,HR[v],C.sirB)}
  else if(v===3){/* 옥상 정원 */m.box(0,0,h+1,9,9,h+1,C.greyD);m.box(1,1,h+2,8,1,h+2,'#fbf6ec');kelp(m,2,3,3,h+2);kelp(m,6,6,4,h+2);coral(m,3,7,h+2);for(var z2=h+2;z2<=h+5;z2++)m.set(7,2,z2,C.white);dome(m,7,2,h+6,1.6,C.roofR,C.white,6)}
  else if(v===4){barrel(m,1,1,8,8,h+1,HR[v])}
  m.box(7,2,h+1,7,2,h+3,C.brick);if(t>=2){kelp(m,0,9,3);coral(m,9,9)}return m};
V.zC=function(t,s,k){var v=+k.charAt(2)||0,m=M(1,40),aw=[C.roofR,C.teal,C.orange,'#ff8fb1',C.roofG,C.yel][v],h=3+t*2;slab(m,C.stone,C.stone2,0);
  if(v===3){/* 둥근 차양 카페 + 바깥 탁자 */block(m,1,1,8,6,2,h,C.cream);wins(m,1,1,8,6,4,C.win,3,1);door(m,4,6,2,2,3,C.door);for(var a=0;a<=8;a++){m.set(a,7,h-1,a%2?aw:C.white);m.set(a,8,h-2,a%2?aw:C.white)}hip(m,1,1,8,6,h+1,2,aw);
    [[2,9],[7,9]].forEach(function(p){m.set(p[0],p[1],2,C.white);m.set(p[0],p[1],3,C.white)});return m}
  if(v===4){/* 시장 좌판: 열린 앞 + 상자 · 다시마 · 조개 */m.box(1,1,2,8,2,h,C.wood);m.box(1,1,2,1,7,h,C.wood);m.box(8,1,2,8,7,h,C.wood);barrel(m,1,1,8,8,h+1,aw);
    [[2,4,C.kelp],[4,4,C.shell],[6,4,'#ff9fb2'],[2,6,C.orange],[5,6,C.kelp]].forEach(function(q){m.box(q[0],q[1],2,q[0]+1,q[1]+1,3,C.wood);m.box(q[0],q[1],4,q[0]+1,q[1]+1,4,q[2])});return m}
  if(v===5){/* 빵집: 큰 진열창 + 지붕 위 경단 간판 */block(m,1,1,8,7,2,h,'#fff0c9');for(var x5=2;x5<=7;x5++){m.set(x5,7,4,C.winB);m.set(x5,7,5,C.winB)}door(m,4,7,2,2,3,C.door);m.box(1,1,h+1,8,7,h+1,C.woodD);
    for(var z5=h+2;z5<=h+7;z5++)m.set(5,4,z5,C.woodD);[['#ff9fb2',h+3],[C.white,h+5],[C.kelp,h+7]].forEach(function(q){dome(m,5,4,q[1]-1,1.4,q[0])});for(var x6=0;x6<=9;x6++)m.set(x6,8,h-1,x6%2?aw:C.white);return m}
  m.post2=function(m){var z=2*h-2;for(var y=16;y<=19;y++)m.set(18,y,z+1,'#6b3f22');m.box(18,18,z-3,18,19,z,'#fbf6ec');m.box(18,18,z-2,18,19,z-1,aw);m.doorHood=0};
  block(m,1,1,8,7,2,h,t>=3?C.creamD:C.cream);wins(m,1,1,8,7,4,C.win,3,1);door(m,3,7,2,4,3,C.winD);
  for(var x=0;x<=9;x++){var c=x%2?aw:C.white;m.set(x,8,h-1,c);m.set(x,9,h-2,c)}m.box(1,1,h+1,8,7,h+1,C.woodD);
  m.box(2,3,h+2,7,4,h+4,aw);m.box(3,3,h+3,6,3,h+3,C.white);[[1,9],[7,9]].forEach(function(p){m.box(p[0],p[1],2,p[0]+1,p[1],3,C.wood);m.set(p[0],p[1],4,C.gold)});
  if(t>=4){block(m,5,1,8,4,h+2,h+6,C.creamD);m.box(5,1,h+7,8,4,h+7,aw)}return m};
V.zI=function(t,s,k){var v=+k.charAt(2)||0,m=M(1,40),h=3+t*2;slab(m,C.grey,C.greyD,0);
  if(v===3){/* 둥근 통 공방(사일로 둘) */block(m,1,4,6,8,2,h,C.brick);door(m,3,8,2,2,3,C.woodD);cyl(m,7.5,2.5,2,h+3,1.6,C.metal,C.white,2);cyl(m,3,2,2,h+1,1.4,C.metal,C.white,2);dome(m,7.5,2.5,h+4,1.6,C.metal);dome(m,3,2,h+2,1.4,C.metal);m.box(1,4,h+1,6,8,h+1,C.roofO);return m}
  if(v===4){/* 나무 공방: 톱니 지붕 + 통나무 더미 */block(m,1,1,8,7,2,h,C.wood);for(var x4=1;x4<=8;x4+=2)m.box(x4,7,2,x4,7,h,C.woodD);door(m,3,7,2,3,4,C.woodD);for(var q4=0;q4<2;q4++){for(var k4=0;k4<3;k4++)m.box(1+q4*4,1+k4,h+1+k4,4+q4*4,1+k4,h+1+k4,k4===2?C.glass:C.roofR);m.box(1+q4*4,4,h+1,4+q4*4,7,h+1,C.roofR)}
    for(var l=0;l<3;l++)m.box(1,8+(l%2),2+l,8,8+(l%2),2+l,l%2?C.woodD:C.wood);return m}
  if(v===5){/* 유리 온실 공방 */m.box(1,1,2,8,8,2,C.woodD);block(m,1,1,8,8,3,h,C.glass);for(var x5=1;x5<=8;x5+=3){m.box(x5,1,3,x5,8,h,C.white)}barrel(m,1,1,8,8,h+1,C.glass);kelp(m,3,4,h-3,3);kelp(m,6,5,h-2,3);door(m,4,8,2,2,3,C.white);return m}
  block(m,1,2,8,8,2,h,v===1?C.brickD:C.brick);for(var x=1;x<=8;x+=2)m.box(x,8,2,x,8,h,C.brickD);door(m,3,8,2,3,4,C.woodD);
  var rf=[C.roofO,C.teal,C.roofP][v];for(var k2=0;k2<3;k2++)m.box(1,2+k2*2,h+1+k2%2,8,3+k2*2,h+1+k2%2,k2%2?C.glass:rf);if(v===1)cyl(m,2.5,4.5,h+1,h+3+t,1.3,C.metal,C.white,2);
  block(m,6,2,7,3,h+1,h+4+t,C.greyD);m.set(6,2,h+6+t,C.white);for(var a=0;a<8;a++){var an=a/8*Math.PI*2;m.set(R(2.5+Math.cos(an)*1.5),9,R(h-1+Math.sin(an)*1.5),C.gold)}if(v===2){m.box(0,0,2,2,1,4,C.wood)}return m};

/* ---------- 🌸 장식 ---------- */
function D1(){var m=M(1,24);return m}
/* 바닷속에 있어야 할 것들 */
V.d_anem=function(){var m=M(1,20);m.box(1,1,1,8,8,1,C.sand2);for(var a=0;a<22;a++){var an=a*2.4,r=(a%5)*.6+.6,x=R(4.5+Math.cos(an)*r),y=R(4.5+Math.sin(an)*r);for(var z=2;z<4+(a%4);z++)m.set(x+(z%3===0?1:0),y,z,a%3?'#ff8fb1':'#ffb3c8');m.set(x,y,4+(a%4),'#ffe0ea')}
  [[2,6,6],[7,3,7]].forEach(function(p){m.set(p[0],p[1],p[2],'#ff7d1f');m.set(p[0]+1,p[1],p[2],'#ffffff');m.set(p[0]+2,p[1],p[2],'#ff7d1f');m.set(p[0]-1,p[1],p[2],'#ff7d1f');m.set(p[0]+2,p[1],p[2]+0,'#22304d')});return m};
V.d_anchor=function(){var m=M(1,22);m.box(1,1,1,8,8,1,C.sand2);var G2=C.greyD;for(var z=2;z<=12;z++){m.set(4,4,z);m.set(4,4,z,G2);m.set(5,4,z,G2)}
  for(var a=0;a<12;a++){var an=a/12*Math.PI*2;m.set(R(4.5+Math.cos(an)*1.6),4,R(14+Math.sin(an)*1.6),G2)}m.box(2,4,11,7,4,11,G2);m.set(2,4,10,G2);m.set(7,4,10,G2);
  for(var a2=0;a2<=10;a2++){var an2=Math.PI*a2/10;m.set(R(4.5+Math.cos(an2)*3.6),4,R(4.2-Math.sin(an2)*2.2),G2)}[[0.9,1],[8.1,1]].forEach(function(p2){m.box(R(p2[0])-0,3,5,R(p2[0]),5,6,G2)});
  kelp(m,7,7,5,2);m.set(5,5,8,C.kelp);m.set(3,5,6,C.kelp);return m};
V.d_clam=function(){var m=M(1,20);m.box(0,0,1,9,9,1,C.sand2);dome(m,4.5,5.5,2,3.6,C.pink,'#ffd3e0',10);m.box(1,2,2,8,7,2,C.pinkD);
  for(var x=1;x<=8;x++)for(var z=2;z<=7;z++){var d=Math.hypot(x-4.5,z-2);if(d<=3.6&&d>=2.6)m.set(x,2,z,x%2?C.pink:'#ffd3e0')}m.set(4,4,3,C.white);m.set(5,4,3,C.white);m.set(4,4,4,'#f6f2e4');return m};
V.d_chest=function(){var m=M(1,20);m.box(0,0,1,9,9,1,C.sand2);m.box(2,3,2,7,6,4,C.wood);m.box(2,3,5,7,6,5,C.woodD);for(var z=2;z<=5;z++){m.set(2,3,z,C.goldD);m.set(7,3,z,C.goldD);m.set(2,6,z,C.goldD);m.set(7,6,z,C.goldD)}
  m.box(2,3,6,7,3,8,C.wood);m.set(4,7,3,C.gold);m.set(5,7,3,C.gold);[[3,4,5],[5,5,5],[6,4,5],[4,5,6]].forEach(function(p){m.set(p[0],p[1],p[2],C.gold)});m.set(4,4,6,'#ff86c4');m.set(6,5,5,'#9fd8ff');m.set(1,7,2,C.gold);m.set(8,1,2,C.gold);return m};
V.d_octo=function(){var m=M(2,30);m.box(2,2,1,17,17,2,C.sand2);ell2(m,9.5,9.5,11,4.6,4.6,4.6,'#c77ae0');for(var a=0;a<8;a++){var an=a/8*Math.PI*2;for(var r=4;r<=9;r++){var z=R(6-r*.5+Math.sin(r*.9+a)*1.2);m.set(R(9.5+Math.cos(an)*r),R(9.5+Math.sin(an)*r),Math.max(3,z),r%3?'#c77ae0':'#e0a8f0');m.set(R(9.5+Math.cos(an)*r),R(9.5+Math.sin(an)*r),Math.max(2,z-1),'#c77ae0')}}
  [[12,7],[12,12]].forEach(function(p){m.set(p[0]+1,p[1],12,C.white);m.set(p[0]+2,p[1],12,'#22304d')});for(var y=5;y<=14;y+=3){m.set(15,y,4,C.yel);m.set(16,y,5,C.yel)}return m};
V.d_sub=function(){var m=M(2,26);m.box(2,4,1,17,15,1,C.sand2);ell2(m,9.5,9.5,7,8.5,4.2,4.2,C.yel);m.box(8,8,11,12,11,14,C.yelD);for(var z=14;z<=17;z++)m.set(10,9,z,C.greyD);m.box(10,9,17,12,9,17,C.greyD);
  [[6,5],[10,5],[14,5],[6,14],[10,14],[14,14]].forEach(function(p){m.set(p[0],p[1],7,'#9fd8ff');m.set(p[0]+1,p[1],7,'#9fd8ff');m.set(p[0],p[1],8,'#9fd8ff')});for(var z2=4;z2<=10;z2++)m.set(1,9,z2,C.greyD);m.box(0,7,7,1,12,7,C.greyD);kelp(m,17,3,5,2);coral(m,3,16,2);return m};
function ell2(m,cx,cy,cz,rx,ry,rz,col){for(var z=Math.floor(cz-rz);z<=cz+rz;z++)for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)*(x-cx))/(rx*rx)+((y-cy)*(y-cy))/(ry*ry)+((z-cz)*(z-cz))/(rz*rz)<=1)m.set(x,y,z,col)}
V.d_fishst=function(){var m=M(1,26);cyl(m,4.5,4.5,1,3,3.2,C.stone,C.stone2,2);fishStatue(m,4.5,4.5,4,6,'#ff8fb1','#f06292',0);coral(m,1,8,1);return m};
V.d_coral=function(){var m=D1();m.box(1,1,1,8,8,1,C.sand2);coral(m,3,3,2);coral(m,6,5,2,C.pink);coral(m,4,7,2,C.orange);return m};
V.d_kelp=function(){var m=D1();m.box(1,1,1,8,8,1,C.sandE);for(var x=2;x<=7;x+=2)for(var y=2;y<=7;y+=3)kelp(m,x,y,5+(x+y)%4);return m};
V.d_bench=function(){var m=D1();m.box(2,4,2,7,5,2,C.shell);m.box(2,6,3,7,6,5,C.pink);m.box(2,4,1,2,5,1,C.woodD);m.box(7,4,1,7,5,1,C.woodD);return m};
V.d_lamp=function(){var m=D1();for(var z=1;z<=9;z++)m.set(4,4,z,C.greyD);dome(m,4.5,4.5,10,2,C.jelly,C.pink,6);for(var k=0;k<4;k++)m.set(3+k,5,9-k%2,C.jelly);return m};
V.d_fount=function(){var m=M(2,30);m.fishPost=1;cyl(m,9.5,9.5,1,3,8,C.shell,C.white,2);cyl(m,9.5,9.5,3,3,7,C.water);cyl(m,9.5,9.5,4,9,1.5,C.shell);cyl(m,9.5,9.5,9,9,3,C.shell);fishStatue(m,9.5,9.5,10,6,C.sky,'#8fc8ee',1);m.set(9,10,17,C.water);m.set(9,11,18,C.white);m.set(9,12,17,C.water);return m};
V.d_statue=function(){var m=M(2,34);cyl(m,9.5,9.5,1,3,5.5,C.stone,C.stone2,2);cyl(m,9.5,9.5,4,6,3.6,C.stone2);fishStatue(m,9.5,9.5,7,11,C.gold,C.goldD,0);return m;
  for(var z=6;z<=16;z++){var w=R(Math.sin((z-6)/10*Math.PI)*3.5);m.box(9-w,9,z,10+w,10,z,C.gold)}m.box(8,9,17,11,10,19,C.goldD);m.box(9,11,12,10,12,14,C.goldD);m.set(8,9,13,C.dark);return m};
V.d_filt=function(){var m=D1();m.box(2,2,1,7,7,1,C.greyD);cyl(m,4.5,4.5,2,6,2.2,C.metal,C.sky,2);m.box(3,3,7,6,6,7,C.glass);return m};
V.d_filt2=function(){var m=M(2,26);m.box(3,3,1,16,16,1,C.greyD);cyl(m,7,9.5,2,11,3,C.metal,C.sky,2);cyl(m,13,9.5,2,9,2.5,C.metal,C.sky,2);m.box(8,9,8,12,10,8,C.greyD);return m};
V.d_o2=function(){var m=D1();cyl(m,4.5,4.5,1,4,3,C.stone);cyl(m,4.5,4.5,4,4,2,C.water);[[4,4,7],[5,4,10],[4,5,13]].forEach(function(p){m.set(p[0],p[1],p[2],C.white)});return m};
V.d_o2b=function(){var m=M(2,34);cyl(m,9.5,9.5,1,3,7,C.stone);cyl(m,9.5,9.5,3,16,3,C.teal,C.white,3);dome(m,9.5,9.5,17,3,C.glass);[[9,9,22],[10,9,25],[9,10,28]].forEach(function(p){m.set(p[0],p[1],p[2],C.white)});return m};
V.d_bus=function(){var m=D1();m.box(1,3,1,8,6,1,C.stone);m.box(1,3,2,1,3,7,C.greyD);m.box(8,3,2,8,3,7,C.greyD);m.box(0,2,8,9,6,8,C.teal);m.box(2,3,2,7,3,3,C.wood);m.box(4,7,2,4,7,9,C.greyD);m.box(3,7,9,5,7,10,C.yel);return m};
V.d_rstop=function(){var m=D1();m.box(0,1,1,9,8,1,C.stone2);m.box(1,2,2,1,2,7,C.greyD);m.box(8,2,2,8,2,7,C.greyD);m.box(0,1,8,9,4,8,C.roofP);m.box(2,2,2,7,2,3,C.wood);return m};
V.d_whale=function(){var m=M(2,26);m.box(4,4,1,15,15,2,C.stone);for(var x=3;x<=16;x++){var h=R(Math.sin((x-3)/13*Math.PI)*6);m.box(x,8,3,x,11,3+h,C.roofB)}m.box(15,7,6,17,12,9,C.roofB);m.set(5,8,6,C.white);m.set(5,11,6,C.white);m.box(4,8,3,16,11,3,C.sky);return m};
V.d_shipw=function(){var m=M(2,30);for(var x=2;x<=17;x++){var w=R(Math.sin((x-2)/15*Math.PI)*4);m.box(x,10-w,1,x,10+w,3+R(w/2),C.woodD)}for(var z=4;z<=16;z++)m.set(10,10,z,C.wood);m.box(10,7,10,10,13,15,C.cream);coral(m,5,9,4);kelp(m,15,11,5,4);m.box(7,8,4,8,9,5,C.gold);return m};
V.d_xtree=function(){var m=D1();m.box(3,3,1,6,6,2,C.wood);for(var z=3;z<=14;z++){var r=Math.max(0,(15-z)/3.4);cyl(m,4.5,4.5,z,z,r,z%3?C.roofG:C.kelpD)}m.set(4,4,15,C.gold);m.set(4,4,16,C.gold);[[3,3,6,C.sirR],[6,5,9,C.gold],[4,6,11,C.sirB],[5,3,5,C.jelly]].forEach(function(p){m.set(p[0],p[1],p[2],p[3])});return m};
V.d_snow=function(){var m=D1();dome(m,4.5,4.5,1,3,C.snow);dome(m,4.5,4.5,6,2,C.snow);m.set(4,6,8,C.orange);m.set(3,6,9,C.dark);m.set(5,6,9,C.dark);m.box(3,4,10,6,5,11,C.fireR);return m};
V.d_ice=function(){var m=M(2,30);m.box(2,2,1,17,17,2,C.ice);[[5,5,12],[14,5,10],[5,14,9],[14,14,13],[9,9,18]].forEach(function(p){cyl(m,p[0],p[1],3,p[2],1.6,C.ice,C.white,3);m.set(p[0],p[1],p[2]+1,C.glass)});m.box(6,6,3,13,13,7,C.ice);door(m,8,13,3,3,3,C.sky);return m};
V.d_bigtree=function(){var m=M(2,48),cx=9.5,cy=9.5,rnd=vxRnd(1225),
  TI=[[4,12,7.6,3.4],[10,18,6.4,2.8],[16,24,5.2,2.2],[22,30,4.0,1.5],[28,35,2.8,.9],[33,38,1.7,.3]],
  WARM='#fff3b8',WARM2='#ffd36b',RED='#e23b44',GOLD='#ffc83a',GOLD2='#ffe27a',BLUE='#4aa3ff',P1='#2f8a4a',P2='#247a3f',P3='#3fa35a',SNW='#ffffff',CAN='#f6f2ea',WD='#a8683a',WD2='#7a4826';
  /* 바닥: 눈 덮인 돌 광장 */
  m.box(0,0,1,19,19,1,C.stone);for(var k=0;k<70;k++){var x=R(rnd()*19),y=R(rnd()*19);m.set(x,y,1,(k%4)?SNW:C.stone2)}
  cylLo(m,cx,cy,2,2,6.9,SNW);cylLo(m,cx,cy,3,4,1.4,WD2);
  /* 나무: 5층 · 층마다 아래로 퍼지는 가지 · 윗면에 눈 */
  function rad(z){var r=-1;TI.forEach(function(T){if(z>=T[0]&&z<=T[1])r=Math.max(r,T[2]+(T[3]-T[2])*(z-T[0])/(T[1]-T[0]))});return r}
  TI.forEach(function(T){for(var z=T[0];z<=T[1];z++){var r=T[2]+(T[3]-T[2])*(z-T[0])/(T[1]-T[0]);for(var y=R(cy-r-1);y<=R(cy+r+1);y++)for(var x=R(cx-r-1);x<=R(cx+r+1);x++){var d=Math.hypot(x-cx,y-cy);if(d>r+.2)continue;var c=(x*3+y*5+z)%7===0?P3:(z%2?P1:P2);if(d>r-1.1&&z===T[0]+1&&rnd()<.35)c=SNW;m.set(x,y,z,c)}}});
  /* 전구 줄 세 가닥 + 장식 공 */
  for(var z=5;z<=37;z++){var r=rad(z);if(r<.9)continue;for(var q=0;q<2;q++){if(z%2)continue;var a=z*.42+q*3.1416;m.set(R(cx+Math.cos(a)*(r+.25)),R(cy+Math.sin(a)*(r+.25)),z,(z+q)%2?WARM:WARM2)}}
  for(var k=0;k<30;k++){var z=5+R(rnd()*31),r=rad(z);if(r<1.1)continue;var a=rnd()*6.283;m.set(R(cx+Math.cos(a)*(r+.4)),R(cy+Math.sin(a)*(r+.4)),z,[RED,GOLD,BLUE,RED,CAN][k%5])}
  /* 꼭대기 큰 별(세워서, 두 장 겹쳐 두껍게) */
  ['...X...','..XXX..','XXXXXXX','.XXXXX.','..XXX..','.XX.XX.','XX...XX'].forEach(function(row,ri){for(var ci=0;ci<7;ci++)if(row.charAt(ci)==='X'){var c=(ri>=2&&ri<=4&&ci>=2&&ci<=4)?GOLD2:GOLD;m.set(6+ci,9,45-ri,c);m.set(6+ci,10,45-ri,c);m.set(9,6+ci,45-ri,c);m.set(10,6+ci,45-ri,c)}});
  m.set(9,9,39,GOLD);m.set(9,10,39,GOLD);m.set(9,9,38,P2);
  /* 크리스마스 마켓 노점: 계산대 · 뒷벽 · 기둥 · 줄무늬 박공 지붕 · 눈 · 처마 전구 · 물건 */
  function stall(x0,y0,c1,c2,dirX){var W=5;if(!dirX){m.box(x0,y0,2,x0+W-1,y0+1,7,WD);m.box(x0,y0+3,2,x0+W-1,y0+4,3,WD2);m.box(x0,y0+3,4,x0+W-1,y0+4,4,'#f3d7a8');m.box(x0,y0+4,2,x0,y0+4,8,WD2);m.box(x0+W-1,y0+4,2,x0+W-1,y0+4,8,WD2);
      for(var k=0;k<3;k++)for(var x=x0-1;x<=x0+W;x++){m.set(x,y0+4-k,9+k,x%2?c1:c2);m.set(x,y0+k,9+k,x%2?c1:c2);m.set(x,y0+2,9+k,x%2?c1:c2)}for(var x=x0-1;x<=x0+W;x++){m.set(x,y0+2,12,SNW);m.set(x,y0+1,11,SNW);m.set(x,y0+3,11,SNW);m.set(x,y0+5,8,x%2?WARM:WARM2)}
      m.set(x0+1,y0+4,5,RED);m.set(x0+2,y0+4,5,GOLD);m.set(x0+3,y0+4,5,'#8fd0ff');m.set(x0+1,y0+2,4,WARM)}
    else{m.box(x0,y0,2,x0+1,y0+W-1,7,WD);m.box(x0+3,y0,2,x0+4,y0+W-1,3,WD2);m.box(x0+3,y0,4,x0+4,y0+W-1,4,'#f3d7a8');m.box(x0+4,y0,2,x0+4,y0,8,WD2);m.box(x0+4,y0+W-1,2,x0+4,y0+W-1,8,WD2);
      for(var k=0;k<3;k++)for(var y=y0-1;y<=y0+W;y++){m.set(x0+4-k,y,9+k,y%2?c1:c2);m.set(x0+k,y,9+k,y%2?c1:c2);m.set(x0+2,y,9+k,y%2?c1:c2)}for(var y=y0-1;y<=y0+W;y++){m.set(x0+2,y,12,SNW);m.set(x0+1,y,11,SNW);m.set(x0+3,y,11,SNW);m.set(x0+5,y,8,y%2?WARM:WARM2)}
      m.set(x0+4,y0+1,5,GOLD);m.set(x0+4,y0+2,5,RED);m.set(x0+4,y0+3,5,'#ffb3c1')}}
  stall(1,14,RED,CAN,false);stall(14,1,'#2e8b57',CAN,true);
  /* 앞 모퉁이: 선물 더미 · 뒤 모퉁이: 등불 기둥 */
  m.box(15,15,2,17,17,4,RED);m.box(16,15,2,16,17,5,GOLD);m.box(15,16,5,17,16,5,GOLD);m.box(18,16,2,19,17,3,BLUE);m.box(18,17,4,19,17,4,CAN);m.box(15,18,2,16,19,3,GOLD2);m.box(16,18,4,16,19,4,RED);
  [[1,1],[1,8],[8,1]].forEach(function(p){for(var z=2;z<=8;z++)m.set(p[0],p[1],z,'#2b2b38');m.set(p[0],p[1],9,WARM);m.set(p[0],p[1],10,'#2b2b38')});
  return m};
V.d_seal=function(){var m=D1();cyl(m,4.5,4.5,1,2,4,C.shell);cyl(m,4.5,4.5,2,2,3,C.water);dome(m,4.5,4.5,3,2,C.seal);m.box(4,4,5,5,5,8,C.seal);m.set(4,6,8,C.dark);m.set(4,4,9,C.sirR);m.set(4,4,10,C.white);return m};
V.d_jlan=function(){var m=D1();m.box(3,3,1,6,6,2,C.stone);for(var z=3;z<=12;z++)m.set(4,4,z,C.greyD);[[6,C.orange],[10,C.jelly],[14,C.yel]].forEach(function(q){dome(m,4.5,4.5,q[0],2,q[1]);for(var k=0;k<3;k++)m.set(3+k,4,q[0]-1-k%2,q[1])});return m};
V.d_balloon=function(){var m=D1();for(var z=1;z<=8;z++)m.set(4,4,z,C.white);dome(m,4.5,4.5,9,3,C.sky,C.pink,6);dome(m,2.5,6.5,6,1.5,C.jelly);dome(m,6.5,2.5,7,1.5,C.yel);return m};
V.d_stage=function(){var m=M(2,30);m.box(2,4,1,17,17,3,C.wood);m.box(2,4,4,17,5,14,C.fireR);m.box(2,4,4,3,17,14,C.fireD);m.box(16,4,4,17,17,14,C.fireD);m.box(2,4,15,17,5,15,C.gold);m.box(2,16,13,17,17,15,C.gold);m.box(2,4,15,3,17,15,C.gold);m.box(16,4,15,17,17,15,C.gold);m.box(4,16,12,15,16,12,C.fireR);[[6,10],[13,12]].forEach(function(p){m.set(p[0],p[1],4,C.yel);m.set(p[0],p[1],5,C.white)});return m};
/* ---------- 건물별 소품(2배 좌표, 앞쪽 = y 큰 쪽 · 바닥 윗면 z=4) ---------- */
function car(m,x0,y0,len,body,top,deco){var W2=4;m.box(x0,y0,4,x0+len,y0+W2-1,7,body);m.box(x0+2,y0,8,x0+len-3,y0+W2-1,9,top||body);m.box(x0+3,y0,8,x0+len-4,y0,9,'#bfe6ff');m.box(x0+3,y0+W2-1,8,x0+len-4,y0+W2-1,9,'#bfe6ff');
  [[x0+1,y0-1],[x0+len-2,y0-1],[x0+1,y0+W2],[x0+len-2,y0+W2]].forEach(function(p){m.box(p[0],p[1],4,p[0]+1,p[1],5,'#2b2b38')});m.set(x0+len,y0+1,6,'#fff3b0');m.set(x0+len,y0+2,6,'#fff3b0');if(deco)deco(x0,y0,len)}
var POST={
 fire:function(m){car(m,20,33,13,C.fireR,C.fireR,function(x,y,l){m.box(x+2,y+1,10,x+l-2,y+2,10,C.grey);for(var k=x+2;k<=x+l-2;k+=2)m.set(k,y+1,11,C.grey);m.box(x+1,y+3,6,x+l-1,y+3,6,C.white);m.set(x+5,y+1,10,C.sirB);m.set(x+6,y+2,10,C.sirR)})},
 police:function(m){car(m,24,33,10,C.navy,C.white,function(x,y,l){m.box(x,y+3,6,x+l,y+3,6,C.white);m.set(x+4,y+1,10,C.sirR);m.set(x+5,y+2,10,C.sirB)})},
 clinic:function(m){car(m,26,33,10,C.white,C.white,function(x,y,l){m.box(x,y+3,5,x+l,y+3,5,C.redX);m.set(x+5,y+3,7,C.redX);m.set(x+4,y+3,7,C.redX);m.set(x+6,y+3,7,C.redX);m.set(x+5,y+3,8,C.redX);m.set(x+5,y+3,6,C.redX);m.set(x+5,y+1,10,C.sirR)})},
 school:function(m){/* 미끄럼틀 · 그네 */for(var z=4;z<=11;z++){m.set(28,33,z,C.metal);m.set(28,36,z,C.metal)}for(var k=0;k<6;k++)m.box(29+k,33,11-k,29+k,36,11-k,C.sirR);for(var z2=5;z2<=10;z2+=2)m.box(27,34,z2,27,35,z2,C.yel);
   for(var z3=4;z3<=12;z3++){m.set(36,32,z3,C.wood);m.set(36,37,z3,C.wood)}m.box(36,32,12,36,37,12,C.wood);for(var z4=7;z4<=11;z4++)m.set(36,34,z4,'#6b6b6b');m.box(36,34,6,36,35,6,C.flag)},
 factory:function(m){/* 컨베이어 + 경단 상자 */m.box(20,34,4,37,36,5,C.greyD);m.box(20,34,6,37,36,6,'#3a3a44');for(var x=21;x<=36;x+=4){m.box(x,34,7,x+2,36,9,C.wood);m.set(x+1,35,10,'#ff9fb2')}},
 diner:function(m){/* 파라솔 */[[6,34],[28,34]].forEach(function(p){for(var z=4;z<=11;z++)m.set(p[0],p[1],z,C.white);for(var a=0;a<12;a++){var an=a/12*Math.PI*2;for(var r=1;r<=3;r++)m.set(Math.round(p[0]+Math.cos(an)*r),Math.round(p[1]+Math.sin(an)*r),12-(r>2?1:0),a%2?C.orange:C.white)}})},
 farm:function(m){/* 허수아비 물고기 */for(var z=4;z<=12;z++)m.set(34,8,z,C.wood);m.box(31,8,10,37,8,10,C.wood);m.box(33,7,12,35,9,14,C.yel);m.set(34,9,13,C.dark);m.box(32,7,15,36,9,15,C.roofR)},
 turtle:function(m){/* 짐 실은 거북 */m.box(4,32,5,11,37,7,C.roofG);m.box(5,33,8,10,36,8,'#3e8f50');m.box(12,34,5,13,35,6,C.roofG);m.set(13,34,6,C.dark);m.box(6,33,9,8,35,11,C.wood)}
};
Object.keys(POST).forEach(function(k){var f=V[k];V[k]=function(t,s,kk){var m=f(t,s,kk);if(m){var pp=m.post2;m.post2=function(mm){if(pp)pp(mm);POST[k](mm)}}return m}});
/* ---------- 땅: 바위(🪨 치우면 산호석) · 다시마 덤불(🌿 치우면 다시마) — 3모양씩 ---------- */
[0,1,2].forEach(function(v){SZ['t_rock'+v]=1;SZ['t_bush'+v]=1;
  V['t_rock'+v]=function(){var m=M(1,16);m.noHi=1;var rnd=vxRnd(11+v*7);[[4.5,4.5,3.2,4+v],[2.5,6,1.8,2],[6.5,3,2,3-v%2]].forEach(function(q,i){if(i===2&&v===0)return;for(var z=0;z<q[3];z++){var r=q[2]*Math.sqrt(1-z/(q[3]+.6));cyl(m,q[0],q[1],z,z,r,(z+i)%2?C.st:C.st2)}});
    for(var k=0;k<6;k++){var x=R(2+rnd()*6),y=R(2+rnd()*6),zt=m.top(x,y);if(zt>1)m.set(x,y,zt-1,C.stH)}m.set(4,4,m.top(4,4),C.kelp);return m};
  V['t_bush'+v]=function(){var m=M(1,18),rnd=vxRnd(5+v*9);for(var k=0;k<6+v;k++){var x=R(2+rnd()*6),y=R(2+rnd()*6),h=4+R(rnd()*6);kelp(m,x,y,h,0);for(var z=1;z<h;z+=2){m.set(x+(z%4?1:-1),y,z,C.kelp);m.set(x,y+(z%4?-1:1),z+1,C.kelpD)}}if(v===1)coral(m,3,7,0);if(v===2){m.set(6,6,0,C.shell);m.set(7,6,0,C.shell)}return m}});
/* 열차 정거장 · 기타 이름은 transit.js 등에서 추가되는 장식 — 모형 없으면 예전 그림 그대로 */
})();
function vxRnd(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
