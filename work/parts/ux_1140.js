/* ===== 1.1.40 UI/UX 정리 (12/3 늑구 '전부 다 해')
   ① 멈춤 창: 켜고 끄기 7개는 ⚙ 설정 안으로 · 계속하기 크게 · 그만하기(회색)·저장하고 나가기는 작게 나란히 — 작은 폰에서 잘리던 것
   ② '🏘 마을이 열렸어요!' 말풍선: 창이 열려 있을 땐 숨기고 작게
   ③ 아래 탭 빨간 점: 한 번에 하나만(수족관 → 마을 → 도감 순)
   ④ 홈 물고기 설명 카드: 처음엔 한 줄로 접어 둠(⌄ 로 펼침)
   ⑤ 모드 고르기: 작은 폰에서 카드 4장이 한 화면에 · '새 모드' 꼬리표 뗌
   ⑥ 수족관 '유리 닦기': 가운데 큰 버튼 → 오른쪽 아이콘 줄 🧽
   ⑧ 상점 분류 칩: 글자 14px · 눌리는 높이 40px · 넘치면 옆으로 밀기
   ⑩ 판 결과: 처음 20판 동안 요령 한 줄 */
(function(){
var st=document.createElement('style');st.textContent=
 /* ① */ '#setPause .toggles{display:none!important}#setPause .pzset{margin-top:2px}#pause .row{display:grid!important;grid-template-columns:1fr 1fr;gap:10px}#pause #resumeBtn{grid-column:1/-1}#pause .row:has(#holdBtn[hidden]) #quitBtn{grid-column:1/-1}'
 +'#pause #quitBtn,#pause #holdBtn{font-size:18px!important;min-height:52px;padding-top:8px!important;padding-bottom:8px!important}'
 +'#pause #quitBtn{background:linear-gradient(180deg,#E3EBF1,#A9BBC9)!important;color:#0B2C4A!important;-webkit-text-stroke:0!important;text-shadow:none!important}'
 /* ② */ +'body.ovOpen #cityTip{display:none!important}#cityTip{font-size:12px!important;padding:5px 10px!important;bottom:calc(100% + 4px)!important}'
 /* ③ */ +'.tab-dot.dq{display:none!important}'
 /* ⑤ */ +'#modePick .mcbeta{display:none!important}@media (max-height:760px){#modePick .panel{padding-top:10px!important;padding-bottom:10px!important}#modePick .mcard{min-height:0!important;padding-top:8px!important;padding-bottom:8px!important;margin-bottom:0!important}#modePick .mc-ico{width:58px!important;height:58px!important}#modePick .mc-ico img{width:100%;height:100%}#modePick .mc-sub{font-size:13px!important;line-height:1.2!important}#modePick .mc-foot{margin-top:6px!important;padding-top:5px!important;padding-bottom:5px!important}#modePick .mcards,#modePick .mclist{gap:9px!important}}'
 /* ⑥ */ +'#tkCleanBtn.tkic{flex:0 0 44px!important;position:static!important;transform:none!important;left:auto!important;top:auto!important;width:44px!important;height:44px!important;min-height:0!important;max-width:none!important;padding:0!important;border-radius:50%!important;display:grid!important;place-items:center;font-size:0!important;margin-top:8px;animation:tkcP 1.6s ease-in-out infinite}#tkCleanBtn.tkic[hidden]{display:none!important}#tkCleanBtn.tkic>*{display:none!important}#tkCleanBtn.tkic::before{content:"🧽";font-size:22px;line-height:1}'
 /* ⑧ */ +'.seanav{flex-wrap:nowrap!important;overflow-x:auto!important;justify-content:flex-start!important;scrollbar-width:none;-webkit-overflow-scrolling:touch;gap:6px!important}.seanav::-webkit-scrollbar{display:none}.seanav button{flex:0 0 auto!important;min-height:40px!important}'
 /* ⑩ */ +'#over .otip{margin:6px 0 0;padding:8px 12px;border-radius:12px;background:#EAF6FF;color:#16466E;font-size:14px;line-height:1.35;text-align:left}';
document.head.appendChild(st);

/* ③ 빨간 점 한 번에 하나 */
var DOTS=['tankDot','cityDot','dexDot'];
function dots(){try{var shown=false;DOTS.forEach(function(id){var d=$(id);if(!d)return;if(d.hidden){d.classList.remove('dq');return}if(shown)d.classList.add('dq');else{d.classList.remove('dq');shown=true}})}catch(e){}}
setInterval(function(){dots();try{var ct=$('cityTip');if(ct&&!ct.hidden&&page!=='home')ct.hidden=true}catch(e){}},800);

/* ④ 물고기 카드: 한 번 접어 둠 */
try{if(!save.hcF40){save.hcF40=1;save.hcFold=1;persist();setTimeout(function(){try{hcFoldPaint()}catch(e){}},300)}}catch(e){}

/* ⑥ 유리 닦기 → 아이콘 줄 */
function clean(){try{var b=$('tkCleanBtn'),fr=$('tkFrBtn');if(!b||!fr||!fr.parentElement)return;if(b.parentElement!==fr.parentElement){fr.parentElement.appendChild(b)}b.classList.add('tkic');b.setAttribute('aria-label',T('유리 닦기'));b.title=T('유리 닦기')}catch(e){}}
setInterval(clean,700);

/* ⑧ 상점 칩: 다른 맞춤이 줄여 놓은 글자·여백을 되돌림 */
function sea(){try{document.querySelectorAll('.seanav button').forEach(function(b){b.style.setProperty('font-size','14px','important');b.style.setProperty('padding-left','12px','important');b.style.setProperty('padding-right','12px','important');b.style.overflow='visible'})}catch(e){}}
try{var fa=fitAll;fitAll=function(){var r=fa.apply(this,arguments);sea();return r}}catch(e){}
var stU=showTab;showTab=function(p){var r=stU.apply(this,arguments);if(p==='sea')setTimeout(sea,60);return r};

/* ⑩ 판 결과 요령 */
var TIPS=['💡 나보다 작은 물고기만 먹을 수 있어요. 이름 옆 크기를 비교해 보세요','💡 먹을수록 커지고, 커질수록 더 큰 물고기를 먹을 수 있어요','💡 위험할 땐 왼쪽 아래 특수능력 버튼을 눌러 보세요'];
function tip(){try{var ov=$('over'),old=ov.querySelector('.otip');if(old)old.remove();if(ov.hidden||mode!=='single'||(save.runs|0)>20)return;var m=$('oMsg');if(!m)return;var p=document.createElement('p');p.className='otip';p.textContent=T(TIPS[(save.runs|0)%TIPS.length]);m.parentNode.insertBefore(p,m.nextSibling)}catch(e){}}
try{new MutationObserver(function(){if(!$('over').hidden)tip()}).observe($('over'),{attributes:true,attributeFilter:['hidden']})}catch(e){}
/* 12/3 늑구 '번역 안 된 거는': 화면 읽기용 이름표(aria-label·title·placeholder)에 남은 한국어를 번역 */
function ariaTr(){try{if(LANG==='ko'&&!SUBL)return;document.querySelectorAll('[aria-label],[title],[placeholder]').forEach(function(e){['aria-label','title','placeholder'].forEach(function(a){var v=e.getAttribute(a);if(v&&/[가-힣]/.test(v)){var t=T(v);if(t&&t!==v)e.setAttribute(a,t)}})})}catch(e){}}
setTimeout(ariaTr,1500);setInterval(ariaTr,3000);
})();
