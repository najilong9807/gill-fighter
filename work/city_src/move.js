/* ===== 1.1.35 🚚 건물 옮기기 (테스터 '건물 아직 못 옮김?' · 늑구 '꾹 누르면 옮기고, 여러 개는 단추로') =====
   ① 하나만: 건물 · 집 · 장식을 꾹(0.45초) 누르면 바로 들어 올려짐 → 손가락을 그대로 끌어 자리 고르고 ✓(↶ 취소)
   ② 여러 개: 건물 창의 '🚚 옮기기' → 옮기고 나면 '옮길 건물을 눌러요' 상태로 남아 다음 건물을 눌러 이어서 옮김 · '끝내기'로 끝
   - 값 없음 · 레벨 · 공사 중 · 쌓인 생산 그대로. 놓을 수 있는 조건은 새로 지을 때와 같음(집은 산소, 장식은 도로 없어도 됨)
   - 옮길 때마다 되돌리기 한 번으로 원래 자리 */
(function(){
  var MULTI=false;
  function mvWhy(k,x,y){if(isZ(k))return houseWhy(k,x,y);var w=siteWhy(k,x,y);if(isD(k)&&w==='도로에 붙여 지어야 해요')w='';return w}
  function nmOf(b){return isD(b.k)?DEC[b.k].n:isZ(b.k)?ZN[b.k.charAt(1)].n:B[b.k].n}
  function mvStart(b,multi){closePanel();SEL=null;if(TAB||TOOL){try{closeBuild();endTool()}catch(e){}}MULTI=!!multi;MVB=b;occ();
    GH={k:b.k,x:b.x,y:b.y,mv:b};if(isZ(b.k))GH.h=b.k.charAt(1);placeBar()}
  function mvClear(){MVB=null;occ();GH=null;$('ghb').hidden=true}
  function mvEnd(){MULTI=false;mvClear();$('place').hidden=true}
  /* 여러 개: 다음 건물 고르기 */
  function waitBar(){var el=$('place');el.hidden=false;$('ghb').hidden=true;
    el.innerHTML='<div class="pt"><b>🚚 옮기기</b><br><small>옮길 건물을 눌러요 · 하나만 옮길 땐 건물을 꾹 눌러도 돼요</small></div><button id="mvDone" type="button">끝내기</button>';
    $('mvDone').onclick=mvEnd}
  function mvBar(){var el=$('place'),b=GH.mv,why=mvWhy(b.k,GH.x,GH.y),same=GH.x===b.x&&GH.y===b.y;GH.why=why;el.hidden=false;
    el.innerHTML='<div class="pt"><b>🚚 '+nmOf(b)+'</b><br><small>'+(why||(same?'옮길 자리를 골라요 · 건물을 끌거나 다른 칸을 눌러요':'여기로 옮길 수 있어요 · 무료'))+'</small></div>';
    ghBtns(why,'옮기기');
    $('pNo').onclick=function(){var bb=GH&&GH.mv;if(bb&&bb._st){mvEnd();try{stashBack(bb)}catch(e){}return}if(MULTI){mvClear();waitBar();return}mvEnd();if(bb){SEL=bb;openPanel(bb)}};
    $('pOk').onclick=function(){if(!GH||!GH.mv)return;var bb=GH.mv,nx=GH.x,ny=GH.y;if(mvWhy(bb.k,nx,ny))return;if(nx===bb.x&&ny===bb.y){if(MULTI){mvClear();waitBar()}else mvEnd();return}
      if(!bb._st)pushUndo('🚚 옮기기');var fromSt=!!bb._st;delete bb._st;var ok0=bb.x+','+bb.y;bb.x=nx;bb.y=ny;if(isZ(bb.k)&&G.zone&&G.zone[ok0]!=null){G.zone[nx+','+ny]=G.zone[ok0];delete G.zone[ok0]}
      if(MULTI){mvClear();waitBar()}else mvEnd();setTimeout(endAct,0);try{cityF=0}catch(e){}save();snd('pop');try{var c=centerOf(bb);dust(c.x,c.y,8,.6)}catch(e){}POPS[bb.id]=performance.now();toast(fromSt?'🏗 놓았어요':'🚚 옮겼어요');if(fromSt)try{stashAfter()}catch(e){}}}
  var _pbM=placeBar;placeBar=function(){if(GH&&GH.mv)return mvBar();return _pbM.apply(this,arguments)};
  /* 다른 도구 · 짓기를 열면 옮기기는 취소(건물이 사라진 채로 남지 않게) */
  function drop(){if(MVB&&MVB._st){var sb=MVB;MULTI=false;MVB=null;GH=null;$('place').hidden=true;$('ghb').hidden=true;try{stashBack(sb)}catch(e){}return}if(MVB||MULTI){MULTI=false;MVB=null;occ();if(GH&&GH.mv)GH=null;$('place').hidden=true;$('ghb').hidden=true}}
  var _stM=setTab;setTab=function(){drop();return _stM.apply(this,arguments)};
  var _obM=openBuild;openBuild=function(){drop();return _obM.apply(this,arguments)};
  /* 창마다 '🚚 옮기기'(여러 개 모드) · 여러 개 모드에서 건물을 누르면 창 대신 바로 들어 올림 */
  function addBtn(b){try{var el=$('panel');if(!el||el.hidden||el.querySelector('#pMove'))return;var d=document.createElement('div');d.className='row';d.innerHTML='<button class="sub" id="pMove">🚚 옮기기</button>';
    var x=el.querySelector('#pDel');if(x&&x.closest('.row'))x.closest('.row').parentNode.insertBefore(d,x.closest('.row'));else el.appendChild(d);$('pMove').onclick=function(){mvStart(b,true)}}catch(e){}}
  function pick(b){if(MULTI&&!GH&&b&&G.b.indexOf(b)>=0){mvStart(b,true);return true}return false}
  var _opM=openPanel;openPanel=function(b){if(pick(b))return;var r=_opM.apply(this,arguments);if(b&&G.b.indexOf(b)>=0&&!MVB)addBtn(b);return r};
  var _zpM=zonePanel;zonePanel=function(b){if(pick(b))return;var r=_zpM.apply(this,arguments);if(b&&!MVB)addBtn(b);return r};
  var _dpM=decoPanel;decoPanel=function(b){if(pick(b))return;var r=_dpM.apply(this,arguments);if(b&&!MVB)addBtn(b);return r};
  /* 꾹 누르기: 손가락 하나 · 0.45초 · 8px 안에서 움직임 → 그 건물을 들어 올리고, 손가락을 끄는 대로 고스트가 따라감 */
  function hitAt(x,y){var t=tileAt(x,y),hit=OCC[t.i+','+t.j];if(hit)return hit;var best=null,bd=1e9;
    G.b.forEach(function(b){var c=centerOf(b),s=sz(b.k);if(Math.abs(x-c.x)<44*s*cam.z&&y<c.y+20*cam.z&&y>c.y-150*s*cam.z){var d=Math.abs(x-c.x)+Math.abs(y-c.y)*.3;if(d<bd){bd=d;best=b}}});return best}
  var LP=null;
  cv.addEventListener('pointerdown',function(e){if(LP){clearTimeout(LP.t);LP=null}if(GH||TOOL||Object.keys(PT).length>1)return;var x=e.clientX,y=e.clientY;
    LP={x:x,y:y,t:setTimeout(function(){var me=LP;LP=null;if(!me||GH||TOOL||Object.keys(PT).length!==1)return;var b=hitAt(x,y);if(!b)return;
      mvStart(b,MULTI);drag=null;VEL={x:0,y:0};GDRAG={};try{if(EMB&&window.parent.GF_BUZZ)window.parent.GF_BUZZ(25)}catch(er){}snd('pop');
      placeBar()},450)}}); /* 고스트는 제자리에서 시작 → 끄는 대로 따라감(game.js GDRAG) */
  cv.addEventListener('pointermove',function(e){if(LP&&Math.abs(e.clientX-LP.x)+Math.abs(e.clientY-LP.y)>8){clearTimeout(LP.t);LP=null}});
  function lpOff(e){if(LP){clearTimeout(LP.t);LP=null}}
  cv.addEventListener('pointerup',lpOff);cv.addEventListener('pointercancel',lpOff);
  window.__mvStart=mvStart;window.__move={start:function(i,m){mvStart(G.b[i],m)},n:function(){return G.b.length},find:function(k){for(var i=0;i<G.b.length;i++)if(G.b[i].k===k)return i;return -1},at:function(i){var b=G.b[i];return b&&{k:b.k,x:b.x,y:b.y,lv:b.lv}},
    gh:function(){return GH&&{x:GH.x,y:GH.y,why:GH.why,k:GH.k}},set:function(x,y){GH.x=x;GH.y=y;placeBar()},multi:function(){return MULTI},center:function(i){var c=centerOf(G.b[i]);return {x:c.x,y:c.y}},
    roadStats:function(){var t=0,nw=0,old=0;Object.keys(G.road).forEach(function(k){var q=k.split(','),i=+q[0],j=+q[1];t++;if(roadNeeded(i,j))nw++;delete G.road[k];if(G.b.some(function(b){return siteRoad(b)===false}))old++;G.road[k]=1});return [t,nw,old]}};
})();
