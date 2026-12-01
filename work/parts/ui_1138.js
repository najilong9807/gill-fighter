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
