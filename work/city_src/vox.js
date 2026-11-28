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
VModel.prototype.done=function(){var m=this,hz=0;m.TOP=[];m.SIDE=[];
  for(var z=0;z<m.H;z++){var any=false,t=null,s=null,tc,sc2;
    for(var y=0;y<m.D;y++)for(var x=0;x<m.W;x++){var v=m.V[(z*m.D+y)*m.W+x];if(!v)continue;if(!any){any=true;t=document.createElement('canvas');s=document.createElement('canvas');t.width=s.width=m.W;t.height=s.height=m.D;tc=t.getContext('2d');sc2=s.getContext('2d')}
      var col=m.P[v],cov=(z+1<m.H&&m.V[((z+1)*m.D+y)*m.W+x])?.66:1;tc.fillStyle=vxShade(col,cov); /* 위가 덮인 블록은 윗면도 옆면 색(벽에 층마다 밝은 줄이 생기던 것) */tc.fillRect(x,y,1,1);sc2.fillStyle=vxShade(col,.66);sc2.fillRect(x,y,1,1)}
    m.TOP.push(t);m.SIDE.push(s);if(any)hz=z+1}
  m.hz=hz;m.V=null;return m};
/* 단계: 그림 단계 표(CITY_ART t)가 있으면 그대로, 집은 레벨 그대로 */
function vxTier(k,L){L=Math.max(1,L|0);if(k.charAt(0)==='z')return Math.min(5,L);var a=(typeof CITY_ART!=='undefined'&&CITY_ART[k]&&CITY_ART[k].t)||[1],t=1;for(var i=0;i<a.length;i++)if(L>=a[i])t=i+1;return t}
function vxModel(k,L){var t=vxTier(k,L),key=k+'|'+t;if(VXC[key])return VXC[key];var f=VXM[k]||(k.charAt(0)==='z'&&VXM['z'+k.charAt(1)]);if(!f)return null;
  var s=sz(k),m=null;try{m=f(t,s,k);if(m)m.done()}catch(e){try{console.error('vox',k,e)}catch(x){}m=null}VXC[key]=m;return m}
/* 구운 그림 */
var VX_U=6.788,VX_K=TH/TW,VX_DZ=.9,VXB={},VXBN=0,vxBudget=0;
function vxZB(z){return Math.pow(2,Math.round(Math.log(z*DPR)/Math.LN2*3)/3)} /* 확대 단계(1/3 옥타브) */
function vxBake(m,ai,zb){var S=Math.min(VX_U*zb,9),a=Math.PI/4+ai*Math.PI/60,dz=S*VX_DZ*VX_K*2/1.155,R=Math.ceil(Math.hypot(m.W,m.D)/2*S)+2,hh=Math.ceil(m.hz*dz)+3,c=document.createElement('canvas');
  c.width=R*2;c.height=Math.ceil(R*2*VX_K)+hh;var g=c.getContext('2d');g.imageSmoothingEnabled=false;var reps=Math.max(1,Math.ceil(dz)),cx=R,cy=hh+R*VX_K;
  for(var z=0;z<m.hz;z++){if(!m.TOP[z])continue;for(var q=0;q<reps;q++){var oy=z*dz+q*dz/reps;g.setTransform(1,0,0,1,0,0);g.translate(cx,cy-oy);g.scale(1,VX_K);g.rotate(a);g.drawImage(q===reps-1?m.TOP[z]:m.SIDE[z],-m.W/2*S,-m.D/2*S,m.W*S,m.D*S)}}
  c.ox=cx;c.oy=cy;c.sc=S/(VX_U*zb);c.hpx=m.hz*dz;return c}
/* 돌리는 중(마지막 각도 바뀜 0.3초 안)에는 절반 해상도로 빨리 구움 → 멈추면 제 해상도로 조금씩 다시 */
var VX_LR=null,VX_FAST=0;
function vxGet(m,key,zb,ai,bake){var ck=key+'|'+zb,B=VXB[ck]||(VXB[ck]={});if(B[ai])return B[ai];if(bake){var t0=performance.now();B[ai]=vxBake(m,ai,zb);B[ai].zb=zb;VXBN++;vxBudget-=performance.now()-t0;if(VXBN>1400)vxTrim();return B[ai]}return null}
function vxNear(key,zb,ai){var B=VXB[key+'|'+zb];if(!B)return null;var best=null,bd=999;for(var k in B){var d=Math.abs(((+k-ai)%120+180)%120-60);if(d<bd){bd=d;best=B[k]}}return best}
function vxSprite(m,key,zb){var r=((cam.r||0)%(2*Math.PI)+2*Math.PI)%(2*Math.PI),ai=Math.round(r/(Math.PI/60))%120,fast=performance.now()<VX_FAST,zl=Math.max(.5,zb/2);
  if(!fast){var s=vxGet(m,key,zb,ai,vxBudget>0);if(s)return s}
  var af=fast?Math.round(ai/3)*3%120:ai; /* 돌리는 중엔 9°마다 */
  return vxGet(m,key,zl,af,vxBudget>0)||vxNear(key,zb,ai)||vxNear(key,zl,ai)||vxGet(m,key,zl,af,true)}
function vxTrim(){VXB={};VXBN=0}
/* art · drawArt · thumb 바꿔 끼우기 */
var VX_ON=true;
/* art · drawArt · thumb 바꿔 끼우기 — cityart.js(그림 파일) · ux.js 가 이 파일보다 뒤에 붙으니, 다 읽힌 뒤 가장 바깥에서 감쌈 */
function vxHook(){
var _artVX=art;art=function(k,L,bp){if(VX_ON&&!bp&&(VXM[k]||(k&&k.charAt(0)==='z'&&VXM['z'+k.charAt(1)]))){var m=vxModel(k,L);if(m){var s=sz(k);return {vox:1,k:k,L:L,m:m,key:k+'|'+vxTier(k,L),ok:true,top:GY-(m.hz*VX_U*VX_DZ*VX_K*2/1.155+4)}}}
  if(VX_ON&&bp){var a=art(k,L,false);if(a&&a.vox){return {vox:1,bp:1,k:k,L:L,m:a.m,key:a.key,ok:true,top:a.top}}}return _artVX.apply(this,arguments)};
var _drawArtVX=drawArt;drawArt=function(a,c,alpha,clipY,sy){if(!a||!a.vox)return _drawArtVX.apply(this,arguments);
  var zb=vxZB(cam.z),sp=vxSprite(a.m,a.key,zb);if(!sp)return;var f=cam.z*DPR/(sp.zb*sp.sc),w=sp.width*f/DPR,h=sp.height*f/DPR;
  ctx.save();if(alpha!=null)ctx.globalAlpha*=alpha;if(a.bp)ctx.globalAlpha*=.32;if(clipY!=null){ctx.beginPath();ctx.rect(0,clipY,VW,VH);ctx.clip()}ctx.imageSmoothingEnabled=f>1.4?false:true;
  var x=c.x-sp.ox*f/DPR,y=c.y-sp.oy*f/DPR;if(sy&&sy!==1){ctx.translate(c.x,c.y);ctx.scale(1/Math.sqrt(sy),sy);ctx.translate(-c.x,-c.y)}ctx.drawImage(sp,x,y,w,h);ctx.restore()};
var VXT={};var _thumbVX=thumb;thumb=function(k){if(VX_ON&&(VXM[k]||(k&&k.charAt(0)==='z'&&VXM['z'+k.charAt(1)]))){if(VXT[k])return VXT[k];var m=vxModel(k,1);if(m){var c=vxBake(m,0,2.4),o=document.createElement('canvas'),sd=Math.max(c.width,c.height);o.width=o.height=sd;var g=o.getContext('2d');g.drawImage(c,(sd-c.width)/2,(sd-c.height)/2);return VXT[k]=o.toDataURL()}}return _thumbVX.apply(this,arguments)};
}
setTimeout(vxHook,0);
/* 바위 · 덤불도 블록으로(땅 그림 drawTer) */
var _terVX=drawTer;drawTer=function(p,v,seed,t){if(!VX_ON||(v!==1&&v!==2))return _terVX.apply(this,arguments);if(cam.z<.2)return;var k=(v===1?'t_rock':'t_bush')+(Math.abs(seed|0)%3),m=vxModel(k,1);if(!m)return _terVX.apply(this,arguments);drawArt({vox:1,k:k,m:m,key:k+'|1',ok:true},p)};
/* 한 화면마다 굽는 시간 8ms */
var _frVX=drawWorld;drawWorld=function(){vxBudget=8;var rr=cam.r||0;if(VX_LR!==null&&rr!==VX_LR)VX_FAST=performance.now()+300;VX_LR=rr;return _frVX.apply(this,arguments)};

/* ---------- 화면 돌리기 단추 · 부드럽게 돌기 ---------- */
var ROTGO=null;
function rotTo(r){var f=tileF(VW/2,VH/2);ROTGO={from:cam.r||0,to:r,t0:performance.now(),f:f}}
function rotTick(){if(!ROTGO)return;var e=Math.min(1,(performance.now()-ROTGO.t0)/380),k=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;cam.r=ROTGO.from+(ROTGO.to-ROTGO.from)*k;var w=wpos(ROTGO.f.i,ROTGO.f.j);cam.x=w.x;cam.y=w.y;if(e>=1){cam.r=((ROTGO.to%(2*Math.PI))+2*Math.PI)%(2*Math.PI);ROTGO=null;try{save()}catch(x){}}}
/* 건물 아이콘 이름표: 집 · 장식 말고 모든 건물 위에 똑바로 선 동그라미(테스터 '집인지 소방서인지 구분이 안 돼') · 멀리 축소하면(.3 아래) 숨김 */
var VLAB_ON=true;function drawVLab(){if(!VLAB_ON||cam.z<.3||!VLAB.length)return;var r=cam.z<.55?10:12;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(r+3)+'px sans-serif';
  VLAB.forEach(function(l){var y=Math.max(70,l.y-r);ctx.fillStyle='rgba(255,253,247,.94)';ctx.strokeStyle=OUT;ctx.lineWidth=2;ctx.beginPath();ctx.arc(l.x,y,r,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(l.x-4,y+r-1);ctx.lineTo(l.x,y+r+5);ctx.lineTo(l.x+4,y+r-1);ctx.fill();ctx.fillStyle=OUT;ctx.fillText(l.ic,l.x,y+1)});ctx.restore()}
var _fxVX=drawFX;drawFX=function(){rotTick();try{drawVLab()}catch(e){}return _fxVX.apply(this,arguments)};
(function(){var s=$('side');if(!s||$('bRotL'))return;var st=document.createElement('style');st.textContent='#rotBox{display:flex;gap:4px}#rotBox button{width:44px;height:44px;font-size:20px;font-weight:900;padding:0}';document.head.appendChild(st);
  var d=document.createElement('div');d.id='rotBox';d.innerHTML='<button id="bRotL" type="button" aria-label="왼쪽으로 돌리기">⟲</button><button id="bRotR" type="button" aria-label="오른쪽으로 돌리기">⟳</button>';s.appendChild(d);
  var step=Math.PI/4;$('bRotL').onclick=function(){var r=ROTGO?ROTGO.to:(cam.r||0);rotTo(Math.round((r-step)/step)*step);try{snd('tap')}catch(e){}};
  $('bRotR').onclick=function(){var r=ROTGO?ROTGO.to:(cam.r||0);rotTo(Math.round((r+step)/step)*step);try{snd('tap')}catch(e){}}})();
window.__vox={sheet:function(list,ai){var cs=[];list.forEach(function(q){var k=q[0],L=q[1],m=vxModel(k,L);if(!m)return;var c=vxBake(m,ai||0,1.6);cs.push([k+' '+L,c])});var cw=230,ch=260,cols=6,o=document.createElement('canvas');o.width=cw*cols;o.height=ch*Math.ceil(cs.length/cols);var g=o.getContext('2d');g.fillStyle='#dbe8d5';g.fillRect(0,0,o.width,o.height);g.font='14px sans-serif';g.fillStyle='#222';
  cs.forEach(function(q,i){var x=(i%cols)*cw,y=Math.floor(i/cols)*ch,c=q[1],f=Math.min(1,(cw-10)/c.width,(ch-30)/c.height);g.drawImage(c,x+(cw-c.width*f)/2,y+ch-24-c.height*f,c.width*f,c.height*f);g.fillText(q[0],x+6,y+ch-6)});return o.toDataURL()},tt:function(i,j){var p=sc(i,j),t=tileAt(p.x,p.y),f=tileF(p.x,p.y);return [t.i,t.j,+f.i.toFixed(2),+f.j.toFixed(2)]},hit:function(x,y){var t=tileAt(x,y),h=OCC[t.i+","+t.j];return [t.i,t.j,h&&h.k]},kk:function(){return [VX_U,VX_DZ,VX_K,TH,TW]},lab:function(){return VLAB.map(function(l){return [l.k,Math.round(l.x),Math.round(l.y)]})},hc:function(){var h=bOf("hall"),c=centerOf(h),a=art("hall",h.lv);return [Math.round(c.x),Math.round(c.y),a.top,GY,cam.z,a.vox,a.m&&a.m.hz]},rot:function(r){var f=tileF(VW/2,VH/2);cam.r=r;var w=wpos(f.i,f.j);cam.x=w.x;cam.y=w.y;clampCam()},rotTo:rotTo,n:function(){return Object.keys(VXM).length},on:function(v){VX_ON=!!v;for(var k in IMG)delete IMG[k]},bakes:function(){return VXBN},models:function(){return Object.keys(VXC).filter(function(k){return VXC[k]}).length}};
/* 처음 한 번 안내(도미 비서 첫 단계가 지난 뒤) */
setTimeout(function rotTip(){try{if(G.rotTip)return;if(hallLv()<2||(G.tut|0)<3){setTimeout(rotTip,20000);return}G.rotTip=1;save();toast('⟲ ⟳ 단추나 두 손가락 비틀기로 마을을 돌려 볼 수 있어요')}catch(e){}},5000);
