/* ===== 1.1.35 블록 마을 엔진 (늑구 '블록 느낌 마음에 들어' · 테스터 '돌려서 다른 방향으로도 볼 수 있으면') =====
   - 건물 · 집 · 장식 그림을 블록(복셀) 모형으로: 층 단면을 아래부터 쌓아 그림(스프라이트 스태킹) → 화면을 어느 각도로 돌려도 맞게 보임
   - 모형 = 한 칸 10블록(크기 s칸 → 10s × 10s), 높이 최대 48. voxart.js 의 VXM[k](tier, lv) 가 만듦
   - 그리기 비용: 모형 × 각도(3°) × 확대 단계마다 한 번만 '구워서' 캔버스에 담아 두고, 화면엔 한 번에 그림. 한 화면에 굽는 시간은 8ms 까지(넘으면 가까운 각도 그림을 잠깐 씀)
   - art(k,L) 가 블록 그림 객체를 돌려주면 drawArt 가 블록으로 그림 → 공사 중 드러나기 · 고스트 · 짓기 칸 그림이 그대로 따라옴
   - 화면 돌리기: 두 손가락 비틀기(game.js) · 오른쪽 ⟲ ⟳ 단추(45°씩) */
var VXM={},VXC={},VX_N=0;
function VModel(W,D,H){this.W=W;this.D=D;this.H=H;this.V=new Uint8Array(W*D*H);this.P=[null];this.PI={}}
VModel.prototype.c=function(col){var i=this.PI[col];if(i==null){this.P.push(col);i=this.PI[col]=this.P.length-1}return i};
VModel.prototype.set=function(x,y,z,col){x=Math.round(x);y=Math.round(y);z=Math.round(z);if(x<0||y<0||z<0||x>=this.W||y>=this.D||z>=this.H)return;this.V[(z*this.D+y)*this.W+x]=col?this.c(col):0};
VModel.prototype.get=function(x,y,z){x=Math.round(x);y=Math.round(y);z=Math.round(z);if(x<0||y<0||z<0||x>=this.W||y>=this.D||z>=this.H)return 0;return this.V[(z*this.D+y)*this.W+x]};
VModel.prototype.box=function(x0,y0,z0,x1,y1,z1,col){for(var z=Math.round(z0);z<=z1;z++)for(var y=Math.round(y0);y<=y1;y++)for(var x=Math.round(x0);x<=x1;x++)this.set(x,y,z,col)};
VModel.prototype.top=function(x,y){for(var z=this.H-1;z>=0;z--)if(this.get(x,y,z))return z+1;return 0};
function vxShade(hex,k){var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return 'rgb('+Math.min(255,Math.round(r*k))+','+Math.min(255,Math.round(g*k))+','+Math.min(255,Math.round(b*k))+')'}
function vxHex(hex,k){var n=parseInt(hex.slice(1),16),r=Math.min(255,Math.round((n>>16)*k)),g=Math.min(255,Math.round((n>>8&255)*k)),b=Math.min(255,Math.round((n&255)*k));return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
function vxMix(a,b,t){var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),f=function(s){return Math.round(((x>>s)&255)*(1-t)+((y>>s)&255)*t)};return '#'+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)}
/* 색의 쓰임(voxart.js 가 채움): win 창 · door 문 · brick 벽돌 · roof 지붕 · glass 유리 */
var VXROLE={win:{},door:{},brick:{},roof:{},glass:{},smooth:{}};
/* ---- 디테일 단계(늑구 '살짝 밋밋해 · 창문도 좀 있고 실제 느낌'): 블록을 2배로 잘게 나누고
   창 → 흰 창틀 + 창턱(밖으로 한 칸) + 유리 윗줄 반사 · 문 → 짙은 문틀 + 금색 손잡이 · 벽돌 → 줄눈 · 지붕 → 기와 줄 ---- */
VModel.prototype.hd=function(){var m=this,W=m.W,D=m.D,H=m.H,W2=W*2,D2=D*2,H2=H*2,V2=new Uint8Array(W2*D2*H2),R=VXROLE,P=m.P,x,y,z,a,b;
  function o(x,y,z){return (x<0||y<0||z<0||x>=W||y>=D||z>=H)?0:m.V[(z*D+y)*W+x]}
  function g2(x,y,z){return (x<0||y<0||z<0||x>=W2||y>=D2||z>=H2)?0:V2[(z*D2+y)*W2+x]}
  function s2(x,y,z,c){if(x<0||y<0||z<0||x>=W2||y>=D2||z>=H2)return;V2[(z*D2+y)*W2+x]=c}
  function role(v,r){return v&&R[r][P[v]]}
  for(z=0;z<H;z++)for(y=0;y<D;y++)for(x=0;x<W;x++){var v=o(x,y,z);if(!v)continue;for(var k=0;k<8;k++)s2(2*x+(k&1),2*y+(k>>1&1),2*z+(k>>2),v)}
  /* 둥근 모양을 2배 해상도에서 바로 그림 */
  var NRM=m.NRM={};function sn(x,y,z,c,nx,ny,nz){if(x<0||y<0||z<0||x>=W2||y>=D2||z>=H2)return;var L=Math.hypot(nx,ny,nz)||1;V2[(z*D2+y)*W2+x]=c;NRM[(z*D2+y)*W2+x]=[nx/L,ny/L,nz/L]}
  if(m.hi)m.hi.forEach(function(q){var t=q[0];
    if(t==='dome'){var CX=2*q[1]+.5,CY=2*q[2]+.5,Z0=2*q[3],Rr=2*q[4]+.6,cA=m.c(q[5]),cB=q[6]?m.c(q[6]):cA,seg=q[7]||8;
      for(var zz=0;zz<=Math.ceil(Rr);zz++){var rr=Rr*Math.sqrt(Math.max(0,1-(zz/(Rr+.01))*(zz/(Rr+.01))));if(rr<.45&&zz>0){if(zz<=Rr+.5)s2(Math.floor(CX),Math.floor(CY),Z0+zz,cA);continue}
        for(var yy=Math.floor(CY-rr-1);yy<=Math.ceil(CY+rr+1);yy++)for(var xx=Math.floor(CX-rr-1);xx<=Math.ceil(CX+rr+1);xx++){var dd=Math.hypot(xx+.5-CX-.5,yy+.5-CY-.5);if(dd<=rr){var an=Math.atan2(yy-CY,xx-CX);sn(xx,yy,Z0+zz,Math.floor((an+Math.PI)/(Math.PI*2/seg))%2?cB:cA,xx+.5-CX-.5,yy+.5-CY-.5,zz*1.0+.3)}}}}
    else if(t==='cyl'){var CX2=2*q[1]+.5,CY2=2*q[2]+.5,Rc=2*q[5]+.5,ca=m.c(q[6]),cb=q[7]?m.c(q[7]):ca,ev=q[8];
      for(var z2=2*q[3];z2<=2*q[4]+1;z2++){var band=cb!==ca&&ev&&(Math.floor(z2/2)-q[3])%ev===0;for(var y2=Math.floor(CY2-Rc-1);y2<=Math.ceil(CY2+Rc+1);y2++)for(var x2=Math.floor(CX2-Rc-1);x2<=Math.ceil(CX2+Rc+1);x2++)if(Math.hypot(x2-CX2,y2-CY2)<=Rc)sn(x2,y2,z2,band?cb:ca,x2-CX2,y2-CY2,z2===2*q[4]+1?Rc*2:0)}}
    else if(t==='onion'){var CX3=2*q[1]+.5,CY3=2*q[2]+.5,Z3=2*q[3],R3=2*q[4]+.5,H3=2*q[5],oa=m.c(q[6]),ob=q[7]?m.c(q[7]):oa;
      for(var z3=0;z3<=H3;z3++){var tt=z3/H3,r3=R3*Math.min(1,(0.62+0.9*Math.sin(Math.PI*Math.min(1,tt*1.25)))*Math.pow(1-tt,0.85));if(r3<.5){s2(Math.floor(CX3),Math.floor(CY3),Z3+z3,oa);continue}
        for(var y3=Math.floor(CY3-r3-1);y3<=Math.ceil(CY3+r3+1);y3++)for(var x3=Math.floor(CX3-r3-1);x3<=Math.ceil(CX3+r3+1);x3++)if(Math.hypot(x3-CX3,y3-CY3)<=r3){var a3=Math.atan2(y3-CY3,x3-CX3);sn(x3,y3,Z3+z3,Math.floor((a3+Math.PI)/(Math.PI/4))%2?ob:oa,x3-CX3,y3-CY3,R3*(tt+.15))}}}
    else if(t==='hip'){var X0=2*q[1]-2,Y0=2*q[2]-2,X1=2*q[3]+3,Y1=2*q[4]+3,Z4=2*q[5],H4=2*q[6],hc=m.c(q[7]),hd2=m.c(q[8]||vxHex(q[7],.86)),mx=(X0+X1)/2,my=(Y0+Y1)/2,hx=(X1-X0)/2+.5,hy=(Y1-Y0)/2+.5;
      for(var z4=0;z4<=H4;z4++){var f=Math.sqrt(Math.max(0,1-Math.pow(z4/(H4+.6),2))),ax=hx*f,ay=hy*f;if(ax<.5)break;
        for(var y4=Math.floor(my-ay);y4<=Math.ceil(my+ay);y4++)for(var x4=Math.floor(mx-ax);x4<=Math.ceil(mx+ax);x4++){var ux=Math.abs(x4+.5-mx-.5)/ax,uy=Math.abs(y4+.5-my-.5)/ay;if(Math.pow(ux,4)+Math.pow(uy,4)<=1)sn(x4,y4,Z4+z4,hc,Math.pow(ux,3)*(x4>=mx?1:-1),Math.pow(uy,3)*(y4>=my?1:-1),z4/(H4+.6)*1.6+.2)}}}});
  if(m.hi)m.hi.forEach(function(q){if(q[0]!=='barrel')return;var X0=2*q[1]-1,Y0=2*q[2]-1,X1=2*q[3]+2,Y1=2*q[4]+2,Z0=2*q[5],bc=m.c(q[6]),alongX=(X1-X0)>=(Y1-Y0),ry=(alongX?(Y1-Y0):(X1-X0))/2+.5,mid=alongX?(Y0+Y1)/2:(X0+X1)/2;
    for(var u=(alongX?X0:Y0);u<=(alongX?X1:Y1);u++)for(var w=Math.floor(mid-ry);w<=Math.ceil(mid+ry);w++){var dw=w+.5-mid-.5,hh=ry*ry-dw*dw;if(hh<0)continue;var H=Math.sqrt(hh)*.75;for(var zz=0;zz<=H;zz++){var X=alongX?u:w,Y=alongX?w:u;sn(X,Y,Z0+zz,bc,alongX?0:dw,alongX?dw:0,H*.9+.2)}}});
  if(m.fish)m.fish.forEach(function(f){var CX=2*f[0]+.5,CY=2*f[1]+.5,L=f[3],Lb=L*.82,Rb=L*.5,Lt=L*.7,fc=m.c(f[4]),fc2=m.c(f[5]),eye=m.c('#22304d'),dir=f[6],ax,ay,az,Zc;
    if(dir===1){ax=0;ay=0;az=1;Zc=2*f[2]+Lt+Lb}else{var ang=[0,0,Math.PI/2,-Math.PI/2][dir]||0;ax=Math.cos(ang)*.87;ay=Math.sin(ang)*.87;az=-.5;Zc=2*f[2]+Lb*.5+Rb*.6+1}
    var sx=-ay,sy=ax,sz2=0,sl=Math.hypot(sx,sy)||1;sx/=sl;sy/=sl;if(dir===1){sx=1;sy=0}var ux=ay*sz2-az*sy,uy=az*sx-ax*sz2,uz=ax*sy-ay*sx,B=Math.ceil(Lb+Lt+Rb+2);
    for(var z=Math.max(0,Math.floor(Zc-B));z<=Zc+B;z++)for(var y=Math.floor(CY-B);y<=CY+B;y++)for(var x=Math.floor(CX-B);x<=CX+B;x++){var dx=x+.5-CX,dy=y+.5-CY,dz=z+.5-Zc,u=dx*ax+dy*ay+dz*az,ws=dx*sx+dy*sy,wu=dx*ux+dy*uy+dz*uz;
      var e=(u*u)/(Lb*Lb)+(ws*ws)/(Rb*Rb*.42)+(wu*wu)/(Rb*Rb);if(e<=1){var isEye=u>Lb*.45&&u<Lb*.75&&Math.abs(ws)>Rb*.38&&wu>Rb*.05&&wu<Rb*.5;sn(x,y,z,isEye?eye:fc,ws*2.2*sx+wu*ux,ws*2.2*sy+wu*uy,ws*2.2*0+wu*uz+.2);continue}
      if(u<-Lb+1.5&&u>-Lb-Lt){var tt=(-u-(Lb-1.5))/Lt;if(Math.abs(ws)<=1.2&&Math.abs(wu)<=Rb*(.3+1.15*tt)&&!(tt>.75&&Math.abs(wu)<Rb*(tt-.75)*1.6))sn(x,y,z,fc2,ux*wu+sx*ws,uy*wu+sy*ws,uz*wu+.3);continue}
      if(u>-Lb*.3&&u<Lb*.25&&wu>Rb*.7&&wu<Rb*1.45&&Math.abs(ws)<=.7)sn(x,y,z,fc2,ux,uy,uz)}});
  var FR=m.c('#fbf6ec'),SILL=m.c('#e6dccb'),DF=m.c('#6b3f22'),KNOB=m.c('#ffd166'),GLH={},MORT={},ROOFD={},SHUT=m.c(m.shutter||'#5c8fe6'),HOOD=m.c(m.doorHood||'#e8606f'),POT=m.c('#b8643a'),LEAF=m.c('#5fbf4a'),LEAF2=m.c('#8fe07a'),PLANT={};
  function isWD(v){return role(v,'win')||role(v,'door')||role(v,'glass')}
  for(z=0;z<H;z++)for(y=0;y<D;y++)for(x=0;x<W;x++){var v=o(x,y,z),w=role(v,'win'),d=role(v,'door');if(!w&&!d)continue;
    var N=[[1,0],[-1,0],[0,1],[0,-1]],n=null;for(var q=0;q<4;q++)if(!o(x+N[q][0],y+N[q][1],z)){n=N[q];break}if(!n)continue;
    var ox=n[0]?(n[0]>0?2*x+1:2*x):null,oy=n[1]?(n[1]>0?2*y+1:2*y):null,tx=n[0]?0:1;
    for(a=-1;a<=2;a++)for(b=-1;b<=2;b++){var X=ox!=null?ox:2*x+a,Y=oy!=null?oy:2*y+a,Z=2*z+b,cur=g2(X,Y,Z);
      if(a>=0&&a<=1&&b>=0&&b<=1){if(w&&b===1){var gc=P[v],key=gc;if(!GLH[key])GLH[key]=m.c(vxMix(gc,'#ffffff',.45));s2(X,Y,Z,GLH[key])}continue}
      if(!cur||isWD(cur))continue;if(d&&b<0)continue;s2(X,Y,Z,w?FR:DF)}
    if(w&&m.shutter&&!isWD(o(x,y,z-1))){for(b=0;b<=1+(isWD(o(x,y,z+1))?2:0);b++)[-2,3].forEach(function(aa){var Xs=ox!=null?ox:2*x+aa,Ys=oy!=null?oy:2*y+aa,cs=g2(Xs,Ys,2*z+b);if(cs&&!isWD(cs)&&cs!==FR)s2(Xs,Ys,2*z+b,SHUT)})}
    if(d&&m.doorHood&&!isWD(o(x,y,z+1))){for(a=-1;a<=2;a++){var Xh=ox!=null?ox+n[0]:2*x+a,Yh=oy!=null?oy+n[1]:2*y+a;if(!g2(Xh,Yh,2*z+2))s2(Xh,Yh,2*z+2,HOOD);var Xh2=ox!=null?ox+2*n[0]:2*x+a,Yh2=oy!=null?oy+2*n[1]:2*y+a;if(!g2(Xh2,Yh2,2*z+2))s2(Xh2,Yh2,2*z+2,HOOD)}}
    if(d&&!isWD(o(x,y,z-1))&&!PLANT[x+','+y]){PLANT[x+','+y]=1;var t2=n[0]?[0,1]:[1,0],side=2;var Xp=(ox!=null?ox+n[0]:2*x)+t2[0]*(-side),Yp=(oy!=null?oy+n[1]:2*y)+t2[1]*(-side),zp=2*z;if(!g2(Xp,Yp,zp)&&g2(Xp,Yp,zp-1)){s2(Xp,Yp,zp,POT);s2(Xp,Yp,zp+1,LEAF);s2(Xp,Yp,zp+2,LEAF2)}}
    if(w&&!isWD(o(x,y,z-1))){for(a=-1;a<=2;a++){var X2=ox!=null?ox+n[0]:2*x+a,Y2=oy!=null?oy+n[1]:2*y+a;if(!g2(X2,Y2,2*z-1))s2(X2,Y2,2*z-1,SILL)}}
    if(d&&isWD(o(x,y,z+1))&&!isWD(o(x,y,z-1))){var Xk=ox!=null?ox+n[0]:2*x+1,Yk=oy!=null?oy+n[1]:2*y+1;if(!g2(Xk,Yk,2*z+1))s2(Xk,Yk,2*z+1,KNOB)}}
  /* 지붕 계단 다듬기: 원래 블록이 지붕이고, 같은 높이 바깥이 비었고, 바로 위 안쪽에 지붕이 이어지면 → 2배 블록의 윗층 바깥 줄을 비움(계단이 반 칸씩) */
  for(z=0;z<H;z++)for(y=0;y<D;y++)for(x=0;x<W;x++){var rv=o(x,y,z);if(!rv||!(R.roof[P[rv]]||R.smooth[P[rv]]))continue;if(o(x,y,z+1))continue;
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d2){if(o(x+d2[0],y+d2[1],z))return;if(!o(x-d2[0],y-d2[1],z+1))return;
      for(var q2=0;q2<2;q2++){var X=d2[0]?(d2[0]>0?2*x+1:2*x):2*x+q2,Y=d2[1]?(d2[1]>0?2*y+1:2*y):2*y+q2;s2(X,Y,2*z+1,0)}})}
  /* 벽돌 줄눈 · 지붕 기와 줄 */
  for(z=0;z<H2;z++)for(y=0;y<D2;y++)for(x=0;x<W2;x++){var u=V2[(z*D2+y)*W2+x];if(!u)continue;var c=P[u];
    if(R.brick[c]){if(z%3===2||((x+y+(Math.floor(z/3)%2)*3)%6===0)){if(!MORT[c])MORT[c]=m.c(vxMix(c,'#f3e6d6',.45));V2[(z*D2+y)*W2+x]=MORT[c]}}
    else if(R.roof[c]&&z%2){if(!ROOFD[c])ROOFD[c]=m.c(vxHex(c,.86));V2[(z*D2+y)*W2+x]=ROOFD[c]}}
  /* 벽 아래 받침돌(조금 어둡게) · 벽 꼭대기 처마 줄(조금 밝게) · 집은 창턱에 꽃 */
  var PL={},CO={},FLW=[m.c('#ff7aa2'),m.c('#ffd166'),m.c('#ff5d6c')],SL=SILL;
  for(z=4;z<H2;z++)for(y=0;y<D2;y++)for(x=0;x<W2;x++){var u2=V2[(z*D2+y)*W2+x];if(!u2||u2===FR||u2===SL||u2===DF||u2===KNOB||NRM[(z*D2+y)*W2+x])continue;var c2=P[u2];if(R.win[c2]||R.door[c2]||R.glass[c2]||R.roof[c2])continue;
    var side=!g2(x+1,y,z)||!g2(x-1,y,z)||!g2(x,y+1,z)||!g2(x,y-1,z);if(!side)continue;
    if(z===4&&g2(x,y,3)){if(!PL[c2])PL[c2]=m.c(vxHex(c2,.8));V2[(z*D2+y)*W2+x]=PL[c2];continue}
    var up=g2(x,y,z+1);if(z>6&&(!up||R.roof[P[up]])&&g2(x,y,z-1)&&g2(x,y,z-2)){if(!CO[c2])CO[c2]=m.c(vxMix(c2,'#ffffff',.35));V2[(z*D2+y)*W2+x]=CO[c2]}}
  if(m.flowers)for(z=0;z<H2;z++)for(y=0;y<D2;y++)for(x=0;x<W2;x++){if(V2[(z*D2+y)*W2+x]!==SL||((x*7+y*13+z)%5))continue;if(!g2(x,y,z+1))s2(x,y,z+1,FLW[(x+y+z)%3])}
  m.V=V2;m.W=W2;m.D=D2;m.H=H2;m.res=(m.res||10)*2;if(m.post2)try{m.post2(m)}catch(e){}return m};
/* ---- 빛: 해는 마을에 붙어 있음(+y 쪽이 가장 밝고, +x 중간, 반대쪽 어두움) → 돌리면 밝은 벽 · 어두운 벽이 바뀜
   + 바닥 가까이 · 위가 막힌 곳 그늘 + 윗면 모서리 살짝 밝게 + 블록마다 아주 조금 다른 색(덜 밋밋하게) ---- */
VModel.prototype.done=function(){var m=this,hz=0,W=m.W,D=m.D,H=m.H,V=m.V,NN=m.NRM;m.TOP=[];m.SIDE=[];if(!m.res)m.res=10;var g0=Math.max(1,Math.round(m.res/5));
  var RGB=m.P.map(function(c){if(!c)return null;var n=parseInt(c.slice(1),16);return [n>>16,n>>8&255,n&255,(VXROLE.glass[c]||VXROLE.win[c])?1:0]});
  function at(x,y,z){return (x<0||y<0||z<0||x>=W||y>=D||z>=H)?0:V[(z*D+y)*W+x]}
  function put(d,o,c,k,sp){var w=k>.8?[1.04,1.0,.94]:k<.64?[.93,.97,1.07]:[1,1,1];sp=sp||0;d[o]=Math.min(255,c[0]*k*w[0]+sp);d[o+1]=Math.min(255,c[1]*k*w[1]+sp);d[o+2]=Math.min(255,c[2]*k*w[2]+sp);d[o+3]=255}
  for(var z=0;z<H;z++){var any=false,ti=null,si=null;
    for(var y=0;y<D;y++)for(var x=0;x<W;x++){var v=V[(z*D+y)*W+x];if(!v)continue;if(!any){any=true;ti=new ImageData(W,D);si=new ImageData(W,D)}
      var c=RGB[v],idx=(z*D+y)*W+x,nr=NN&&NN[idx];if(nr){var nl=nr[0]*.34+nr[1]*.62+nr[2]*.71,lb=.5+.55*Math.max(0,nl)+.08*Math.max(0,nr[2]),hv=nr[0]*.2+nr[1]*.36+nr[2]*.91,sp=Math.pow(Math.max(0,hv),28)*90;var o0=(y*W+x)*4;put(ti.data,o0,c,lb,sp);put(si.data,o0,c,lb*.93,sp*.7);continue}
      var h=((x*73856093)^(y*19349663)^(z*83492791))>>>0,j=c[3]?1:1+((h%1000)/1000-.5)*.07;
      var sb=0,e=0;if(!at(x,y+1,z)){sb=.9;e++}if(!at(x+1,y,z)){sb=Math.max(sb,.74);e++}if(!at(x-1,y,z)){sb=Math.max(sb,.6);e++}if(!at(x,y-1,z)){sb=Math.max(sb,.56);e++}if(!e)sb=.66;
      if(z<g0)sb*=.86;var tb;if(at(x,y,z+1))tb=sb;else{var ao=0;for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++)if((dx||dy)&&at(x+dx,y+dy,z+1))ao++;tb=(e?1.06:1)*(1-.045*ao)}
      var o=(y*W+x)*4;put(ti.data,o,c,tb*j);put(si.data,o,c,sb*j)}
    if(any)hz=z+1;m.TOP.push(any?ti:null);m.SIDE.push(any?si:null)}
  m.TOP=vxAtlas(m.TOP,W,D,hz);m.SIDE=vxAtlas(m.SIDE,W,D,hz);
  m.hz=hz;m.V0=V;m.V=null;m.u=VX_T/m.res;return m};
/* ---- 저녁(18~6시, 기기 시각): 블록은 푸르스름하게 어둡고, 창 · 해파리 등은 따뜻하게 켜짐 ---- */
var VX_GLOW={'#ffa6e3':1,'#fff3b0':1,'#ffe27a':1};
VModel.prototype.night=function(){var m=this;if(m.TOPN)return m;var W=m.W,D=m.D,H=m.H,V=m.V0;m.TOPN=[];m.SIDEN=[];if(!V){m.TOPN=m.TOP;m.SIDEN=m.SIDE;return m}
  var RGB=m.P.map(function(c){if(!c)return null;var n=parseInt(c.slice(1),16),g=VXROLE.win[c]||VX_GLOW[c]?2:VXROLE.glass[c]?1:0;return [n>>16,n>>8&255,n&255,g]});
  function at(x,y,z){return (x<0||y<0||z<0||x>=W||y>=D||z>=H)?0:V[(z*D+y)*W+x]}
  for(var z=0;z<m.hz;z++){var ti=null,si=null;
    for(var y=0;y<D;y++)for(var x=0;x<W;x++){var v=V[(z*D+y)*W+x];if(!v)continue;if(!ti){ti=new ImageData(W,D);si=new ImageData(W,D)}var c=RGB[v],o=(y*W+x)*4,d1=ti.data,d2=si.data;
      if(c[3]===2){var hh=((x*31+y*17+z*7)%5)?[255,214,120]:[255,236,170];for(var q=0;q<3;q++){d1[o+q]=hh[q];d2[o+q]=hh[q]*.96}d1[o+3]=d2[o+3]=255;continue}
      var nr=m.NRM&&m.NRM[(z*D+y)*W+x],sb=nr?(.5+.55*Math.max(0,nr[0]*.34+nr[1]*.62+nr[2]*.71)):!at(x,y+1,z)?.9:!at(x+1,y,z)?.74:!at(x-1,y,z)?.6:.56,tb=nr?sb:at(x,y,z+1)?sb:1,k=c[3]?.75:.5;
      [[d1,tb],[d2,sb]].forEach(function(p){p[0][o]=c[0]*p[1]*k*.8+12;p[0][o+1]=c[1]*p[1]*k*.85+16;p[0][o+2]=c[2]*p[1]*k+38;p[0][o+3]=255})}
    m.TOPN.push(ti);m.SIDEN.push(si)}m.TOPN=vxAtlas(m.TOPN,W,D,m.hz);m.SIDEN=vxAtlas(m.SIDEN,W,D,m.hz);return m};
/* 1.1.44 층마다 캔버스 2장(큰 마을 2만 장 · 130MB) → 모형마다 한 장에 층을 세로로 붙여 둠 */
function vxAtlas(L,W,D,n){var c=document.createElement('canvas');c.width=W;c.height=Math.max(1,D*n);var g=c.getContext('2d'),r=[];for(var z=0;z<n;z++){if(L[z])g.putImageData(L[z],0,z*D);r.push(L[z]?{a:c,y:z*D}:null)}return r}
/* 1.1.44 마을을 닫을 때 구운 그림 · 층 그림을 바로 비움(iOS 는 GC 가 늦어 닫았다 다시 열면 두 마을 몫이 겹침) */
window.GF_CITY_FREE=function(){try{var ck,k,m;for(ck in VXB)for(k in VXB[ck])if(VXB[ck][k])VXB[ck][k].width=0;VXB={};VXMEM=0;VXBN=0;for(k in VXC){m=VXC[k];if(m)[m.TOP,m.SIDE,m.TOPN,m.SIDEN].forEach(function(A){(A||[]).forEach(function(l){if(l&&l.a)l.a.width=0})})}VXC={}}catch(e){}};
var VX_FORCE=null;function vxNightK(){if(VX_FORCE!=null)return VX_FORCE;var d=new Date(),h=d.getHours()+d.getMinutes()/60;if(h>=19||h<5)return 1;if(h>=17)return (h-17)/2;if(h<7)return 1-(h-5)/2;return 0}
var VX_NK=0,VX_N=false;
/* 단계: 그림 단계 표(CITY_ART t)가 있으면 그대로, 집은 레벨 그대로 */
function vxTier(k,L){L=Math.max(1,L|0);if(k.charAt(0)==='z')return Math.min(5,L);var a=(typeof CITY_ART!=='undefined'&&CITY_ART[k]&&CITY_ART[k].t)||({market:1,fair:1,light:1}[k]?[1,10,20]:[1]),t=1;for(var i=0;i<a.length;i++)if(L>=a[i])t=i+1;return t}
function vxModel(k,L){var t=vxTier(k,L),key=k+'|'+t;if(VXC[key])return VXC[key];var f=VXM[k]||(k.charAt(0)==='z'&&VXM['z'+k.charAt(1)]);if(!f)return null;
  var s=sz(k),m=null;try{m=f(t,s,k);if(m){if(m.hd&&!m.noHD)m.hd();m.done()}}catch(e){try{console.error('vox',k,e)}catch(x){}m=null}VXC[key]=m;return m}
/* 구운 그림 */
var VX_OUT=true,VX_SM=false,VX_T=TW/Math.SQRT2,VX_U=6.788,VX_K=TH/TW,VX_DZ=.9,VXB={},VXBN=0,vxBudget=0;
function vxZB(z){return Math.pow(2,Math.round(Math.log(z*DPR)/Math.LN2*3)/3)} /* 확대 단계(1/3 옥타브) */
function vxBake(m,ai,zb){var NT=VX_N;if(NT)m.night();var TOPS=NT?m.TOPN:m.TOP,SIDES=NT?m.SIDEN:m.SIDE;var S=Math.min(m.u*zb,9),a=Math.PI/4+ai*Math.PI/60,dz=S*VX_DZ*VX_K*2/1.155,R=Math.ceil(Math.hypot(m.W,m.D)/2*S)+2,hh=Math.ceil(m.hz*dz)+3,c=document.createElement('canvas');
  c.width=R*2;c.height=Math.ceil(R*2*VX_K)+hh;var g=c.getContext('2d');g.imageSmoothingEnabled=VX_SM;g.imageSmoothingQuality='high';var reps=Math.max(1,Math.ceil(dz)),cx=R,cy=hh+R*VX_K;
  for(var z=0;z<m.hz;z++){if(!TOPS[z])continue;for(var q=0;q<reps;q++){var oy=z*dz+q*dz/reps;g.setTransform(1,0,0,1,0,0);g.translate(cx,cy-oy);g.scale(1,VX_K);g.rotate(a);var L=q===reps-1?TOPS[z]:SIDES[z];g.drawImage(L.a,0,L.y,m.W,m.D,-m.W/2*S,-m.D/2*S,m.W*S,m.D*S)}}
  if(VX_OUT&&S>=2){var o=document.createElement('canvas');o.width=c.width;o.height=c.height;var og=o.getContext('2d');[[-1,0],[1,0],[0,-1],[0,1]].forEach(function(d){og.drawImage(c,d[0],d[1])});og.globalCompositeOperation='source-in';og.fillStyle=NT?'rgba(10,14,40,.6)':'rgba(40,36,70,.42)';og.fillRect(0,0,o.width,o.height);og.globalCompositeOperation='source-over';og.drawImage(c,0,0);c.width=c.height=0;o.ox=cx;o.oy=cy;o.sc=S/(m.u*zb);o.hpx=m.hz*dz;return o}
  c.ox=cx;c.oy=cy;c.sc=S/(m.u*zb);c.hpx=m.hz*dz;return c}
/* 돌리는 중(마지막 각도 바뀜 0.3초 안)에는 절반 해상도로 빨리 구움 → 멈추면 제 해상도로 조금씩 다시 */
var VX_LR=null,VX_FAST=0;
/* 1.1.36 렉: 구운 그림마다 마지막으로 쓴 화면 번호(lu) → 1400장 넘으면 오래 안 쓴 것부터 900장까지만 지움(전엔 통째로 지워서 다 다시 굽느라 몇 초씩 멈춤) */
var VXF=0,vxForce=0,VXZ={},VXMEM=0,VX_MEMMAX=72e6,VX_MEMKEEP=48e6;/* 구운 그림 메모리: 72MB 넘으면 오래 안 쓴 것부터 48MB까지(헤드리스 큰 마을 1,350장 = 121MB → 아이폰 캔버스 메모리 한도에 걸려 멈칫) *//* VXZ[모형 키(+밤)] = 구워 둔 확대 단계들 → 확대가 바뀌어 새 단계 그림이 없을 때 가장 가까운 단계를 늘려 씀 */
function vxGet(m,key,zb,ai,bake){var ck=key+'|'+zb+(VX_N?'|N':''),B=VXB[ck]||(VXB[ck]={});if(B[ai]){B[ai].lu=VXF;return B[ai]}if(bake){var t0=performance.now();B[ai]=vxBake(m,ai,zb);B[ai].zb=zb;B[ai].lu=VXF;VXBN++;VXMEM+=B[ai].width*B[ai].height*4;var zk=key+(VX_N?'|N':'');(VXZ[zk]||(VXZ[zk]={}))[zb]=1;vxBudget-=performance.now()-t0;if(VXBN>1400||VXMEM>VX_MEMMAX)vxTrim();return B[ai]}return null}
function vxNear(key,zb,ai){var B=VXB[key+'|'+zb+(VX_N?'|N':'')];if(!B)return null;var best=null,bd=999;for(var k in B){var d=Math.abs(((+k-ai)%120+180)%120-60);if(d<bd){bd=d;best=B[k]}}return best}
function vxSprite(m,key,zb,ex){if(!m)return null; /* 1.1.36: 모형이 아직 없으면(드물게 영어 등에서 첫 화면) 그 프레임 그리기가 통째로 멈추던 것 */var r=(((cam.r||0)+(ex||0))%(2*Math.PI)+2*Math.PI)%(2*Math.PI),ai=Math.round(r/(Math.PI/60))%120,fast=performance.now()<VX_FAST,zl=Math.max(.5,zb/2);
  if(!fast){var s=vxGet(m,key,zb,ai,vxBudget>0);if(s)return s}
  var af=fast?Math.round(ai/3)*3%120:ai; /* 돌리는 중엔 9°마다 */
  return vxGet(m,key,zl,af,vxBudget>0)||vxNear(key,zb,ai)||vxNear(key,zl,ai)||vxNearZ(key,zb,ai)||vxNearN(key,zb,ai)||(vxForce-->0?vxGet(m,key,zl,af,true):null)} /* 1.1.36 렉: 한 화면 굽기 8ms 를 넘겨 억지로 굽는 건 2장까지(전엔 끝없이 → 마을 들어갈 때 · 확대할 때 · 밤낮 바뀔 때 한 화면이 0.1~0.3초). 나머지는 다음 화면에 */
function vxTrim(){var L=[],ck,k,c;for(ck in VXB)for(k in VXB[ck]){c=VXB[ck][k];L.push([c.lu||0,ck,k,c.width*c.height*4])}L.sort(function(a,b){return b[0]-a[0]});var mem=0,n=0;
  for(var i=0;i<L.length;i++){if(L[i][0]>=VXF||(n<900&&mem+L[i][3]<=VX_MEMKEEP)){mem+=L[i][3];n++}/* 이번 화면에 쓴 건 남김 */else{c=VXB[L[i][1]][L[i][2]];try{c.width=c.height=0}catch(e){}delete VXB[L[i][1]][L[i][2]]}}/* 버린 캔버스는 크기 0 → 아이폰이 메모리를 바로 돌려받음 */
  for(ck in VXB){var e=true;for(k in VXB[ck]){e=false;break}if(e)delete VXB[ck]}VXBN=n;VXMEM=mem}
/* 밤/낮이 막 바뀌어 새 그림이 아직 없으면 반대쪽(낮↔밤) 그림을 잠깐 씀 */
function vxNearZ(key,zb,ai){var Z=VXZ[key+(VX_N?'|N':'')];if(!Z)return null;var bz=null,bd=99;for(var z in Z){var d=Math.abs(Math.log(+z/zb));if(d<bd&&VXB[key+'|'+z+(VX_N?'|N':'')]){bd=d;bz=+z}}return bz==null?null:vxNear(key,bz,ai)}
function vxNearN(key,zb,ai){var sv=VX_N;VX_N=!sv;try{return vxNear(key,zb,ai)}finally{VX_N=sv}}
/* art · drawArt · thumb 바꿔 끼우기 */
var VX_ON=true;
/* art · drawArt · thumb 바꿔 끼우기 — cityart.js(그림 파일) · ux.js 가 이 파일보다 뒤에 붙으니, 다 읽힌 뒤 가장 바깥에서 감쌈 */
function vxHook(){
var _artVX=art;art=function(k,L,bp){if(VX_ON&&!bp&&k&&k.charAt(0)==='z'&&k.length===3&&VXBID!=null){var d=(+k.charAt(2)||0)+3*(((VXBID*2654435761)>>>0)%2);k=k.slice(0,2)+d} /* 집 · 가게 · 공방 6모양: 저장된 0~2 + 건물 번호로 둘 중 하나 */
  if(VX_ON&&!bp&&(VXM[k]||(k&&k.charAt(0)==='z'&&VXM['z'+k.charAt(1)]))){var ck=k+'|'+vxTier(k,L);if(!(ck in VXC)&&vxMB<=0)return {vox:1,pending:1,ok:true,top:GY-40}; /* 처음 들어올 때 모형 만들기를 한 화면 12ms 로 나눔(멈칫 없이 하나씩 나타남) */var t0=performance.now(),m=vxModel(k,L);vxMB-=performance.now()-t0;if(m){var s=sz(k);return {vox:1,k:k,L:L,m:m,key:k+'|'+vxTier(k,L),ok:true,top:GY-(m.hz*m.u*VX_DZ*VX_K*2/1.155+4)}}}
  if(VX_ON&&bp){var a=art(k,L,false);if(a&&a.vox){return {vox:1,bp:1,k:k,L:L,m:a.m,key:a.key,ok:true,top:a.top}}}return _artVX.apply(this,arguments)};
var _drawArtVX=drawArt;drawArt=function(a,c,alpha,clipY,sy){if(!a||!a.vox)return _drawArtVX.apply(this,arguments);if(a.pending)return;
  var zb=vxZB(cam.z),sp=vxSprite(a.m,a.key,zb);if(!sp)return;var f=cam.z*DPR/(sp.zb*sp.sc),w=sp.width*f/DPR,h=sp.height*f/DPR;
  ctx.save();if(alpha!=null)ctx.globalAlpha*=alpha;if(a.bp)ctx.globalAlpha*=.32;if(clipY!=null){ctx.beginPath();ctx.rect(0,clipY,VW,VH);ctx.clip()}ctx.imageSmoothingEnabled=f>1.4?false:true;
  var x=c.x-sp.ox*f/DPR,y=c.y-sp.oy*f/DPR;if(sy&&sy!==1){ctx.translate(c.x,c.y);ctx.scale(1/Math.sqrt(sy),sy);ctx.translate(-c.x,-c.y)}ctx.drawImage(sp,x,y,w,h);ctx.restore()};
var VXT={};var _thumbVX=thumb;thumb=function(k){if(VX_ON&&(VXM[k]||(k&&k.charAt(0)==='z'&&VXM['z'+k.charAt(1)]))){if(VXT[k])return VXT[k];var m=vxModel(k,1);if(m){var c=vxBake(m,0,2.4),o=document.createElement('canvas'),sd=Math.max(c.width,c.height);o.width=o.height=sd;var g=o.getContext('2d');g.drawImage(c,(sd-c.width)/2,(sd-c.height)/2);return VXT[k]=o.toDataURL()}}return _thumbVX.apply(this,arguments)};
}
setTimeout(vxHook,0);
var _tilesVX=drawTiles;drawTiles=function(){var r=_tilesVX.apply(this,arguments);try{var k=vxNightK();if(k>0){ctx.save();ctx.fillStyle='rgba(16,26,66,'+(.46*k).toFixed(3)+')';ctx.fillRect(0,0,VW,VH);ctx.restore()}}catch(e){}return r};
/* 길: 네모 돌을 깐 블록 무늬(타일 방향 · 돌린 각도에 맞춤) */
var RPI=null,RPP=null,RPK='';function roadPat(){try{if(!RPI){RPI=document.createElement('canvas');RPI.width=RPI.height=32;var g=RPI.getContext('2d'),cs=['#e9e2d0','#e2d9c4','#ede7d8','#ddd3bd'];g.fillStyle='#c9bea6';g.fillRect(0,0,32,32);
    for(var y=0;y<4;y++)for(var x=0;x<4;x++){var ox=(y%2)*4;g.fillStyle=cs[(x*3+y*5)%4];g.fillRect((x*8+ox)%32+1,y*8+1,6,6);if((x*8+ox)%32+7>32){g.fillRect(0,y*8+1,((x*8+ox)%32+7)-32,6)}g.fillStyle='rgba(255,255,255,.35)';g.fillRect((x*8+ox)%32+1,y*8+1,6,1)}}
  if(!RPP)RPP=ctx.createPattern(RPI,'repeat');var R=rbUp(),o=sc(-.5,-.5),z=cam.z,key=R.r+'|'+z+'|'+Math.round(o.x)+'|'+Math.round(o.y);if(RPK!==key){RPK=key;RPP.setTransform(new DOMMatrix([R.ix*z/32,R.iy*z/32,R.jx*z/32,R.jy*z/32,o.x,o.y]))}return RPP}catch(e){return null}}
/* 바위 · 덤불도 블록으로(땅 그림 drawTer) */
var _terVX=drawTer;drawTer=function(p,v,seed,t){if(!VX_ON||(v!==1&&v!==2))return _terVX.apply(this,arguments);if(cam.z<.2)return;var k=(v===1?'t_rock':'t_bush')+(Math.abs(seed|0)%3);if(!((k+'|1') in VXC)&&vxMB<=0)return;var t0=performance.now(),m=vxModel(k,1);vxMB-=performance.now()-t0;if(!m)return _terVX.apply(this,arguments);drawArt({vox:1,k:k,m:m,key:k+'|1',ok:true},p)};
/* ---- 블록 인물 · 탈것(figs.js): 작은 모형을 2배 해상도로 바로 만들고(디테일 단계 없음), 가는 방향(ex, 라디안)만큼 돌려 그림 ---- */
function vxFig(key,fn){if(key in VXC)return VXC[key];var m=null;try{m=fn();if(m){m.noHD=1;m.res=m.res||20;m.done()}}catch(e){try{console.error("fig",key,e)}catch(x){}m=null}VXC[key]=m;return m}
function vxDrawFig(m,key,x,y,ex,alpha){if(!m)return;var zb=vxZB(cam.z),sp=vxSprite(m,key,zb,ex);if(!sp)return;var f=cam.z*DPR/(sp.zb*sp.sc);ctx.save();if(alpha!=null)ctx.globalAlpha*=alpha;ctx.imageSmoothingEnabled=true;/* 1.1.36 렉: 'high' 빼기 — 확대 단계마다 구워 둬서 거의 1:1, 주민 · 차 수백 번 그릴 때 아이폰에서 비쌈 */ctx.drawImage(sp,x-sp.ox*f/DPR,y-sp.oy*f/DPR,sp.width*f/DPR,sp.height*f/DPR);ctx.restore()}
/* 한 화면마다 굽는 시간 8ms */
var vxMB=12;var _frVX=drawWorld;drawWorld=function(){vxBudget=8;vxMB=12;VXF++;vxForce=2;VX_NK=vxNightK();VX_N=VX_NK>.5;var rr=cam.r||0;if(VX_LR!==null&&rr!==VX_LR)VX_FAST=performance.now()+300;VX_LR=rr;var r=_frVX.apply(this,arguments);VXBID=null;return r};

/* ---------- 화면 돌리기 단추 · 부드럽게 돌기 ---------- */
var ROTGO=null;
function rotTo(r){var f=tileF(VW/2,VH/2);ROTGO={from:cam.r||0,to:r,t0:performance.now(),f:f}}
function rotTick(){if(!ROTGO)return;var e=Math.min(1,(performance.now()-ROTGO.t0)/380),k=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;cam.r=ROTGO.from+(ROTGO.to-ROTGO.from)*k;var w=wpos(ROTGO.f.i,ROTGO.f.j);cam.x=w.x;cam.y=w.y;if(e>=1){cam.r=((ROTGO.to%(2*Math.PI))+2*Math.PI)%(2*Math.PI);ROTGO=null;try{save()}catch(x){}}}
/* 건물 아이콘 이름표: 집 · 장식 말고 모든 건물 위에 똑바로 선 동그라미(테스터 '집인지 소방서인지 구분이 안 돼') · 멀리 축소하면(.3 아래) 숨김 */
var VLAB_ON=true;function drawVLab(){if(!VLAB_ON||cam.z<.3||!VLAB.length)return;var r=cam.z<.55?10:12;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(r+3)+'px sans-serif';
  VLAB.forEach(function(l){var y=Math.max(70,l.y-r);ctx.fillStyle='rgba(255,253,247,.94)';ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.arc(l.x,y,r,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(l.x-4,y+r-1);ctx.lineTo(l.x,y+r+5);ctx.lineTo(l.x+4,y+r-1);ctx.fill();ctx.fillStyle=OUT;ctx.fillText(l.ic,l.x,y+1)});ctx.restore()}
var _fxVX=drawFX;drawFX=function(){rotTick();try{drawVLab()}catch(e){}return _fxVX.apply(this,arguments)};
(function(){var s=$('side');if(!s||$('bRotL'))return;var st=document.createElement('style');st.textContent='#rotBox{display:flex;flex-direction:column;gap:8px}#rotBox button{width:44px;height:44px;font-size:20px;font-weight:900;padding:0}';document.head.appendChild(st);
  var d=document.createElement('div');d.id='rotBox';d.innerHTML='<button id="bRotL" type="button" aria-label="왼쪽으로 돌리기">⟲</button><button id="bRotR" type="button" aria-label="오른쪽으로 돌리기">⟳</button>';s.appendChild(d);
  var step=Math.PI/4;$('bRotL').onclick=function(){var r=ROTGO?ROTGO.to:(cam.r||0);rotTo(Math.round((r-step)/step)*step);try{snd('tap')}catch(e){}};
  $('bRotR').onclick=function(){var r=ROTGO?ROTGO.to:(cam.r||0);rotTo(Math.round((r+step)/step)*step);try{snd('tap')}catch(e){}}})();
/* 돔 · 둥근 지붕 크기 점검: 모형마다 둥근 지붕이 바로 아래 벽 층보다 넓은지(0.6블록 넘게 튀어나오면 걸림) */
var VX_WIDEOK={'zR3|dome':1,'zC4|barrel':1,'zC5|dome':1,'fair|hip':1}; /* 일부러 넓음: 옥상 파라솔 · 열린 좌판 지붕 · 경단 꼬치 · 회전목마 천막(기둥 위) */
function vxDomeCheck(){var out=[],ks=Object.keys(VXM);ks.forEach(function(k){if(k.charAt(0)==='t'||k.indexOf('d_')===0)return;var list=k.charAt(0)==='z'?[0,1,2,3,4,5].map(function(v){return k+v}):[k];
  list.forEach(function(kk){var nt=kk.charAt(0)==='z'?5:k==='hall'?6:((typeof CITY_ART!=='undefined'&&CITY_ART[k]&&CITY_ART[k].t)||[1,10,20]).length;[1,2,3,4,5,6].slice(0,nt).forEach(function(t){var m;try{m=VXM[k](t,sz(kk.length===3?kk:k),kk)}catch(e){return}if(!m||!m.hi)return;
    m.hi.forEach(function(q){var ty=q[0],cx,cy,z0,rx,ry;if(VX_WIDEOK[kk+'|'+ty])return;if(ty==='dome'){cx=q[1];cy=q[2];z0=q[3];rx=ry=q[4]}else if(ty==='onion'){cx=q[1];cy=q[2];z0=q[3];rx=ry=q[4]}else if(ty==='hip'||ty==='barrel'){cx=(q[1]+q[3])/2;cy=(q[2]+q[4])/2;z0=q[5];rx=(q[3]-q[1])/2+.5;ry=(q[4]-q[2])/2+.5}else return;
      if(z0>=m.H-1)return; /* 없는 단계(모형 높이 밖) */
      /* 바로 아래 층에서 가운데를 지나는 가로 · 세로 줄의 폭 */var zb=z0-1,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,X=Math.round(cx),Y=Math.round(cy);if(zb<0)return;
      var occ=function(x,y,z){if(m.get(x,y,z))return 1;for(var i=0;i<m.hi.length;i++){var c=m.hi[i];if(c[0]==='cyl'&&z>=c[3]&&z<=c[4]&&Math.hypot(x-c[1],y-c[2])<=c[5]+.2)return 1}return 0};
      for(var x=0;x<m.W;x++)if(occ(x,Y,zb)){x0=Math.min(x0,x);x1=Math.max(x1,x)}for(var y=0;y<m.D;y++)if(occ(X,y,zb)){y0=Math.min(y0,y);y1=Math.max(y1,y)}
      if(x1<x0||y1<y0){out.push([kk,t,ty,'아래가 빔']);return}var wx=(x1-x0+1)/2,wy=(y1-y0+1)/2,ox=rx+.5-wx,oy=ry+.5-wy;if(ty==='hip'||ty==='barrel'){ox-=1;oy-=1}
      if(ox>.6||oy>.6)out.push([kk,t,ty,'지붕 반지름 '+rx.toFixed(1)+' · 아래 벽 반폭 '+wx.toFixed(1)+'×'+wy.toFixed(1)])})})})});return out}
window.__vox={bake:function(k,ai,s){var m=vxModel(k,1);if(!m)return null;return vxBake(m,ai||0,s||3).toDataURL()},cs:function(){try{cityT=0;cityF=0;cityTick(NOW())}catch(e){}return {happy:CS.happy,lim:CS.lim,tax:CS.tax,capC:CS.capC,served:CS.served}},setLv:function(k,L){G.b.forEach(function(b){if(b.k===k){b.lv=L;b.job=null}});fields();cityF=0},spot:function(k){var p=findSpot(k);return p},domeCheck:vxDomeCheck,sm:function(v){VX_SM=!!v;VXB={};VXBN=0},night:function(v){VX_FORCE=v},sheet:function(list,ai){var cs=[];list.forEach(function(q){var k=q[0],L=q[1],m=vxModel(k,L);if(!m)return;var c=vxBake(m,ai||0,1.6);cs.push([k+' '+L,c])});var cw=230,ch=260,cols=6,o=document.createElement('canvas');o.width=cw*cols;o.height=ch*Math.ceil(cs.length/cols);var g=o.getContext('2d');g.fillStyle='#dbe8d5';g.fillRect(0,0,o.width,o.height);g.font='14px sans-serif';g.fillStyle='#222';
  cs.forEach(function(q,i){var x=(i%cols)*cw,y=Math.floor(i/cols)*ch,c=q[1],f=Math.min(1,(cw-10)/c.width,(ch-30)/c.height);g.drawImage(c,x+(cw-c.width*f)/2,y+ch-24-c.height*f,c.width*f,c.height*f);g.fillText(q[0],x+6,y+ch-6)});return o.toDataURL()},tt:function(i,j){var p=sc(i,j),t=tileAt(p.x,p.y),f=tileF(p.x,p.y);return [t.i,t.j,+f.i.toFixed(2),+f.j.toFixed(2)]},hit:function(x,y){var t=tileAt(x,y),h=OCC[t.i+","+t.j];return [t.i,t.j,h&&h.k]},kk:function(){return [VX_U,VX_DZ,VX_K,TH,TW]},lab:function(){return VLAB.map(function(l){return [l.k,Math.round(l.x),Math.round(l.y)]})},hc:function(){var h=bOf("hall"),c=centerOf(h),a=art("hall",h.lv);return [Math.round(c.x),Math.round(c.y),a.top,GY,cam.z,a.vox,a.m&&a.m.hz]},rot:function(r){var f=tileF(VW/2,VH/2);cam.r=r;var w=wpos(f.i,f.j);cam.x=w.x;cam.y=w.y;clampCam()},rotTo:rotTo,n:function(){return Object.keys(VXM).length},on:function(v){VX_ON=!!v;for(var k in IMG)delete IMG[k]},bakes:function(){return VXBN},models:function(){return Object.keys(VXC).filter(function(k){return VXC[k]}).length}};
/* 처음 한 번 안내(도미 비서 첫 단계가 지난 뒤) */
setTimeout(function rotTip(){try{if(G.rotTip)return;if(hallLv()<2||(G.tut|0)<3){setTimeout(rotTip,20000);return}G.rotTip=1;save();toast('⟲ ⟳ 단추나 두 손가락 비틀기로 마을을 돌려 볼 수 있어요')}catch(e){}},5000);
