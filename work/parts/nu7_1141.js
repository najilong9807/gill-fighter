/* ===== 1.1.41 신규 유저 7일 환영 이벤트(12/5 늑구 '41로 준비' · '7일째 보상으로 덤보문어 주고 그전에는 물고기 꾸미기템이랑 부스터 관련으로 주지') =====
   100명 감사 이벤트(c1 · 12월 6일까지 모두 같은 날 끝남)를 '사람마다 처음 켠 날부터' 도는 환영 이벤트로 바꾼다.
   ① 기간: 처음 켠 날(save.firstAt)부터 14일 · 출석 7번(이어서 안 해도 됨) · 모두 받으면(완주) 띠·창 입구가 사라짐
      (12월 7일 전엔 예전처럼 모두에게 켜짐 · ?c1=1 / ?c1=0 시험 주소는 그대로)
   ② 출석 보상: 1 시작 크기 업 ×2 · 2 선글라스 · 3 부활 ×2 · 4 별가루 꼬리 · 5 성장 촉진 ×3 · 6 산타 모자 · 7 덤보문어
      이미 가진 꾸미기·물고기는 그 값만큼 진주로. 업데이트 전에 받은 출석(보석)은 그대로 보석으로 보여 줌(c.leg)
   ③ 미션 8개(보석 420) · 완주 300 은 그대로 → 보석은 720
   ④ 이름: '100명 감사' 문구를 '환영 이벤트'로(T 에서 바꿔 끼움) · 초대 글도 덤보문어 선물로 */
(function(){try{
  var NU_DAYS=14,NU_OLD=new Date(2026,11,7);
  var NU_R=[{t:'item',id:'big',n:2},{t:'acc',id:'shades'},{t:'item',id:'revive',n:2},{t:'acc',id:'stardust'},{t:'item',id:'grow',n:3},{t:'acc',id:'santa'},{t:'fish',id:'dumbo'}];
  var NU_RM={'100명 감사 이벤트':'환영 이벤트','100명 감사 미션 완료!':'환영 이벤트 미션 완료!','100명 감사 선물이 와 있어요!':'환영 선물이 와 있어요!','100명 감사 이벤트 완주!':'환영 이벤트 완주!'};
  var T0=T;T=function(s){var r=NU_RM[s];return T0(r!==undefined?r:s)};
  function nuFmt(k,n){return T(k).replace('{n}',String(n)).replace('{f}',T('덤보문어'))}
  function nuLeft(){var f=save.firstAt||Date.now();return Math.max(0,Math.ceil((f+NU_DAYS*864e5-Date.now())/864e5))}
  var C1_0=C1;C1=function(){var c=C1_0();if(c.leg==null)c.leg=c.d.length;return c};
  c1On=function(){var q='';try{q=location.search||''}catch(e){}if(/[?&]c1=1/.test(q))return true;if(/[?&]c1=0/.test(q))return false;
    var c=save.c1;if(c&&c.fin)return false;if(new Date()<NU_OLD)return true;return nuLeft()>0};
  function nuGemMax(){var c=C1(),s=C1_FIN;C1M.forEach(function(o){s+=o.g});for(var i=0;i<Math.min(c.leg|0,C1_ATT.length);i++)s+=C1_ATT[i];return s}
  c1Sum=function(){var c=C1(),s=0;for(var i=0;i<Math.min(c.leg|0,c.d.length);i++)s+=C1_ATT[i];C1M.forEach(function(o){if(c.got[o.k])s+=o.g});if(c.fin)s+=C1_FIN;return s};
  function nuItem(id){for(var i=0;i<ITEMS.length;i++)if(ITEMS[i].id===id)return ITEMS[i];return null}
  function nuName(R){if(R.t==='item'){var it=nuItem(R.id);return (it?it.name:R.id)+' ×'+R.n}if(R.t==='acc'){var A=accById(R.id);return A?A.name:R.id}var L=byId(R.id);return L?L.name:T('덤보문어')}
  function nuIco(R){try{if(R.t==='item')return icImg('b_'+R.id);if(R.t==='acc'){var A=accById(R.id);if(A)return accIcon(A)}if(R.t==='fish'&&SPRITE_SRC[R.id]){var im=document.createElement('img');im.alt='';im.draggable=false;im.src=SPRITE_SRC[R.id];return im}}catch(e){}return icImg('gift')}
  /* 출석 받기: 업데이트 전 날짜(leg)까지는 보석, 그 뒤로는 새 보상 */
  c1Att=function(){if(!c1AttCan())return;var c=C1(),i=c.d.length;
    if(i<(c.leg|0)){c.d.push(today());crumb('c1att:'+i);c1Gems(C1_ATT[i],LANG==='en'?'Day '+(i+1)+' gift!':T('출석 ')+(i+1)+T('일째 선물!'));return}
    var R=NU_R[i],why=LANG==='en'?'Day '+(i+1)+' gift!':T('출석 ')+(i+1)+T('일째 선물!'),sub=nuName(R);c.d.push(today());crumb('c1att:'+i+':'+R.id);
    if(R.t==='item'){save.items[R.id]=(save.items[R.id]|0)+R.n;sub+=' · '+T('다음 판에 켜서 쓸 수 있어요')}
    else if(R.t==='acc'){var A=accById(R.id);if(A&&AS().own.indexOf(A.id)<0){AS().own.push(A.id);sub+=' · '+T('상점의 꾸미기에서 입혀 보세요')}else{var p=A&&A.c&&A.c.cur==='pearls'?A.c.price:300;save.pearls+=p;sub+=' · '+T('이미 가지고 있어서 진주로 드려요')+' +'+nf(p)}}
    else{var L=byId(R.id);if(L&&save.owned.indexOf(L.id)<0){save.owned.push(L.id);why=L.name+' '+T('친구가 됐어요!');sub=T('도감과 수족관에 들어왔어요')}else{var p2=L&&L.price?L.price:750;save.pearls+=p2;sub+=' · '+T('이미 가지고 있어서 진주로 드려요')+' +'+nf(p2)}try{renderMenu()}catch(e){}}
    persist();try{svSnd('gem');buzz([20,30,40])}catch(e){}banner(why,sub);try{refreshHome(true)}catch(e){}c1Render();c1BarPaint()};
  /* 창: 제목·안내·출석 칸 그림 */
  var c1RenderNU=c1Render;c1Render=function(){var r=c1RenderNU.apply(this,arguments);try{var el=$('c1Ev');if(!el)return r;var c=C1();
      el.querySelector('.lead').textContent=nuFmt('반가워요! 7번 출석하면 {f}를 드려요')+(new Date()<NU_OLD?'':' · '+nuFmt('{n}일 남았어요',nuLeft()));
      var mx=nuGemMax(),sm=c1Sum();$('c1Tot').textContent=nf(sm)+' / '+nf(mx);$('c1Fill').style.width=Math.min(100,sm/mx*100)+'%';
      var cells=$('c1A').children;for(var i=0;i<cells.length&&i<NU_R.length;i++){if(i<(c.leg|0))continue;var d=cells[i],R=NU_R[i],ic=d.querySelector('i'),lb=d.querySelector('b');
        if(ic){ic.textContent='';ic.appendChild(nuIco(R))}if(lb){lb.textContent=R.t==='item'?'×'+R.n:nuName(R);lb.className=R.t==='item'?'':'nu-nm'}d.title=nuName(R)}
    }catch(e){}return r};
  /* 홈 띠 · 미션 창 입구 글: 보석 / 1,000 대신 출석 n/7 */
  var c1BarPaintNU=c1BarPaint;c1BarPaint=function(){var r=c1BarPaintNU.apply(this,arguments);try{var b=$('c1Bar');if(b&&!b.hidden&&!c1Any()){var sp=b.querySelector('span');sp.textContent=T('환영 이벤트')+' · '+nuFmt('출석 {n}/7',C1().d.length)}}catch(e){}return r};
  var dmOpenNU=dmOpen;dmOpen=function(){var r=dmOpenNU.apply(this,arguments);try{var s=document.querySelector('#dmC1 span');if(s)s.textContent=T('환영 이벤트')+' · '+nuFmt('출석 {n}/7',C1().d.length)}catch(e){}return r};
  /* 초대 글: 새로 오는 친구는 누구나 환영 이벤트를 받으니 늘 붙임 */
  shareInvite=function(){var t=T('작은 물고기로 시작해 바다의 왕까지! 아가미 파이터 같이 해요 🐟');try{t+='\n'+nuFmt('지금 시작하면 7번 출석으로 {f}와 꾸미기 선물을 받아요 🎁')}catch(e){}return t};
  var st=document.createElement('style');st.textContent='.c1-att .hwe-m b.nu-nm{font-family:inherit;font-size:10.5px;font-weight:700;line-height:1.15;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:keep-all;overflow-wrap:anywhere}.c1-att .hwe-m i canvas,.c1-att .hwe-m i img{max-width:28px;max-height:28px}.c1-att .hwe-m.big i img{max-width:40px;max-height:30px}';document.head.appendChild(st);
}catch(e){}})();
/* 12/6 마을 세부점검: 켜자마자 마을(또는 퍼즐)에 들어가면 약 12초 뒤 '어서 오세요' 출석 · 보상 창이 마을 위로 뜨던 것 → 마을 · 퍼즐이 열려 있는 동안은 기다렸다가(횟수 제한 없이) 나오면 띄움 */
try{(function(){if(typeof welBusy!=='function')return;var wb0=welBusy;welBusy=function(){try{var pz=document.getElementById('pzl');if(document.body.classList.contains('cityOn')||(pz&&!pz.hidden)){if(typeof WEL!=='undefined')WEL.n=0;return true}}catch(e){}return wb0.apply(this,arguments)}})()}catch(e){}
/* news_1141 */try{(function(){var K=["🎁 새로 온 분 환영 이벤트: 7번 출석하면 덤보문어를 드려요 · 그 사이에도 꾸미기 · 부스터 선물", "🏘 마을: 느린 폰에서는 저절로 가볍게 그려서 끊김과 꺼짐을 줄였어요", "🧩 먹이사슬 퍼즐: 어려운 스테이지는 떨어뜨릴 물고기를 더 주고, 처음 하는 분께 먹는 법을 알려 줘요"];NEWS['1.1.41']=K.map(function(k){return T(k)}).concat(NEWS['1.1.41']||[])})()}catch(e){}
