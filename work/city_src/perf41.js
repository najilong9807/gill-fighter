/* ===== 1.1.41 마을 가볍게 (12/6 기록) =====
   ① 작은 아이폰(375x812)에서 마을 화면의 91~100%가 20fps 아래(건물 20여 채인데도, 같은 폰 바다 게임은 60fps) → 4초씩 재서 느린 화면이 60% 넘게 두 번 이어지면
      그림 해상도를 한 단계 낮춤(2 → 1.5 → 1배). 낮춘 단계는 기억해 다음에 들어올 때 바로 씀(gfcity.q). 다음 방문이 내내 부드러우면 한 단계 되돌림
   ② 마을에 들어가자마자 앱이 꺼진 기록 9건(6명) → 마을이 화면에 떠 있는 동안만 표시(gfcity.live)를 남기고, 다음에 들어왔을 때 표시가 남아 있으면(지난번 마을에서 꺼짐)
      처음부터 1.5배 해상도 · 구운 그림 메모리를 더 작게
   ③ 아이폰은 구운 그림 메모리 한도를 72MB → 48MB(지난번 꺼짐 · 낮춘 단계면 36MB)로. 아이패드는 그대로
   ④ 마을 끊김 기록(clag)에 해상도 단계 dq · 지난번 꺼짐 cr · 구운 그림 메모리 mm(MB) 더함 */
(function(){
var LOCK=false,LS='gfcity.q',LIVE='gfcity.live',BIG=Math.min(screen.width||0,screen.height||0)>=700,DQ=0,CR=0,BASE=Math.min(2,devicePixelRatio||1);
try{DQ=Math.min(2,Math.max(0,parseInt(localStorage.getItem(LS)||'0',10)||0))}catch(e){}
try{var lv=+localStorage.getItem(LIVE)||0;if(lv&&Date.now()-lv<3*864e5){CR=1;if(!BIG)DQ=Math.max(DQ,1)}}catch(e){}
function live(on){try{if(on)localStorage.setItem(LIVE,String(Date.now()));else localStorage.removeItem(LIVE)}catch(e){}}
function mem(){if(BIG){VX_MEMMAX=72e6;VX_MEMKEEP=48e6}else if(DQ||CR){VX_MEMMAX=36e6;VX_MEMKEEP=24e6}else{VX_MEMMAX=48e6;VX_MEMKEEP=32e6}}
/* 해상도를 바꿀 때 구운 그림을 통째로 지우면 새로 굽는 동안 건물이 잠깐 비어 보임(12/6 시험) → 지우지 않고 그대로 둠: 새 확대 단계 그림이 없으면 가까운 단계 그림을 늘려 쓰고(vxNearZ),
   메모리는 낮아진 한도(mem)에 걸리면 오래 안 쓴 것부터 vxTrim 이 지움 */
function apply(){var d=[BASE,Math.min(BASE,1.5),1][DQ];mem();if(d!==DPR){DPR=d;try{resize()}catch(e){}try{if(VXMEM>VX_MEMMAX)vxTrim()}catch(e){}}}
apply();live(true);
document.addEventListener('visibilitychange',function(){live(!document.hidden)});addEventListener('pagehide',function(){live(false)});
/* ux.js(GF_CITY_SAVE 정의)는 이 파일보다 뒤에 읽히므로 다 읽힌 뒤에 감쌈 */setTimeout(function(){var sv0=window.GF_CITY_SAVE;window.GF_CITY_SAVE=function(){live(false);try{return sv0&&sv0.apply(this,arguments)}finally{fin()}}},0);
/* 4초 창: 느린 화면(50ms 넘음) 비율 */
var W={n:0,s:0,t0:0,last:0},bad=0,hold=performance.now()+8000,good=0,wins=0; /* 들어온 뒤 8초(모형 만들기 · 굽기)는 재지 않음 */
function fin(){try{if(wins>=4&&good===wins&&DQ>0&&!CR)localStorage.setItem(LS,String(DQ-1))}catch(e){}}
(function f(ts){try{var d=W.last?ts-W.last:0;W.last=ts;if(document.hidden||d<=0||d>=1500){W.n=W.s=0;W.t0=0}else{if(!W.t0)W.t0=ts;W.n++;if(d>50)W.s++;
  if(ts-W.t0>=4000&&W.n>=20){var r=W.s/W.n;W.n=W.s=0;W.t0=0;if(ts<hold){}else{wins++;if(r<.05)good++;if(r>.6){if(++bad>=2&&DQ<2&&!BIG&&!LOCK){DQ++;bad=0;hold=ts+6000;apply();try{localStorage.setItem(LS,String(DQ))}catch(e){}}}else bad=0}}}}catch(e){}requestAnimationFrame(f)})(0);
window.__cq=function(){return {dq:DQ,cr:CR,mm:Math.round((typeof VXMEM==='number'?VXMEM:0)/1e6)}};
window.__cityQ=function(v,lock){if(lock!=null)LOCK=!!lock;if(v!=null){DQ=Math.max(0,Math.min(2,v|0));apply()}return {dq:DQ,cr:CR,dpr:DPR,max:VX_MEMMAX}};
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
