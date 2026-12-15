/* ===== 1.1.44 화면 다듬기 (12/13 늑구 '조잡해보이는 부분 수정' → '계속 진행')
   ① 상점 카드 이름이 단어 중간에서 줄바꿈('진주조 / 개 저금통', '광고 없 / 이 보상') → 한국어는 단어 단위로 줄바꿈
   ② 수족관 첫 안내('소품 · 산호를 꾹 누르면…')가 다른 탭(도감 등)으로 가도 남아 목록을 가리던 것 → 수족관을 떠나면 그 안내만 바로 닫음 ===== */
(function(){
try{var st=document.createElement('style');st.textContent='body[data-lang=ko] .good>b,body[data-lang=ko] .good>span{word-break:keep-all!important}';document.head.appendChild(st)}catch(e){}
var TIPS=['소품 · 산호를 꾹 누르면 옮기고 회수할 수 있어요'];
function tipTexts(){var o=[];TIPS.forEach(function(k){try{o.push(T(k))}catch(e){}o.push(k)});return o}
var stO=showTab;showTab=function(p){var r=stO.apply(this,arguments);
  try{if(p!=='tank'){var bn=$('banner');if(bn&&!bn.hidden){var tx=bn.textContent||'';if(tipTexts().some(function(t){return t&&tx.indexOf(t)>=0}))bn.hidden=true}}}catch(e){}
  return r};
})();
