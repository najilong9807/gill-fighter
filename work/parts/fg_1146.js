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
/* 1.1.46 사용 기록 보강(하루 요약 ms 에 횟수만 · 누구인지 없음)
   ① 마을 '구경 손님': 마을이 GF_CITY_EV('guest' · 'gtip')로 알려도 CEV 목록에 없어 버려지던 것 → cityGuest · cityTip
   ② 친구 수족관: 지금까지 '공개'만 세서 아무도 안 여는지 · 열어도 볼 게 없는지 몰랐음 → tkList(목록 열기) · tkFind(닉네임 찾기) · tkVisit(놀러 가기) · tkHeart(하트) */
(function(){function hook(){var o=window.GF_CITY_EV;if(!o)return false;if(o.__g46)return true;var w=function(k,n){if(k==='guest'||k==='gtip'){try{msEv(k==='guest'?'cityGuest':'cityTip',n||1)}catch(e){}return}return o.apply(this,arguments)};w.__g46=1;window.GF_CITY_EV=w;return true}if(!hook())setTimeout(hook,0)})();
var lbReq46=lbReq;lbReq=function(path){try{var K={'rpc/gf_tank_list':'tkList','rpc/gf_tank_find':'tkFind','rpc/gf_tank_get':'tkVisit','rpc/gf_tank_heart':'tkHeart'}[path];if(K)msEv(K)}catch(e){}return lbReq46.apply(this,arguments)};
/* 1.1.46 결제 기록(하루 요약 ms 에 횟수만 · 누구인지 · 금액 없음) — 12/19 구조 검토: 상품은 있는데 상점 · 결제 기록이 하나도 없어 전환율을 알 수 없었음
   shopOpen(상점 탭) · iapLoad/iapNone(가게 상품 정보를 받아 왔는지, 실행마다 한 번) · iapTry_<상품>(결제 창 열기) · iapOk_<상품>(지급) · iapNo_<상품>(취소 · 실패 · 대기, 30초 안에 지급 없음) · iapRestore_<상품>(앱 켤 때 마무리 안 된 거래 지급) */
var showTab46=showTab;showTab=function(p){try{if(p==='sea'&&page!=='sea')msEv('shopOpen')}catch(e){}return showTab46.apply(this,arguments)};
var IAP46=null;function iapK(id){return String(id||'').split('.').pop().replace(/[^a-z0-9]/gi,'').slice(0,16)||'x'}
var iapBuy46=iapBuy;iapBuy=function(pk){try{if(pk&&pk.id&&iapNative()&&!IAP.busy){IAP46={k:iapK(pk.id),id:pk.id,t:Date.now(),ok:0};msEv('iapTry_'+IAP46.k)}}catch(e){}return iapBuy46.apply(this,arguments)};
var iapGrant46=iapGrant;iapGrant=function(tx){try{if(tx&&tx.transactionId&&!(save.iapDone&&save.iapDone[String(tx.transactionId)])){var k=iapK(tx.productIdentifier);if(IAP46&&!IAP46.ok&&IAP46.id===tx.productIdentifier){IAP46.ok=1;msEv('iapOk_'+k)}else msEv('iapRestore_'+k)}}catch(e){}return iapGrant46.apply(this,arguments)};
setInterval(function(){try{var o=IAP46;if(o&&!o.ok&&!o.chk&&!IAP.busy&&Date.now()-o.t>1500){o.chk=1;setTimeout(function(){if(!o.ok)msEv('iapNo_'+o.k);if(IAP46===o)IAP46=null},30000)}}catch(e){}},1000);
setTimeout(function(){try{if(iapNative()){var n=Object.keys(IAP.prod||{}).length;msEv(n?'iapLoad':'iapNone')}}catch(e){}},25000);
/* 1.1.46 심해 탐험 1~3층 초보 보호 (12/19 늑구 '싱글 첫 5분 고도화' — 60일 기록: 새 사람 55명이 1층을 162번 해서 23번만 깸(14%), 46%가 20초 안에 먹힘, 1층을 끝내 못 깬 사람 34명)
   1.1.41 부터 새 사람은 '싱글'을 누르면 탐험 1층으로 가는데, 싱글 첫 3판에 있는 15초 무적 · 손가락 안내가 탐험에는 없었음
   → 아직 별을 못 딴 1~3층 · 15판까지: 처음 10초 무적(싱글과 같은 방식) + 나보다 큰 물고기 일부(45%)를 먹이 크기로(큰 물고기 약 21% → 약 12%). 별 조건(부활 · 부스터 없이)은 그대로
   기록: 이 보호가 켜진 판은 하루 요약에 campNb · 이긴 판 campNbWin */
function campNb(){try{return state==='play'&&mode==='single'&&!!P&&!!P.camp&&(P.camp.n|0)>=1&&(P.camp.n|0)<=3&&!P.surv&&!(campStarsOf(P.camp.n)>0)&&(save.runs|0)<=15}catch(e){return false}}
var invuln46=invuln;invuln=function(){return invuln46()||(campNb()&&(P.time||0)<10)};
var spawnFish46=spawnFish;spawnFish=function(initial,prey){var n0=fish.length,r=spawnFish46.apply(this,arguments);try{if(campNb()&&fish.length>n0){var f=fish[fish.length-1];if(f&&!f.peerEnt&&f.s>=P.s*1.1&&Math.random()<.45){f.s=Math.max(5,P.s*rnd(.45,.85));f.gk=1}}}catch(e){}return r};
var startRun46=startRun;startRun=function(){var r=startRun46.apply(this,arguments);try{P.cnb=campNb()?1:0;if(P.cnb)msEv('campNb')}catch(e){}return r};
var endRun46=endRun;endRun=function(win){try{if(P&&P.cnb&&win&&state==='play')msEv('campNbWin')}catch(e){}return endRun46.apply(this,arguments)};
