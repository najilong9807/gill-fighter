/* ===== 1.1.41 마을 가볍게 (12/6 기록) =====
   ① 작은 아이폰(375x812)에서 마을 화면의 91~100%가 20fps 아래(건물 20여 채인데도, 같은 폰 바다 게임은 60fps) → 4초씩 재서 느린 화면이 60% 넘게 두 번 이어지면
      한 단계 가볍게. 낮춘 단계는 기억해 다음에 들어올 때 바로 씀. 다음 방문이 내내 부드러우면 한 단계 되돌림
   ② 마을에 들어가자마자 앱이 꺼진 기록 9건(6명) → 마을이 화면에 떠 있는 동안만 표시(gfcity.live)를 남기고, 다음에 들어왔을 때 표시가 남아 있으면(지난번 마을에서 꺼짐)
      처음부터 1.5배 해상도 · 구운 그림 메모리를 더 작게
   ③ 아이폰은 구운 그림 메모리 한도를 72MB → 48MB(지난번 꺼짐 · 1.5배 이하면 36MB)로. 아이패드는 그대로
   ④ 마을 끊김 기록(clag)에 해상도 단계 dq · 지난번 꺼짐 cr · 구운 그림 메모리 mm(MB) 더함
   ===== 1.1.42 선명도 (늑구 '선명도작업 추가해 42에') =====
   ⑤ 1.1.41 은 느리면 곧장 해상도를 2 → 1.5 → 1배로 낮춰 마을 전체(건물 · 글자)가 뿌옇게 됨 → 해상도 낮추기 전에 먼저 '주민 절반만 그리기' 단계를 둠
      단계 dq: 0 그대로 · 1 주민 절반(해상도 그대로) · 2 해상도 1.5배 · 3 해상도 1배 (1.1.41 의 dq 0~2 = 지금 0 · 2 · 3)
      주민은 사람마다 정해진 값으로 고르므로 화면마다 깜빡이지 않음. 막 도착하는 주민(f.st) · 차 · 거북 배달은 그대로 그림
   ⑥ 해상도를 낮춘 그림을 화면 크기로 늘릴 때 브라우저가 부드럽게 번지게 늘려서 흐렸음 → 화면 픽셀이 낮춘 그림의 딱 2배 · 3배일 때(3배 아이폰의 1.5배 · 1배,
      2배 기기의 1배)는 번지지 않게 그대로 키움(image-rendering: pixelated) — 픽셀 하나가 화면 픽셀 2×2 에 정확히 맞아 글자 · 윤곽이 또렷함
   기억 열쇠: 1.1.41 gfcity.q(0~2) → 1.1.42 gfcity.q2(0~3). q2 가 없으면 q 를 옮겨 옴(1 → 2, 2 → 3) */
(function(){
var LOCK=false,LS='gfcity.q2',LS1='gfcity.q',LIVE='gfcity.live',BIG=Math.min(screen.width||0,screen.height||0)>=700,DQ=0,CR=0,BASE=Math.min(2,devicePixelRatio||1),SCR=devicePixelRatio||1,THIN=false;
try{var q2=localStorage.getItem(LS);if(q2==null){var q1=parseInt(localStorage.getItem(LS1)||'0',10)||0;DQ=q1>0?Math.min(3,q1+1):0}else DQ=Math.min(3,Math.max(0,parseInt(q2,10)||0))}catch(e){}
try{var lv=+localStorage.getItem(LIVE)||0;if(lv&&Date.now()-lv<3*864e5){CR=1;if(!BIG)DQ=Math.max(DQ,2)}}catch(e){}
/* 1.1.43 앱을 내렸다 돌아온 직후 들어온 마을(rs=1): 그림 다시 만들기와 겹치지 않게 처음 10초는 화질 2단계로 · 저장은 안 함 */
var RS0=-1;try{if(/[?&]rs=1/.test(location.search)&&!BIG&&DQ<2){RS0=DQ;DQ=2}}catch(e){}
function live(on){try{if(on)localStorage.setItem(LIVE,String(Date.now()));else localStorage.removeItem(LIVE)}catch(e){}}
function mem(){if(BIG){VX_MEMMAX=72e6;VX_MEMKEEP=48e6}else if(DQ>=2||CR){VX_MEMMAX=36e6;VX_MEMKEEP=24e6}else{VX_MEMMAX=48e6;VX_MEMKEEP=32e6}}
/* ⑥ 화면 픽셀 / 그림 픽셀이 2 이상 정수면 번지지 않게 키움 */
function crisp(){try{var r=SCR/DPR,on=DPR<BASE&&r>=1.99&&Math.abs(r-Math.round(r))<.02;cv.style.imageRendering=on?'pixelated':'';if(on&&cv.style.imageRendering!=='pixelated')cv.style.imageRendering='crisp-edges'}catch(e){}}
/* 해상도를 바꿀 때 구운 그림을 통째로 지우면 새로 굽는 동안 건물이 잠깐 비어 보임(12/6 시험) → 지우지 않고 그대로 둠: 새 확대 단계 그림이 없으면 가까운 단계 그림을 늘려 쓰고(vxNearZ),
   메모리는 낮아진 한도(mem)에 걸리면 오래 안 쓴 것부터 vxTrim 이 지움 */
function apply(){THIN=DQ>=1;window.CITY_LOFX=DQ>=3;var d=[BASE,BASE,Math.min(BASE,1.5),1][DQ];mem();if(d!==DPR){DPR=d;try{resize()}catch(e){}try{if(VXMEM>VX_MEMMAX)vxTrim()}catch(e){}}crisp()}
/* ⑤ 주민 절반: 사람마다 한 번 정한 값(f._h)으로 고름 */
setTimeout(function(){if(typeof drawWalker!=='function')return;var dw0=drawWalker;drawWalker=function(f,t){if(THIN&&f&&!f.st){if(f._h==null)f._h=Math.random();if(f._h<.5)return}return dw0.apply(this,arguments)}},0);
apply();live(true);if(RS0>=0)setTimeout(function(){if(DQ===2&&!LOCK){DQ=RS0;apply()}},10000);
document.addEventListener('visibilitychange',function(){live(!document.hidden)});addEventListener('pagehide',function(){live(false)});
/* ux.js(GF_CITY_SAVE 정의)는 이 파일보다 뒤에 읽히므로 다 읽힌 뒤에 감쌈 */setTimeout(function(){var sv0=window.GF_CITY_SAVE;window.GF_CITY_SAVE=function(){live(false);try{return sv0&&sv0.apply(this,arguments)}finally{fin()}}},0);
/* 4초 창: 느린 화면(50ms 넘음) 비율 */
var W={n:0,s:0,t0:0,last:0},bad=0,hold=performance.now()+8000,good=0,wins=0; /* 들어온 뒤 8초(모형 만들기 · 굽기)는 재지 않음 */
function fin(){try{if(wins>=4&&good===wins&&DQ>0&&!CR)localStorage.setItem(LS,String(DQ-1))}catch(e){}}
(function f(ts){try{var d=W.last?ts-W.last:0;W.last=ts;if(document.hidden||d<=0||d>=1500){W.n=W.s=0;W.t0=0}else{if(!W.t0)W.t0=ts;W.n++;if(d>50)W.s++;
  if(ts-W.t0>=4000&&W.n>=20){var r=W.s/W.n;W.n=W.s=0;W.t0=0;if(ts<hold){}else{wins++;if(r<.05)good++;if(r>.6){if(++bad>=2&&DQ<3&&!BIG&&!LOCK){DQ++;bad=0;hold=ts+6000;apply();try{localStorage.setItem(LS,String(DQ))}catch(e){}}}else bad=0}}}}catch(e){}requestAnimationFrame(f)})(0);
window.__cq=function(){return {dq:DQ,cr:CR,mm:Math.round((typeof VXMEM==='number'?VXMEM:0)/1e6)}};
window.__cityQ=function(v,lock){if(lock!=null)LOCK=!!lock;if(v!=null){DQ=Math.max(0,Math.min(3,v|0));apply()}return {dq:DQ,cr:CR,dpr:DPR,max:VX_MEMMAX,thin:THIN,ir:cv.style.imageRendering}};
})();
/* 12/6 메뉴 재점검: 주문 배달 창의 주문자 이름이 긴 낱말(Blacksmith · Zimmermann 등)이면 한 낱말이 칸보다 넓어 '…'로 잘리던 것 →
   낱말이 안 쪼개지고 두 줄 안에 들어갈 때까지 글자를 조금씩 줄임(최소 8.5px) */
(function(){function fitWho(){try{document.querySelectorAll('#panel .ord .who').forEach(function(e){if(!e.clientWidth)return;e.style.fontSize='';e.style.overflowWrap='normal';e.style.wordBreak='keep-all';
  var fs=parseFloat(getComputedStyle(e).fontSize)||11,n=0;while(n<8&&fs>8.5&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>fs*1.2*2+3)){fs-=.5;n++;e.style.fontSize=fs+'px'}
  if(e.scrollWidth>e.clientWidth+1)e.style.overflowWrap='anywhere'})}catch(x){}}
  setTimeout(function(){if(typeof orderPanel!=='function')return;var op=orderPanel;orderPanel=function(){var r=op.apply(this,arguments);fitWho();return r}},0)})();
/* 12/6 메뉴 재점검: 짓기 › 도로 · 철거 단추 설명의 '10🫧' 처럼 숫자와 재료 그림 사이에서 줄이 바뀌던 것(태국어 · 힌디어 · 아랍어 등) → 둘 사이에 줄바꿈 막는 글자(U+2060) */
(function(){var RX=/(\d)\s?([\u{1F300}-\u{1FAFF}☀-➿])/gu;function glue(){try{var t=$('tray');if(!t)return;t.querySelectorAll('.tools1 i, .tools1 b').forEach(function(e){var w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var v=n.nodeValue.replace(RX,'$1⁠$2');if(v!==n.nodeValue)n.nodeValue=v}})}catch(x){}}
  setTimeout(function(){if(typeof showCat!=='function')return;var sc0=showCat;showCat=function(){var r=sc0.apply(this,arguments);glue();setTimeout(glue,60);return r}},0)})();
