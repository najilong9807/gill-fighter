/* ===== 1.1.38 화면 손보기 (늑구 12/2 사진) =====
   ① '알림 내역' 같은 창을 열면 아래 탭 막대(플레이 · 수족관 · 마을 · 도감 · 상점)가 창 아래 '모두 지우기 · 닫기'를 덮던 것
      → 페이지가 아닌 창(.overlay 중 .page 아닌 것)이 열려 있으면 세로 화면에서도 탭 막대를 숨김(가로 화면은 1.1.27 부터 이미 그럼)
   ② 싱글 모드 고르기의 '먹이사슬 퍼즐' 칸 아이콘만 선 그림이라 다른 칸(트로피 · 닻 · 물고기)과 달라 보이던 것 → 같은 그림 아이콘 ic_eat */
(function(){try{
  var st=document.createElement('style');st.textContent='body.ovModal #tabs{visibility:hidden!important;pointer-events:none!important}';document.head.appendChild(st);
  function upd(){try{var on=[].some.call(document.querySelectorAll('.overlay:not(.page)'),function(x){return !x.hidden&&getComputedStyle(x).display!=='none'});document.body.classList.toggle('ovModal',on)}catch(e){}}
  var mo=new MutationObserver(function(){clearTimeout(upd.t);upd.t=setTimeout(upd,0)});
  setTimeout(function(){mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});upd()},0);
  function puzIco(){try{var b=document.getElementById('mpPuz'),i=b&&b.querySelector('.mc-ico');if(i&&!i.classList.contains('has3d')&&typeof icImg==='function'){i.textContent='';i.appendChild(icImg('eat'));i.classList.add('has3d')}}catch(e){}}
  var mp=null,t0=setInterval(function(){mp=document.getElementById('modePick');if(!mp)return;clearInterval(t0);puzIco();new MutationObserver(function(){setTimeout(puzIco,0)}).observe(mp,{attributes:true,attributeFilter:['hidden'],childList:true,subtree:true})},500);
  window.__ui1138={upd:upd,puzIco:puzIco};
}catch(e){}})();
/* 12/2 UI 점검(33개 언어 × 360 · 375 · 430 · 768px 폭, 글자 겹침 · 잘림 자동 검사) — 글자가 칸보다 길어 잘리거나 옆 것과 겹치던 곳:
   모드 고르기 카드 제목(영어만 줄이던 것 → 모든 언어) · 부스터 창 아래 단추 · 심해 생존 도구 단추 · 생존 장비 단추 · 랭킹 탭 · 상점 칸 단추.
   들어갈 때까지 글자만 줄이고(최소 9px, 카드 제목 15px), 그래도 넘치면 두 줄로. 상점 칸 줄은 글자를 줄이는 대신 옆으로 밀어 보게 */
(function(){try{
  var SEL='#modePick .mcard b,#boostSheet .row .btn,.svch-tools .svtr-btn,.sveq-bb button,.lbseg button';
  function over(c){return c.scrollWidth>c.clientWidth+1||c.scrollHeight>c.clientHeight+2&&getComputedStyle(c).overflowY!=='visible'}
  function fit(el){if(!el.offsetParent)return;var tg=el.querySelector('span:not(.ic3d)')||el;if(!el.offsetParent)return;var big=el.matches('#modePick .mcard b'),min=big?15:10;
    function wide(){return el.scrollWidth>el.clientWidth+1||tg!==el&&tg.scrollWidth>tg.clientWidth+1}
    tg.style.fontSize='';tg.style.whiteSpace='';tg.style.lineHeight='';tg.style.overflowWrap='';var f0=parseFloat(getComputedStyle(tg).fontSize)||14,f=f0,n=0;
    /* ① 한 줄 그대로 글자만 줄이기 */while(wide()&&f>min&&n<30){f-=.5;tg.style.fontSize=f+'px';n++}if(!wide())return;
    /* ② 그래도 넘치면 두 줄까지 허용하고 다시 줄이기(낱말은 안 쪼갬) */tg.style.whiteSpace='normal';tg.style.lineHeight='1.08';f=Math.min(f0,big?22:13);tg.style.fontSize=f+'px';n=0;
    var lines=function(k){return tg.getBoundingClientRect().height<=f*1.08*k+2};while((wide()||!lines(2))&&f>(big?14:9)&&n<30){f-=.5;tg.style.fontSize=f+'px';n++}
    /* 두 줄로 안 되면 낱말이 칸에 들어갈 때까지만 더 줄임(최소 7.5px, 세 줄까지) — 낱말 가운데를 끊지 않게 */while((wide()||!lines(3))&&f>7.5&&n<40){f-=.5;tg.style.fontSize=f+'px';n++}
    if(wide())tg.style.overflowWrap='anywhere'}
  function nav(){[].forEach.call(document.querySelectorAll('.seanav'),function(n){if(!n.offsetParent)return;var bad=[].some.call(n.querySelectorAll('button'),function(b){return b.scrollWidth>b.clientWidth+1});
    if(bad&&!n.classList.contains('nvsc')){n.classList.add('nvsc');var on=n.querySelector('button.on');if(on)try{on.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}})}
  var st=document.createElement('style');st.textContent='.seanav.nvsc{justify-content:flex-start!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.seanav.nvsc::-webkit-scrollbar{display:none}.seanav.nvsc button{flex:0 0 auto!important;min-width:auto!important}';document.head.appendChild(st);
  var tm=0,tm2=0;/* 수족관: 제목이 두 줄(긴 언어)이 되면 날씨 · 시간 칩이 내려와 '유리 닦기' 단추에 가려지던 것 → 단추를 칩 아래로 */
  function tank(){try{var c=document.getElementById('tkCleanBtn'),t=document.getElementById('aqTime');if(!c||!t||!c.offsetParent||!t.offsetParent)return;c.style.marginTop='';var cr=c.getBoundingClientRect(),tr=t.getBoundingClientRect();if(tr.bottom+4>cr.top&&tr.top<cr.bottom&&tr.right>cr.left&&tr.left<cr.right)c.style.marginTop=Math.ceil(tr.bottom+6-cr.top)+'px'}catch(e){}}
  /* 모드 카드: '새 모드' 딱지가 제목 위에 얹히면(넓은 화면) 제목 오른쪽을 비우고, 네 제목 글자 크기를 가장 작은 것에 맞춰 들쭉날쭉하지 않게 */
  function mp(){try{var bs=[].slice.call(document.querySelectorAll('#modePick .mcard b'));if(!bs.length||!bs[0].offsetParent)return;
    bs.forEach(function(b){b.style.paddingRight='';var bt=b.closest('.mcard').querySelector('.mcbeta');if(!bt||!bt.offsetParent)return;var r=b.getBoundingClientRect(),q=bt.getBoundingClientRect();if(q.bottom>r.top+2&&q.top<r.bottom-2&&q.left<r.right&&q.right>r.left&&q.left>r.left+r.width*.4)b.style.paddingRight=Math.ceil(r.right-q.left+4)+'px'});
    bs.forEach(function(b){b.__fk=null;fit(b)});var m=Math.max(15,Math.min.apply(null,bs.map(function(b){return parseFloat(getComputedStyle(b).fontSize)||22})));bs.forEach(function(b){if((parseFloat(b.style.fontSize)||99)>m)b.style.fontSize=m+'px'})}catch(e){}}
  function pass(){try{[].forEach.call(document.querySelectorAll(SEL),fit);nav();tank();mp()}catch(e){}}function run(){clearTimeout(tm);clearTimeout(tm2);tm=setTimeout(pass,60);tm2=setTimeout(pass,500)}/* 창이 열린 뒤 아이콘을 다시 그리며 글자 칸을 새로 만드는 곳이 있어 한 번 더 */
  /* 'hidden' 이 바뀔 때(창 열고 닫기)와 칸 단추를 누를 때만 — 게임 중 class 바뀜엔 안 붙음(렉 없게)  */new MutationObserver(run).observe(document.body,{attributes:true,attributeFilter:['hidden'],subtree:true});addEventListener('resize',run);document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('.seanav,.lbseg,.svch-tabs,#tabs'))run()},true);
  /* 창을 연 뒤 아이콘 · 글자를 다시 그리는 칸(심해 생존 도구 등)은 안쪽이 바뀔 때도 다시 맞춤 */
  st.textContent+='.svch-tools .svtr-btn span{word-break:keep-all;overflow-wrap:normal}';
  var co=setInterval(function(){var ok=0;['.svch-tools','#modePick .mpick','#boostSheet .row','.sveq-bb'].forEach(function(q){var e=document.querySelector(q);if(e&&!e.__fo){e.__fo=1;new MutationObserver(run).observe(e,{childList:true,subtree:true,characterData:true})}if(e)ok++});if(ok>=4)clearInterval(co)},1500);
  window.__uiFit=function(){[].forEach.call(document.querySelectorAll(SEL),fit);nav()};
}catch(e){}})();
/* 1.1.38 소식 줄(설정 › 업데이트 소식 · 스토어 새 소식과 같은 내용, 번역 tr_1138 → tr_crown.js) */
try{(function(){var K=["🧥 꾸미기 새 칸 「망토」: 망토 5종 + 주간 1위 10회 전설 망토 · 지금은 흰동가리 · 베타가 입어요", "🧩 먹이사슬 퍼즐: 스테이지 고르기(깬 단계 다시 하며 별 모으기) · 별 기준 표시 · 더 커진 어항 · 손맛 진동", "🏘 마을: 꽃게가 수레를 끌고, 택배 거북이 짐을 싣고 배달해요", "🌍 여러 언어에서 글자가 잘리거나 겹치던 화면을 다듬었어요"];NEWS['1.1.38']=K.map(function(k){return T(k)}).concat(NEWS['1.1.38']||[])})()}catch(e){}
