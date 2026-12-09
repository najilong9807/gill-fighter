/* ===== 1.1.43 신규 붙잡기 · 선명도 — 12/9 늑구 '1 · 2번 하고 4번(그래픽)은 선명도 같은 걸로 더 디벨롭'
   [근거 30일, 신규 163명] 첫날 모드 1개만 한 101명: 2판 · 2분 · 재방문 6% / 2개 이상 41명: 재방문 61%(대전 69% · 생존 73%)
                         싱글 판 번호별 중간 생존: 1~3판 40~55초 → 4판 21초 → 5 · 6판 12~13초(20초 안에 먹힘 45~83%) = 처음 3판 보호가 끝나는 절벽
   ① 결과 화면 '이번엔 ○○ 어때요?': 싱글(기록 도전)에서 먹혀 끝났을 때, 처음 8판 동안 아직 안 해 본 모드 하나(대전 → 심해 생존 → 심해 탐험)를 큰 단추로.
      한 모드는 3번까지만 권함. crumb tryM:<모드> · tryGo:<모드>
   ② 처음 판들 절벽 없애기: 시작 보호막(먹히지 않음, 기존 거품 표시) 4판 10초 · 5판 8초 · 6판 7초 · 7판 6초 · 8판 5초 · 9 · 10판 4초 (원래 4판부터 4초 · 7판부터 2.5초)
      + (본문) 큰 물고기 +3%는 11판부터 · 무료 이어하기 처음 5판 · 4번까지 · 대전은 1판 뒤 열림
   ③ 선명도: (본문) 처음 3판을 1.5배로 흐리게 시작하던 것 끔 / 홈 · 수족관 · 메뉴 화면은 3배 화면 폰에서 3배로 또렷하게(판 중엔 그대로 2배,
      느리면 판 중 자동 1.5배 그대로). 홈에서 한 장면이 평균 22ms 넘게 2초 이어지면 그 실행 동안 2배로 되돌림 ===== */
(function(){
/* ---------- ① 다른 모드 권하기 ---------- */
var M={multi:{ico:'⚔️',name:'대전',sub:'다른 물고기들과 누가 제일 커지나 겨뤄요'},surv:{ico:'🛡️',name:'심해 생존',sub:'저절로 공격하며 몰려오는 적을 버텨요'},camp:{ico:'⚓',name:'심해 탐험',sub:'층마다 미션을 깨며 깊이 내려가요'}};
function tried(k){try{if(k==='multi')return ((save.mp&&save.mp.games)|0)>0;if(k==='surv'){var S=save.sv;return !!(S&&((S.plays|0)>0||(S.best|0)>0))}if(k==='camp')return campTotal()>0}catch(e){}return true}
function pick(){var c=save.tryM||(save.tryM={});var ks=['multi','surv','camp'];for(var i=0;i<ks.length;i++){var k=ks[i];if(tried(k)||(c[k]|0)>=3)continue;if(k!=='camp'&&typeof GF_MODE_LOCKED==='function'&&GF_MODE_LOCKED())continue;return k}return null}
var box=null;
function hide(){if(box){box.remove();box=null}}
function show(k){hide();var o=$('over');if(!o)return;var pn=o.querySelector('.panel'),row=pn&&(pn.querySelector('.orow')||pn.querySelector('.row'));if(!row)return;var d=M[k];
  box=document.createElement('div');box.className='tryM';box.innerHTML='<i></i><span><b></b><small></small></span><button type="button" class="btn"></button>';
  box.querySelector('i').textContent=d.ico;box.querySelector('b').textContent=T('이번엔 {m} 어때요?').replace('{m}',T(d.name));box.querySelector('small').textContent=T(d.sub);
  var bt=box.querySelector('button');bt.textContent=T('{m} 해 보기').replace('{m}',T(d.name));
  bt.addEventListener('click',function(){try{crumb('tryGo:'+k)}catch(e){}hide();go(k)});pn.insertBefore(box,row);
  try{crumb('tryM:'+k)}catch(e){}var c=save.tryM||(save.tryM={});c[k]=(c[k]|0)+1;try{persist()}catch(e){}}
function go(k){try{toHome()}catch(e){}setTimeout(function(){try{
  if(k==='multi'){var b=$('mpBtn');if(b)b.click()}
  else if(k==='camp'){campOpen(1)}
  else{modePickOpen();setTimeout(function(){var s=$('mpSurv');if(s)s.click()},250)}}catch(e){}},350)}
var erO=endRun;endRun=function(win,quit,by){var st=state,sg=(mode==='single'&&P&&!P.surv&&!P.camp&&!(typeof TUT!=='undefined'&&TUT&&TUT.on));var r=erO.apply(this,arguments);
  try{hide();if(st==='play'&&state==='over'&&sg&&!win&&!quit&&(save.runs|0)<=8){var k=pick();if(k)show(k)}}catch(e){}return r};
var srO=startRun;startRun=function(){hide();var r=srO.apply(this,arguments);
  /* ② 시작 보호막 계단 */
  try{var n=save.runs|0,G={4:10,5:8,6:7,7:6,8:5,9:4,10:4}[n];if(G&&state==='play'&&mode==='single'&&P&&!P.surv&&!P.camp&&!fair()&&!(typeof TUT!=='undefined'&&TUT&&TUT.on))P.grace=Math.max(P.grace||0,G)}catch(e){}
  return r};
try{var th=toHome;toHome=function(){hide();return th.apply(this,arguments)}}catch(e){}
try{var st=document.createElement('style');st.textContent='.tryM{display:flex;align-items:center;gap:10px;margin:10px 0 4px;padding:10px 12px;border-radius:16px;background:linear-gradient(180deg,#FFF6D6,#FFE7A3);border:2px solid #F0B429;color:#16324A;text-align:left}'+
  '.tryM i{font-style:normal;font-size:28px;line-height:1}.tryM span{flex:1;min-width:0;display:flex;flex-direction:column}.tryM b{font:17px Jua,"Black Han Sans",sans-serif;line-height:1.2}.tryM small{font-size:12px;opacity:.8;line-height:1.3;margin-top:2px}'+
  '.tryM{flex-wrap:wrap}.tryM .btn{flex:1 0 100%;margin:8px 0 0;padding:10px 12px;font-size:16px;min-width:0;white-space:nowrap;background:linear-gradient(180deg,#FF8A3D,#E8590C);color:#fff;border-radius:12px}';document.head.appendChild(st)}catch(e){}

/* ---------- ③ 홈 · 메뉴 3배 선명도 ---------- */
var HQ={off:false,on:false,n:0,s:0,last:0};
function homeLike(){return state==='home'||state==='menu'}
function want(){var d=window.devicePixelRatio||1;if(HQ.off||save.lite||(typeof LRES!=='undefined'&&LRES)||d<2.5)return 0;return Math.min(d,3,(typeof DPRC!=='undefined'&&DPRC)||9)}
function apply(){try{var w=homeLike()?want():0;if(w&&Math.abs(dpr-w)>.01){dpr=w;cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);HQ.on=true;HQ.n=0;HQ.s=0}
  else if(!w&&HQ.on&&homeLike()){HQ.on=false;resize()}}catch(e){}}
var rsO=resize;resize=function(){var r=rsO.apply(this,arguments);try{if(homeLike()&&want()){var w=want();dpr=w;cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);HQ.on=true}}catch(e){}return r};
var srQ=startRun;startRun=function(){try{if(HQ.on){HQ.on=false;dpr=Math.min(window.devicePixelRatio||1,save&&save.lite?1.5:2,(typeof DPRC!=='undefined'&&DPRC)||9);cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr)}}catch(e){}return srQ.apply(this,arguments)};
(function tick(ts){try{if(HQ.on&&homeLike()&&!document.hidden){if(HQ.last){var d=ts-HQ.last;if(d>0&&d<200){HQ.n++;HQ.s+=d;if(HQ.n>=120){if(HQ.s/HQ.n>22){HQ.off=true;HQ.on=false;resize();try{crumb('hq3off:'+Math.round(HQ.s/HQ.n))}catch(e){}}HQ.n=0;HQ.s=0}}}}HQ.last=ts}catch(e){}requestAnimationFrame(tick)})(0);
setInterval(apply,700);setTimeout(apply,300);
window.__nu43={pick:pick,show:show,hq:HQ,want:want};
})();
/* ===== 1.1.43 선명도 2: 내 물고기 고화질 그림 — 본문 물고기 그림은 폭 200px(홈 큰 물고기는 3배 폰에서 720px로 늘려 그려 흐림)
   → svart/hd_<id>.webp(실제 그림을 AI 4배 키운 뒤 2배 크기로 줄임, 빌드 때 svart 로 같이 들어감)를 '지금 고른 물고기' 하나만 불러 바꿔 끼움.
   다른 물고기는 그대로(메모리 그대로). 가벼운 모드 · 그림이 없으면 아무것도 안 함 ===== */
(function(){var HD={},cur=null;
function hdLoad(id){var o=SPRITES[id];if(!o||!o.ok||HD[id]||save.lite)return;HD[id]=1;var t=new Image();
  t.onload=function(){try{if(!(t.width>=o.img.width*1.5))return;var go=function(){if(state==='play'&&id!==sel){HD[id]=0;return}try{if(o._trim)o._trim()}catch(e){}o.img.src=t.src;o.hd=1;try{crumb('hd:'+id)}catch(e){}};
    if(t.decode)t.decode().then(go,go);else go()}catch(e){}};
  t.onerror=function(){HD[id]=2};t.src='svart/hd_'+id+'.webp'}
setInterval(function(){try{if(typeof sel==='string'&&sel!==cur){cur=sel;hdLoad(sel)}}catch(e){}},800);
window.__hd={load:hdLoad,st:HD};
})();
