/* ===== 1.1.46 👀 구경 손님 (늑구 12/19 '다른 사람 마을하고 교류 · 보여 줄 사람이 있어야지' → '점진적으로')
   다른 사람이 적어도 '보여 줄 상대'가 있게: 바깥 바다에서 손님 물고기가 와서 내가 놓은 장식을 구경하고 감탄하다 돌아감.
   ① 45~80초마다 한 마리(처음엔 20초 뒤). 산호궁 Lv.2 · 도미 비서 첫 단계(G.tut>=3)부터, 장식(땅값 장식 · 선물 장식)이 하나라도 있을 때만
   ② 어느 장식으로 갈지: 땅값(v)이 큰 장식일수록 자주 — 좋은 장식일수록 손님이 많이 옴
   ③ 장식 앞에서 9초 동안 빙글 돌며 감탄(😍 ✨ 👏 💖 말풍선). 그동안 누르면 팁 진주(15+5×산호궁 단계), 하루 10번(G.gv)
   ④ 장식마다 구경 온 손님 수(G.dadm) → 장식 창에 '👀 구경한 손님 n'
   ⑤ 기록: 본게임 하루 요약 ms 에 guest(온 손님) · gtip(팁 누름) — 다음 단계(다른 사람 마을 구경)를 정하려고 씀
   시험 훅 window.__guest ===== */
(function(){
  var GTIP=10,GS=null,GNEXT=NOW()+20000,FCG=[['#ffd36b','#e8a23a'],['#8fe3ff','#4fb3e0'],['#ff9f8f','#e06a5a'],['#c8b6ff','#9a84e8'],['#9ff0b5','#4fc27a']],RE=['😍','✨','👏','💖'];
  function gday(){var d=new Date(NOW()),k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(!G.gv||G.gv.d!==k)G.gv={d:k,n:0,tip:0};return G.gv}
  function decos(){return G.b.filter(function(b){var d=DEC[b.k];return d&&!d.fac&&b.lv})}
  function gok(){return !!G.gate&&hallLv()>=2&&(G.tut|0)>=3&&!document.hidden&&decos().length>0}
  function pick(){var L=decos(),tot=0,w=L.map(function(b){var v=Math.max(4,DEC[b.k].v||6);tot+=v;return v}),r=Math.random()*tot;for(var i=0;i<L.length;i++){r-=w[i];if(r<=0)return L[i]}return L[L.length-1]}
  function gStart(now){var b=pick();if(!b){GNEXT=now+60000;return}var s=sz(b.k),cx=b.x+(s-1)/2,cy=b.y+(s-1)/2;
    GS={b:b,cx:cx,cy:cy,r:.55+s*.35,fx:G.gate.x-9,fy:G.gate.y+(Math.random()-.5)*4,st:'in',al:0,c:FCG[Math.floor(Math.random()*FCG.length)],ph:Math.random()*6,dir:1,stay:0,re:RE[Math.floor(Math.random()*RE.length)],tip:0,hop:0};
    var o=gday();o.n++;G.dadm=G.dadm||{};G.dadm[b.id]=(G.dadm[b.id]|0)+1;try{gfEv('guest')}catch(e){}
    if(o.n===1)setTimeout(function(){if(GS)toast('👀 손님이 장식을 구경하러 왔어요')},1500);save()}
  function gTick(dt,now){if(!GS){if(now>=GNEXT){if(gok())gStart(now);else GNEXT=now+30000}return}var g=GS,R=rbUp();g.hop=Math.max(0,g.hop-dt*2.4);
    if(g.b&&G.b.indexOf(g.b)<0&&g.st!=='out'){g.st='out';g.gx=G.gate.x-10;g.gy=G.gate.y} /* 장식을 치우면 돌아감 */
    if(g.st==='in'){g.al=Math.min(1,g.al+dt*.8);if(swimTo(g,g.cx+g.r,g.cy,dt,1.6)){g.st='stay';g.stay=9;g.a0=0}}
    else if(g.st==='stay'){g.stay-=dt;g.a0+=dt*.5;g.fx=g.cx+Math.cos(g.a0)*g.r;g.fy=g.cy+Math.sin(g.a0)*g.r;if(g.stay<=0){g.st='out';g.gx=G.gate.x-10;g.gy=G.gate.y+(Math.random()-.5)*4}}
    else if(g.st==='out'){g.al=Math.max(0,g.al-dt*.45);swimTo(g,g.gx,g.gy,dt,1.8);if(g.al<=0){GS=null;GNEXT=now+45000+Math.random()*35000;return}}
    if(g.st!=='stay'){var dx=(g.vx||0)*R.ix+(g.vy||0)*R.jx;if(Math.abs(dx)>1e-4)g.dir=dx>0?1:-1}else{g.dir=(-Math.sin(g.a0)*R.ix+Math.cos(g.a0)*R.jx)>0?1:-1}}
  function gScreen(){var g=GS;if(!g)return null;var p=sc(g.fx,g.fy),z=cam.z,bob=Math.sin(NOW()*.003+g.ph)*3;return {x:p.x,y:p.y-(40+bob+g.hop*14)*z,g:p,z:z}}
  function gFish(x,y,s,dir,c,w){if(window.VXS&&VXS.on()){VXS.fishS(x,y,c[0],dir,s*.55,null,performance.now(),w);return}ctx.save();ctx.translate(x,y);ctx.scale(dir*s,s);ctx.strokeStyle='rgba(34,48,77,.55)';ctx.lineWidth=1.2;
    ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(-13,-5+w);ctx.lineTo(-13,5+w);ctx.closePath();ctx.fillStyle=c[1];ctx.fill();ctx.stroke();
    ctx.fillStyle=c[0];ctx.beginPath();ctx.ellipse(0,0,8,4.6,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#22304d';ctx.beginPath();ctx.arc(4,-1,1.1,0,7);ctx.fill();ctx.restore()}
  function gDraw(t){var g=GS;if(!g||g.al<=0)return;var s=gScreen();if(s.x<-80||s.x>VW+80||s.y<-80||s.y>VH+80)return;var z=Math.max(.7,Math.min(1.6,s.z+.4));
    ctx.save();ctx.globalAlpha=g.al;ctx.fillStyle='rgba(15,60,80,.14)';ctx.beginPath();ctx.ellipse(s.g.x,s.g.y,14*z,5*z,0,0,7);ctx.fill();
    ctx.save();ctx.globalCompositeOperation='lighter';var hg=ctx.createRadialGradient(s.x,s.y,2,s.x,s.y,26*z);hg.addColorStop(0,'rgba(255,245,190,.55)');hg.addColorStop(1,'rgba(255,245,190,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(s.x,s.y,26*z,0,7);ctx.fill();ctx.restore(); /* 밤 · 어두운 건물 앞에서도 보이게 */
    gFish(s.x,s.y,2.1*z,g.dir,g.c,Math.sin(t*.012+g.ph)*2.2);
    var fs=Math.max(10,Math.round(10*Math.min(1.2,s.z+.25)));ctx.font='700 '+fs+'px Jua,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    if(g.st==='stay'){var e=9-g.stay,pop=e<.3?e/.3:1,bx=s.x,by=s.y-26*z-fs;ctx.fillStyle='#fffdf7';ctx.strokeStyle=OUT;ctx.lineWidth=2;rr(bx-17*pop,by-15*pop,34*pop,28*pop,12*pop);ctx.fill();ctx.stroke();
      if(pop>.6){ctx.font=Math.round(17*pop)+'px sans-serif';ctx.fillText(g.tip?'🫧':g.re,bx,by)}
      if(!g.tip){var hb=.75+.25*Math.sin(t*.008);ctx.globalAlpha=g.al*hb;ctx.font='700 '+fs+'px Jua,sans-serif';ctx.fillStyle='#e5507a';ctx.fillText('♥',bx+22,by-10)}}
    else{var lab='구경 손님',tw;ctx.font='700 '+fs+'px Jua,sans-serif';tw=ctx.measureText(lab).width+12;var ty=s.y-18*z-fs;ctx.fillStyle='rgba(255,253,247,.92)';ctx.strokeStyle=OUT;ctx.lineWidth=1.5;rr(s.x-tw/2,ty-fs*.75,tw,fs*1.5,fs*.7);ctx.fill();ctx.stroke();ctx.fillStyle='#2f7fb3';ctx.fillText(lab,s.x,ty)}
    ctx.restore();g.sx=s.x;g.sy=s.y}
  function gHit(x,y){var g=GS;if(!g||g.st!=='stay'||g.al<.5||g.sx==null)return false;return Math.hypot(x-g.sx,y-(g.sy-14))<54}
  function gTip(){var g=GS,o=gday();g.hop=1;if(g.tip){sparkle(g.sx,g.sy,4);return}
    if(o.tip>=GTIP){float(g.sx,g.sy-34,'오늘은 팁을 다 받았어요');snd('tap');g.tip=1;return}
    var p=15+5*Math.max(1,hallLv());WAL.add('pearl',p);o.tip++;g.tip=1;g.stay=Math.max(g.stay,2.5);try{addXP(1)}catch(e){}try{gfEv('gtip')}catch(e){}
    snd('coin');sparkle(g.sx,g.sy,10);float(g.sx,g.sy-34,'🫧+'+fmt(p),true);toast('😍 손님이 팁을 두고 갔어요 · 🫧+'+fmt(p)+' ('+o.tip+'/'+GTIP+')');save();try{hud()}catch(e){}}
  var _tapG=tap;tap=function(x,y){if(GS&&!GH&&!TOOL&&gHit(x,y)){gTip();return}return _tapG.apply(this,arguments)};
  var _fxG=drawFX,gl=0;drawFX=function(){var r=_fxG.apply(this,arguments);var t=performance.now(),dt=gl?Math.min(.05,(t-gl)/1000):0;gl=t;try{ctx.setTransform(DPR,0,0,DPR,0,0);gTick(dt,NOW());gDraw(t)}catch(e){}return r};
  /* 장식 창: 구경한 손님 수 */
  var _dpG=decoPanel;decoPanel=function(b){var r=_dpG.apply(this,arguments);try{var d=DEC[b.k],n=G.dadm&&G.dadm[b.id]|0;if(d&&!d.fac&&n){var el=$('panel'),pr=el&&el.querySelector('.prod');if(pr){var q=document.createElement('p');q.className='prod';q.textContent='👀 구경한 손님 '+fmt(n);pr.parentNode.insertBefore(q,pr.nextSibling)}}}catch(e){}return r};
  window.__guest={go:function(){GNEXT=0;GS=null;if(gok())gStart(NOW());return !!GS},st:function(){var s=gScreen();return GS?{st:GS.st,k:GS.b.k,id:GS.b.id,x:s.x,y:s.y-14,tip:GS.tip}:null},stay:function(){if(GS){GS.fx=GS.cx+GS.r;GS.fy=GS.cy;GS.st='stay';GS.stay=9;GS.a0=0;GS.al=1}},tap:function(){if(GS&&GS.st==='stay')gTip()},day:function(){return gday()},adm:function(){return G.dadm||{}},ok:gok};
})();
