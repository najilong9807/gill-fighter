/* ===== 1.1.37 👑 왕관 활용 + 🧥 망토 (work/parts/crown_1137.js — parts_inject.py 로 index.html · patch_add 에 들어감) =====
   늑구 '왕관 활용법' → 추천 3개 + '물고기 꾸미기 템에 망토도'
   ① 랭킹 보드: 이름 앞 왕관 등급(Ⅰ~Ⅷ, 싱글 최고 점수 — 1.1.32 왕관 등급길과 같은 기준) · 이름 뒤 '👑N'(역대 주간 1위 횟수) · Ⅳ 이상은 이름 테두리 색
      서버 rpc gf_top_cc2(ct · w1 를 더 줌, 없으면 예전 gf_top_cc 로) · 내 횟수는 rpc gf_my_crown (sql/gf_crown.sql)
   ② 주간 1위 전용 꾸미기(상점에서 못 삼): 1회 챔피언 리본(효과) · 3회 금 트로피(펫) · 5회 챔피언 왕관(모자) · 10회 전설 챔피언 망토(망토)
      주간 1위 = 끝난 주마다 싱글 · 대전 · 퍼즐 클래식 주간 1등. save.wk1(줄지 않음)
   ③ 꾸미기 새 칸 '망토' + 망토 5종(진주 3 · 보석 2). 몸 뒤에 그려져 헤엄치면 펄럭임
   능력치 없음(대전 공정성 그대로) ===== */
(function(){try{
var CCOL=['#FF8A80','#F5C9A0','#CFD8DC','#FFD54F','#FF5470','#4FA3FF','#B9F2FF','#8C6CFF'],RM=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ','Ⅶ','Ⅷ'];
/* 망토: 1.1.37 에선 뺌(늑구 '이번 업뎃에서 일단 망토 빼고' — 물고기 체형별 핏이 안 맞음, 1.1.38 에서 핏 맞춰 켬) */
var CAPE_ON=true;
var CH=[{id:'ch_ribbon',n:1},{id:'ch_trophy',n:3},{id:'ch_crown',n:5}].concat(CAPE_ON?[{id:'ch_cape',n:10}]:[]),CHN={};CH.forEach(function(o){CHN[o.id]=o.n});
function fmN(k,n){return T(k).replace('{n}',nf(n))}
function myTier(){try{return window.GF_CROWN?GF_CROWN()|0:0}catch(e){return 0}}
function wk1(){return Math.max(0,save.wk1|0)}

/* ---------- 망토: 색 · 무늬 ---------- */
var CAPE={
  cp_red:{va:'#C9464B',vb:'#6E1A22',a:'#FF4A42',b:'#B3122B',l:'#FFFFFF',tr:'#FFFFFF',fur:'#FFFFFF',pom:'#E6ECF2',in:'#7E0F1E'},
  cp_weed:{a:'#6BD878',b:'#1E6B3A',l:'#C8F58A',tr:'#B8F07A',leaf:1,in:'#235E35'},
  cp_night:{a:'#4A5FC8',b:'#121842',l:'#9FC0FF',tr:'#E6ECFF',star:1,in:'#232A66'},
  cp_pirate:{a:'#3A3E50',b:'#0E0F16',l:'#D8343E',tr:'#E0B040',skull:1,in:'#6E1420'},
  cp_dragon:{a:'#FFE59A',b:'#D47F12',l:'#E5386B',tr:'#FFF6D0',scale:1,in:'#A4520F'},
  ch_cape:{a:'#C08CFF',b:'#3A137A',l:'#FFD54F',tr:'#FFD54F',champ:1,in:'#4A1F8C'}
};
/* g: accGeom(물고기 기준 길이 len · 높이 ht · 머리 윗면 hx,hy), 물고기 몸 좌표계(앞 +x, 위 -y) */
function capePath(g,ph){var L=g.len,H=g.ht,ax=g.hx-L*.1,ay=g.hy+H*.06,Lc=L*.95,top=[],bot=[],i,N=12;
  /* 윗단은 등 위로 떠오르며 펄럭, 아랫단은 몸 뒤(가려짐) → 등에 두른 망토가 꼬리 뒤로 날리는 모양 */
  for(i=0;i<=N;i++){var u=i/N,w=Math.sin(ph-u*3.2)*H*.16*u,w2=Math.sin(ph*1.3-u*2.6+1)*H*.06*u;
    top.push([ax-Lc*u,ay-H*(.1+.62*u-.3*u*u)+w*.8+w2]);
    bot.push([ax-L*.02-Lc*u*.98,ay+H*(.16+.1*u)+w+w2*.5])}
  return {top:top,bot:bot,ax:ax,ay:ay}}
/* 1.1.38 핏: 물고기 그림의 실제 등선(윗 윤곽)을 읽어 그 위에 망토를 얹음 — 체형마다 길이 · 높이가 따라감 */
var CAPE_NO={float:1,horse:1,manta:1,sun:1},CAPE_NO_ID={stingray:1,seaangel:1,moorish:1,giantsquid:1};
/* 12/2 늑구 '두 개만 넣어' — 망토는 그림을 만든 흰동가리 · 베타만 입음(CSPR). 다른 물고기 그림이 생기면 CSPR 에 넣으면 됨 */
function capeOK(L){return !!L&&!!CSPR[L.id]&&!CAPE_NO[L.kind]&&!CAPE_NO_ID[L.id]}
function capeProf(spr){if(spr.cpf!==undefined)return spr.cpf;var im=spr.img,W=96,Hh=Math.max(8,Math.round(96*im.height/im.width)),cc=document.createElement('canvas'),x,d,i,j;cc.width=W;cc.height=Hh;x=cc.getContext('2d');x.drawImage(im,0,0,W,Hh);
  try{d=x.getImageData(0,0,W,Hh).data}catch(e){try{cvFree(cc)}catch(_){}return spr.cpf=null}try{cvFree(cc)}catch(_){}
  var top=[],bot=[],xl=W,xr=-1;for(i=0;i<W;i++){top[i]=-1;bot[i]=-1;for(j=0;j<Hh;j++)if(d[(j*W+i)*4+3]>110){if(top[i]<0)top[i]=j;bot[i]=j}if(top[i]>=0){if(i<xl)xl=i;if(i>xr)xr=i}}
  if(xr<=xl)return spr.cpf=null;
  /* 몸통 두께가 얇은 칸(지느러미 끝 · 수염 · 꼬리 실)은 빼고, 등지느러미 가시가 튀지 않게 가운데값으로 고름 */
  var th=[],mx=0;for(i=xl;i<=xr;i++){th[i]=top[i]>=0?bot[i]-top[i]:0;if(th[i]>mx)mx=th[i]}
  var bl=xl,br=xr;while(bl<xr&&th[bl]<mx*.28)bl++;while(br>bl&&th[br]<mx*.28)br--;
  var T=[],B=[];for(i=0;i<W;i++){var a=[],b=[];for(j=i-3;j<=i+3;j++)if(j>=bl&&j<=br&&top[j]>=0){a.push(top[j]);b.push(bot[j])}if(a.length){a.sort(function(p,q){return p-q});b.sort(function(p,q){return p-q});T[i]=a[a.length>>1]/Hh-.5;B[i]=b[b.length>>1]/Hh-.5}else T[i]=B[i]=null}
  /* 실제 등선: 윗 윤곽(픽셀 행)에서 폭 좁은 위쪽 튀어나옴(등지느러미 · 가시)을 '열기'(넓은 창 최댓값 → 최솟값)로 깎고 부드럽게 — 망토는 이 선에 붙고, 지느러미는 망토 구멍으로 나온 것처럼 위에 다시 그림 */
  /* 12/1 큰 지느러미(돛새치 돛 · 날치 날개 · 베타): 윗선이 한 칸 사이에 확 뛰어오르면(몸 높이 7%↑) 지느러미 시작 → 다시 원래 높이 근처(12% 안)로 돌아오는 곳까지를 지느러미로 보고 그 사이는 양 끝을 잇는 직선으로 바꿈. 아랫선(배 · 뒷지느러미)도 거꾸로 같게 */
  function deFin(arr,sg,oth,mxs){var o=arr.slice(),J=Hh*.07,Rt=Hh*.12,k,e;for(var a2=Math.max(bl,xl)+1;a2<=br;a2++){if(o[a2]<0||o[a2-1]<0)continue;if((arr[a2]-arr[a2-1])*sg<-J){/* 반대쪽 윤곽도 같이 크게 벌어지면 몸이 굵어지는 것(나비고기 · 엔젤 꼬리자루 → 몸) — 지느러미 아님 */var ob=oth[Math.max(xl,a2-5)],oa=oth[Math.min(xr,a2+4)];var sb2=arr[Math.max(xl,a2-5)],sa2=arr[Math.min(xr,a2+4)];if(ob>=0&&oa>=0&&sb2>=0&&sa2>=0&&(oa-ob)*sg>.6*Math.abs(sa2-sb2))continue;var base=arr[a2-1];e=-1;for(k=a2+1;k<=xr;k++)if(arr[k]>=0&&(arr[k]-base)*sg>-Rt){e=k;break}
      if(e<0||e-a2>mxs*(br-bl))continue;for(k=a2;k<e;k++)o[k]=base+(arr[e]-base)*(k-a2+1)/(e-a2+1);a2=e}}return o}
  var top0=top;top=deFin(top0,1,bot,.72);var botF=deFin(bot,-1,top0,.3);
  var hw=Math.max(3,Math.round((br-bl)*.16)),er=[],op=[],OT=[],q2;for(i=bl;i<=br;i++){var m1=-1;for(q2=Math.max(bl,i-hw);q2<=Math.min(br,i+hw);q2++)if(top[q2]>=0&&top[q2]>m1)m1=top[q2];er[i]=m1}
  for(i=bl;i<=br;i++){var m2=1e9;for(q2=Math.max(bl,i-hw);q2<=Math.min(br,i+hw);q2++)if(er[q2]>=0&&er[q2]<m2)m2=er[q2];op[i]=m2}
  for(i=0;i<W;i++){if(i<bl||i>br){OT[i]=null;continue}var sm=0,n2=0;for(q2=i-3;q2<=i+3;q2++)if(q2>=bl&&q2<=br){sm+=op[q2];n2++}OT[i]=sm/n2/Hh-.5}
  var OB=[];for(i=0;i<W;i++){if(i<bl||i>br){OB[i]=null;continue}var sb=0,nb=0;for(q2=i-3;q2<=i+3;q2++)if(q2>=bl&&q2<=br&&botF[q2]>=0){sb+=botF[q2];nb++}OB[i]=nb?sb/nb/Hh-.5:null}top=top0;

  return spr.cpf={W:W,bl:bl,br:br,T:T,B:B,OT:OT,OB:OB,mx:mx/Hh}}
/* 기본 치수: 몸 윤곽 · 목(눈 뒤) 위치 · 망토 높이 */
/* 화면 아래(중력)를 물고기 몸 좌표계로: fishFrame 과 같은 뒤집기 규칙 */
function gLoc(ang){var fl=Math.cos(ang)<0;return [Math.sin(ang),fl?-Math.cos(ang):Math.cos(ang)]}
function capeFit(L,s,o){var spr=SPRITES[L.id];if(!spr||!spr.ok)return null;var pf=capeProf(spr);if(!pf)return null;var dm=spriteDims(spr,s*(o&&o.puff?1.2:1)),w=dm[0],h=dm[1],W=pf.W;
  function at(k,arr){k=Math.max(pf.bl,Math.min(pf.br,Math.round(k)));var v=arr[k],q;for(q=1;v==null&&q<10;q++)v=arr[k-q]!=null?arr[k-q]:arr[k+q];return v==null?0:v}
  function kx(x){return (x/w+.5)*W-.5}
  var xb=((pf.bl+.5)/W-.5)*w,xh=((pf.br+.5)/W-.5)*w,Lb=xh-xb,bodyH=pf.mx*h,g=null;try{g=accGeom(L,s,o||{})}catch(e){}
  /* 목 = 눈 바로 뒤(아가미 자리) — 망토를 목 뒤에 걸고 앞에서 끈으로 묶음 */
  var nx=g&&g.ex!=null?g.ex-Math.max((g.E||s*.12)*2.4,Lb*.13):xb+Lb*.68;nx=Math.max(xb+Lb*.52,Math.min(xh-Lb*.14,nx));
  var nTop=(pf.OT?Math.max(at(kx(nx),pf.T),at(kx(nx),pf.OT)):at(kx(nx),pf.T))*h,nBot=at(kx(nx),pf.B)*h,eBot=g&&g.ex!=null?at(kx(g.ex),pf.B)*h:nBot;nBot=Math.min(nBot,Math.max(eBot,nTop+(eBot-nTop)*1.05));var Hc=Math.max(s*.34,Math.min(bodyH*.5,Lb*.2,s*.95));
  return {pf:pf,w:w,h:h,at:at,kx:kx,xb:xb,xh:xh,Lb:Lb,Hc:Hc,nx:nx,nTop:nTop,nBot:nBot,ex:g&&g.ex!=null?g.ex:xh}}
function capePathFit(L,s,o,ph,gv){var F=capeFit(L,s,o);if(!F)return null;gv=gv||[0,1];var pf=F.pf,h=F.h,at=F.at,kx=F.kx,Lb=F.Lb,Hc=F.Hc,xa=F.nx,xt=F.xb-Lb*.12,top=[],bot=[],i,N=12;
  /* 윗단 기준선은 목 → 꼬리 위까지 매끈한 곡선(등지느러미 가시 무시), 아랫단은 몸 윤곽 안쪽(가려짐) */
  var kT=pf.bl+(pf.br-pf.bl)*.1,bA=F.nTop,bT=Math.max(at(kT,pf.T)*h,bA),xT=((kT+.5)/pf.W-.5)*F.w;
  for(i=0;i<=N;i++){var u=i/N,xx=xa+(xt-xa)*u,k=kx(xx),ub=Math.max(0,Math.min(1,(xa-xx)/((xa-xT)||1))),base=bA+(bT-bA)*(ub*ub*(3-2*ub)),thk=(at(k,pf.B)-at(k,pf.T))*h,inb=xx>=F.xb,real=at(k,pf.T)*h;
    /* 펄럭임: 목은 묶여 있어 거의 안 움직이고 끝단으로 갈수록 크게 */var w1=Math.sin(ph-u*3.2)*Hc*.36*u*u,w2=Math.sin(ph*1.3-u*2.6+1)*Hc*.18*u;
    top.push([xx,base-Hc*(.12+.88*Math.pow(u,.7))+w1*.8+w2]);
    var hem=Math.sin(ph*1.2-u*6)*thk*.035*(.3+u)+Math.max(0,Math.sin(u*Math.PI*5+.6))*thk*.07*(.4+u);bot.push([xx-Lb*.01,(inb?real+thk*.42+hem:base+Hc*.3)+w1*.9+w2*.5]);
    /* 중력: 목에서 멀수록 화면 아래로 처짐(위로 헤엄치면 꼬리 쪽, 비스듬하면 아래로 늘어짐) — 몸에 붙은 앞쪽은 덜 */var sg=Hc*.55*u*u,sgb=inb?sg*.35:sg;top[i][0]+=gv[0]*sg*.7;top[i][1]+=gv[1]*sg*.35;bot[i][0]+=gv[0]*sgb*.7;bot[i][1]+=gv[1]*sgb*.35}
  return {top:top,bot:bot,ax:top[0][0],ay:(top[0][1]+bot[0][1])/2,len:Lb*1.15,ht:Hc/.42,F:F}}
/* 앞쪽 목끈 · 리본 매듭 · 방울 2개(몸 앞, 모자 · 안경보다는 뒤) — 핀이 없으니 목에 둘러 묶은 모양 */
function drawCollar(c,id,F,ph,gv){gv=gv||[0,1];var ga=Math.atan2(gv[1],gv[0]);var C=CAPE[id];if(!C||!F)return;var th=Math.max(4,F.nBot-F.nTop),bw=Math.max(1.4,Math.min(th*.07,F.Hc*.18)),ol2=Math.max(.9,bw*.3),
  x0=F.nx-th*.02,y0=F.nTop+th*.54,bx=Math.min(F.nx+th*.08,F.nx+(F.ex-F.nx)*.5),by=F.nBot+th*.02,i;
  c.lineCap='round';c.lineJoin='round';
  /* 목끈: 망토 앞 끝(목 옆) → 목을 감아 목 밑(턱 아래) 매듭 */
  c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(F.nx-th*.02,F.nTop+th*.75,bx,by);c.lineWidth=bw+ol2*2;c.strokeStyle='#0B2C4A';c.stroke();c.lineWidth=bw;c.strokeStyle=C.a;c.stroke();
  c.beginPath();c.moveTo(x0+bw*.25,y0);c.quadraticCurveTo(F.nx-th*.02+bw*.25,F.nTop+th*.75,bx,by-bw*.3);c.lineWidth=bw*.28;c.strokeStyle=C.champ?'#FFE27A':'rgba(255,255,255,.45)';c.stroke();
  /* 늘어진 끈 2줄 + 방울 — 몸 아래로 매달려 헤엄치면 흔들 */var Lr=th*.3+bw*2,pr=Math.max(2.2,Math.min(th*.08,F.Hc*.22));
  for(i=0;i<2;i++){var a=ga+(i?.38:-.18)+Math.sin(ph*.9+i*1.7)*.3,ex=bx+Math.cos(a)*Lr*(i?.82:1),ey=by+Math.sin(a)*Lr*(i?.82:1),mx=(bx+ex)/2+Math.sin(ph+i)*th*.04,my=(by+ey)/2;
    c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(mx,my,ex,ey);c.lineWidth=bw*.6+ol2*2;c.strokeStyle='#0B2C4A';c.stroke();c.lineWidth=bw*.6;c.strokeStyle=C.a;c.stroke();
    var py=ey+pr*.7,k;c.beginPath();c.arc(ex,py,pr+ol2,0,Math.PI*2);c.fillStyle='#0B2C4A';c.fill();
    for(k=0;k<7;k++){var aa=k/7*Math.PI*2+i;c.beginPath();c.arc(ex+Math.cos(aa)*pr*.55,py+Math.sin(aa)*pr*.55,pr*.55,0,Math.PI*2);c.fillStyle=C.pom||'#E6ECF2';c.fill()}
    var gr=c.createRadialGradient(ex-pr*.3,py-pr*.35,pr*.1,ex,py,pr);gr.addColorStop(0,'#FFFFFF');gr.addColorStop(1,'rgba(255,255,255,0)');c.beginPath();c.arc(ex,py,pr*.85,0,Math.PI*2);c.fillStyle=gr;c.fill()}
  /* 리본 매듭(목 밑) */[-1,1].forEach(function(sg){c.save();c.translate(bx,by);c.rotate(sg*.55-.2);c.beginPath();c.ellipse(sg*th*.08,0,th*.085,th*.048,0,0,Math.PI*2);c.fillStyle=C.a;c.fill();c.lineWidth=ol2;c.strokeStyle='#0B2C4A';c.stroke();c.beginPath();c.ellipse(sg*th*.095,-th*.012,th*.038,th*.015,0,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.45)';c.fill();c.restore()});
  c.beginPath();c.arc(bx,by,Math.max(1.5,th*.034),0,Math.PI*2);c.fillStyle=C.b;c.fill();c.lineWidth=ol2;c.strokeStyle='#0B2C4A';c.stroke()}
/* 망토 반대쪽 반(몸 뒤): 등 너머로 넘어가 물속에서 부풀어 오른 천 — 안쪽 면(어두운 안감색)이 보여 입체감 */
function drawCapeFar(c,id,P,ph){var C=CAPE[id];if(!C||!P||!P.F)return;var F=P.F,Hc=F.Hc,Lb=F.Lb,N=P.top.length-1,i,T2=[],B2=[];
  for(i=0;i<=N;i++){var u=i/N,lift=Hc*(.1+.2*u)+Math.sin(ph*1.15-u*3+.8)*Hc*.1*u;T2.push([P.top[i][0]-Lb*.05*u,P.top[i][1]-lift]);B2.push([P.bot[i][0]-Lb*.05*u,P.bot[i][1]])}
  var Q={top:T2,bot:B2},lw=Math.max(1,Hc*.05),yT=Math.min.apply(null,T2.map(function(p){return p[1]})),gr=c.createLinearGradient(0,yT,0,F.nTop+Hc*.4);gr.addColorStop(0,C.in||C.b);gr.addColorStop(1,'#0B1A2E');
  c.save();capeTrace(c,Q);c.fillStyle=gr;c.fill();c.clip();
  for(var fk=0;fk<4;fk++){var fi=Math.round((fk+.6)/4.2*N),ft=T2[fi],fb=B2[fi],fw=Math.abs(T2[0][0]-T2[N][0])/9;var g2=c.createLinearGradient(ft[0]-fw,0,ft[0]+fw,0);g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(.4,'rgba(255,255,255,.12)');g2.addColorStop(.6,'rgba(0,0,0,.25)');g2.addColorStop(1,'rgba(0,0,0,0)');c.beginPath();c.moveTo(ft[0]-fw,ft[1]-Hc);c.lineTo(ft[0]+fw,ft[1]-Hc);c.lineTo(fb[0]+fw-Hc*.2,fb[1]);c.lineTo(fb[0]-fw-Hc*.2,fb[1]);c.closePath();c.fillStyle=g2;c.fill()}
  c.restore();c.save();capeTrace(c,Q);c.lineWidth=lw;c.strokeStyle='#0B2C4A';c.lineJoin='round';c.stroke();c.restore();
  /* 바깥 면 테두리(윗단 장식선이 넘어가는 자리) */c.beginPath();c.moveTo(T2[0][0],T2[0][1]);for(i=1;i<=N;i++)c.lineTo(T2[i][0],T2[i][1]);c.lineWidth=Hc*.07;c.strokeStyle=C.champ?'#FFD54F':C.tr;c.globalAlpha*=.8;c.stroke();c.globalAlpha/=.8}
/* ===== 망토 3차 구조: 목 한 점에 모여 매달리고, 뒤로 갈수록 부채처럼 넓어지며 몸에서 떨어져 날림(몸 뒤 레이어) + 어깨를 감싼 앞자락 · 목 밑 매듭(몸 앞) ===== */
function capeFan(F,ph,gv){var th=Math.max(4,F.nBot-F.nTop),Hc=F.Hc,nx=F.nx,Lc=(nx-F.xb)+F.Lb*.22,N=14,T=[],B=[],i;gv=gv||[0,1];
  var at=[nx+th*.04,F.nTop+th*.06],ab=[nx-th*.03,F.nTop+th*.6];
  for(i=0;i<=N;i++){var u=i/N,x=nx-Lc*u,w=Math.sin(ph-u*4.2)*Hc*.34*Math.pow(u,1.3),w2=Math.sin(ph*1.4-u*3+1)*Hc*.12*u,
      up=(Hc*.95+th*.12)*Math.pow(u,.85),dn=(th*.5+Hc*.6)*Math.pow(u,1.1),sg=Hc*.6*u*u,gx=gv[0]*sg*.7,gy=gv[1]*sg*.5;
    T.push([x+(at[0]-nx)*(1-u)+gx,at[1]-up+w+w2+gy]);B.push([x+(ab[0]-nx)*(1-u)+th*.06*u+gx,ab[1]+dn+w*1.1-w2+gy])}
  /* 끝단: 물결 4개(뒤로 볼록), 펄럭임 따라 움직임 */var H=[],e0=T[N],e1=B[N],k;for(k=0;k<=16;k++){var v=k/16,bx=e0[0]+(e1[0]-e0[0])*v,by=e0[1]+(e1[1]-e0[1])*v,bul=-Math.abs(Math.sin(v*Math.PI*4+ph*.6))*Hc*.18-Math.sin(v*Math.PI)*Hc*.12;H.push([bx+bul,by])}
  return {T:T,B:B,H:H,nc:[nx-th*.02,F.nTop+th*.32],th:th,Hc:Hc,F:F}}
function fanTrace(c,Q){var i,T=Q.T,B=Q.B,H=Q.H;c.beginPath();c.moveTo(T[0][0],T[0][1]);for(i=1;i<T.length;i++){var a=T[i-1],b=T[i];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}c.lineTo(T[T.length-1][0],T[T.length-1][1]);
  for(i=1;i<H.length;i++)c.lineTo(H[i][0],H[i][1]);for(i=B.length-2;i>=0;i--){var p=B[i+1],q=B[i];c.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}c.lineTo(B[0][0],B[0][1]);c.closePath()}
function drawCapeFan(c,id,Q,ph){var C=CAPE[id];if(!C||!Q)return;var Hc=Q.Hc,th=Q.th,lw=Math.max(1.1,Hc*.05),nc=Q.nc,i,N=Q.T.length-1,H=Q.H,R=Math.hypot(H[8][0]-nc[0],H[8][1]-nc[1]);
  c.save();c.translate(0,Hc*.05);fanTrace(c,Q);c.fillStyle='rgba(0,20,40,.22)';c.fill();c.restore();
  var rg=c.createRadialGradient(nc[0],nc[1],th*.1,nc[0],nc[1],R*1.05);rg.addColorStop(0,C.a);rg.addColorStop(1,C.b);
  c.save();fanTrace(c,Q);c.fillStyle=rg;c.fill();c.clip();
  /* 목에서 퍼지는 주름 6개(펄럭임 따라 조금씩 움직임) */var FF=[.16,.37,.6,.82];for(var j=1;j<=4;j++){var f=FF[j-1]+.04*Math.sin(ph*.7+j*1.3),hi=Math.max(0,Math.min(16,f*16)),h0=H[Math.floor(hi)],h1=H[Math.min(16,Math.floor(hi)+1)],fr=hi-Math.floor(hi),hx=h0[0]+(h1[0]-h0[0])*fr,hy=h0[1]+(h1[1]-h0[1])*fr,
      dx=hx-nc[0],dy=hy-nc[1],dl=Math.hypot(dx,dy)||1,px=-dy/dl,py=dx/dl,wd=R*.13,gg=c.createLinearGradient(hx-px*wd,hy-py*wd,hx+px*wd,hy+py*wd);
    gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(.35,'rgba(255,255,255,.13)');gg.addColorStop(.62,'rgba(0,0,0,.24)');gg.addColorStop(1,'rgba(0,0,0,0)');
    /* 주름은 목에서 조금 떨어진 곳부터 시작해 휘어짐(부채살처럼 한 점에 모이지 않게) */var sx=nc[0]+dx*.3,sy=nc[1]+dy*.3,cx2=nc[0]+dx*.65+px*wd*.6*Math.sin(ph+j),cy2=nc[1]+dy*.65+py*wd*.6*Math.sin(ph+j);
    c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(cx2+px*wd*.5,cy2+py*wd*.5,hx+px*wd*1.3,hy+py*wd*1.3);c.lineTo(hx-px*wd*1.3,hy-py*wd*1.3);c.quadraticCurveTo(cx2-px*wd*.5,cy2-py*wd*.5,sx,sy);c.closePath();c.fillStyle=gg;c.fill()}
  /* 무늬 */var mi=Math.round(N*.62),mT=Q.T[mi],mB=Q.B[mi],mx=(mT[0]+mB[0])/2,my=mT[1]+(mB[1]-mT[1])*.42,ms=Hc*.55;
  if(C.star)for(i=0;i<8;i++){var a=i*2.4,rr=ms*(.4+.6*((i*37)%10)/10),tw=.6+.4*Math.sin(ph*2+i*1.7);c.fillStyle=i%3?'#FFF6C0':'#FFFFFF';star4(c,mx+Math.cos(a)*rr*1.6,my+Math.sin(a)*rr*1.3,Hc*(.05+.04*tw));c.fill()}
  if(C.leaf)for(i=0;i<3;i++){c.beginPath();c.ellipse(mx-ms*.6+i*ms*.6,my+(i%2?ms*.4:-ms*.2),ms*.18,ms*.36,(i-1)*.5,0,Math.PI*2);c.fillStyle='rgba(200,245,140,.5)';c.fill()}
  if(C.scale)for(var r2=0;r2<3;r2++)for(var k2=-2;k2<=2;k2++){c.beginPath();c.arc(mx+k2*ms*.32+(r2%2)*ms*.16,my-ms*.3+r2*ms*.3,ms*.16,0,Math.PI);c.lineWidth=Hc*.03;c.strokeStyle='rgba(150,70,0,.4)';c.stroke()}
  if(C.skull){var kr=ms*.32;c.beginPath();c.arc(mx,my,kr,0,Math.PI*2);c.fillStyle='#F4F1E6';c.fill();c.fillRect(mx-kr*.55,my+kr*.6,kr*1.1,kr*.55);c.fillStyle='#14161F';c.beginPath();c.arc(mx-kr*.38,my,kr*.26,0,Math.PI*2);c.arc(mx+kr*.38,my,kr*.26,0,Math.PI*2);c.fill()}
  if(C.champ){var cr=ms*.38;c.beginPath();c.moveTo(mx-cr,my+cr*.5);c.lineTo(mx-cr*1.1,my-cr*.6);c.lineTo(mx-cr*.45,my-cr*.1);c.lineTo(mx,my-cr*.9);c.lineTo(mx+cr*.45,my-cr*.1);c.lineTo(mx+cr*1.1,my-cr*.6);c.lineTo(mx+cr,my+cr*.5);c.closePath();c.fillStyle='#FFD54F';c.fill();c.lineWidth=Hc*.03;c.strokeStyle='#8A5E00';c.stroke();
    for(i=0;i<6;i++){var tw2=Math.max(0,Math.sin(ph*1.6+i*2.3));if(tw2>.3){c.fillStyle='#FFFBE0';star4(c,mx+Math.cos(i*1.1)*ms*1.3,my+Math.sin(i*1.1)*ms,Hc*.09*tw2);c.fill()}}}
  /* 윗단이 말려 안감이 보임(펄럭일 때) */c.beginPath();for(i=0;i<=N;i++){var p=Q.T[i],cu=Math.max(0,Math.cos(ph-i/N*4.2))*Hc*.16*(i/N);i?c.lineTo(p[0],p[1]+cu):c.moveTo(p[0],p[1]+cu)}for(i=N;i>=0;i--)c.lineTo(Q.T[i][0],Q.T[i][1]-1);c.closePath();c.fillStyle=C.in||C.b;c.fill();
  try{var pat=capeWeave();if(pat){c.globalAlpha*=.18;c.fillStyle=pat;c.fillRect(Q.H[0][0]-Hc*2,Q.T[N][1]-Hc*2,(nc[0]-Q.H[0][0])+Hc*4,(Q.B[N][1]-Q.T[N][1])+Hc*4);c.globalAlpha/=.18}}catch(x){}
  c.restore();
  c.save();fanTrace(c,Q);c.lineWidth=lw;c.strokeStyle='#0B2C4A';c.lineJoin='round';c.stroke();c.restore();
  c.beginPath();c.moveTo(Q.T[0][0],Q.T[0][1]);for(i=1;i<=N;i++)c.lineTo(Q.T[i][0],Q.T[i][1]);c.lineWidth=Hc*(C.champ?.08:.055);c.strokeStyle=C.tr;c.lineCap='round';c.stroke();
  if(C.fur){var fw=Hc*.24,FP=[];for(i=0;i<H.length;i++)FP.push(H[i]);for(i=N;i>=Math.floor(N*.45);i--)FP.push(Q.B[i]);
    FP.forEach(function(p){c.beginPath();c.arc(p[0],p[1]+fw*.2,fw*.78,0,Math.PI*2);c.fillStyle='rgba(11,44,74,.45)';c.fill()});
    FP.forEach(function(p,k){c.beginPath();c.arc(p[0],p[1],fw*(.6+.14*((k*7)%3)),0,Math.PI*2);c.fillStyle=k%2?'#EEF3F8':'#FFFFFF';c.fill()});
    FP.forEach(function(p){c.beginPath();c.arc(p[0]-fw*.15,p[1]-fw*.18,fw*.2,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.9)';c.fill()})}}
/* 어깨를 감싼 앞자락(몸 앞): 목에서 어깨를 덮고 뒤로 살짝 날림 → 망토가 몸을 감싼 게 보임 */
function drawShoulder(c,id,F,ph,gv){var C=CAPE[id];if(!C||!F)return;var th=Math.max(4,F.nBot-F.nTop),Hc=F.Hc,nx=F.nx,w=Math.sin(ph*1.1)*th*.04,lw=Math.max(1,th*.025),
  p0=[nx+th*.07,F.nTop-th*.02],p1=[nx-th*.42,F.nTop-th*.04+w],p2=[nx-th*.36,F.nTop+th*.46+w],p3=[nx-th*.02,F.nTop+th*.56];
  var gr=c.createLinearGradient(p0[0],p0[1],p2[0],p2[1]);gr.addColorStop(0,C.a);gr.addColorStop(1,C.b);
  c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo((p0[0]+p1[0])/2,p0[1]-th*.12,p1[0],p1[1]);c.quadraticCurveTo(p1[0]-th*.1,(p1[1]+p2[1])/2,p2[0],p2[1]);
  for(var k=1;k<=3;k++){var v=k/3,sx=p2[0]+(p3[0]-p2[0])*v,sy=p2[1]+(p3[1]-p2[1])*v;c.quadraticCurveTo(sx-(p3[0]-p2[0])/6,sy+th*.08,sx,sy)}c.quadraticCurveTo(nx+th*.06,F.nTop+th*.28,p0[0],p0[1]);c.closePath();
  c.fillStyle=gr;c.fill();c.save();c.clip();for(var f=1;f<=2;f++){c.beginPath();c.moveTo(p0[0]-th*.05*f,p0[1]);c.lineTo(p2[0]+(p3[0]-p2[0])*f/3,p2[1]+th*.05);c.lineWidth=th*.04;c.strokeStyle='rgba(0,0,0,.2)';c.stroke()}c.restore();
  c.lineWidth=lw;c.strokeStyle='#0B2C4A';c.stroke();
  c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo((p0[0]+p1[0])/2,p0[1]-th*.12,p1[0],p1[1]);c.lineWidth=Math.max(1.2,th*.04);c.strokeStyle=C.tr;c.stroke();
  if(C.fur){c.beginPath();c.moveTo(p2[0],p2[1]);for(var k2=1;k2<=3;k2++){var v2=k2/3;c.lineTo(p2[0]+(p3[0]-p2[0])*v2,p2[1]+(p3[1]-p2[1])*v2+th*.03)}c.lineWidth=th*.09+lw*2;c.strokeStyle='rgba(11,44,74,.5)';c.lineCap='round';c.stroke();c.lineWidth=th*.09;c.strokeStyle='#FFFFFF';c.stroke()}}
/* ===== 망토 4차: 늑구 참고 그림(빨간 망토) — 몸을 덮어 감싸는 망토: 목(앞단) → 몸 뒤쪽 전체를 덮고 배 아래까지, 꼬리 너머로 날리며 끝이 말려 안감이 보임
   두툼한 흰 털 테두리(앞단 · 밑단 · 끝단) · 부드러운 벨벳 주름 · 목끈에 금 단추 · 턱 밑 흰 방울 ===== */
function cloakPath(F,ph,gv){var pf=F.pf,h=F.h,kx=F.kx,th=Math.max(4,F.nBot-F.nTop),Hc=F.Hc,nx=F.nx,Lb=F.Lb,xe=F.xb-Lb*.3,N=16,T=[],B=[],i,tp=[],bt=[];gv=gv||[0,1];
  /* 몸 윤곽을 넓게(±10칸) 가운데값 → 지느러미 · 가시가 망토 모양을 들쭉날쭉하게 만들지 않게, 그다음 3번 부드럽게 */
  function med(k,arr){var a=[],q;for(q=Math.round(k)-10;q<=Math.round(k)+10;q++)if(q>=pf.bl&&q<=pf.br&&arr[q]!=null)a.push(arr[q]);if(!a.length)return null;a.sort(function(x,y){return x-y});return a[a.length>>1]*h}
  var xT=F.xb+Lb*.08,tT=med(kx(xT),pf.T),tB=med(kx(xT),pf.B),tc=(tT+tB)/2;
  for(i=0;i<=N;i++){var u=i/N,x=nx-(nx-xe)*u;if(x>=xT){tp.push(med(kx(x),pf.T));bt.push(med(kx(x),pf.B))}else{var ex=Math.min(1,(xT-x)/((xT-xe)||1));tp.push(tT+(tc-Hc*1.05-tT)*ex);bt.push(tB+(tc+Hc*1.05-tB)*ex)}}
  for(var pass=0;pass<3;pass++){var t2=tp.slice(),b2=bt.slice();for(i=1;i<N;i++){t2[i]=(tp[i-1]+tp[i]*2+tp[i+1])/4;b2[i]=(bt[i-1]+bt[i]*2+bt[i+1])/4}tp=t2;bt=b2}
  for(i=0;i<=N;i++){var u2=i/N,x2=nx-(nx-xe)*u2,w=Math.sin(ph-u2*4)*Hc*.24*u2*u2,w2=Math.sin(ph*1.3-u2*3+1)*Hc*.08*u2,sg=Hc*.5*u2*u2,gx=gv[0]*sg*.6,gy=gv[1]*sg*.4,
      lift=Hc*(.16+.06*u2)+Math.sin(u2*Math.PI)*th*.05,drop=Hc*(.2+.15*u2)+th*.06;
    /* 앞쪽 아랫단은 목 중간 높이에서 시작해 뒤로 갈수록 배 아래로 내려감(앞 배 · 가슴지느러미는 보이게) */var sm=Math.min(1,u2/.7),sm2=sm*sm*(3-2*sm),by=(F.nTop+th*.5)+((bt[i]+drop)-(F.nTop+th*.5))*sm2;
    T.push([x2+gx,tp[i]-lift+w+w2+gy]);B.push([x2+gx-Lb*.02*u2,by+w*1.15-w2+gy])}
  var e0=T[N],e1=B[N],cv=Math.sin(ph*.9)*Hc*.12;
  return {T:T,B:B,E:[[e0[0]-Hc*.7+cv,e0[1]+Hc*.2],[(e0[0]+e1[0])/2-Hc*1.0+cv,(e0[1]+e1[1])/2+Math.sin(ph)*Hc*.15],[e1[0]-Hc*.6+cv,e1[1]-Hc*.2]],th:th,Hc:Hc,F:F}}
function cloakTrace(c,Q,noEnd){var i,T=Q.T,B=Q.B,N=T.length-1;c.beginPath();c.moveTo(T[0][0],T[0][1]);for(i=1;i<=N;i++){var a=T[i-1],b=T[i];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}c.lineTo(T[N][0],T[N][1]);
  if(!noEnd){var E=Q.E;c.bezierCurveTo(E[0][0],E[0][1],E[1][0],E[1][1],E[2][0],E[2][1]);c.lineTo(B[N][0],B[N][1])}else c.lineTo(B[N][0],B[N][1]);
  for(i=N-1;i>=0;i--){var p=B[i+1],q=B[i];c.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}c.lineTo(B[0][0],B[0][1]);c.quadraticCurveTo(T[0][0]+Q.th*.08,(T[0][1]+B[0][1])/2,T[0][0],T[0][1]);c.closePath()}
function furLine(c,P,fw,seed){if(P.length<2)return;var D=[],i,L2=0;for(i=1;i<P.length;i++)L2+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);var n=Math.max(4,Math.round(L2/(fw*.55))),k=0,acc=0,j=1;
  for(i=0;i<=n;i++){var dd=L2*i/n;while(j<P.length-1&&acc+Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1])<dd){acc+=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);j++}var sl=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1])||1,f=(dd-acc)/sl;D.push([P[j-1][0]+(P[j][0]-P[j-1][0])*f,P[j-1][1]+(P[j][1]-P[j-1][1])*f])}
  c.save();D.forEach(function(p){c.beginPath();c.arc(p[0],p[1]+fw*.22,fw*.62,0,Math.PI*2);c.fillStyle='rgba(60,70,90,.35)';c.fill()});
  D.forEach(function(p,q){var r=fw*(.5+.12*((q*7+seed)%3));var g=c.createRadialGradient(p[0]-r*.3,p[1]-r*.35,r*.1,p[0],p[1],r);g.addColorStop(0,'#FFFFFF');g.addColorStop(.7,'#F1F4F8');g.addColorStop(1,'#C9D2DC');c.beginPath();c.arc(p[0],p[1],r,0,Math.PI*2);c.fillStyle=g;c.fill()});
  D.forEach(function(p,q){if(q%2)return;c.beginPath();c.arc(p[0]+fw*.18,p[1]-fw*.22,fw*.16,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.95)';c.fill()});c.restore()}
function gold(c,x,y,r){var g=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,'#FFF6C8');g.addColorStop(.5,'#E8B84A');g.addColorStop(1,'#8A5E12');c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=g;c.fill();c.lineWidth=Math.max(.8,r*.25);c.strokeStyle='#5A3A08';c.stroke()}
function drawCloak(c,id,F,ph,gv){var C=CAPE[id];if(!C||!F)return;var Q=cloakPath(F,ph,gv),Hc=Q.Hc,th=Q.th,T=Q.T,B=Q.B,N=T.length-1,i,lw=Math.max(1,Hc*.045),fur=C.fur||(C.champ?'#FFE7A0':null),
  ca=C.va||C.a,cb=C.vb||C.b,ci=C.in||C.b;
  /* 몸에 드리운 그림자 */c.save();c.translate(Hc*.04,Hc*.1);cloakTrace(c,Q);c.fillStyle='rgba(0,15,35,.25)';c.fill();c.restore();
  /* 말린 끝자락 안쪽(안감) */var E=Q.E;c.beginPath();c.moveTo(T[N][0],T[N][1]);c.bezierCurveTo(E[0][0],E[0][1],E[1][0],E[1][1],E[2][0],E[2][1]);c.lineTo(B[N][0],B[N][1]);c.quadraticCurveTo((T[N][0]+B[N][0])/2+Hc*.2,(T[N][1]+B[N][1])/2,T[N][0],T[N][1]);c.closePath();c.fillStyle=ci;c.fill();c.lineWidth=lw;c.strokeStyle='#2A0B10';c.stroke();
  /* 바탕: 위(빛) → 아래(그늘), 몸 둥근 면처럼 */var yT=Math.min.apply(null,T.map(function(p){return p[1]})),yB=Math.max.apply(null,B.map(function(p){return p[1]}));
  c.save();cloakTrace(c,Q,1);var g0=c.createLinearGradient(0,yT,0,yB);g0.addColorStop(0,ca);g0.addColorStop(.45,ca);g0.addColorStop(1,cb);c.fillStyle=g0;c.fill();c.clip();
  /* 등 위 넓은 빛(둥근 몸을 감싼 느낌) */var mx=(T[0][0]+T[N][0])/2,my=yT+(yB-yT)*.3,rg=c.createRadialGradient(mx+Hc*.3,my-Hc*.2,Hc*.2,mx,my,Math.abs(T[0][0]-T[N][0])*.6);rg.addColorStop(0,'rgba(255,235,225,.32)');rg.addColorStop(1,'rgba(255,235,225,0)');c.fillStyle=rg;c.fillRect(T[N][0]-Hc*3,yT-Hc,Math.abs(T[0][0]-T[N][0])+Hc*6,yB-yT+Hc*2);
  /* 부드러운 주름: 위에서 아래로 넓어지는 그늘 5개(펄럭임 따라 움직임) */
  for(var k=0;k<5;k++){var u=(k+.6)/5.4+.03*Math.sin(ph*.7+k*1.9),ii=Math.max(1,Math.min(N-1,Math.round(u*N))),a=T[ii],b=B[ii],wd=Math.abs(T[0][0]-T[N][0])/12*(.7+.5*((k*5)%3)/2),sk=Hc*.25,
      fg=c.createLinearGradient(b[0]-wd*1.5,0,b[0]+wd*1.5,0);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(.42,'rgba(255,230,220,.1)');fg.addColorStop(.6,'rgba(40,0,10,.2)');fg.addColorStop(1,'rgba(0,0,0,0)');
    c.beginPath();c.moveTo(a[0]-wd*.4,a[1]+Hc*.2);c.lineTo(a[0]+wd*.4,a[1]+Hc*.2);c.quadraticCurveTo(b[0]+wd,b[1]-Hc,b[0]+wd*1.5-sk,b[1]+Hc*.3);c.lineTo(b[0]-wd*1.5-sk,b[1]+Hc*.3);c.quadraticCurveTo(b[0]-wd,b[1]-Hc,a[0]-wd*.4,a[1]+Hc*.2);c.closePath();c.fillStyle=fg;c.fill()}
  /* 벨벳 결 */try{var pat=capeWeave();if(pat){c.globalAlpha*=.14;c.fillStyle=pat;c.fillRect(T[N][0]-Hc*3,yT-Hc,Math.abs(T[0][0]-T[N][0])+Hc*6,yB-yT+Hc*2);c.globalAlpha/=.14}}catch(x){}
  /* 무늬 */var mi=Math.round(N*.5),mT=T[mi],mB=B[mi],px=(mT[0]+mB[0])/2,py=mT[1]+(mB[1]-mT[1])*.45,ms=Hc*.5;
  if(C.star)for(i=0;i<8;i++){var aa=i*2.4,rr=ms*(.4+.6*((i*37)%10)/10),tw=.6+.4*Math.sin(ph*2+i*1.7);c.fillStyle=i%3?'#FFF6C0':'#FFFFFF';star4(c,px+Math.cos(aa)*rr*1.6,py+Math.sin(aa)*rr*1.2,Hc*(.05+.04*tw));c.fill()}
  if(C.leaf)for(i=0;i<3;i++){c.beginPath();c.ellipse(px-ms*.6+i*ms*.6,py+(i%2?ms*.4:-ms*.2),ms*.18,ms*.36,(i-1)*.5,0,Math.PI*2);c.fillStyle='rgba(200,245,140,.45)';c.fill()}
  if(C.scale)for(var r2=0;r2<3;r2++)for(var k2=-2;k2<=2;k2++){c.beginPath();c.arc(px+k2*ms*.32+(r2%2)*ms*.16,py-ms*.3+r2*ms*.3,ms*.16,0,Math.PI);c.lineWidth=Hc*.03;c.strokeStyle='rgba(150,70,0,.4)';c.stroke()}
  if(C.skull){var kr=ms*.34;c.beginPath();c.arc(px,py,kr,0,Math.PI*2);c.fillStyle='#F4F1E6';c.fill();c.fillRect(px-kr*.55,py+kr*.6,kr*1.1,kr*.55);c.fillStyle='#14161F';c.beginPath();c.arc(px-kr*.38,py,kr*.26,0,Math.PI*2);c.arc(px+kr*.38,py,kr*.26,0,Math.PI*2);c.fill()}
  if(C.champ){var cr=ms*.38;c.beginPath();c.moveTo(px-cr,py+cr*.5);c.lineTo(px-cr*1.1,py-cr*.6);c.lineTo(px-cr*.45,py-cr*.1);c.lineTo(px,py-cr*.9);c.lineTo(px+cr*.45,py-cr*.1);c.lineTo(px+cr*1.1,py-cr*.6);c.lineTo(px+cr,py+cr*.5);c.closePath();c.fillStyle='#FFD54F';c.fill();c.lineWidth=Hc*.03;c.strokeStyle='#8A5E00';c.stroke()}
  c.restore();
  c.save();cloakTrace(c,Q,1);c.lineWidth=lw;c.strokeStyle='rgba(42,11,16,.85)';c.lineJoin='round';c.stroke();c.restore();
  /* 테두리: 털(빨간 · 전설) 또는 장식 띠 — 앞단(목) · 밑단 · 끝단 */
  var FP=[T[0]].concat([[ (T[0][0]+B[0][0])/2+th*.04,(T[0][1]+B[0][1])/2],B[0]]),HP=B.slice(),EP=[B[N],[E[2][0],E[2][1]],[E[1][0],E[1][1]]];
  if(fur){furLine(c,HP,Hc*.34,1);furLine(c,EP,Hc*.3,2);furLine(c,FP,Hc*.34,3);furLine(c,[[T[0][0]+th*.02,T[0][1]+Hc*.05],[T[0][0]-Hc*.5,T[0][1]-Hc*.02]],Hc*.36,4)}
  else{[HP,FP].forEach(function(P){c.beginPath();c.moveTo(P[0][0],P[0][1]);for(var q=1;q<P.length;q++)c.lineTo(P[q][0],P[q][1]);c.lineWidth=Hc*.16+lw*2;c.strokeStyle='#0B2C4A';c.lineCap='round';c.lineJoin='round';c.stroke();c.lineWidth=Hc*.16;c.strokeStyle=C.tr;c.stroke()})}}
/* 목끈(금 단추) · 턱 밑 흰 방울 */
function drawStrap(c,id,F,ph,gv,GI){var C=CAPE[id];if(!C||!F)return;gv=gv||[0,1];var th=Math.max(4,F.nBot-F.nTop),Hc=F.Hc,nx=F.nx+th*.05,bw=Math.max(1.3,Math.min(th*.055,Hc*.14)),ga=Math.atan2(gv[1],gv[0]);
  var p0=GI&&GI.btn?GI.btn:GI?[GI.ax+GI.Wi*.06*GI.sx,GI.ay+GI.Hi*.16*GI.sy]:[nx,F.nTop-Hc*.08],p1=[nx+th*.1,F.nTop+th*.55],p2=[nx+th*.06,F.nBot-th*.04];
  c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo(p1[0],p1[1],p2[0],p2[1]);c.lineWidth=bw+1.6;c.strokeStyle='rgba(42,11,16,.8)';c.stroke();c.lineWidth=bw;c.strokeStyle=C.va||C.a;c.stroke();
  c.beginPath();c.moveTo(p0[0]+bw*.2,p0[1]);c.quadraticCurveTo(p1[0]+bw*.2,p1[1],p2[0],p2[1]-bw*.2);c.lineWidth=bw*.3;c.strokeStyle='rgba(255,255,255,.3)';c.stroke();
  gold(c,p0[0]+(p1[0]-p0[0])*.35,p0[1]+(p1[1]-p0[1])*.35,bw*.55);gold(c,p2[0],p2[1],bw*.6);
  /* 큰 금 걸쇠(망토 앞 위) — 그림 망토엔 단추가 있어 생략 */if(!GI)gold(c,F.nx,F.nTop+Hc*.02,Math.max(2,Hc*.13));
  /* 방울: 짧은 끈 + 흰 털방울, 화면 아래로 */var Lr=th*.12+bw,sw=Math.sin(ph*.9)*.25,ex=p2[0]+Math.cos(ga+sw)*Lr,ey=p2[1]+Math.sin(ga+sw)*Lr,pr=Math.max(2.4,Math.min(th*.12,Hc*.28));
  c.beginPath();c.moveTo(p2[0],p2[1]);c.lineTo(ex,ey);c.lineWidth=bw*.6+1.6;c.strokeStyle='rgba(42,11,16,.8)';c.stroke();c.lineWidth=bw*.6;c.strokeStyle=C.va||C.a;c.stroke();
  var cx=ex+Math.cos(ga+sw)*pr*.8,cy=ey+Math.sin(ga+sw)*pr*.8;c.beginPath();c.arc(cx,cy+pr*.15,pr*1.05,0,Math.PI*2);c.fillStyle='rgba(60,70,90,.35)';c.fill();
  for(var k=0;k<7;k++){var a=k/7*Math.PI*2,r=pr*.55,g=c.createRadialGradient(cx+Math.cos(a)*r*.6-r*.3,cy+Math.sin(a)*r*.6-r*.3,r*.1,cx+Math.cos(a)*r*.6,cy+Math.sin(a)*r*.6,r);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#D2D9E2');c.beginPath();c.arc(cx+Math.cos(a)*r*.6,cy+Math.sin(a)*r*.6,r,0,Math.PI*2);c.fillStyle=g;c.fill()}
  c.beginPath();c.arc(cx-pr*.15,cy-pr*.2,pr*.5,0,Math.PI*2);c.fillStyle='#FFFFFF';c.fill()}
/* ===== 망토 5차: 그림 파일(힉스필드로 그린 빨간 망토 + 색만 바꾼 5종, svart/cape_*.webp) =====
   목 고리(그림의 오른쪽 위)를 물고기 목에 걸고, 그림을 세로 조각 20개로 나눠 목에서 멀수록 크게 물결 · 중력 처짐 → 펄럭임 */
var CAPE_IMG={cp_red:'cape_red',cp_weed:'cape_weed',cp_night:'cape_night',cp_pirate:'cape_pirate',cp_dragon:'cape_dragon',ch_cape:'cape_champ'},CAX=.86,CAY=.13;
setTimeout(function(){try{for(var k in CAPE_IMG)hwAcs(CAPE_IMG[k])}catch(e){}},2500);
/* 기본 크기: 길이 = 목 → 꼬리 시작 + 몸길이 10%, 아래로는 목두께 85%까지(배 아래까지 다 덮지 않게). 그다음 물고기마다 가리는 비율을 재서(capeK) 줄임 */
function capeImgGeom(F,im,k){var th=Math.max(4,F.nBot-F.nTop),Wi=im.naturalWidth,Hi=im.naturalHeight,Lt=(F.nx-F.xb)*.9+F.Lb*.1,sx=Lt/(CAX*Wi),sy=th*.85/((1-CAY)*Hi);sy=Math.max(sx*.45,Math.min(sx*1.0,sy));k=k||1;
  return {th:th,Wi:Wi,Hi:Hi,sx:sx*k,sy:sy*k,ax:F.nx,ay:F.nTop+th*.04}}
/* 물고기마다 한 번: 물고기 그림과 망토 그림을 작은 캔버스에 따로 그려 겹치는 칸을 셈 → 몸의 45% 넘게 가리면 줄임(최소 0.55배) */
var CKC={};function capeK(L,id){if(CKC[L.id]!=null)return CKC[L.id];var key=CAPE_IMG[id]||'cape_red',im=hwAcs(key),spr=SPRITES[L.id];if(!im||!spr||!spr.ok)return 1;
  try{var sz=48,W=sz*6,cv1=document.createElement('canvas'),cv2=document.createElement('canvas');cv1.width=cv2.width=W;cv1.height=cv2.height=W;var a=cv1.getContext('2d'),b=cv2.getContext('2d'),F=capeFit(L,sz,{}),t0=t;if(!F)return CKC[L.id]=1;
    t=0;drawFish(a,W/2,W/2,sz,0,L,{});var d1=a.getImageData(0,0,W,W).data,fish=0,i;for(i=3;i<d1.length;i+=4)if(d1[i]>100)fish++;
    function cover(k){b.clearRect(0,0,W,W);b.save();b.translate(W/2,W/2);b.translate(-W/2,-W/2);b.save();fishFrame(b,W/2,W/2,0,L,{},sz);var G=capeImgGeom(F,im,k);b.drawImage(im,G.ax-CAX*G.Wi*G.sx,G.ay-CAY*G.Hi*G.sy,G.Wi*G.sx,G.Hi*G.sy);b.restore();b.restore();
      var d2=b.getImageData(0,0,W,W).data,n=0;for(var j=3;j<d2.length;j+=4)if(d1[j]>100&&d2[j]>100)n++;return fish?n/fish:0}
    var k=1,cv=cover(1),tries=0;while(cv>.45&&k>.55&&tries<6){k*=Math.max(.8,Math.sqrt(.45/cv));cv=cover(k);tries++}t=t0;try{cvFree(cv1);cvFree(cv2)}catch(e){}
    return CKC[L.id]=Math.max(.55,k)}catch(e){return CKC[L.id]=1}}
function G0w(F){return (F.nx-F.xb)/3}
/* ===== 망토 6차(12/1 늑구 '입체감 있게 · 핏하게, 맞을 때까지 공학적으로') — 몸에 맞춰 휘는 그림 =====
   ① 그림 열(세로 줄)마다 천의 윗단 ct · 아랫단 cb 를 미리 재 둠(capeIP)
   ② 그림 가로는 목(CAX) → 꼬리 시작까지 늘이고, 열마다 그 자리 물고기 '진짜 등선(OT)'에 윗단을 붙이고 몸 두께의 CF 만큼 아래로 덮게 세로 배율을 따로 정함
      → 등이 굽은 물고기 · 긴 물고기 · 납작한 물고기 모두 등을 따라 착 붙고, 배 아래로 넘치지 않음(크기 줄이기 capeK 필요 없음)
   ③ 입체: 그림에 미리 굽는 명암(윗단 등줄기 빛 · 아래로 갈수록 몸을 감아 돌아가며 어두움) + 몸에 지는 그림자 한 겹
   ④ 펄럭임: 윗단은 등에 붙인 채 아랫단만 늘었다 줄었다(목에서 멀수록 크게) + 꼬리 쪽 끝자락만 살짝 들썩 */
var CF=.6,CLIFT=.035,CIP={};
/* 그림을 한 번 '펴기': 열마다 천 윗단을 맨 위(0)로 끌어올림 → 윗단이 곧은 그림. 아랫단(털 단) 모양 · 길이 차이는 그대로 → 몸에 붙이면 아랫단만 그림대로 물결 */
function capeIP(key,im){var o=CIP[key];if(o)return o;var Wi=im.naturalWidth,Hi=im.naturalHeight;if(!Wi)return null;
  try{var cv=document.createElement('canvas');cv.width=Wi;cv.height=Hi;var x=cv.getContext('2d');x.drawImage(im,0,0);var d=x.getImageData(0,0,Wi,Hi).data,ct=[],cb=[],i,j,lx=Wi,rx=0;
    for(i=0;i<Wi;i++){var tp=-1,bt=-1;for(j=0;j<Hi;j++)if(d[(j*Wi+i)*4+3]>110){if(tp<0)tp=j;bt=j}ct[i]=tp<0?null:tp;cb[i]=bt;if(tp>=0){if(i<lx)lx=i;if(i>rx)rx=i}}
    for(i=0;i<Wi;i++)if(ct[i]==null){ct[i]=i<lx?ct[lx]:ct[rx];cb[i]=i<lx?cb[lx]:cb[rx]}
    /* 윗단은 ±12px 부드럽게(털 결 때문에 들쭉날쭉하지 않게) */
    var CT=[],hmax=0;for(i=0;i<Wi;i++){var a=0,n=0;for(j=i-24;j<=i+24;j++)if(j>=lx&&j<=rx){a+=ct[j];n++}CT[i]=n?a/n:ct[i];if(cb[i]-CT[i]>hmax)hmax=cb[i]-CT[i]}
    var Hf=Math.ceil(hmax+6),fv=document.createElement('canvas');fv.width=Wi;fv.height=Hf;var f=fv.getContext('2d');for(i=lx;i<=rx;i++){var y0=Math.max(0,CT[i]-3);f.drawImage(cv,i,0,1,Hi,i,-y0,1,Hi)}
    /* 열마다 아랫단까지 높이 H[i] (펴진 그림 기준) · 몸쪽 기준 높이 Href(목 ~ 끝 가운데값) */
    var H=[],arr=[];for(i=0;i<Wi;i++){H[i]=Math.max(4,cb[i]-CT[i]+3);if(i>=lx&&i<=CAX*Wi)arr.push(H[i])}arr.sort(function(p,q){return p-q});var Href=arr[arr.length>>1]||Hf;
    /* 명암 굽기: 위 12% 등줄기 빛 · 55%부터 몸을 감아 돌아가며 어두움 */
    f.globalCompositeOperation='source-atop';var g=f.createLinearGradient(0,0,0,Hf);g.addColorStop(0,'rgba(255,240,235,.24)');g.addColorStop(.1,'rgba(255,240,235,0)');g.addColorStop(.4,'rgba(30,0,20,0)');g.addColorStop(.78,'rgba(30,0,25,.3)');g.addColorStop(1,'rgba(20,0,20,.42)');f.fillStyle=g;f.fillRect(0,0,Wi,Hf);
    var sv=document.createElement('canvas');sv.width=Wi;sv.height=Hf;var y=sv.getContext('2d');y.globalAlpha=.11;for(var k=0;k<9;k++)y.drawImage(fv,(k%3-1)*7,(Math.floor(k/3)-1)*7);y.globalCompositeOperation='source-in';y.globalAlpha=1;y.fillStyle='#08101e';y.fillRect(0,0,Wi,Hf);
    /* 등 너머 반대쪽 자락(어둡게) — 등줄기 위로 살짝 보여 망토가 몸을 감싼 듯 */var fa=document.createElement('canvas');fa.width=Wi;fa.height=Hf;var z=fa.getContext('2d');z.drawImage(fv,0,0);z.globalCompositeOperation='source-atop';z.fillStyle='rgba(25,5,15,.5)';z.fillRect(0,0,Wi,Hf);
    /* 털 띠 그림(시안 ref 목 깃용): 그림 아랫단 털(열마다 아랫단에서 46px)을 곧게 펴서 가로 띠로 */var FX0=150,FX1=470,FW=46,fu=document.createElement('canvas');fu.width=FX1-FX0;fu.height=FW;var fz=fu.getContext('2d');for(i=FX0;i<FX1;i++){var yb=cb[i];if(yb<FW)continue;fz.drawImage(cv,i,yb-FW+4,1,FW,i-FX0,0,1,FW)}
    try{cvFree(cv)}catch(e){}
    return CIP[key]={fur:fu,im:fv,sh:sv,far:fa,Wi:Wi,Hi:Hf,H:H,Href:Href,lx:lx/Wi,rx:rx/Wi,ct:CT}}catch(e){return null}}
/* 물고기 몸 좌표 X 에서 등선 · 배선 */
function capeBody(F,X){var k=F.kx(X),top=(F.pf.OT?F.at(k,F.pf.OT):F.at(k,F.pf.T))*F.h,bot=(F.pf.OB?F.at(k,F.pf.OB):F.at(k,F.pf.B))*F.h;return [top,Math.max(top+2,bot)]}
var CASP=1.25,CMODE='wrap';function capeWarp(F,P,ph,gv){var WR=CMODE==='wrap'||CMODE==='ref',nb0=capeBody(F,F.nx),xEnd=WR?F.xb+F.Lb*.03:Math.max(F.xb+F.Lb*.03,Math.min(F.nx-F.Lb*.24,F.nx-CASP*((CAX-P.lx)*P.Wi)/P.Href*CF*(nb0[1]-nb0[0]))),sx=(F.nx-xEnd)/((CAX-P.lx)*P.Wi),x0i=P.lx*P.Wi,x1i=CMODE==='open'||CMODE==='ref'?Math.min(P.rx,.76)*P.Wi:P.rx*P.Wi,S=Math.max(16,Math.min(36,Math.round((x1i-x0i)*sx/3.5))),i,R=[];gv=gv||[0,1];
  var nb=capeBody(F,F.nx),thN=nb[1]-nb[0],cf=Math.max(.46,Math.min(.62,.62-.3*(thN/Math.max(1,F.nx-xEnd)-.45)));/* 짧고 둥근 물고기(아귀 · 블롭피시): 망토가 길이보다 1/1.6 넘게 높아지지 않게 */cf=Math.min(cf,(F.nx-xEnd)/(1.6*Math.max(1,thN)));if(WR)cf=CMODE==='ref'?.8:.97;cf*=F.cm||1;
  for(i=0;i<S;i++){var a=x0i+(x1i-x0i)*i/S,b=x0i+(x1i-x0i)*(i+1)/S,xm=(a+b)/2,X=F.nx+(xm-CAX*P.Wi)*sx,u=Math.max(0,Math.min(1,(CAX*P.Wi-xm)/((CAX-P.lx)*P.Wi))),
      bd=capeBody(F,Math.min(X,F.nx)),T=bd[1]-bd[0],hc=P.H[Math.round(xm)]||P.Href,
      fl=1+(Math.sin(ph-u*4)*.07+Math.sin(ph*1.3-u*2.6+1)*.03)*u+gv[1]*.06*u*u,
      dr=WR?1:1+.22*(1-(function(z){z=Math.max(0,Math.min(1,z));return z*z*(3-2*z)})(u/.5)),sy=Math.min(cf*dr*T/P.Href,(WR?1.06:.92)*T/hc)*fl,
      top=bd[0]-T*CLIFT-(u>.9?Math.max(0,Math.sin(ph*.9-u*3))*T*.06*(u-.9)*10:0),dx=gv[0]*T*.12*u*u;
    R.push({a:a,b:b,X:X+dx,y0:top,sy:sy,T:T})}
  /* 이웃 조각과 세로 배율 · 윗단을 한 번 더 부드럽게(계단 줄이기) */
  for(var it=0;it<6;it++)for(i=1;i<S-1;i++){R[i].sy=(R[i-1].sy+2*R[i].sy+R[i+1].sy)/4;R[i].y0=(R[i-1].y0+2*R[i].y0+R[i+1].y0)/4}
  return {R:R,sx:sx,xEnd:xEnd,thN:thN}}
/* 덮는 비율 되먹임(12/1): 물고기마다 한 번, 몸과 망토를 따로 그려 몸의 42% 넘게 덮으면 망토 높이(cf)를 줄여 다시 재기(4번까지) */
var CCM={},CCB=0;function capeCov(L,key,P){if(CCM[L.id]!=null)return CCM[L.id];if(CCB)return 1;CCB=1;var m=1;
  try{var sz=48,Wd=sz*5,a1=document.createElement('canvas'),b1=document.createElement('canvas');a1.width=b1.width=a1.height=b1.height=Wd;var a=a1.getContext('2d'),b=b1.getContext('2d'),t0=t;t=0;var F=capeFit(L,sz,{});
    if(F){drawFish(a,Wd/2,Wd/2,sz,0,L,{});var d1=a.getImageData(0,0,Wd,Wd).data,fish=0,i;for(i=3;i<d1.length;i+=4)if(d1[i]>100)fish++;
      for(var it=0;it<4;it++){F.cm=m;b.clearRect(0,0,Wd,Wd);b.save();fishFrame(b,Wd/2,Wd/2,0,L,{},sz);drawCapeImg(b,null,F,0,[0,1],null,P);b.restore();var d2=b.getImageData(0,0,Wd,Wd).data,n=0;for(i=3;i<d2.length;i+=4)if(d1[i]>100&&d2[i]>100)n++;var cv=fish?n/fish:0;
        var CT2=CMODE!=='open'?.8:.42;if(cv<=CT2)break;m*=Math.max(.7,CT2/cv)}}t=t0;try{cvFree(a1);cvFree(b1)}catch(e){}}catch(e){}CCB=0;return CCM[L.id]=Math.max(.5,m)}
function drawCapeImg(c,id,F,ph,gv,L,P0){var key=id&&CAPE_IMG[id],im=key&&hwAcs(key),P=P0;if(!P){if(!im)return null;P=capeIP(key,im)}if(!P)return null;if(L)F.cm=capeCov(L,key,P);var W=capeWarp(F,P,ph,gv),R=W.R,n=R.length,i,r;
  /* 조각 경계의 윗단 높이(이웃 평균) → 조각을 기울여(shear) 그려 윗단이 계단 없이 이어지게 */
  var yE=[],sE=[];for(i=0;i<=n;i++){var A=R[Math.max(0,i-1)],B=R[Math.min(n-1,i)];yE[i]=(A.y0+B.y0)/2;sE[i]=(A.sy+B.sy)/2}
  function strip(img,i,dy,ks){var r=R[i],wd=(r.b-r.a)*W.sx,xL=r.X-wd/2,k=(yE[i+1]-yE[i])/wd,sy=(sE[i]+sE[i+1])/2*ks,op=img===P.im;
    c.save();c.transform(1,k,0,1,xL,yE[i]+dy);c.drawImage(img,r.a,0,r.b-r.a,P.Hi,0,0,wd+(op?.6:.05),P.Hi*sy);c.restore()}
  if(P.far){for(i=0;i<n;i++){var r0=R[i],uu=(r0.a+r0.b)/2/P.Wi;if(uu<CAX-.1)strip(P.far,i,-r0.T*.06,.28)}}
  if(P.sh&&CMODE==='open')for(i=0;i<n;i++)strip(P.sh,i,R[i].T*.07,1);
  /* 망토 본체는 조각마다 삼각형 두 개로 정확히 옮김(위 · 아랫단 둘 다 이웃과 이어짐 → 털 단 계단 없음) */
  function tri(img,s0,s1,s2,d0,d1,d2,cp){var den=(s1[0]-s0[0])*(s2[1]-s0[1])-(s2[0]-s0[0])*(s1[1]-s0[1]);if(Math.abs(den)<1e-6)return;
    var a1=((d1[0]-d0[0])*(s2[1]-s0[1])-(d2[0]-d0[0])*(s1[1]-s0[1]))/den,c1=((d2[0]-d0[0])*(s1[0]-s0[0])-(d1[0]-d0[0])*(s2[0]-s0[0]))/den,
        b1=((d1[1]-d0[1])*(s2[1]-s0[1])-(d2[1]-d0[1])*(s1[1]-s0[1]))/den,d1b=((d2[1]-d0[1])*(s1[0]-s0[0])-(d1[1]-d0[1])*(s2[0]-s0[0]))/den,
        e=d0[0]-a1*s0[0]-c1*s0[1],f=d0[1]-b1*s0[0]-d1b*s0[1],cx=(d0[0]+d1[0]+d2[0])/3,cy=(d0[1]+d1[1]+d2[1])/3;
    function ex(p){var dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1;return [p[0]+dx/l*.6+(dx<0?-1:1)*1.1,p[1]+dy/l*.6]}var Q=(cp||[d0,d1,d2]).map(ex);
    c.save();c.beginPath();c.moveTo(Q[0][0],Q[0][1]);for(var qi=1;qi<Q.length;qi++)c.lineTo(Q[qi][0],Q[qi][1]);c.closePath();c.clip();c.transform(a1,b1,c1,d1b,e,f);
    var x0=Math.max(0,Math.min(s0[0],s1[0],s2[0])-3),x1=Math.min(P.Wi,Math.max(s0[0],s1[0],s2[0])+3);c.drawImage(img,x0,0,x1-x0,P.Hi,x0,0,x1-x0,P.Hi);c.restore()}
  for(i=0;i<n;i++){var r1=R[i],wd1=(r1.b-r1.a)*W.sx,xL1=r1.X-wd1/2,xR1=xL1+wd1,TL=[xL1,yE[i]],TR=[xR1,yE[i+1]],BL=[xL1,yE[i]+P.Hi*sE[i]],BR=[xR1,yE[i+1]+P.Hi*sE[i+1]];
    tri(P.im,[r1.a,0],[r1.b,0],[r1.b,P.Hi],TL,TR,BR,[TL,TR,BR,BL]);tri(P.im,[r1.a,0],[r1.b,P.Hi],[r1.a,P.Hi],TL,BR,BL)}
  var bx=605,rb=R[0];for(i=0;i<R.length;i++)if(R[i].a<=bx&&R[i].b>bx)rb=R[i];
  var xf=F.nx+(Math.min(P.rx,.76)*P.Wi-CAX*P.Wi)*W.sx;return {xf:xf,th:Math.max(4,F.nBot-F.nTop),xl:W.xEnd,btn:[F.nx+(bx-CAX*P.Wi)*W.sx,rb.y0+(100-P.ct[bx]+3)*rb.sy],R:R,P:P}}
function capeTrace(c,P){var i;c.beginPath();c.moveTo(P.top[0][0],P.top[0][1]);for(i=1;i<P.top.length;i++){var a=P.top[i-1],b=P.top[i];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}
  var e=P.top[P.top.length-1],f=P.bot[P.bot.length-1];c.lineTo(e[0],e[1]);
  /* 끝단: 살짝 물결 · 왕관 망토는 뾰족 3갈래 */c.quadraticCurveTo((e[0]+f[0])/2-(f[1]-e[1])*.12,(e[1]+f[1])/2,f[0],f[1]);
  for(i=P.bot.length-2;i>=0;i--){var p=P.bot[i+1],q=P.bot[i];c.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}c.lineTo(P.bot[0][0],P.bot[0][1]);c.closePath()}
var CWV=null;function capeWeave(){if(CWV!==null)return CWV;try{var cv=document.createElement('canvas');cv.width=cv.height=6;var x=cv.getContext('2d');x.fillStyle='rgba(255,255,255,.10)';x.fillRect(0,0,6,1);x.fillRect(0,3,6,1);x.fillStyle='rgba(0,0,0,.10)';x.fillRect(0,1,6,1);x.fillRect(1,4,1,2);x.fillRect(4,0,1,2);CWV=x.createPattern(cv,'repeat')}catch(e){CWV=false}return CWV}
function drawCape(c,id,g,ph){var C=CAPE[id];if(!C||!g)return;var P=g.top?g:capePath(g,ph),L=g.len,H=g.ht,lw=Math.max(1.2,H*.035),i;
  var e=P.top[P.top.length-1],gr=c.createLinearGradient(P.ax,P.ay,e[0],e[1]+H*.3);gr.addColorStop(0,C.a);gr.addColorStop(1,C.b);
  if(C.champ&&!g.F){c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=.45;var gx=P.ax-L*.4,gy=P.ay+H*.25,gR=L*.75;c.drawImage(glow('200,150,255'),gx-gR,gy-gR,gR*2,gR*2);c.restore()}
  if(g.F){c.save();c.translate(0,H*.06);capeTrace(c,P);c.fillStyle='rgba(0,20,40,.22)';c.fill();c.restore()}
  /* 안감(아래 끝 띠) */c.save();capeTrace(c,P);c.fillStyle=C.l;c.fill();c.restore();
  c.save();var P2={top:P.top,bot:P.bot.map(function(p,k){return [p[0]+L*.015*k/12,p[1]-H*.07]}),ax:P.ax,ay:P.ay};capeTrace(c,P2);c.fillStyle=gr;c.fill();c.clip();
  /* 천 질감: ① 위 밝고 아래 어두운 벨벳 명암 ② 펄럭임 따라 움직이는 주름(기울기 = 빛) ③ 윗단 광택 ④ 가는 직조 무늬 */
  var yT=Math.min.apply(null,P.top.map(function(p){return p[1]})),yB=Math.max.apply(null,P.bot.map(function(p){return p[1]})),vg=c.createLinearGradient(0,yT,0,yB);
  vg.addColorStop(0,'rgba(255,255,255,.22)');vg.addColorStop(.35,'rgba(255,255,255,0)');vg.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=vg;c.fillRect(P.top[P.top.length-1][0]-H,yT-H,(P.top[0][0]-P.top[P.top.length-1][0])+H*2,yB-yT+H*2);
  for(i=0;i<P.top.length-1;i++){var t0=P.top[i],t1=P.top[i+1],b0=P.bot[i],b1=P.bot[i+1],sl0=i?(P.top[i][1]-P.top[i-1][1])/((P.top[i-1][0]-P.top[i][0])||1):0,sl1=(t1[1]-t0[1])/((t0[0]-t1[0])||1),
      sh=function(v){v=Math.max(-1,Math.min(1,v*2.2));return v<0?'rgba(255,255,255,'+(-v*.26).toFixed(3)+')':'rgba(0,0,0,'+(v*.3).toFixed(3)+')'},fg=c.createLinearGradient(t0[0],0,t1[0],0);
    fg.addColorStop(0,sh(sl0));fg.addColorStop(1,sh(sl1));c.beginPath();c.moveTo(t0[0],t0[1]-H);c.lineTo(t1[0],t1[1]-H);c.lineTo(b1[0],b1[1]+H);c.lineTo(b0[0],b0[1]+H);c.closePath();c.fillStyle=fg;c.fill()}
  /* 세로 주름 5개: 아래로 갈수록 뒤로 끌리고, 펄럭임 따라 조금씩 움직임 — 가운데 어둡고 양옆 밝게 */
  var NT=P.top.length-1,span=Math.abs(P.top[0][0]-P.top[NT][0]);for(var fk=0;fk<5;fk++){var fu=(fk+.55)/5+.03*Math.sin(ph*.8+fk*1.9),fi=Math.max(0,Math.min(NT,Math.round(fu*NT))),ft=P.top[fi],fb=P.bot[fi],fwd=span/5*.42,lean=H*.12,
      fg2=c.createLinearGradient(ft[0]-fwd,0,ft[0]+fwd,0);fg2.addColorStop(0,'rgba(255,255,255,0)');fg2.addColorStop(.3,'rgba(255,255,255,.16)');fg2.addColorStop(.55,'rgba(0,0,0,.26)');fg2.addColorStop(1,'rgba(0,0,0,0)');
    c.beginPath();c.moveTo(ft[0]-fwd*.6,ft[1]-H);c.lineTo(ft[0]+fwd*.6,ft[1]-H);c.lineTo(fb[0]+fwd-lean,fb[1]+H);c.lineTo(fb[0]-fwd-lean,fb[1]+H);c.closePath();c.fillStyle=fg2;c.fill()}
  c.beginPath();c.moveTo(P.top[0][0],P.top[0][1]+H*.05);for(i=1;i<P.top.length;i++)c.lineTo(P.top[i][0],P.top[i][1]+H*.05);c.lineWidth=H*.07;c.strokeStyle='rgba(255,255,255,.28)';c.lineCap='round';c.stroke();
  try{var pat=capeWeave();if(pat){c.globalAlpha*=.22;c.fillStyle=pat;c.fillRect(P.top[P.top.length-1][0]-H,yT-H,(P.top[0][0]-P.top[P.top.length-1][0])+H*2,yB-yT+H*2);c.globalAlpha/=.22}}catch(x){}
  if(C.star){for(i=0;i<7;i++){var s1=P.top[2+i],s2=P.bot[2+i],sx=s1[0]+(s2[0]-s1[0])*((i*37%10)/12+.15),sy=s1[1]+(s2[1]-s1[1])*((i*53%10)/12+.15),tw=.6+.4*Math.sin(ph*2+i*1.7);c.fillStyle=i%3?'#FFF6C0':'#FFFFFF';star4(c,sx,sy,H*(.035+.03*tw));c.fill()}}
  if(C.leaf){for(i=2;i<12;i+=3){var l1=P.top[i],l2=P.bot[i];c.beginPath();c.moveTo(l1[0],l1[1]+H*.05);c.quadraticCurveTo(l1[0]-H*.15,(l1[1]+l2[1])/2,l2[0],l2[1]-H*.08);c.lineWidth=H*.03;c.strokeStyle='rgba(220,255,170,.55)';c.stroke()}}
  if(C.scale){for(i=2;i<12;i+=2){for(var j=0;j<3;j++){var m1=P.top[i],m2=P.bot[i],mx=m1[0]+(m2[0]-m1[0])*(.25+j*.25),my=m1[1]+(m2[1]-m1[1])*(.25+j*.25);c.beginPath();c.arc(mx,my,H*.06,0,Math.PI);c.lineWidth=H*.02;c.strokeStyle='rgba(150,70,0,.35)';c.stroke()}}}
  if(C.skull){var k2=7,a2=P.top[k2],b2=P.bot[k2],kx=(a2[0]+b2[0])/2,ky=(a2[1]+b2[1])/2-H*.04,kr=H*.11;c.beginPath();c.arc(kx,ky,kr,0,Math.PI*2);c.fillStyle='#F4F1E6';c.fill();c.fillRect(kx-kr*.55,ky+kr*.6,kr*1.1,kr*.55);c.fillStyle='#14161F';c.beginPath();c.arc(kx-kr*.38,ky,kr*.26,0,Math.PI*2);c.arc(kx+kr*.38,ky,kr*.26,0,Math.PI*2);c.fill()}
  if(C.champ){var k3=6,a3=P.top[k3],b3=P.bot[k3],cx=(a3[0]+b3[0])/2,cy=(a3[1]+b3[1])/2,cr=H*.13;c.beginPath();c.moveTo(cx-cr,cy+cr*.5);c.lineTo(cx-cr*1.1,cy-cr*.6);c.lineTo(cx-cr*.45,cy-cr*.1);c.lineTo(cx,cy-cr*.9);c.lineTo(cx+cr*.45,cy-cr*.1);c.lineTo(cx+cr*1.1,cy-cr*.6);c.lineTo(cx+cr,cy+cr*.5);c.closePath();c.fillStyle='#FFD54F';c.fill();c.lineWidth=H*.02;c.strokeStyle='#8A5E00';c.stroke();
    for(i=0;i<6;i++){var sp=P.top[1+i*2],sq=P.bot[1+i*2],ff=.3+.5*((i*29%7)/7),tw2=Math.max(0,Math.sin(ph*1.6+i*2.3));if(tw2>.3){c.fillStyle='#FFFBE0';star4(c,sp[0]+(sq[0]-sp[0])*ff,sp[1]+(sq[1]-sp[1])*ff,H*.07*tw2);c.fill()}}}
  c.restore();
  /* 테두리 · 장식선(윗단) */c.save();capeTrace(c,P);c.lineWidth=lw;c.strokeStyle='#0B2C4A';c.lineJoin='round';c.stroke();c.restore();
  c.beginPath();c.moveTo(P.top[0][0],P.top[0][1]);for(i=1;i<P.top.length;i++)c.lineTo(P.top[i][0],P.top[i][1]);c.lineWidth=H*(C.champ?.07:.045);c.strokeStyle=C.tr;c.lineCap='round';c.stroke();
  /* 털 테두리(아랫단 + 끝단) — 산타 망토처럼 복슬복슬: 진한 선 없이 동그라미를 겹쳐 그림 */
  if(C.fur){var fw=(g.F?g.F.Hc:H*.4)*.24,FP=[],e2=P.top[P.top.length-1],n2=P.bot.length,q2,st2;for(q2=0;q2<=4;q2++)FP.push([e2[0]+(P.bot[n2-1][0]-e2[0])*q2/4,e2[1]+(P.bot[n2-1][1]-e2[1])*q2/4]);
    for(i=n2-1;i>=0;i--){if(i<n2-1){var pa=P.bot[i+1],pb=P.bot[i];for(st2=1;st2<=3;st2++)FP.push([pa[0]+(pb[0]-pa[0])*st2/3,pa[1]+(pb[1]-pa[1])*st2/3])}}
    c.save();FP.forEach(function(p,k){c.beginPath();c.arc(p[0],p[1]+fw*.2,fw*.78,0,Math.PI*2);c.fillStyle='rgba(11,44,74,.45)';c.fill()});
    FP.forEach(function(p,k){var r=fw*(.6+.14*((k*7)%3));c.beginPath();c.arc(p[0],p[1],r,0,Math.PI*2);c.fillStyle=k%2?'#EEF3F8':'#FFFFFF';c.fill()});
    FP.forEach(function(p,k){c.beginPath();c.arc(p[0]-fw*.15,p[1]-fw*.18,fw*.2,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.9)';c.fill()});c.restore()}

  /* 목 걸쇠 */c.beginPath();c.arc(P.ax,P.ay,H*.07,0,Math.PI*2);c.fillStyle=C.champ?'#FFD54F':C.tr;c.fill();c.lineWidth=lw*.8;c.strokeStyle='#0B2C4A';c.stroke()}
/* 상점 아이콘: 앞에서 본 망토(목 걸쇠 · 어깨 · 물결 밑단) */
function capeIcon(c,id,S){var C=CAPE[id];if(!C)return;var cx=S/2,y0=S*.17,y1=S*.86,i,lw=Math.max(1.2,S*.03),ph=1.1;
  function trace(dx){c.beginPath();c.moveTo(cx-S*.11,y0);c.quadraticCurveTo(cx-S*.25,y0+S*.02,cx-S*.27,y0+S*.14);c.lineTo(cx-S*(.4+dx),y1-S*.03);
    for(i=0;i<5;i++){var x0=cx-S*(.4+dx)+i*S*(.8+dx*2)/5,x1=x0+S*(.8+dx*2)/5;c.quadraticCurveTo((x0+x1)/2,y1+S*(i%2?.07:-.02),x1,y1-S*.03)}
    c.lineTo(cx+S*.27,y0+S*.14);c.quadraticCurveTo(cx+S*.25,y0+S*.02,cx+S*.11,y0);c.quadraticCurveTo(cx,y0+S*.07,cx-S*.11,y0);c.closePath()}
  if(C.champ){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.55;c.drawImage(glow('200,150,255'),0,0,S,S);c.restore()}
  trace(.03);c.fillStyle=C.l;c.fill();c.lineWidth=lw;c.strokeStyle='#0B2C4A';c.stroke();
  c.save();trace(0);var gr=c.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,C.a);gr.addColorStop(1,C.b);c.fillStyle=gr;c.fill();c.clip();
  for(i=-2;i<=2;i++){c.beginPath();c.moveTo(cx+i*S*.055,y0+S*.1);c.lineTo(cx+i*S*.14,y1);c.lineWidth=S*.03;c.strokeStyle='rgba(0,0,0,.13)';c.stroke();c.beginPath();c.moveTo(cx+i*S*.055+S*.015,y0+S*.1);c.lineTo(cx+i*S*.14+S*.015,y1);c.lineWidth=S*.012;c.strokeStyle='rgba(255,255,255,.22)';c.stroke()}
  if(C.star){[[.36,.45],[.6,.38],[.5,.62],[.32,.72],[.7,.7],[.45,.3]].forEach(function(q,k){c.fillStyle=k%2?'#FFF6C0':'#FFFFFF';star4(c,S*q[0],S*q[1],S*(.03+.015*(k%3)));c.fill()})}
  if(C.leaf){[[.36,.5],[.64,.5],[.5,.72]].forEach(function(q){c.beginPath();c.ellipse(S*q[0],S*q[1],S*.05,S*.1,q[0]<.5?-.4:q[0]>.5?.4:0,0,Math.PI*2);c.fillStyle='rgba(200,245,140,.55)';c.fill()})}
  if(C.scale){for(var r=0;r<4;r++)for(var k=-2;k<=2;k++){c.beginPath();c.arc(cx+k*S*.12+(r%2)*S*.06,S*(.4+r*.12),S*.06,0,Math.PI);c.lineWidth=S*.015;c.strokeStyle='rgba(150,70,0,.35)';c.stroke()}}
  if(C.skull){var kr=S*.09,ky=S*.52;c.beginPath();c.arc(cx,ky,kr,0,Math.PI*2);c.fillStyle='#F4F1E6';c.fill();c.fillRect(cx-kr*.55,ky+kr*.6,kr*1.1,kr*.5);c.fillStyle='#14161F';c.beginPath();c.arc(cx-kr*.38,ky,kr*.26,0,Math.PI*2);c.arc(cx+kr*.38,ky,kr*.26,0,Math.PI*2);c.fill()}
  if(C.champ){var cr=S*.1,cy=S*.52;c.beginPath();c.moveTo(cx-cr,cy+cr*.5);c.lineTo(cx-cr*1.1,cy-cr*.6);c.lineTo(cx-cr*.45,cy-cr*.1);c.lineTo(cx,cy-cr*.9);c.lineTo(cx+cr*.45,cy-cr*.1);c.lineTo(cx+cr*1.1,cy-cr*.6);c.lineTo(cx+cr,cy+cr*.5);c.closePath();c.fillStyle='#FFD54F';c.fill();c.lineWidth=S*.012;c.strokeStyle='#8A5E00';c.stroke();
    [[.3,.35],[.7,.33],[.33,.75],[.68,.78]].forEach(function(q){c.fillStyle='#FFFBE0';star4(c,S*q[0],S*q[1],S*.035);c.fill()})}
  c.restore();trace(0);c.lineWidth=lw;c.strokeStyle='#0B2C4A';c.stroke();
  /* 깃 · 걸쇠 */c.beginPath();c.moveTo(cx-S*.12,y0-S*.01);c.quadraticCurveTo(cx,y0+S*.09,cx+S*.12,y0-S*.01);c.lineWidth=S*.06;c.strokeStyle='#0B2C4A';c.lineCap='round';c.stroke();c.lineWidth=S*.04;c.strokeStyle=C.tr;c.stroke();
  /* 털 밑단(빨간 망토) */if(C.fur){c.beginPath();c.moveTo(cx-S*.4,y1-S*.03);for(i=0;i<5;i++){var hx0=cx-S*.4+i*S*.16,hx1=hx0+S*.16;c.quadraticCurveTo((hx0+hx1)/2,y1+S*(i%2?.07:-.02),hx1,y1-S*.03)}c.lineWidth=S*.08+lw*2;c.strokeStyle='#0B2C4A';c.lineCap='round';c.stroke();c.lineWidth=S*.08;c.strokeStyle=C.fur;c.stroke()}
  /* 목 매듭 + 방울 2개 */var bx=cx,by=y0+S*.07;[-1,1].forEach(function(sg){var ex=bx+sg*S*.06,ey=by+S*.2;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+sg*S*.02,by+S*.1,ex,ey);c.lineWidth=S*.03+lw*2;c.strokeStyle='#0B2C4A';c.stroke();c.lineWidth=S*.03;c.strokeStyle=C.a;c.stroke();
    c.beginPath();c.arc(ex,ey+S*.035,S*.045,0,Math.PI*2);c.fillStyle='#FFFFFF';c.fill();c.lineWidth=lw*.7;c.strokeStyle='#0B2C4A';c.stroke()});
  [-1,1].forEach(function(sg){c.save();c.translate(bx,by);c.rotate(sg*.35);c.beginPath();c.ellipse(sg*S*.055,0,S*.06,S*.035,0,0,Math.PI*2);c.fillStyle=C.a;c.fill();c.lineWidth=lw*.7;c.strokeStyle='#0B2C4A';c.stroke();c.restore()});
  c.beginPath();c.arc(bx,by,S*.025,0,Math.PI*2);c.fillStyle=C.b;c.fill();c.lineWidth=lw*.7;c.strokeStyle='#0B2C4A';c.stroke()}

/* ---------- 챔피언 왕관(모자) ---------- */
ACC_HEAD.ch_crown=function(c,U){var lw=Math.max(1.4,U*.06),i;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.5;c.drawImage(glow('255,215,90'),-U*.95,-U*1.05,U*1.9,U*1.3);c.restore();
  /* 붉은 벨벳 */c.beginPath();c.moveTo(-U*.38,-U*.1);c.bezierCurveTo(-U*.4,-U*.7,U*.4,-U*.7,U*.38,-U*.1);c.closePath();c.fillStyle=lg(c,-U*.7,0,'#FF5470','#9A0F2E');c.fill();ol(c,lw);
  /* 금 왕관 5갈래 */var pts=[[-U*.5,0],[-U*.56,-U*.62],[-U*.32,-U*.34],[-U*.17,-U*.78],[0,-U*.42],[U*.17,-U*.78],[U*.32,-U*.34],[U*.56,-U*.62],[U*.5,0]];
  c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fillStyle=lg(c,-U*.8,0,'#FFF3A0','#E09A10');c.fill();ol(c,lw);
  c.beginPath();c.rect(-U*.5,-U*.2,U*1,U*.22);c.fillStyle=lg(c,-U*.2,U*.02,'#FFE070','#C8860C');c.fill();ol(c,lw*.8);
  [[-U*.3,'#3F8CF5'],[0,'#E5386B'],[U*.3,'#3F8CF5']].forEach(function(q,k){c.beginPath();if(k===1){c.moveTo(0,-U*.2);c.lineTo(U*.09,-U*.09);c.lineTo(0,U*.02);c.lineTo(-U*.09,-U*.09);c.closePath()}else c.arc(q[0],-U*.09,U*.06,0,Math.PI*2);c.fillStyle=q[1];c.fill();ol(c,lw*.6)});
  [[-U*.56,-U*.62],[-U*.17,-U*.78],[U*.17,-U*.78],[U*.56,-U*.62]].forEach(function(p){c.beginPath();c.arc(p[0],p[1],U*.07,0,Math.PI*2);c.fillStyle=lg(c,p[1]-U*.07,p[1]+U*.07,'#FFFFFF','#DCE6F0');c.fill();ol(c,lw*.6)});
  /* 꼭대기 작은 '1' 별 */c.fillStyle='#FFF6C0';star4(c,0,-U*.98,U*.14);c.fill();c.lineWidth=lw*.5;c.strokeStyle='#8A5E00';c.stroke();
  c.beginPath();c.moveTo(-U*.36,-U*.5);c.lineTo(-U*.3,-U*.22);c.lineWidth=U*.04;c.strokeStyle='rgba(255,255,255,.55)';c.lineCap='round';c.stroke();
  var tw=Math.max(0,Math.sin(t*3.2));if(tw>.2){c.fillStyle='#FFFFFF';star4(c,U*.42,-U*.72,U*.12*tw);c.fill()}};

/* ---------- 금 트로피(펫): 그림을 한 번 그려 펫 그림 자리(HWACS)에 넣음 ---------- */
function trophyCanvas(){var W=200,Hh=240,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;var c=cv.getContext('2d'),gold=function(y0,y1){var g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#FFF6B8');g.addColorStop(.45,'#FFC93A');g.addColorStop(1,'#B9730A');return g};
  c.lineJoin='round';c.lineCap='round';
  /* 손잡이 */[-1,1].forEach(function(sg){c.beginPath();c.ellipse(100+sg*66,78,26,32,0,0,Math.PI*2);c.lineWidth=17;c.strokeStyle='#7A4A05';c.stroke();c.lineWidth=11;c.strokeStyle=gold(46,110);c.stroke()});
  /* 컵 */c.beginPath();c.moveTo(42,30);c.lineTo(158,30);c.bezierCurveTo(158,110,132,140,100,144);c.bezierCurveTo(68,140,42,110,42,30);c.closePath();c.fillStyle=gold(30,145);c.fill();c.lineWidth=6;c.strokeStyle='#7A4A05';c.stroke();
  c.beginPath();c.ellipse(100,30,58,11,0,0,Math.PI*2);c.fillStyle='#FFE27A';c.fill();c.lineWidth=5;c.stroke();c.beginPath();c.ellipse(100,31,48,7,0,0,Math.PI*2);c.fillStyle='#C98A12';c.fill();
  /* 반짝 */c.beginPath();c.moveTo(58,44);c.quadraticCurveTo(56,96,80,124);c.lineWidth=8;c.strokeStyle='rgba(255,255,255,.55)';c.stroke();
  /* 얼굴 */c.fillStyle='#3A2200';[[82,82],[118,82]].forEach(function(e){c.beginPath();c.ellipse(e[0],e[1],7,9,0,0,Math.PI*2);c.fill();c.fillStyle='#FFFFFF';c.beginPath();c.arc(e[0]+2.5,e[1]-3.5,2.6,0,Math.PI*2);c.fill();c.fillStyle='#3A2200'});
  c.beginPath();c.arc(100,96,12,.15*Math.PI,.85*Math.PI);c.lineWidth=4.5;c.strokeStyle='#3A2200';c.stroke();c.fillStyle='rgba(255,120,120,.45)';c.beginPath();c.ellipse(70,100,8,5,0,0,Math.PI*2);c.ellipse(130,100,8,5,0,0,Math.PI*2);c.fill();
  /* 기둥 · 받침 */c.beginPath();c.moveTo(88,142);c.lineTo(112,142);c.lineTo(116,176);c.lineTo(84,176);c.closePath();c.fillStyle=gold(142,176);c.fill();c.lineWidth=5;c.strokeStyle='#7A4A05';c.stroke();
  c.beginPath();c.roundRect?c.roundRect(52,176,96,46,10):c.rect(52,176,96,46);c.fillStyle=(function(){var g=c.createLinearGradient(0,176,0,222);g.addColorStop(0,'#3A5FA8');g.addColorStop(1,'#16285A');return g})();c.fill();c.lineWidth=5;c.strokeStyle='#0B1A3A';c.stroke();
  c.beginPath();c.rect(76,188,48,22);c.fillStyle=gold(188,210);c.fill();c.lineWidth=3;c.strokeStyle='#7A4A05';c.stroke();
  c.font='bold 20px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#7A4A05';c.fillText('1',100,200);
  c.fillStyle='#FFFFFF';(function(x,y,r){c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x,y,x+r,y);c.quadraticCurveTo(x,y,x,y+r);c.quadraticCurveTo(x,y,x-r,y);c.quadraticCurveTo(x,y,x,y-r);c.fill()})(146,26,12);
  cv.complete=true;cv.naturalWidth=W;cv.naturalHeight=Hh;return cv}
try{PRPET.ch_trophy='pet_trophy';PRPET_K.pet_trophy=['pulse',1.15];HWACS.pet_trophy=trophyCanvas()}catch(e){}

/* ---------- 챔피언 리본(효과): 금빛 리본 두 줄이 꼬리 뒤로 꼬이며 따라옴 ---------- */
var accBackCH=accBack;accBack=function(c,id,x,y,s,ang,pts){if(id!=='ch_ribbon')return accBackCH.apply(this,arguments);
  var p=accTrailPts(pts,x,y,s,ang),n=Math.min(p.length,13),k,b;c.save();c.lineCap='round';c.lineJoin='round';
  for(b=0;b<2;b++){var Q=[];for(k=0;k<n;k++){var pa=p[Math.max(0,k-1)],pb=p[Math.min(n-1,k+1)],dx=pb.x-pa.x,dy=pb.y-pa.y,ln=Math.hypot(dx,dy)||1,tw=Math.sin(t*5-k*.7+b*Math.PI)*Math.min(1,k/2);Q.push([p[k].x-dy/ln*tw*s*.22,p[k].y+dx/ln*tw*s*.22])}
    var e0=Q[0],e1=Q[n-1],gr=c.createLinearGradient(e0[0],e0[1],e1[0],e1[1]),col=b?'255,226,122':'255,84,112';gr.addColorStop(0,'rgba('+col+',.95)');gr.addColorStop(1,'rgba('+col+',0)');
    var gw=c.createLinearGradient(e0[0],e0[1],e1[0],e1[1]);gw.addColorStop(0,'rgba(255,255,255,.75)');gw.addColorStop(1,'rgba(255,255,255,0)');
    c.beginPath();c.moveTo(Q[0][0],Q[0][1]);for(k=1;k<n-1;k++)c.quadraticCurveTo(Q[k][0],Q[k][1],(Q[k][0]+Q[k+1][0])/2,(Q[k][1]+Q[k+1][1])/2);c.lineTo(e1[0],e1[1]);
    c.lineWidth=s*.13;c.strokeStyle=gr;c.stroke();c.lineWidth=s*.035;c.strokeStyle=gw;c.stroke()}
  for(k=3;k<n;k+=3){var q=p[k],tw3=Math.max(0,Math.sin(t*4+k));if(tw3>.25){c.globalAlpha=(1-k/n)*tw3;c.fillStyle='#FFF6C0';star4(c,q.x,q.y-s*.2,s*.16*tw3);c.fill()}}
  c.restore()};

/* ---------- 아이템 ---------- */
ACC.push(
 {id:'ch_ribbon',slot:'fx',name:T('챔피언 리본'),c:{cur:'gems',price:1e9},ex:1,ch:1},
 {id:'ch_trophy',slot:'pet',name:T('금 트로피'),c:{cur:'gems',price:1e9},ex:1,ch:3},
 {id:'ch_crown',slot:'head',name:T('챔피언 왕관'),c:{cur:'gems',price:1e9},ex:1,ch:5});
if(CAPE_ON)ACC.push(
 {id:'cp_red',slot:'cape',name:T('빨간 영웅 망토'),c:{cur:'pearls',price:2000}},
 {id:'cp_weed',slot:'cape',name:T('해초 망토'),c:{cur:'pearls',price:2500}},
 {id:'cp_night',slot:'cape',name:T('밤하늘 망토'),c:{cur:'pearls',price:3500}},
 {id:'cp_pirate',slot:'cape',name:T('해적 망토'),c:{cur:'gems',price:400},gemOnly:1,prem:1},
 {id:'cp_dragon',slot:'cape',name:T('용왕 비단 망토'),c:{cur:'gems',price:700},gemOnly:1,prem:1},
 {id:'ch_cape',slot:'cape',name:T('전설 챔피언 망토'),c:{cur:'gems',price:1e9},ex:1,ch:10});

/* 망토 칸 단추(모자 · 얼굴 · 효과 · 펫 다음) — 칸 목록에 넣기 전에 단추부터 */
(function(){var pet=$('accS-pet');if(!CAPE_ON||!pet||$('accS-cape'))return;var b=document.createElement('button');b.type='button';b.id='accS-cape';b.setAttribute('aria-pressed','false');b.textContent=T('망토');pet.parentNode.appendChild(b);
  b.addEventListener('click',function(){accSlot='cape';renderAcc()});ACC_SLOTS.push(['cape',T('망토')])})();
var accOfCP=accOf;accOf=function(fid){var q=AS().eq[fid];if(CAPE_ON&&q&&q.cape&&!(q.head||q.face||q.fx||q.pet))return q;return accOfCP(fid)};
var drawFishDecoCP=drawFishDeco;drawFishDeco=function(c,pts,x,y,s,ang,L,o){var q=(o&&o.q)||accOf(L.id);
  if(CAPE_ON&&q&&q.cape&&CAPE[q.cape]){c.save();try{if(o&&o.alpha!=null)c.globalAlpha*=o.alpha;if(capeOK(L)&&CAPE[q.cape].champ){var FB=capeFit(L,s,o||{});if(FB){fishFrame(c,x,y,ang,L,o||{},s);c.globalCompositeOperation='lighter';c.globalAlpha*=.45;var gR=FB.Lb*.9;c.drawImage(glow('200,150,255'),(FB.nx+FB.xb)/2-gR,FB.nTop-gR*.6,gR*2,gR*1.6)}}}catch(e){}c.restore()}
  return drawFishDecoCP.apply(this,arguments)};
/* 망토 천(등을 덮음) · 목끈 · 매듭 · 방울은 몸 앞에: accFront(모자 · 얼굴) 바로 앞 → 모자 · 안경이 그 위. 뒤 레이어엔 전설 망토 빛만 */
/* 시안(ref): 참고 그림처럼 목에 두른 털 깃(목 둘레 띠) + 목 아래 금 브로치 + 짧은 끈 두 가닥 · 털방울 두 개 */
function furBlob(c,x,y,r,lt){var g=c.createRadialGradient(x-r*.35*lt,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#FFFFFF');g.addColorStop(.6,'#F1F3F7');g.addColorStop(1,'#B9C0CC');c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=g;c.fill()}
function drawCollarRef(c,F,GI,ph){var xf=GI.xf,bt=capeBody(F,Math.min(xf,F.nx)),bn=capeBody(F,F.nx),T=bt[1]-bt[0],y0=bn[0]-T*.1,y1=bn[1]-T*.02,r=Math.max(1.6,T*.11),n=Math.max(6,Math.round((y1-y0)/(r*.55))),i,k;
  /* 깃 그림자(몸 쪽) */c.save();c.globalAlpha*=.35;c.fillStyle='#2a0a14';c.beginPath();c.ellipse(xf+r*.2,(y0+y1)/2,r*1.1,(y1-y0)/2+r*.6,0,0,Math.PI*2);c.fill();c.restore();
  /* 털 띠: 그림 아랫단의 진짜 털을 펴 둔 띠(P.fur)를 목 둘레 곡선을 따라 세로로 이어 붙임 */
  function cx(u){return xf+r*.35+Math.sin(u*Math.PI)*r*.5}var P=GI.P,FU=P&&P.fur;
  if(FU){var N=14,bw=r*2.3,L=(y1-y0)+r*1.2,sl=FU.width/N;for(i=0;i<N;i++){var u0=i/N,u1=(i+1)/N,ya=y0-r*.6+L*u0,yb2=y0-r*.6+L*u1,xa=cx(u0),xb2=cx(u1),an=Math.atan2(yb2-ya,xb2-xa);
      c.save();c.translate((xa+xb2)/2,(ya+yb2)/2);c.rotate(an);c.scale(1,1);var seg=Math.hypot(xb2-xa,yb2-ya)+1;
      /* 띠의 털 바깥쪽(아래 = FW쪽)을 앞(머리 쪽)으로: 회전 후 +y 가 앞 */var um=(u0+u1)/2,tw=bw*(.55+.45*Math.pow(Math.sin(um*Math.PI),.5))/2;c.drawImage(FU,i*sl,0,sl+1,FU.height,-seg/2,-tw*.1,seg+.6,tw*1.1);c.scale(1,-1);c.drawImage(FU,((i*7)%N)*sl,0,sl+1,FU.height,-seg/2,-tw*.1,seg+.6,tw*1.1);c.restore()}
    /* 양 끝 둥근 털 마무리: 털 띠 조각을 부채꼴로 */[[cx(0),y0-r*.6,-1],[cx(1),y0-r*.6+L,1]].forEach(function(E){for(var f=0;f<7;f++){var aa=(E[2]<0?Math.PI:0)+(f/6-.5)*Math.PI*1.05;c.save();c.translate(E[0],E[1]);c.rotate(aa+Math.PI/2);c.drawImage(FU,((f*5)%N)*sl,0,sl*1.5,FU.height,-bw*.28,-bw*.05,bw*.56,bw*.5);c.restore()}})}
  /* 브로치(목 아래 앞) */var bx=xf+r*.9,by=y1-r*.9,br=Math.max(2,r*.85),sw=Math.sin(ph*.8)*.15;
  for(k=-1;k<=1;k+=2){var ex=bx+k*br*.35+Math.sin(sw)*br,ey=by+br*2.3;c.beginPath();c.moveTo(bx+k*br*.2,by+br*.5);c.quadraticCurveTo(bx+k*br*.5,by+br*1.4,ex,ey);c.lineWidth=Math.max(1,br*.28);c.strokeStyle='#7A0F1E';c.stroke();c.lineWidth=Math.max(.5,br*.14);c.strokeStyle='#C2283D';c.stroke();furBlob(c,ex,ey+br*.35,br*.55,1)}
  var g=c.createRadialGradient(bx-br*.35,by-br*.35,br*.1,bx,by,br);g.addColorStop(0,'#FFF3B0');g.addColorStop(.45,'#E8B23A');g.addColorStop(1,'#8A5A12');c.beginPath();c.arc(bx,by,br,0,Math.PI*2);c.fillStyle=g;c.fill();c.lineWidth=Math.max(.6,br*.15);c.strokeStyle='#6E4410';c.stroke();
  c.beginPath();c.arc(bx,by,br*.5,0,Math.PI*2);c.strokeStyle='rgba(110,68,16,.7)';c.lineWidth=Math.max(.4,br*.1);c.stroke();c.beginPath();c.arc(bx-br*.3,by-br*.35,br*.22,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.8)';c.fill()}
var accFrontCP=accFront;accFront=function(c,q,x,y,s,ang,L,o,g){if(CAPE_ON&&q&&q.cape&&CAPE[q.cape]&&capeOK(L)){c.save();try{var ph=t*4+((o&&o.phase)||0),F=capeFit(L,s,o||{});if(F){var m0=c.getTransform?c.getTransform():null;fishFrame(c,x,y,ang,L,o||{},s);var GI=drawCapeImg(c,q.cape,F,ph,gLoc(ang),L);if(GI){/* 12/1 늑구 '방울 줄 빼고 그냥 덮혀있는 느낌' → 목끈 · 방울 안 그림 */
  /* 등지느러미 구멍: 실제 등선 위쪽(망토가 덮은 구간)만 잘라 물고기를 한 번 더 그림 → 지느러미가 망토를 뚫고 나온 것처럼 */
  if(m0&&F.pf.OT){var pf=F.pf,xl=GI.xl!=null?GI.xl:GI.ax-CAX*GI.Wi*GI.sx,xr=F.nx-GI.th*.18,N2=18,k2,up=GI.th*4;c.beginPath();c.moveTo(xl,-up+F.nTop);for(k2=0;k2<=N2;k2++){var xx=xr+(xl-xr)*(1-k2/N2),kk=F.kx(xx),v=F.at(kk,pf.OT);c.lineTo(xx,v*F.h-GI.th*.03)}c.lineTo(xr,-up+F.nTop);c.closePath();c.clip();c.setTransform(m0);drawFish(c,x,y,s,ang,L,o||{})}if(CMODE==='ref'){c.restore();c.save();fishFrame(c,x,y,ang,L,o||{},s);drawCollarRef(c,F,GI,ph)}}}}catch(e){}c.restore()}return accFrontCP.apply(this,arguments)};
/* 상점 아이콘: 망토는 망토만 */
var accIconCP=accIcon;accIcon=function(A){if(!A||A.slot!=='cape')return accIconCP(A);var S=56,k=2,cv=document.createElement('canvas');cv.width=S*k;cv.height=S*k;cv.className='accico';var c=cv.getContext('2d');c.setTransform(k,0,0,k,0,0);
  try{var im0=CAPE_IMG[A.id]&&hwAcs(CAPE_IMG[A.id]);if(im0){var w0=S*.96,h0=w0*im0.naturalHeight/im0.naturalWidth;c.drawImage(im0,(S-w0)/2,(S-h0)/2,w0,h0)}else capeIcon(c,A.id,S)}catch(e){}return cv};
/* 보스 물고기가 아무 모자나 쓸 때 챔피언 왕관은 빼기 */
try{var campBossCH=campBoss;campBoss=function(){var r=campBossCH.apply(this,arguments);try{var e=CAMP.boss;if(e&&e.q&&CHN[e.q.head])e.q.head='crown'}catch(x){}return r}}catch(e){}
/* 상점 목록: 'ex'(무작위 보상 · 보스 모자에서 빠짐) 아이템은 가진 것만 보이는데, 주간 1위 전용은 잠긴 채로도 보여 목표가 되게 */
var hwListCH=hwList;hwList=function(arr,own){var r=hwListCH.apply(this,arguments);try{if(arr===ACC)ACC.forEach(function(A){if(A.ch&&r.indexOf(A)<0)r.push(A)})}catch(e){}return r};
/* 상점 카드: 주간 1위 전용은 잠금 표시(미리보기는 됨) */
var renderAccCH=renderAcc;renderAcc=function(){var r=renderAccCH.apply(this,arguments);try{if(CAPE_ON){var box=$('goodsAcc'),nt=$('capeNo'),Lc=null;try{Lc=byId(sel)}catch(x){}var no=accSlot==='cape'&&Lc&&!capeOK(Lc);if(no&&box){if(!nt){nt=document.createElement('p');nt.id='capeNo';nt.className='capeno'}nt.textContent=T('이 물고기는 망토를 입을 수 없어요');box.insertBefore(nt,box.firstChild);box.querySelectorAll('.good.acc button.buy').forEach(function(bt){if(bt.textContent===T('입히기'))bt.disabled=true})}else if(nt&&nt.parentNode)nt.parentNode.removeChild(nt)}}catch(e){}try{CH.forEach(function(o){var g=$('acc-'+o.id);if(!g)return;var own=ownsAcc(o.id),em=g.querySelector('em'),bt=g.querySelector('button.buy');g.classList.add('chonly');
    if(!own){if(em){em.textContent=fmN('주간 1위 {n}회면 받아요',o.n);em.className='chtag'}if(bt){bt.textContent='🔒 🏆'+o.n;bt.disabled=true}}
    else if(em&&em.textContent===T('가지고 있어요')){em.textContent=T('주간 1위 전용');em.className='chtag'}})}catch(e){}return r};

/* ---------- 내 주간 1위 횟수 → 전용 꾸미기 받기 ---------- */
function chGrant(){var got=[];CH.forEach(function(o){if(wk1()>=o.n&&AS().own.indexOf(o.id)<0){AS().own.push(o.id);got.push(o)}});
  if(got.length){persist();try{buzz(40)}catch(e){}banner('👑 '+T('주간 1위 보상'),got.map(function(o){var A=accById(o.id);return A?A.name:o.id}).join(' · '));try{if(page==='sea')renderSea()}catch(e){}}}
var crAt=0;function crSync(force){if(!save.pid)return;if(!force&&Date.now()-crAt<600000)return;crAt=Date.now();
  lbReq('rpc/gf_my_crown',{p_pid:save.pid}).then(function(r){var x=r&&r[0];if(!x)return;var n=Math.max(0,x.w1|0);if(n>wk1()){save.wk1=n;persist()}chGrant()}).catch(function(){})}
window.__crown={sync:crSync,grant:chGrant};if(BUILD!=='release'||window.__GF_TEST)window.__crown.run=function(src){return eval(src)};
setTimeout(function(){crSync(1)},7000);

/* ---------- 랭킹: 등급 · 👑횟수 ---------- */
var CRR={};var lbReqCR=lbReq;lbReq=function(path,body){var p=String(path||''),m0=/^gf_scores\?select=nick,fish,score&mode=eq\.([a-z0-9_]+)&order=score\.desc,updated_at\.asc&limit=30$/.exec(p),a=null;
  if(m0)a={p_mode:m0[1]};else if(p==='rpc/gf_top_week'&&body)a={p_mode:body.p_mode,p_week:true,p_prev:!!body.p_prev};else if(p==='rpc/gf_top_cc'&&body)a={p_mode:body.p_mode,p_week:!!body.p_week,p_prev:!!body.p_prev};
  if(!a)return lbReqCR.apply(this,arguments);var key=a.p_mode+(a.p_week?(a.p_prev?'_p':'_w'):'_a'),self=this,args=arguments;
  return lbReqCR('rpc/gf_top_cc2',a).then(function(rows){if(!Array.isArray(rows))throw 0;CRR[key]=rows;setTimeout(crDeco,0);return rows}).catch(function(){return lbReqCR.apply(self,args)})};
function crBadge(nm,ct,w){if(!nm||nm.dataset.cr)return;nm.dataset.cr=1;var row=nm.querySelector('.lbnmrow')||nm;
  if(ct>0){var b=crChip(ct);row.insertBefore(b,row.firstChild)}
  if(w>0){var wv=document.createElement('i');wv.className='crw';wv.textContent='🏆'+w;wv.title=fmN('주간 1위 {n}회',w);var sm=nm.querySelector('small');if(sm){wv.classList.add('crs');sm.insertBefore(wv,sm.firstChild)}else row.appendChild(wv)}
  if(ct>=4){nm.classList.add('crb');nm.style.setProperty('--crc',CCOL[ct-1])}}
function nickOf(nm){var row=nm.querySelector('.lbnmrow')||nm,i,x='';for(i=0;i<row.childNodes.length;i++){var n=row.childNodes[i];if(n.nodeType===3)x+=n.nodeValue}return x.trim()}
function crDeco(){try{var box=$('lbList');if(!box)return;var m=lbMode,wk=lbPer==='week'&&!/^(camp|surv|puzs)$/.test(m),rows=CRR[m+(wk?'_w':'_a')]||[];
  Array.prototype.forEach.call(box.querySelectorAll('li'),function(li){var nm=li.querySelector('.bnm');if(!nm||nm.dataset.cr)return;
    if(li.classList.contains('me')&&(li.classList.contains('mine')||!rows.length)){crBadge(nm,myTier(),wk1());return}
    var r=rows[(+li.dataset.r||0)-1];if(!r)return;var tx=nickOf(nm);if(tx&&netClean(r.nick)!==tx)return;crBadge(nm,r.ct|0,r.w1|0)});
  var pv=$('lbPrev'),pr=CRR[m+'_p'];if(pv&&pr)Array.prototype.forEach.call(pv.querySelectorAll('.pd'),function(d){var k=/\bp(\d)\b/.exec(d.className),r=k&&pr[+k[1]-1],nm=d.querySelector('.pd-nm');if(r&&nm&&!nm.dataset.cr){nm.dataset.cr=1;if((r.w1|0)>0){var w=document.createElement('i');w.className='crw';w.textContent='🏆'+(r.w1|0);nm.appendChild(w)}}});
  crHelpBtn(box)}catch(e){}}
/* 12/2 늑구 '저 표시가 뭘 의미하는지 모르겠음 · 숫자표시도 메뉴랑 결 맞게 · 랭킹보드에 설명판' →
   로마 숫자(Ⅰ~Ⅷ) 대신 왕관 그림 + 1~8(홈 왕관과 같은 숫자) · 주간 1위 횟수는 🏆 · 순위 위에 '랭킹 표시 설명' 단추 → 설명판 */
var CR_SVG='<svg viewBox="0 0 18 14" aria-hidden="true"><path d="M1.5 11.2 2.6 3.4l4 3.5L9 1.6l2.4 5.3 4-3.5 1.1 7.8z"/><rect x="2" y="12" width="14" height="2" rx="1"/></svg>';
function crChip(ct){var b=document.createElement('i');b.className='crt'+((ct===5||ct===6||ct===8)?' dk':'');b.innerHTML=CR_SVG+'<b>'+ct+'</b>';b.style.background=CCOL[ct-1];b.setAttribute('role','img');b.setAttribute('aria-label',T('왕관 등급')+' '+ct);return b}
var CR_NM=['산호 왕관','소라 왕관','은 왕관','금 왕관','루비 왕관','사파이어 왕관','다이아 왕관','심해 왕관'],CR_TH=[300,1000,2500,5000,10000,25000,60000,150000];
function crHelpBtn(box){try{var o=$('crLeg');if(o)o.remove();var me=$('lbMe'),at=me||box,b=$('crHelpB');if(!b){b=document.createElement('button');b.type='button';b.id='crHelpB';b.className='crhelpb';b.addEventListener('click',function(e){e.stopPropagation();crHelp()})}
  b.textContent='ⓘ '+T('랭킹 표시 설명');if(b.parentNode!==at.parentNode||b.previousSibling!==at)at.parentNode.insertBefore(b,at.nextSibling)}catch(e){}}
function crHelp(){var el=$('crHelp');if(!el){el=document.createElement('div');el.className='overlay';el.id='crHelp';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','crHH');
    el.innerHTML='<div class="panel"><h1 id="crHH"></h1><div class="crh-list" id="crHL"></div><div class="row"><button class="btn" type="button" id="crHOk"></button></div></div>';document.body.appendChild(el);
    var cl=function(){el.hidden=true};$('crHOk').addEventListener('click',cl);el.addEventListener('click',function(e){if(e.target===el)cl()})}
  $('crHH').textContent=T('랭킹 표시 설명');$('crHOk').textContent=T('확인');
  var h='<div class="crh-sec"><div class="crh-k">'+crChip(1).outerHTML+'~'+crChip(8).outerHTML+'</div><div><b>'+T('왕관 등급')+'</b><small>'+T('싱글 최고 점수를 넘길 때마다 1 → 8로 올라가요')+'</small></div></div><div class="crh-grid">';
  for(var i=0;i<8;i++)h+='<span>'+crChip(i+1).outerHTML+'<em>'+T(CR_NM[i])+'</em><small>'+fmN('{n}점부터',CR_TH[i])+'</small></span>';
  h+='</div>';
  var row=function(k,t,d){return '<div class="crh-sec"><div class="crh-k">'+k+'</div><div><b>'+t+'</b>'+(d?'<small>'+d+'</small>':'')+'</div></div>'};
  h+=row('<i class="crw">🏆3</i>',T('주간 1위 횟수'),T('끝난 주마다 1등을 하면 하나씩 늘어요'));
  h+=row('<span class="crh-bd" style="--crc:'+CCOL[4]+'">'+T('이름')+'</span>',T('이름 테두리 색'),T('금 왕관(4) 이상이면 이름에 왕관 색 테두리'));
  h+=row('<span class="crh-tt">💣 🦈 🔪</span>',T('1 · 2 · 3위 칭호'),T('바다 폭격기')+' · '+T('아가미 분쇄기')+' · '+T('지느러미 살인마'));
  h+=row('<span class="crh-fl">🇰🇷</span>',T('나라 국기'),T('기기 지역 설정의 나라예요 · 설정에서 끌 수 있어요'));
  h+=row('<span class="lbmetag">'+T('나')+'</span>',T('내 기록'),T('초록 테두리가 반짝이는 줄이 나예요'));
  $('crHL').innerHTML=h;el.hidden=false;try{crumb('crHelp')}catch(e){}}
try{var mo=new MutationObserver(function(){setTimeout(crDeco,0)});['lbList','lbPrev'].forEach(function(id){var e=$(id);if(e)mo.observe(e,{childList:true})})}catch(e){}
var lbShowCR=lbShow;lbShow=function(){var r=lbShowCR.apply(this,arguments);crSync();setTimeout(crDeco,0);return r};

var st=document.createElement('style');st.textContent='.crt{display:inline-block;min-width:17px;height:16px;padding:0 3px;margin-right:4px;border-radius:8px;font:800 10px/16px sans-serif;color:#2b1b00;text-align:center;vertical-align:1px;font-style:normal;box-shadow:inset 0 -1px 0 rgba(0,0,0,.2)}'+
 '.lbnmrow .crt{margin-right:3px}.crw{display:inline-block;margin-left:5px;font:800 12px/1 sans-serif;color:#8A5E00;background:#FFF1C2;border-radius:8px;padding:2px 5px;font-style:normal;white-space:nowrap;vertical-align:1px}'+
 '.bnm.crb{box-shadow:inset 0 0 0 2px var(--crc);border-radius:10px;padding:2px 7px}.crw.crs{margin:0 5px 0 0;font-size:11px;padding:1px 5px}.pd-nm .crw{display:block;margin:2px auto 0;width:max-content}'+
 '.capeno{grid-column:1/-1;margin:4px 4px 10px;padding:8px 10px;border-radius:12px;background:#FFF1C2;color:#7A5A00;font-size:13px;text-align:center}'+
 '.crt{display:inline-flex!important;align-items:center;gap:1px;width:max-content;height:17px;min-width:0;padding:0 5px 0 4px;font-family:var(--disp)!important;font-weight:400;color:#3A2600;flex:none}.bnm>.crt{align-self:flex-start}.crt svg{width:12px;height:10px;fill:currentColor;flex:none}.crt b{font:inherit;font-size:12px;line-height:17px}.crt.dk{color:#fff;box-shadow:inset 0 -1px 0 rgba(0,0,0,.25)}'+
 '.crhelpb{display:block;margin:2px auto 8px;padding:5px 12px;border:0;border-radius:14px;background:#E3F1FB;color:#1C5A86;font-family:var(--disp);font-size:13px;cursor:pointer}'+
 '#crHelp{z-index:47}#crHelp .panel{max-width:400px;text-align:left}#crHelp h1{font-size:22px;margin:2px 0 8px;text-align:center}#crHelp .crh-list{max-height:62vh;overflow:auto}'+
 '#crHelp .crh-sec{display:grid;grid-template-columns:78px 1fr;gap:10px;align-items:center;padding:8px 6px;border-bottom:1px solid rgba(0,0,0,.07)}#crHelp .crh-k{display:flex;align-items:center;justify-content:center;gap:2px;font-weight:700}#crHelp .crh-sec b{display:block;font-size:15px}#crHelp .crh-sec small{display:block;font-size:12.5px;opacity:.8;line-height:1.35}'+
 '#crHelp .lbmetag{display:inline-block;padding:0 6px;border-radius:7px;background:#2E9A4B;color:#fff;font-size:12px}#crHelp .crh-grid{display:grid;grid-template-columns:1fr;gap:3px;padding:6px 6px 10px;border-bottom:1px solid rgba(0,0,0,.07)}#crHelp .crh-grid span{display:flex;align-items:center;gap:6px;font-size:13.5px;min-width:0;padding:0 8px}#crHelp .crh-grid em{font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#crHelp .crh-grid small{margin-left:auto;opacity:.7;font-size:12px;white-space:nowrap}'+
 '#crHelp .crh-bd{box-shadow:inset 0 0 0 2px var(--crc);border-radius:10px;padding:2px 8px;font-size:13px}#crHelp .crh-tt{font-size:15px;white-space:nowrap}#crHelp .crh-fl{font-size:20px}#crHelp .crw{margin:0}'+
 '.good.acc .chtag{color:#7A5A00;background:#FFF1C2;border-radius:8px;padding:1px 6px;font-style:normal;font-size:11px;line-height:1.25;white-space:normal;display:block;max-width:100%;box-sizing:border-box;text-align:center;overflow-wrap:anywhere}.good.acc.chonly{box-shadow:inset 0 0 0 2px #FFD54F}'+
 (CAPE_ON?'.acc-seg{max-width:100%;box-sizing:border-box;display:flex;flex-wrap:wrap;justify-content:center}.acc-seg button{padding-left:9px!important;padding-right:9px!important;min-width:0!important}':'');document.head.appendChild(st);

/* 소식 줄(설정 › 업데이트 소식 · 스토어 새 소식과 같은 내용) */
try{var NV=NEWS['1.1.37'];if(NV&&NV.indexOf('👑 랭킹에 왕관 등급과 주간 1위 횟수 표시')<0)/* 12/2: 1.1.37 소식은 실제로 나간 것(망토 없음)만 — 망토 소식은 1.1.38 낼 때 따로(지금은 흰동가리 · 베타만이라 '망토 5종' 문구가 틀림) */NV.push('🏆 주간 1위 전용 꾸미기 3종: 챔피언 리본(1회) · 금 트로피(3회) · 챔피언 왕관(5회)','👑 랭킹에 왕관 등급과 주간 1위 횟수 표시')}catch(e){}
/* 12/2 늑구 '힉스필드 만든 물고기만 적용하자 일단' — 망토를 입으면 흰동가리 · 베타는 망토 입은 그림(svart/cs_<물고기>_<색>.webp)으로 바꿔 그림.
   그림은 원본 틀 가운데 기준으로 위아래 · 양옆 같은 여백(kx · ky 배) → 크기 · 위치는 원본 그대로. 5색은 빨강 망토 그림의 빨강만 색을 바꾼 것.
   나머지 물고기는 지금처럼 코드 망토 */
var CSPR={clownfish:[1.0300,1.0351],betta:[1.0429,1.0492]},CSCOL={cp_red:'red',cp_weed:'weed',cp_night:'night',cp_pirate:'pirate',cp_dragon:'dragon',ch_cape:'champ'},CSO={},CS_NOW=null;
function csReg(k,src){var im=new Image(),o={img:im,ok:false,pad:44};im.onload=function(){try{o.lit=litCanvas(im);o.shadow=tintCanvas(im,10,'#08344E',0);o.white=glowCanvas(im,44,'#E8FDFF');o.red=glowCanvas(im,44,'#FF2424');o.ok=true;menuDirty=true}catch(e){}};im.src=src;return o}
function capeSpr(fid,cid){var K=CSPR[fid],col=CSCOL[cid];if(!K||!col)return null;var k=fid+'_'+col,o=CSO[k];if(!o){o=CSO[k]=csReg(k,'svart/cs_'+k+'.webp');o.kx=K[0];o.ky=K[1]}return o.ok?o:null}
/* 크기는 원본 그림 기준으로 재고 여백만큼 키움 */
var spriteDimsCS=spriteDims;spriteDims=function(spr,s){if(spr&&spr.csBase){var d=spriteDimsCS(spr.csBase,s);return [d[0]*spr.kx,d[1]*spr.ky]}return spriteDimsCS(spr,s)};
/* 망토 입은 물고기: 몸 그릴 때만 그림을 바꿔 끼움(모자 자리 · 크기 판정은 원본 그림 그대로) */
var drawFishCS=drawFish;drawFish=function(c,x,y,s,ang,L,o){var cs=CS_NOW;if(cs&&L&&cs.fid===L.id){var b=SPRITES[L.id];if(b&&b.ok){cs.o.csBase=b;SPRITES[L.id]=cs.o;try{return drawFishCS.apply(this,arguments)}finally{SPRITES[L.id]=b}}}return drawFishCS.apply(this,arguments)};
var drawFishDecoCS=drawFishDeco;drawFishDeco=function(c,pts,x,y,s,ang,L,o){var q=(o&&o.q)||accOf(L.id),cs=CAPE_ON&&q&&q.cape&&L&&capeSpr(L.id,q.cape);if(!cs)return drawFishDecoCS.apply(this,arguments);
  var pv=CS_NOW;CS_NOW={fid:L.id,o:cs};try{return drawFishDecoCS.apply(this,arguments)}finally{CS_NOW=pv}};
/* 그림 망토를 입은 물고기엔 코드 망토를 안 그림(모자 · 얼굴은 그대로) */
var accFrontCS=accFront;accFront=function(c,q,x,y,s,ang,L,o,g){if(CS_NOW&&L&&CS_NOW.fid===L.id&&q&&q.cape){var q2={},k;for(k in q)q2[k]=q[k];delete q2.cape;return accFrontCS.call(this,c,q2,x,y,s,ang,L,o,g)}return accFrontCS.apply(this,arguments)};
}catch(e){try{console.error('crown_1137',e)}catch(_){}}})();
