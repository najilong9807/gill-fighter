/* ===== 1.1.41 가로 화면 전체 점검(12/4 늑구 '가로모드 전체점검') =====
   ① 기술 단추(#skill): 낱말 가운데에서 꺾지 않게(글자 줄이기는 기술 단추 맞춤이 important 로 함)
   ② 화면을 돌릴 때도 글자 맞춤(fitAll)을 다시 함
   (모드 카드 제목 · 생존 창 단추 1px 잘림은 ui_1138.js 맞춤에서, 마을 짓기 분류 빨간 숫자 겹침은 city_src/shell.html 가로 규칙에서 고침) */
(function(){try{
  var st=document.createElement('style');st.textContent='#skill{word-break:keep-all;overflow-wrap:normal;-webkit-hyphens:none;hyphens:none}';document.head.appendChild(st);
  var rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){try{fitAll()}catch(e){}},250)});
}catch(e){}})();
