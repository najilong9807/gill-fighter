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
/* ===== 1.1.43 선명도 — 게임 전체(12/9 늑구 '게임 전체에 적용해줘 선명도 작업은 그리고 자연스러운거 잘 챙기고')
   본문 그림이 작음: 물고기 105종 폭 ~200px · 바다 배경 9장 384×576 → 3배 폰(1170px)에서 크게 늘어나 흐림.
   svart/hd_<물고기>.webp(2배) · svart/hdbg_<배경>.webp(2배) = 원본을 AI(Real-ESRGAN)로 4배 → 2배로 줄이고 원본(살짝 샤픈)과 6:4로 섞음(결 · 색 유지)
   [자연스럽게] ① 크게 그려지는 것만 바꿈: 화면에서 원본 픽셀보다 1.1배 넘게 늘어날 때만(작게 보이는 물고기는 원본 그대로 — 차이도 없고 메모리만 씀)
   ② 미리 내려받아 그림을 다 풀어 둔 뒤 한 장면 사이에 바꿔 끼움(깜빡임 없음), 크기 · 위치 · 빛 테두리 두께(2배 그림엔 테두리 여백도 2배) 그대로
   ③ 메모리 상한: 고화질 물고기 동시에 12종(작은 폰 8종) · 배경 3장. 넘으면 오래 안 쓴 것부터 원본으로 되돌림(원본 그림은 계속 들고 있어 되돌릴 때도 바로)
   ④ 메뉴 · 도감 · 수족관 · 상점의 물고기 <img> 도 화면에서 늘어나 보이면 고화질로(미리 받아 둔 뒤 바꿈)
   ⑤ 판 중 화면 해상도: 3배 폰에서 그리기 시간이 넉넉하면(2배일 때 장면당 평균 6ms 밑 · 4초) 3배로 올리고, 3배에서 11ms 넘으면(1.5초) 2배로 되돌림.
      느려지면 원래대로 1.5배까지 자동(기존). 한 판에 올리기는 두 번까지(오르내림 반복 막기)
   가벼운 모드 · 파일이 없으면 아무것도 안 함. crumb hd:<id> · hdbg:<id> · hq3play:<up|down> ===== */
(function(){
if(typeof SPRITES==='undefined'||typeof spriteDims!=='function')return;
var DEV=window.devicePixelRatio||1,CAP=SMALLMEM?8:12,BGCAP=3,ON=function(){return !save.lite&&DEV>=1.9&&!(typeof FGLITE==='function'&&FGLITE())};
/* ---------- 물고기 그림 ---------- */
var Q=[],HD={},ids=new Map();for(var k in SPRITES)ids.set(SPRITES[k],k);
function lazyHD(o,img){var L={};
  function lazy(key,mk){Object.defineProperty(o,key,{configurable:true,enumerable:true,get:function(){var c=L[key];if(c&&c.width>0){o._t=performance.now();return c}
      if(L['f_'+key]&&Date.now()-L['f_'+key]<2000)return img;try{c=mk();if(!c||!c.width)throw 0;L[key]=c;o._live=1;o._t=performance.now();sprCap();return c}catch(e){L['f_'+key]=Date.now();return img}},set:function(v){L[key]=v}})}
  lazy('lit',function(){return litCanvas(img)});lazy('shadow',function(){return tintCanvas(img,20,'#08344E',0)});
  lazy('white',function(){return glowCanvas(img,88,'#E8FDFF')});lazy('red',function(){return glowCanvas(img,88,'#FF2424')});
  o._reset=function(){for(var q in L)L[q]=null};o._trim=function(){for(var q in L){var c=L[q];if(c&&c.width){try{c.width=c.height=0}catch(e){}}L[q]=null}o._live=0}}
function toHD(id,o,t){if(!o.img0){o.img0=o.img;o.reset0=o._reset;o.trim0=o._trim;o.desc0={};['lit','shadow','white','red'].forEach(function(q){o.desc0[q]=Object.getOwnPropertyDescriptor(o,q)})}
  try{o._trim()}catch(e){}o.img=t;lazyHD(o,t);o.hd=1;HD[id]={t:performance.now()};try{crumb('hd:'+id)}catch(e){}}
function toLow(id,o){if(!o.img0)return;try{o._trim()}catch(e){}o.img=o.img0;for(var q in o.desc0)if(o.desc0[q])Object.defineProperty(o,q,o.desc0[q]);o._reset=o.reset0;o._trim=o.trim0;try{o._reset()}catch(e){}o.hd=0;delete HD[id]}
function want(o,px){if(!ON()||o.hd||o.hdBusy||o.hdNo)return;if(!(px>o.img.width*1.1))return;var id=ids.get(o);if(!id)return;o.hdBusy=1;Q.push([id,o])}
function pump(){var n=0;while(Q.length&&n<2){var j=Q.shift(),id=j[0],o=j[1];n++;(function(id,o){var t=new Image();t.onload=function(){var fin=function(){o.hdBusy=0;if(!(t.width>=o.img.width*1.5)){o.hdNo=1;return}
        var live=Object.keys(HD);if(live.length>=CAP){live.sort(function(a,b){return HD[a].t-HD[b].t});var old=live[0];if(performance.now()-HD[old].t<4000){o.hdBusy=0;return}toLow(old,SPRITES[old])}
        requestAnimationFrame(function(){toHD(id,o,t)})};if(t.decode)t.decode().then(fin,fin);else fin()};
      t.onerror=function(){o.hdBusy=0;o.hdNo=1};t.src='svart/hd_'+id+'.webp'})(id,o)}}
setInterval(function(){try{pump();var now=performance.now();for(var id in HD){var o=SPRITES[id];if(o&&o._t&&o._t>HD[id].t)HD[id].t=o._t}}catch(e){}},300);
/* 그릴 때 화면 크기 재기: spriteDims(그림 · 크기) 가 부를 때 지금 그림판 배율로 실제 픽셀 폭을 어림 */
var sdO=spriteDims;spriteDims=function(spr,s){var r=sdO.apply(this,arguments);try{if(spr&&spr.ok&&!spr.hd&&ON()){var m=ctx.getTransform(),sc=Math.hypot(m.a,m.b);want(spr,r[0]*sc)}if(spr&&spr.hd){var h=HD[ids.get(spr)];if(h)h.t=performance.now()}}catch(e){}return r};
/* ---------- 메뉴 · 도감 · 수족관 · 상점의 물고기 <img> ---------- */
var srcId=new Map();try{for(var k2 in SPRITE_SRC)srcId.set(SPRITE_SRC[k2],k2)}catch(e){}
var IMGQ=new Set(),HDOK={};
function upImg(im){try{if(!ON()||im.__hd)return;var id=srcId.get(im.getAttribute('src'));if(!id)return;var w=im.getBoundingClientRect().width;if(!w)return;if(!(w*DEV>(im.naturalWidth||200)*1.1))return;im.__hd=1;
  var go=function(){if(HDOK[id]===2)return;im.src='svart/hd_'+id+'.webp'};if(HDOK[id]===1){go();return}var t=new Image();t.onload=function(){var f=function(){HDOK[id]=1;go()};if(t.decode)t.decode().then(f,f);else f()};t.onerror=function(){HDOK[id]=2};t.src='svart/hd_'+id+'.webp'}catch(e){}}
function scan(){if(!ON())return;var a=document.querySelectorAll('img[src^="data:image/webp"]');for(var i=0;i<a.length&&i<400;i++)if(!a[i].__hd&&a[i].offsetParent)upImg(a[i])}
try{new MutationObserver(function(){clearTimeout(scan.t);scan.t=setTimeout(scan,250)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
setTimeout(scan,1500);
/* ---------- 바다 배경 ---------- */
var BG0={},BGHD={},BGB={};
function bgWant(id){if(!ON()||BGHD[id]||BGB[id]||!BG[id])return;BGB[id]=1;var t=new Image();t.onload=function(){var f=function(){
    var live=Object.keys(BGHD);if(live.length>=BGCAP){live.sort(function(a,b){return BGHD[a]-BGHD[b]});var old=live[0];BG[old]=BG0[old];delete BGHD[old]}
    requestAnimationFrame(function(){if(!BG0[id])BG0[id]=BG[id];BG[id]=t;BGHD[id]=performance.now();try{for(var q in blurBG)if(q.indexOf(id)>=0)delete blurBG[q]}catch(e){}try{crumb('hdbg:'+id)}catch(e){}})};
  if(t.decode)t.decode().then(f,f);else f()};t.onerror=function(){};t.src='svart/hdbg_'+id+'.webp'}
setInterval(function(){try{if(!ON())return;var ks=[];if(state==='home'||state==='menu'){ks.push(save.theme||'reef')}
  else if(state==='play'&&typeof BGSEQ!=='undefined'){var zf=Math.max(0,Math.min(.9999,cam.y/H))*ZONES.length,bi=0;while(bi<BGSEQ.length-1&&zf>=BGSEQ[bi][2])bi++;ks.push(BGSEQ[bi][0]);if(bi<BGSEQ.length-1&&zf>BGSEQ[bi][2]-.4)ks.push(BGSEQ[bi+1][0])}
  ks.forEach(function(id){if(BGHD[id])BGHD[id]=performance.now();else bgWant(id)})}catch(e){}},600);
/* ---------- 판 중 3배 해상도 ---------- */
var PQ={n:0,s:0,ups:0,at3:false,run:0};
function cap2(){return Math.min(DEV,save&&save.lite?1.5:2,(typeof DPRC!=='undefined'&&DPRC)||9)}
function setD(d){dpr=d;cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr)}
var dO=draw;draw=function(){if(state!=='play'){return dO.apply(this,arguments)}var t0=performance.now();var r=dO.apply(this,arguments);try{var d=performance.now()-t0;
  if(ON()&&DEV>=2.5&&!SMALLMEM&&!(typeof LRES!=='undefined'&&LRES)&&!(AQ&&AQ.lv)){PQ.n++;PQ.s+=d;
    if(!PQ.at3&&PQ.n>=240){if(PQ.s/PQ.n<6&&PQ.ups<2&&Math.abs(dpr-2)<.01){PQ.at3=true;PQ.ups++;setD(Math.min(DEV,3));try{crumb('hq3play:up')}catch(e){}}PQ.n=0;PQ.s=0}
    else if(PQ.at3&&PQ.n>=90){if(PQ.s/PQ.n>11){PQ.at3=false;setD(cap2());try{crumb('hq3play:down')}catch(e){}}PQ.n=0;PQ.s=0}}
  else if(PQ.at3&&AQ&&AQ.lv){PQ.at3=false}}catch(e){}return r};
var srP=startRun;startRun=function(){PQ.n=0;PQ.s=0;PQ.ups=0;if(PQ.at3){PQ.at3=false;try{setD(cap2())}catch(e){}}return srP.apply(this,arguments)};
var thP=toHome;toHome=function(){if(PQ.at3){PQ.at3=false}return thP.apply(this,arguments)};
window.__hd={st:HD,bg:BGHD,pq:PQ,want:want,toLow:toLow,scan:scan,bgWant:bgWant};
})();
