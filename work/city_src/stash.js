/* ===== 1.1.36 🏗 공사 모드 (늑구 '공사 모드 · 배치 한 번에 싹 다 보관했다가 다시 배치' · 범위: 마을 전부) =====
   ☰ 메뉴 「🏗 공사 모드」 → 아래 공사 띠: [📦 모두 보관] · 보관함 목록 · [끝내기]
   - 모두 보관: 산호궁만 빼고 건물 · 집/가게/공방 · 장식을 전부 보관함(G.stash.b)에 넣음. 레벨 · 공사 중 · 쌓인 생산 · 주민 수 그대로
     도로 · 빈 구역 칸은 깔 때 낸 값(도로 칸당 D_ROAD · 구역 칸당 5🫧)을 그대로 돌려줌 → 다시 깔 때 다시 냄(값이 오가지 않음)
     산호궁은 마을의 중심(산소 · 길찾기 · 카메라)이라 그대로 두고, 옮기려면 꾹 눌러 옮기기
   - 보관함 칸을 누르면 그 건물이 화면 가운데에 고스트로 뜸 → 옮기기와 같은 방법으로 자리 고르고 ✓ (↶ 는 보관함으로 되돌림)
   - 보관함에 남은 건 공사 모드를 끝내도 그대로 남고(주민 · 생산은 놓을 때까지 멈춤), 메뉴 단추에 개수 표시
   - 집 · 가게 · 공방은 놓으면 그 칸이 다시 구역이 됨(산소 · 도로 조건은 옮기기와 같음) */
var STM=false;
function stashG(){if(!G.stash)G.stash={b:[]};if(!G.stash.b)G.stash.b=[];return G.stash}
function stashName(b){return isD(b.k)?DEC[b.k].n:isZ(b.k)?ZN[b.k.charAt(1)].n:B[b.k].n}
/* 모두 보관 */
function stashAll(){var S=stashG(),keep=[],n=0,rf=0;
  G.b.forEach(function(b){if(b.k==='hall'){keep.push(b);return}if(isZ(b.k)){var zk=b.x+','+b.y;b._z=G.zone[zk];delete G.zone[zk]}S.b.push(b);n++});G.b=keep;
  var nr=0;for(var k in G.road){if(G.road[k]&&!(G.groad&&G.groad[k])){delete G.road[k];nr++}}var nz=0;for(var z in G.zone){delete G.zone[z];nz++}
  rf=nr*D_ROAD+nz*5;if(rf)WAL.add('pearl',rf);occ();try{cityF=0}catch(e){}SEL=null;save();
  toast('보관했어요 📦 '+n+(rf?' · 🫧 +'+rf:''));stashBar();return n}
/* 하나 꺼내 놓기 */
function stashTake(i){var S=stashG(),b=S.b[i];if(!b)return;if(typeof MVB!=='undefined'&&MVB)return;S.b.splice(i,1);b._st=1;var c=camTile();b.x=-999;b.y=-999;if(isZ(b.k))G.zone['-999,-999']=b._z!=null?b._z:b.k.charAt(1);
  G.b.push(b);window.__mvStart(b,false);GH.x=c.i;GH.y=c.j;placeBar();$('stashBar').hidden=true}
function stashFind(k){var S=stashG();for(var i=0;i<S.b.length;i++)if(S.b[i].k===k)return S.b[i];return null}
function stashTakeK(k){var S=stashG();for(var i=0;i<S.b.length;i++)if(S.b[i].k===k){STM=true;stashTake(i);return true}return false}
function stashBack(b){var i=G.b.indexOf(b);if(i>=0)G.b.splice(i,1);delete G.zone['-999,-999'];delete b._st;stashG().b.unshift(b);occ();save();stashBar()}
function stashAfter(){delete G.zone['-999,-999'];if(isZ(GH&&GH.k||''))0;save();stashBar()}
function camTile(){try{var t=tileAt(VW/2,VH/2);if(t)return {i:Math.round(t.i),j:Math.round(t.j)}}catch(e){}var h=bOf('hall');return h?{i:h.x+3,j:h.y}:{i:0,j:0}}
/* 아래 공사 띠 */
function stashBar(){var el=$('stashBar');if(!el){el=document.createElement('div');el.id='stashBar';document.body.appendChild(el);var st=document.createElement('style');
    st.textContent='#stashBar{position:fixed;left:8px;right:8px;bottom:calc(var(--sab,env(safe-area-inset-bottom)) + 78px);z-index:6;background:#fffdf7;border:2.5px solid var(--ink);border-radius:16px;box-shadow:0 3px 0 var(--ink);padding:8px 10px;display:flex;flex-direction:column;gap:6px}#stashBar .sbt{display:flex;align-items:center;gap:8px}#stashBar .sbt b{flex:1;font-size:15px}#stashBar button{font:inherit;border:2px solid var(--ink);border-radius:12px;background:#fff;padding:5px 10px;font-size:13px;box-shadow:0 2px 0 var(--ink)}#stashBar .sbAll{background:#FFE07A}#stashBar .sbl{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch}#stashBar .sbl button{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;width:76px;padding:4px 3px;font-size:10px;line-height:1.12;text-align:center}#stashBar .sbl span{display:block;max-width:100%;overflow-wrap:anywhere;word-break:break-word;hyphens:auto}#stashBar .sbl img{width:44px;height:38px;object-fit:contain}#stashBar .sbl em{font-style:normal;font-weight:900;color:#E08A1E}#stashBar .sbe{font-size:12px;opacity:.75}';document.head.appendChild(st)}
  if(!STM){el.hidden=true;return}var S=stashG(),h='<div class="sbt"><b>🏗 공사 모드</b><button class="sbAll" id="sbAll" type="button">📦 모두 보관</button><button id="sbEnd" type="button">끝내기</button></div>';
  if(!S.b.length)h+='<div class="sbe">보관함이 비었어요 · 「모두 보관」으로 마을을 비우고 다시 배치하거나, 건물을 꾹 눌러 옮겨요</div>';
  else h+='<div class="sbe">📦 '+S.b.length+' · 눌러서 꺼내 놓아요 · 도로부터 깔면 편해요</div><div class="sbl"></div>';
  el.innerHTML=h;el.hidden=false;$('sbEnd').onclick=stashEnd;$('sbAll').onclick=function(){if(!confirm('산호궁만 남기고 건물 · 집 · 장식을 모두 보관할까요?\n도로 · 구역은 낸 값을 돌려받아요. 다시 놓을 때까지 주민 · 생산은 멈춰요.'))return;stashAll()};
  /* 같은 건물 · 같은 단계는 한 칸으로 묶음(×개수) · 그림은 문자열로 넣지 않고 img.src 로(번역이 긴 그림 주소까지 훑지 않게) */
  var box=el.querySelector('.sbl');if(box){var G2={},order=[];S.b.forEach(function(b,i){var key=b.k+'|'+(b.lv||0);if(!G2[key]){G2[key]=[];order.push(key)}G2[key].push(i)});
    order.forEach(function(key){var ids=G2[key],b0=S.b[ids[0]],bt=document.createElement('button');bt.type='button';var im=document.createElement('img');im.alt='';im.src=stashThumb(b0.k);bt.appendChild(im);
      var sp=document.createElement('span');sp.textContent=stashName(b0);bt.appendChild(sp);var em=document.createElement('em');em.textContent=(b0.lv?'Lv.'+b0.lv:'')+(ids.length>1?' ×'+ids.length:'');if(em.textContent)bt.appendChild(em);
      bt.onclick=function(){var S2=stashG();for(var j=0;j<S2.b.length;j++){var q=S2.b[j];if(q.k+'|'+(q.lv||0)===key){stashTake(j);return}}};box.appendChild(bt)})}}
var STH={};function stashThumb(k){if(!STH[k]){try{STH[k]=thumb(k)}catch(e){STH[k]=''}}return STH[k]}
function stashStart(){closePanel();try{closeBuild();endTool()}catch(e){}STM=true;stashBar()}
function stashEnd(){STM=false;stashBar();var n=stashG().b.length;if(n)toast('보관함에 남았어요 · ☰ 메뉴 「공사 모드」에서 꺼내요 📦 '+n)}
/* 메뉴에 단추 */
var _menuSt=menuPanel;menuPanel=function(){var r=_menuSt.apply(this,arguments);try{var g=$('panel').querySelector('.mgrid');if(g&&!g.querySelector('[data-m="stash"]')){var b=document.createElement('button');b.dataset.m='stash';var n=stashG().b.length;
  b.innerHTML='🏗<b>공사 모드</b><small>'+(n?'📦 '+n:'한꺼번에 보관하고 다시 배치')+'</small>';g.appendChild(b);b.onclick=function(){stashStart()}}}catch(e){}return r};
/* 짓기 · 다른 창을 열면 띠는 잠깐 숨김, 닫히면 다시 */
setInterval(function(){try{var el=$('stashBar');if(!el||!STM)return;var busy=(typeof MVB!=='undefined'&&MVB)||!$('panel').hidden||(typeof TOOL!=='undefined'&&TOOL)||($('tray')&&!$('tray').hidden);el.hidden=!!busy}catch(e){}},300);
window.__stash={ghost:function(x,y){if(!GH)return null;GH.x=x;GH.y=y;placeBar();return GH.why||''},ok:function(){var o=$('pOk');if(o)o.click();return !MVB},no:function(){var o=$('pNo');if(o)o.click();return !MVB},road:function(x,y){G.road[x+','+y]=1;occ()},hall:function(){var h=bOf('hall');return h&&{x:h.x,y:h.y}},start:stashStart,all:stashAll,take:stashTake,n:function(){return stashG().b.length},end:stashEnd,list:function(){return stashG().b.map(function(b){return b.k+':'+b.lv})}};
/* 꺼내 놓는 도중 앱이 꺼졌으면(-999 자리에 남은 것) 다시 보관함으로 */
setTimeout(function(){try{var bad=G.b.filter(function(b){return b.x<-900});if(bad.length){G.b=G.b.filter(function(b){return b.x>-900});bad.forEach(function(b){delete b._st;stashG().b.unshift(b)});delete G.zone['-999,-999'];occ();save()}}catch(e){}},0);
