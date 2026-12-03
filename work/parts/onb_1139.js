/* ===== 1.1.39 첫날 경험 (보고서: 깐 사람 198 → 튜토리얼 140 → 닉네임 86 → 마을 30 → 다음 날 15)
   ① 닉네임 창을 띄우지 않음: 첫 판 뒤 추천 이름을 바로 정하고, 바꾸는 법만 알림(설정에서 언제든 바꿈)
   ② 첫날 할 일 3개(판 3번 · 수족관 구경 · 마을 가 보기) — 홈 아래 카드, 다 하면 보석 30
   ③ 내일 다시 오면 보석 10(첫날 카드에서 미리 보여 줌) — 1.1.39 이후 새로 깐 사람만(nfOpen) */
(function(){
/* 12/3 늑구 '다운로드 감사 선물은 이제 없애' — 200명 감사 선물(g1123, 원래 12/31까지) 창을 더는 띄우지 않음(받은 것처럼 표시만, 보상은 안 줌) */
try{if(!save.g1123)save.g1123=-1}catch(e){}
try{var k200=T('다운로드 200명 감사 선물');if(NEWS['1.1.32'])NEWS['1.1.32']=NEWS['1.1.32'].filter(function(x){return String(x).indexOf(k200)<0});if(typeof NEWS_LEAD!=='undefined'&&NEWS_LEAD['1.1.32']===T('누적 다운로드 200명을 넘었어요! 함께해 주셔서 고마워요 · 지금 함께하는 모든 분께 드려요'))delete NEWS_LEAD['1.1.32']}catch(e){}
/* 첫날 카드가 수족관을 안내하므로, 싱글 버튼을 가리던 수족관 탭 말풍선은 첫날 카드가 보일 땐 띄우지 않음 */
try{var ttFD=tankTabTip;tankTabTip=function(){try{var e=$('fdBar');if(e&&!e.hidden)return}catch(x){}return ttFD.apply(this,arguments)}}catch(e){}
/* 12/3 늑구 '4등만 왜 닉네임 밑에 있지' — 나라 깃발이 없는 사람은 이름 줄(lbnmrow)이 안 만들어져 왕관 칩과 이름이 두 줄로 갈라졌음 → 깃발이 없어도 이름 줄은 늘 만듦 */
try{ccPut=function(el,c){if(!el)return;var f=ccFlag(c),t=el.firstChild,w=document.createElement('span');w.className='lbnmrow';el.insertBefore(w,t);if(f){var s=document.createElement('i');s.className='lbflag';s.textContent=f;s.setAttribute('aria-hidden','true');w.appendChild(s)}if(t&&t.nodeType===3)w.appendChild(t)}}catch(e){}
function FD(){if(!save.fd39||typeof save.fd39!=='object')save.fd39={};return save.fd39}
function fdNew(){try{if(!save.nfOpen||!save.firstAt)return false;return Date.now()-save.firstAt<3*864e5}catch(e){return false}}
function dayN(){try{return Math.floor((Date.now()-save.firstAt)/864e5)}catch(e){return 0}}
function steps(){var F=FD();return [
  {k:'run',ic:'🐟',t:T('판 3번 하기'),n:Math.min(3,save.runs|0),g:3,go:function(){var b=$('playBtn');if(b)b.click()}},
  {k:'tank',ic:'🐠',t:T('수족관 구경하기'),n:F.tank?1:0,g:1,go:function(){var b=$('tab-tank');if(b)b.click()}},
  {k:'city',ic:'🏘',t:T('마을 가 보기'),n:save.cityIn?1:0,g:1,go:function(){var b=$('tab-city');if(b)b.click()}}]}
/* ① 닉네임 창 대신 자동으로 */
nickLater=function(k){try{if(save.nickSet||!save.nickLater||!(save.runs>=1)||state!=='home'||page!=='home')return;if(typeof TUT!=='undefined'&&TUT&&TUT.on)return;
  var busy=[].some.call(document.querySelectorAll('.overlay'),function(o){return !o.hidden})||!$('banner').hidden;if(busy){k=(k|0)+1;if(k<40)setTimeout(function(){nickLater(k)},1500);return}
  var n=String(save.nick||'').trim();if(!n||badName(n)||n==='Fish'||n==='물고기')save.nick=nickSuggest();save.nickSet=1;save.nickAuto=1;save.lbSent={};save.lbSentW={};persist();
  try{nfEv('nickAuto')}catch(e){}try{if(typeof lbSync==='function')setTimeout(lbSync,1500)}catch(e){}
  banner(T('내 이름')+': '+save.nick,T('나중에 설정에서 바꿀 수 있어요 · 10자까지'));try{fdPaint()}catch(e){}}catch(e){}};
/* ② 첫날 카드 */
(function(){var st=document.createElement('style');st.textContent='#fdBar{display:flex;flex-direction:column;gap:6px;margin:0 auto 8px;width:calc(100% - 4px);box-sizing:border-box;padding:8px 10px 9px;border-radius:18px;background:rgba(11,44,74,.86);box-shadow:0 0 0 2.5px #FFE27A,0 3px 0 rgba(0,0,0,.35);color:#fff}#fdBar[hidden]{display:none}'
  +'#fdBar .fdh{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13.5px;line-height:1.2}#fdBar .fdh b{font-family:var(--disp);font-weight:400;font-size:16px;color:#FFE27A;white-space:nowrap}#fdBar .fdh span{opacity:.9;text-align:right;min-width:0;word-break:keep-all}#fdBar .fdh u{text-decoration:none;display:inline-block}'
  +'#fdBar .fdr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}#fdBar .fdr button{font:inherit;font-size:12.5px;line-height:1.15;color:#0B2C4A;background:#EAF6FF;border:0;border-radius:12px;padding:6px 4px 7px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;box-shadow:0 2px 0 rgba(0,0,0,.25)}'
  +'#fdBar .fdr button i{font-style:normal;font-size:18px}#fdBar .fdr button em{font-style:normal;font-size:11.5px;color:#2C78C4;font-variant-numeric:tabular-nums}#fdBar .fdr button.ok{background:#C9F5B8;color:#0D4A1F}#fdBar .fdr button.ok em{color:#20962A}#fdBar .fdr button span{display:block;max-width:100%;overflow-wrap:anywhere;text-align:center}'
  +'#fdBar .fdgo{font:inherit;font-family:var(--disp);font-size:17px;color:#4A2A00;border:0;border-radius:99px;padding:7px 12px 8px;cursor:pointer;background:linear-gradient(180deg,#FFE27A,#F5B532);box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 3px 0 #8A5A00;animation:dmglow 1.6s ease-in-out infinite}';document.head.appendChild(st)})();
function fdEl(){var el=$('fdBar');if(el)return el;var hb=document.querySelector('.home-bottom');if(!hb)return null;var card=hb.querySelector('.home-card');el=document.createElement('div');el.id='fdBar';el.hidden=true;hb.insertBefore(el,card||null);return el}
window.fdPaint=function(){try{var el=fdEl();if(!el)return;var F=FD();
  if(!fdNew()||F.got&&dayN()>=1||page!=='home'){el.hidden=true;return}
  var S=steps(),done=S.filter(function(s){return s.n>=s.g}).length,all=done===3,h='';
  if(F.got){h='<div class="fdh"><b>✓ '+T('첫날 할 일 완료!')+'</b><span>🎁 '+T('내일 또 오면 보석 10개')+'</span></div>'}
  else{h='<div class="fdh"><b>🌱 '+T('첫날 할 일')+' '+done+'/3</b><span>'+(all?'':'<u>'+T('다 하면')+' 💎30</u> <u>🎁 '+T('내일 또 오면 보석 10개')+'</u>')+'</span></div>';
    if(all)h+='<button class="fdgo" id="fdGet" type="button">💎30 '+T('받기')+'</button>';
    else{h+='<div class="fdr">';S.forEach(function(s,i){var ok=s.n>=s.g;h+='<button type="button" data-fd="'+i+'"'+(ok?' class="ok"':'')+'><i>'+(ok?'✅':s.ic)+'</i><span>'+s.t+'</span>'+(s.g>1?'<em>'+s.n+'/'+s.g+'</em>':'')+'</button>'});h+='</div>'}}
  if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h;
    [].forEach.call(el.querySelectorAll('[data-fd]'),function(b){b.onclick=function(){var s=steps()[+b.dataset.fd];if(s.n<s.g)s.go()}});
    var g=$('fdGet');if(g)g.onclick=function(){var F2=FD();if(F2.got)return;if(steps().some(function(s){return s.n<s.g}))return;F2.got=Date.now();save.gems+=30;persist();crumb('fd39got');try{nfEv('fdDone')}catch(e){}try{svSnd('gem');buzz([20,30,40])}catch(e){}banner(T('첫날 할 일 완료!'),T('보석 ')+'+30 · 🎁 '+T('내일 또 오면 보석 10개'));try{refreshHome(true)}catch(e){}fdPaint()}}
  el.hidden=false}catch(e){}};
/* 수족관 다녀오면 표시 · 홈 갈 때 다시 그림 */
var stFD=showTab;showTab=function(p){var r=stFD.apply(this,arguments);try{if(p==='tank'&&fdNew()&&!FD().tank){FD().tank=1;persist()}if(p==='home')setTimeout(fdPaint,300);else{var el=$('fdBar');if(el)el.hidden=true}}catch(e){}return r};
var rhFD=refreshHome;refreshHome=function(){var r=rhFD.apply(this,arguments);try{fdPaint()}catch(e){}return r};
/* ③ 다음 날 선물: 1~3일째 처음 켤 때 한 번 */
function fdDay2(k){try{var F=FD();if(F.d2||!save.nfOpen||!save.firstAt)return;var d=dayN();if(d<1||d>3)return;
  if(state!=='home'||page!=='home'||[].some.call(document.querySelectorAll('.overlay'),function(o){return !o.hidden})||!$('banner').hidden){k=(k|0)+1;if(k<40)setTimeout(function(){fdDay2(k)},1500);return}
  F.d2=Date.now();save.gems+=10;persist();crumb('fd39d2');try{nfEv('fdD2')}catch(e){}try{svSnd('gem');buzz([20,30,40])}catch(e){}banner(T('다시 와 줘서 고마워요!'),T('보석 ')+'+10 🎁');try{refreshHome(true)}catch(e){}}catch(e){}}
setTimeout(function(){fdDay2();fdPaint()},2500);
})();
