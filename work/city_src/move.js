/* ===== 1.1.35 🚚 건물 옮기기 (테스터 '건물 아직 못 옮김?') =====
   - 건물 · 집 · 가게 · 공방 · 장식 창에 '🚚 옮기기' → 그 건물이 사라지고 고스트로 바뀜(끌거나 다른 칸을 눌러 자리 고르기) → ✓ 로 옮김, ↶ 로 취소
   - 값 없음 · 레벨 · 공사 중 · 쌓인 생산 그대로. 놓을 수 있는 조건은 새로 지을 때와 같음(집은 산소, 장식은 도로 없어도 됨)
   - 되돌리기 한 번으로 원래 자리 */
(function(){
  function mvWhy(k,x,y){if(isZ(k))return houseWhy(k,x,y);var w=siteWhy(k,x,y);if(isD(k)&&w==='도로에 붙여 지어야 해요')w='';return w}
  function mvStart(b){closePanel();SEL=null;try{setTab(null)}catch(e){}MVB=b;occ();
    GH={k:b.k,x:b.x,y:b.y,mv:b};if(isZ(b.k))GH.h=b.k.charAt(1);placeBar()}
  function mvEnd(){MVB=null;occ();GH=null;$('place').hidden=true;$('ghb').hidden=true}
  function mvBar(){var el=$('place'),b=GH.mv,why=mvWhy(b.k,GH.x,GH.y),same=GH.x===b.x&&GH.y===b.y;GH.why=why;el.hidden=false;
    var nm=isD(b.k)?DEC[b.k].n:isZ(b.k)?ZN[b.k.charAt(1)].n:B[b.k].n;
    el.innerHTML='<div class="pt"><b>🚚 '+nm+'</b><br><small>'+(why||(same?'옮길 자리를 골라요 · 건물을 끌거나 다른 칸을 눌러요':'여기로 옮길 수 있어요 · 무료'))+'</small></div>';
    ghBtns(why,'옮기기');
    $('pNo').onclick=function(){var bb=GH&&GH.mv;mvEnd();if(bb){SEL=bb;openPanel(bb)}};
    $('pOk').onclick=function(){if(!GH||!GH.mv)return;var bb=GH.mv,nx=GH.x,ny=GH.y;if(mvWhy(bb.k,nx,ny))return;if(nx===bb.x&&ny===bb.y){mvEnd();return}
      pushUndo('🚚 옮기기');var ok0=bb.x+','+bb.y;bb.x=nx;bb.y=ny;if(isZ(bb.k)&&G.zone&&G.zone[ok0]!=null){G.zone[nx+','+ny]=G.zone[ok0];delete G.zone[ok0]}
      mvEnd();setTimeout(endAct,0);try{cityF=0}catch(e){}save();snd('pop');try{var c=centerOf(bb);dust(c.x,c.y,8,.6)}catch(e){}POPS[bb.id]=performance.now();toast('🚚 옮겼어요')}}
  var _pbM=placeBar;placeBar=function(){if(GH&&GH.mv)return mvBar();return _pbM.apply(this,arguments)};
  /* 다른 도구 · 짓기를 열면 옮기기는 취소(건물이 사라진 채로 남지 않게) */
  var _stM=setTab;setTab=function(){if(MVB){MVB=null;occ();if(GH&&GH.mv)GH=null;$('place').hidden=true;$('ghb').hidden=true}return _stM.apply(this,arguments)};
  var _obM=openBuild;openBuild=function(){if(MVB){MVB=null;occ();GH=null}return _obM.apply(this,arguments)};
  /* 창마다 옮기기 단추 */
  function addBtn(b){try{var el=$('panel');if(!el||el.hidden||el.querySelector('#pMove'))return;var d=document.createElement('div');d.className='row';d.innerHTML='<button class="sub" id="pMove">🚚 옮기기</button>';
    var x=el.querySelector('#pDel');if(x&&x.closest('.row'))x.closest('.row').parentNode.insertBefore(d,x.closest('.row'));else el.appendChild(d);$('pMove').onclick=function(){mvStart(b)}}catch(e){}}
  var _opM=openPanel;openPanel=function(b){var r=_opM.apply(this,arguments);if(b&&G.b.indexOf(b)>=0&&!MVB)addBtn(b);return r};
  var _zpM=zonePanel;zonePanel=function(b){var r=_zpM.apply(this,arguments);if(b&&!MVB)addBtn(b);return r};
  var _dpM=decoPanel;decoPanel=function(b){var r=_dpM.apply(this,arguments);if(b&&!MVB)addBtn(b);return r};
  window.__move={start:function(i){mvStart(G.b[i])},n:function(){return G.b.length},find:function(k){for(var i=0;i<G.b.length;i++)if(G.b[i].k===k)return i;return -1},at:function(i){var b=G.b[i];return b&&{k:b.k,x:b.x,y:b.y,lv:b.lv}},gh:function(){return GH&&{x:GH.x,y:GH.y,why:GH.why}},set:function(x,y){GH.x=x;GH.y=y;placeBar()},roadStats:function(){var t=0,nw=0,old=0;Object.keys(G.road).forEach(function(k){var q=k.split(','),i=+q[0],j=+q[1];t++;if(roadNeeded(i,j))nw++;delete G.road[k];if(G.b.some(function(b){return siteRoad(b)===false}))old++;G.road[k]=1});return [t,nw,old]}};
})();
