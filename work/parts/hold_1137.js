/* ===== 1.1.37 싱글 '저장하고 나가기 → 나중에 이어하기' — 11/30 늑구 '커지려고 시간 쏟는 게 스트레스 → 차라리 싱글에서 이어하기 기능' =====
   - 멈춤 창(싱글 · 기록 도전만, 연습 · 탐험 · 대전 빼고, 5초 넘게 한 판)에 '저장하고 나가기' → 지금 크기 · 점수 · 위치 · 부스터 · 목표를 save.sHold 에 두고 홈으로(결과 · 진주는 아직)
   - 다음에 기록 도전을 누르면: '이어서 하기'(⚡ 안 씀, 끊긴 판 이어하기 runResume 그대로) / '새로 시작'(저장한 판은 그 점수로 끝 — 진주 · 기록 받고 새 판)
   - 기한 없음(블록 블라스트처럼). 고르기 창 기록 도전 카드에 '▶ 이어하기 · 크기'
   - 저장 형식은 끊긴 판 스냅샷(runSnap, RUNK)과 같음 → 끝낼 땐 runRecover 로 진주 · 기록 처리 ===== */
(function(){
try{abyTr(TRT,{'저장하고 나가기':'Save & quit','이어서 할 수 있게 저장했어요':'Saved — continue anytime','기록 도전에서 이어서 해요':'Continue from Score Challenge','저장한 판이 있어요':'You have a saved run','멈춘 자리에서 그대로 이어서 할 수 있어요.':'Pick up right where you left off.','이어서 하기':'Continue','새로 시작':'New run','저장한 판은 이 점수로 끝나요':'Your saved run ends with this score','▶ 이어하기':'▶ Continue',' · 점수·부스터 그대로, 에너지 안 씀':' · score & boosters kept, no energy'});
  abyTr(TRJ,{'저장하고 나가기':'保存してやめる','이어서 할 수 있게 저장했어요':'続きから遊べるよう保存しました','기록 도전에서 이어서 해요':'記録チャレンジから続けられます','저장한 판이 있어요':'保存したプレイがあります','멈춘 자리에서 그대로 이어서 할 수 있어요.':'止めたところからそのまま続けられます。','이어서 하기':'続きから','새로 시작':'新しく始める','저장한 판은 이 점수로 끝나요':'保存したプレイはこのスコアで終わります','▶ 이어하기':'▶ 続きから'})}catch(e){}
function hold(){var h=save.sHold;return h&&h.p&&h.id?h:null}
function holdOK(){try{return state==='pause'&&mode==='single'&&P&&!P.camp&&!P.dead&&!P.surv&&!(typeof TUT!=='undefined'&&TUT&&TUT.on)&&(P.time||0)>=3&&!(typeof fair==='function'&&fair())}catch(e){return false}}
/* 멈춤 창 단추 */
var hb=document.createElement('button');hb.className='btn ghost';hb.id='holdBtn';hb.type='button';hb.hidden=true;hb.textContent=T('저장하고 나가기');
(function(){var row=document.querySelector('#pause .row');if(row)row.appendChild(hb);var pz=$('pause');if(pz)new MutationObserver(function(){if(!pz.hidden){hb.textContent=T('저장하고 나가기');hb.hidden=!holdOK()}}).observe(pz,{attributes:true,attributeFilter:['hidden']})})();
hb.addEventListener('click',function(){if(!holdOK())return;try{runSnap();var o=JSON.parse(localStorage.getItem(RUNK)||'null');if(!o||!o.p)return;runSnapClear();o.at=Date.now();save.sHold=o;persist();crumb('hold');toHome();setTimeout(function(){try{banner(T('이어서 할 수 있게 저장했어요'),T('기록 도전에서 이어서 해요'))}catch(e){}},300)}catch(e){}});
/* 저장한 판 끝내기(진주 · 기록) */
function holdFinish(){var h=hold();if(!h)return 0;delete save.sHold;h.at=Date.now();var g=0;try{localStorage.setItem(RUNK,JSON.stringify(h));g=runRecover();RES_PEND=null}catch(e){}persist();return g}
function holdResume(){var h=hold();if(!h)return;delete save.sHold;persist();try{runResume({r:h,g:0,cb:h.cb||{}})}catch(e){}}
var HOLD_GO=0;
var startRunHD=startRun;startRun=function(m){var h=hold();
  if(m==='single'&&h&&!HOLD_GO&&!RESUME&&!(typeof CAMP!=='undefined'&&CAMP.pend)&&!(typeof SV!=='undefined'&&SV.pend)&&!(typeof TUT!=='undefined'&&TUT&&TUT.on)&&owns(h.id)){
    var L=byId(h.id),p=h.p;try{$('modePick').hidden=true}catch(e){}
    openSheet(T('저장한 판이 있어요'),T('멈춘 자리에서 그대로 이어서 할 수 있어요.'),[
      {id:'hdGo',name:T('이어서 하기'),tag:'▶',desc:(L?L.name+' · ':'')+fmtShort(p.cm||0)+T(' · 점수·부스터 그대로, 에너지 안 씀'),go:holdResume},
      {id:'hdNew',name:T('새로 시작'),tag:T('진주 +')+nf(Math.floor(h.g||0)),desc:T('저장한 판은 이 점수로 끝나요'),go:function(){holdFinish();HOLD_GO=1;try{startRunHD('single')}finally{HOLD_GO=0}}}]);return}
  if(m==='single'&&h&&!owns(h.id))delete save.sHold;
  return startRunHD.apply(this,arguments)};
/* 고르기 창 기록 도전 카드에 표시 */
function mpMark(){var c=$('mpRec');if(!c)return;try{var mm=$('mpRecMeta');if(mm&&mm.textContent==='최고 기록 -')mm.textContent=T('최고 기록')+' -'}catch(e){} /* 기록 없을 때 HTML 기본 글이 한국어로 남던 것 */var t=c.querySelector('.hdTag'),h=hold();if(!h){if(t)t.remove();return}if(!t){t=document.createElement('em');t.className='hdTag';c.appendChild(t)}t.textContent=T('▶ 이어하기')+' · '+fmtShort(h.p.cm||0)}
(function(){var st=document.createElement('style');st.textContent='#mpRec{position:relative}#mpRec .hdTag{position:absolute;top:-8px;right:10px;background:#2BAA5B;color:#fff;font:700 12px system-ui,sans-serif;font-style:normal;padding:3px 9px;border-radius:999px;box-shadow:0 2px 0 rgba(0,0,0,.2)}#holdBtn{margin-top:8px;width:100%}#pause .row{flex-wrap:wrap}';document.head.appendChild(st);
  var mp=$('modePick');if(mp)new MutationObserver(function(){if(!mp.hidden)mpMark()}).observe(mp,{attributes:true,attributeFilter:['hidden']})})();
if(BUILD!=='release'||window.__GF_TEST)window.__hold={hold:hold,ok:holdOK,finish:holdFinish};
})();
