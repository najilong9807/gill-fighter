/* ===== 1.1.36 화면 겹침 정리(늑구 11/30 폰 화면) =====
   ① 대전/싱글 결과 창이 떠 있으면 뒤의 게임 화면 위쪽 칸(크기 · 순위 · 깊이 막대 · 버프 칩)을 숨김 — 가로 화면에서 결과 창 위로 반쯤 삐져나오던 것
   (가로 결과 창 오른쪽 안내 글 칸은 원래 남은 높이만큼 늘고 넘치면 흐려지며 스크롤 — 그대로 둠) */
(function(){try{var st=document.createElement('style');st.textContent='body.ovOpen #hud{visibility:hidden!important}';document.head.appendChild(st)}catch(e){}})();
