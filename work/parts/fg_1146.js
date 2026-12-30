/* ===== 1.1.46 첫 판 가볍게 + 꺼짐 기록 보강 (12/19 아침 점검)
   배경: 11/7 · 12/2 · 12/3 · 12/6 · 12/18 출시 무렵마다 같은 종류 기기(iPhone 390x844 · 영어 · 새 설치)가 첫 판 6~27초에 꺼짐.
   애플 심사 기기일 가능성이 큼(추측). 원인은 못 찾음 → 확정 수정이 아니라 두 가지만 함.
   ① 맨 처음 판(runs 0~1)의 첫 20초 동안은 고화질 물고기 · 배경 그림 바꿔 끼우기와 3배 해상도 올리기를 미룸(NU1143 의 ON() 이 FGLITE 를 봄).
      20초가 지나거나 첫 판이 끝나면 원래대로. 그림이 조금 덜 선명할 뿐 게임 동작은 같음.
   ② 꺼짐 기록(gf.alive)에 그 순간의 정보를 더 남김: dp 화면 배율 · vw/vh 창 크기 · cvp 그림판 픽셀(MB) · hdn 고화질 물고기 수 · hdb 고화질 배경 수 · fg1 첫 판 가볍게 중이었는지 · ti 마지막 손가락 입력 후 초.
      손가락 입력은 크럼에 남기지 않음(크럼 12칸을 덮지 않게) ===== */
var FG_T0=Date.now();
function FGLITE(){try{var r=save.runs|0;if(r===0)return Date.now()-FG_T0<60000;return r===1&&state==='play'&&(P.time||0)<20}catch(e){return false}}
window.FGLITE=FGLITE;
var FG_TI=0;try{['pointerdown','touchstart'].forEach(function(k){window.addEventListener(k,function(){FG_TI=Date.now()},{passive:true,capture:true})})}catch(e){}
var aliveSnapFG=aliveSnap;aliveSnap=function(h){aliveSnapFG(h);try{var o=JSON.parse(localStorage.getItem(ALK)||'null');if(!o)return;
  o.dp=window.devicePixelRatio||1;o.vw=window.innerWidth|0;o.vh=window.innerHeight|0;
  var n=0,cs=document.getElementsByTagName('canvas');for(var i=0;i<cs.length;i++)n+=cs[i].width*cs[i].height;o.cvp=Math.round(n*4/1e5)/10;
  var hd=window.__hd;if(hd){o.hdn=Object.keys(hd.st||{}).length;o.hdb=Object.keys(hd.bg||{}).length}
  o.fg1=FGLITE()?1:0;o.ti=FG_TI?Math.round((Date.now()-FG_TI)/1000):-1;
  localStorage.setItem(ALK,JSON.stringify(o))}catch(e){}};
