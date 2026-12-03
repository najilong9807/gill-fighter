/* ===== 1.1.38 화면 손보기 (늑구 12/2 사진) =====
   ① '알림 내역' 같은 창을 열면 아래 탭 막대(플레이 · 수족관 · 마을 · 도감 · 상점)가 창 아래 '모두 지우기 · 닫기'를 덮던 것
      → 페이지가 아닌 창(.overlay 중 .page 아닌 것)이 열려 있으면 세로 화면에서도 탭 막대를 숨김(가로 화면은 1.1.27 부터 이미 그럼)
   ② 싱글 모드 고르기의 '먹이사슬 퍼즐' 칸 아이콘만 선 그림이라 다른 칸(트로피 · 닻 · 물고기)과 달라 보이던 것 → 같은 그림 아이콘 ic_eat */
(function(){try{
  var st=document.createElement('style');st.textContent='body.ovModal #tabs{visibility:hidden!important;pointer-events:none!important}';document.head.appendChild(st);
  function upd(){try{var on=[].some.call(document.querySelectorAll('.overlay:not(.page)'),function(x){return !x.hidden&&getComputedStyle(x).display!=='none'});document.body.classList.toggle('ovModal',on)}catch(e){}}
  var mo=new MutationObserver(function(){clearTimeout(upd.t);upd.t=setTimeout(upd,0)});
  setTimeout(function(){mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});upd()},0);
  function puzIco(){try{var b=document.getElementById('mpPuz'),i=b&&b.querySelector('.mc-ico');if(i&&!i.classList.contains('has3d')&&typeof icImg==='function'){i.textContent='';i.appendChild(icImg('eat'));i.classList.add('has3d')}}catch(e){}}
  var mp=null,t0=setInterval(function(){mp=document.getElementById('modePick');if(!mp)return;clearInterval(t0);puzIco();new MutationObserver(function(){setTimeout(puzIco,0)}).observe(mp,{attributes:true,attributeFilter:['hidden'],childList:true,subtree:true})},500);
  window.__ui1138={upd:upd,puzIco:puzIco};
}catch(e){}})();
/* 12/2 UI 점검(33개 언어 × 360 · 375 · 430 · 768px 폭, 글자 겹침 · 잘림 자동 검사) — 글자가 칸보다 길어 잘리거나 옆 것과 겹치던 곳:
   모드 고르기 카드 제목(영어만 줄이던 것 → 모든 언어) · 부스터 창 아래 단추 · 심해 생존 도구 단추 · 생존 장비 단추 · 랭킹 탭 · 상점 칸 단추.
   들어갈 때까지 글자만 줄이고(최소 9px, 카드 제목 15px), 그래도 넘치면 두 줄로. 상점 칸 줄은 글자를 줄이는 대신 옆으로 밀어 보게 */
(function(){try{
  var SEL='#modePick .mcard b,#boostSheet .row .btn,.svch-tools .svtr-btn,.sveq-bb button,.lbseg button,#svCh .head .tag';
  function over(c){return c.scrollWidth>c.clientWidth+1||c.scrollHeight>c.clientHeight+2&&getComputedStyle(c).overflowY!=='visible'}
  function fit(el){if(!el.offsetParent)return;var tg=el.querySelector('span:not(.ic3d)')||el;if(!el.offsetParent)return;var big=el.matches('#modePick .mcard b'),min=big?15:10;
    function wide(){var k=big||el.matches('.svch-tools .svtr-btn')?0:1;return el.scrollWidth>el.clientWidth+k||tg!==el&&tg.scrollWidth>tg.clientWidth+k} /* 12/4 가로 점검: 모드 카드 제목 · 생존 창 단추는 1px 넘침도 잘려 보여서(zoom .9) 봐주지 않음 */
    tg.style.fontSize='';tg.style.whiteSpace='nowrap';tg.style.lineHeight='';tg.style.overflowWrap='';tg.style.webkitHyphens=tg.style.hyphens='';var f0=parseFloat(getComputedStyle(tg).fontSize)||14,f=f0,n=0;
    /* ① 한 줄 그대로 글자만 줄이기 */while(wide()&&f>min&&n<30){f-=.5;tg.style.fontSize=f+'px';n++}if(!wide())return;
    /* ② 그래도 넘치면 두 줄까지 허용하고 다시 줄이기(낱말은 안 쪼갬) */tg.style.whiteSpace='normal';tg.style.lineHeight='1.08';f=Math.min(f0,big?22:13);tg.style.fontSize=f+'px';n=0;
    var lines=function(k){var cs=getComputedStyle(tg);return tg.getBoundingClientRect().height-(parseFloat(cs.paddingTop)||0)-(parseFloat(cs.paddingBottom)||0)<=f*1.08*k+2};var m2=big?14:(el.matches('.svch-tools .svtr-btn')?9.5:9);while((wide()||!lines(2))&&f>m2&&n<30){f-=.5;tg.style.fontSize=f+'px';n++}
    /* 두 줄로 안 되면 낱말이 칸에 들어갈 때까지만 더 줄임(최소 7.5px, 세 줄까지) — 낱말 가운데를 끊지 않게 */while((wide()||!lines(3))&&f>(big?13:8.5)&&n<40){f-=.5;tg.style.fontSize=f+'px';n++}
    if(wide()){tg.style.webkitHyphens=tg.style.hyphens='auto';if(wide())tg.style.overflowWrap='anywhere'}}
  function nav(){[].forEach.call(document.querySelectorAll('.seanav'),function(n){if(!n.offsetParent)return;var bad=[].some.call(n.querySelectorAll('button'),function(b){return b.scrollWidth>b.clientWidth+1});
    if(bad&&!n.classList.contains('nvsc')){n.classList.add('nvsc');var on=n.querySelector('button.on');if(on)try{on.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}})}
  var st=document.createElement('style');st.textContent='.seanav.nvsc{justify-content:flex-start!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.seanav.nvsc::-webkit-scrollbar{display:none}.seanav.nvsc button{flex:0 0 auto!important;min-width:auto!important}';document.head.appendChild(st);
  var tm=0,tm2=0;/* 수족관: 제목이 두 줄(긴 언어)이 되면 날씨 · 시간 칩이 내려와 '유리 닦기' 단추에 가려지던 것 → 단추를 칩 아래로 */
  function tank(){try{var c=document.getElementById('tkCleanBtn'),t=document.getElementById('aqTime');if(!c||!t||!c.offsetParent||!t.offsetParent)return;c.style.marginTop='';var cr=c.getBoundingClientRect(),tr=t.getBoundingClientRect();if(tr.bottom+4>cr.top&&tr.top<cr.bottom&&tr.right>cr.left&&tr.left<cr.right)c.style.marginTop=Math.ceil(tr.bottom+6-cr.top)+'px'}catch(e){}}
  /* 모드 카드: '새 모드' 딱지가 제목 위에 얹히면(넓은 화면) 제목 오른쪽을 비우고, 네 제목 글자 크기를 가장 작은 것에 맞춰 들쭉날쭉하지 않게 */
  function mp(){try{var bs=[].slice.call(document.querySelectorAll('#modePick .mcard b'));if(!bs.length||!bs[0].offsetParent)return;
    bs.forEach(function(b){b.style.paddingRight='';var bt=b.closest('.mcard').querySelector('.mcbeta');if(!bt||!bt.offsetParent)return;var r=b.getBoundingClientRect(),q=bt.getBoundingClientRect();if(q.bottom>r.top+2&&q.top<r.bottom-2&&q.left<r.right&&q.right>r.left&&q.left>r.left+r.width*.4)b.style.paddingRight=Math.ceil(r.right-q.left+4)+'px'});
    bs.forEach(function(b){b.__fk=null;fit(b)});var m=Math.max(15,Math.min.apply(null,bs.map(function(b){return parseFloat(getComputedStyle(b).fontSize)||22})));bs.forEach(function(b){if((parseFloat(b.style.fontSize)||99)>m)b.style.fontSize=m+'px'})}catch(e){}}
  /* 상점 칸 이름: 'Recompensa / s sin anuncios' 처럼 낱말 가운데서 줄이 바뀌던 것 → 낱말 단위로만 줄바꿈, 한 낱말이 칸보다 길면 그때만 글자 줄임(최소 10px) */
  st.textContent+='.good>b{display:block;max-width:100%;word-break:normal!important;overflow-wrap:normal!important}.good.acc>b{display:flex!important}';
  /* 도감 이름(89장)은 빠르게: 넘치는 것만 · 한 줄 크기는 비율로 한 번에 계산 · 두 줄은 4단계만 시도 */
  function fitNm(el){if(!el.offsetParent)return;var cw=el.parentNode.clientWidth,tx=el.textContent;if(el.__fz&&el.__av===cw&&el.__tx===tx&&el.__cs===el.style.cssText)return;if(!el.__fz&&el.scrollWidth<=el.clientWidth+1)return;el.__fz=1;el.__av=cw;el.__tx=tx;el.style.fontSize='';el.style.whiteSpace='';el.style.lineHeight='';el.style.overflowWrap='';
    var f0=parseFloat(getComputedStyle(el).fontSize)||15,av=el.clientWidth,w=el.scrollWidth;if(w<=av+1)return;var f=Math.floor(f0*av/w*2)/2-.5;if(f>=10){el.style.fontSize=f+'px';el.__cs=el.style.cssText;return}
    el.style.whiteSpace='normal';el.style.lineHeight='1.08';el.style.webkitHyphens=el.style.hyphens='';var ks=[12,11,10,9];for(var i=0;i<ks.length;i++){el.style.fontSize=ks[i]+'px';if(el.scrollWidth<=el.clientWidth+1&&el.getBoundingClientRect().height<=ks[i]*1.08*2+2)break}if(i>=ks.length){el.style.webkitHyphens=el.style.hyphens='auto';if(el.scrollWidth>el.clientWidth+1)el.style.overflowWrap='anywhere'}el.__cs=el.style.cssText}
  /* 심해 기록실 탭 5개: 긴 언어(러 'Справочник оружия' · 영 'Achievements')에서 낱말이 쪼개지거나 7px까지 작아지던 것 → 한 줄에 안 들어가면 상점 탭처럼 옆으로 밀어 보는 줄로 */
  st.textContent+='.svach-tabs.sc{display:flex!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.svach-tabs.sc::-webkit-scrollbar{display:none}.svach-tabs.sc button{flex:0 0 auto!important;white-space:nowrap!important;padding:9px 12px!important;font-size:13px!important}';
  function achTabs(){[].forEach.call(document.querySelectorAll('.svach-tabs'),function(t){if(!t.offsetParent)return;t.classList.remove('sc');var bs=t.querySelectorAll('button');[].forEach.call(bs,function(b){b.style.whiteSpace='nowrap'});var bad=[].some.call(bs,function(b){return b.scrollWidth>b.clientWidth+1});
    if(!bad)[].forEach.call(bs,function(b){b.style.whiteSpace=''});if(bad){t.classList.add('sc');var on=t.querySelector('button[aria-pressed="true"]');if(on)try{on.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}}})}
  function words(el){if(!el.offsetParent)return;el.style.fontSize='';el.style.overflowWrap='';el.style.webkitHyphens=el.style.hyphens='';if(el.scrollWidth<=el.clientWidth+1)return;el.style.webkitHyphens=el.style.hyphens='auto';var f=parseFloat(getComputedStyle(el).fontSize)||14,n=0;while(el.scrollWidth>el.clientWidth+1&&f>10&&n<24){f-=.5;el.style.fontSize=f+'px';n++}if(el.scrollWidth>el.clientWidth+1)el.style.setProperty('overflow-wrap','anywhere','important')}
  function pass(){var T0=performance.now(),tt=window.__uiT={};function m(k,f){var a=performance.now();try{f()}catch(e){}tt[k]=Math.round(performance.now()-a)}m('sel',function(){[].forEach.call(document.querySelectorAll(SEL),fit)});m('good',function(){[].forEach.call(document.querySelectorAll('.good>b'),words)});m('nm',function(){[].forEach.call(document.querySelectorAll('#picks .pick strong .nm'),fitNm)});m('nav',nav);m('ach',achTabs);m('tank',tank);m('mp',mp)}function run(){clearTimeout(tm);clearTimeout(tm2);tm=setTimeout(pass,60);tm2=setTimeout(pass,500)}/* 창이 열린 뒤 아이콘을 다시 그리며 글자 칸을 새로 만드는 곳이 있어 한 번 더 */
  /* 'hidden' 이 바뀔 때(창 열고 닫기)와 칸 단추를 누를 때만 — 게임 중 class 바뀜엔 안 붙음(렉 없게)  */new MutationObserver(run).observe(document.body,{attributes:true,attributeFilter:['hidden'],subtree:true});addEventListener('resize',run);document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('.seanav,.lbseg,.svch-tabs,.svach-tabs,#tabs'))run()},true);
  /* 창을 연 뒤 아이콘 · 글자를 다시 그리는 칸(심해 생존 도구 등)은 안쪽이 바뀔 때도 다시 맞춤 */
  st.textContent+='.svch-tools .svtr-btn span{word-break:keep-all;overflow-wrap:normal}';
  var co=setInterval(function(){var ok=0;['.svch-tools','#modePick .mpick','#boostSheet .row','.sveq-bb'].forEach(function(q){var e=document.querySelector(q);if(e&&!e.__fo){e.__fo=1;new MutationObserver(run).observe(e,{childList:true,subtree:true,characterData:true})}if(e)ok++});if(ok>=4)clearInterval(co)},1500);
  /* 12/3 늑구 '글자 겹침 · 줄넘김' 재점검: 예전 맞춤(fitAll: 한 줄 고정 · 8px까지)이 창을 다시 그릴 때마다 나중에 돌아 우리 맞춤(두 줄 허용)을 덮어써
     생존 도구 단추 글자가 8px로 작아지거나 두 줄이 아래로 잘리던 것 → fitAll 뒤에 항상 이 맞춤을 다시. 베트남어 성조 · 아랍어 점이 위아래로 잘리던 것 → 위아래 여백 */
  try{if(typeof fitAll==='function'&&!fitAll.__u38){var fa0=fitAll;fitAll=function(){var r;try{r=fa0.apply(this,arguments)}catch(e){}try{pass()}catch(e){}return r};fitAll.__u38=1}}catch(e){}
  st.textContent+='#modePick .mcard .mc-tx>b,#svCh .svtr-btn.has3d>span{padding-top:.14em!important;padding-bottom:.16em!important;margin-top:-.14em;margin-bottom:-.16em}';
  /* 도감 카드 이름: 아랍어 · 이탈리아어 등 긴 이름이 좁은 카드(3열)에서 한 줄로 삐져나와 옆 카드 이름과 겹치던 것 → 줄이다 안 되면 두 줄 */
  try{if(typeof renderMenu==='function'&&!renderMenu.__u38){var rm0=renderMenu;renderMenu=function(){var r=rm0.apply(this,arguments);run();return r};renderMenu.__u38=1}}catch(e){}
  st.textContent+='#picks .pick strong .nm{overflow:hidden;text-align:start}';
  /* 랭킹 표시 설명판: 러시아어 'Глубоководная кор…' 처럼 왕관 이름이 말줄임으로 잘리던 것 → 두 줄 */
  st.textContent+='#crHL .crh-grid em{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.12;min-width:0}';
  window.__uiFit=function(){pass()};
}catch(e){}})();
/* 1.1.38 소식 줄(설정 › 업데이트 소식 · 스토어 새 소식과 같은 내용, 번역 tr_1138 → tr_crown.js) */
try{(function(){var K=["🧥 꾸미기 새 칸 「망토」: 망토 5종 + 주간 1위 10회 전설 망토 · 지금은 흰동가리 · 베타가 입어요", "🧩 먹이사슬 퍼즐: 스테이지 고르기(깬 단계 다시 하며 별 모으기) · 별 기준 표시 · 더 커진 어항 · 손맛 진동", "🏘 마을: 꽃게가 수레를 끌고, 택배 거북이 짐을 싣고 배달해요", "🌍 여러 언어에서 글자가 잘리거나 겹치던 화면을 다듬었어요"];NEWS['1.1.38']=K.map(function(k){return T(k)}).concat(NEWS['1.1.38']||[])})()}catch(e){}

/* 12/3 늑구 '수족관 넣기 누르면 바로 위치 잡아줘야지 · 넣기하면 어디로 갔나 보이지도 않아 · 넣기빼기가 꾸밀 때 불편'
   ① 「내 소품」에서 + 넣기 → 창을 닫고 꾸미기 화면에서 방금 놓은 소품을 집은 채(점선 상자)로 보여 줌 · 화면을 그 소품으로 옮기고 물결 고리로 '여기!' 표시
      → 바로 끌어서 자리를 잡으면 됨(작게 · 크게 · 뒤집기 · 보관 단추도 그대로 보임)
   ② 「내 소품」 창 맨 위 빨간 제목 띠가 창 안쪽 스크롤에 잘리던 것 → 창은 그대로, 목록 칸만 스크롤
   ③ 꾸미기 도구 줄 왼쪽 소품 이름이 단추에 밀려 '불…'처럼 잘리던 것 → 자리가 모자라면 이름을 도구 줄 위로 */
(function(){try{
  var st=document.createElement('style');st.textContent='#myDeco .myd-panel{overflow:visible!important;display:flex;flex-direction:column}#myDeco .myd-grid{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 4px 8px;margin:0 -4px}'+
    '#ddTools.nmTop{flex-wrap:wrap;row-gap:4px}#ddTools.nmTop #ddName{flex:1 0 100%;order:-1;padding-left:4px}';document.head.appendChild(st);
  var PUL=0;
  /* 넣기(내 소품 창 · 아래 서랍 보관 카드 모두): 지금 보고 있는 화면 가운데 바닥에 놓고, 집은 채로 · 물결 고리 */
  function spot(){var d=DS(),it=d.placed[deco.sel];if(!it)return;try{var W=TWW(),D=decoById(it.k),cx=(tankCam+viewW()*.5)/W;it.x=clamp(cx+(Math.random()-.5)*.04,12/W,1-12/W);it.y=clamp((floorAt(it.x*W)+ch*.03-decoW(D,1)*decoAR(D)*.42)/ch,.25,.95);persist()}catch(x){}
    tankCam=clamp(it.x*TWW()-viewW()/2,0,camMax());camVel=0;PUL=performance.now()}
  if(typeof decoPlace==='function'){var dp0=decoPlace;decoPlace=function(D){var n0=0;try{n0=DS().placed.length}catch(x){}var r=dp0.apply(this,arguments);try{var d=DS();if(d.placed.length>n0){var ov=$('myDeco');if(ov&&!ov.hidden)ov.hidden=true;if(!deco.on)decoStart();deco.sel=d.placed.length-1;spot();decoTools();refreshTank()}}catch(x){}return r}}

  window.__decoDbg=function(){try{return {on:deco.on,sel:deco.sel,n:DS().placed.length,it:DS().placed[deco.sel],cam:tankCam,vw:viewW(),W:TWW(),pul:PUL}}catch(e){return String(e)}};
  if(typeof drawDecoSel==='function'){var dds0=drawDecoSel;drawDecoSel=function(){var r=dds0.apply(this,arguments);try{var a=(performance.now()-PUL)/1000;if(PUL&&a<2.4&&deco.on&&deco.sel>=0){var it=DS().placed[deco.sel];if(it){var D=decoById(it.k),w=decoW(D,it.s),x=it.x*TWW(),y=it.y*ch;
      for(var k=0;k<2;k++){var q=((a+k*.4)%.8)/.8;ctx.save();ctx.globalAlpha=(1-q)*.9;ctx.lineWidth=5;ctx.strokeStyle='#FFE45C';ctx.beginPath();var z=(typeof tankZ==='number'&&tankZ>0)?tankZ:1;ctx.lineWidth=5/z;ctx.arc(x,y,Math.max(w*.45,30/z)+q*Math.max(w*.6,46/z),0,7);ctx.stroke();ctx.restore()}}}}catch(e){}return r}}
  if(typeof decoTools==='function'){var dt0=decoTools;decoTools=function(){var r=dt0.apply(this,arguments);try{var t=$('ddTools'),n=$('ddName');if(t&&n&&!t.hidden){t.classList.remove('nmTop');if(n.textContent&&(n.clientWidth<70||n.scrollWidth>n.clientWidth+1))t.classList.add('nmTop')}}catch(e){}return r}}
}catch(e){}})();

/* 12/3 늑구 '마을 발열 · 렉': 마을(전체 화면 iframe)을 여는 동안 그 뒤의 홈 화면(눈 · 전구 · 물고기)도 계속 초당 60번 그리고 있었음
   → 마을이 열려 있으면 본게임 그림은 쉼(퍼즐 렉 때와 같은 방법). 마을을 닫으면 바로 다시 그림 */
(function(){try{if(typeof coveredNow==='function'&&!coveredNow.__u38){var cn0=coveredNow;coveredNow=function(now){try{if(document.body.classList.contains('cityOn')&&document.querySelector('iframe[src^="city.html"]'))return true}catch(e){}return cn0.apply(this,arguments)};coveredNow.__u38=1}}catch(e){}})();

/* 12/3 추세 보고서 장면 점검 · 랭킹 점검 반영(1.1.39)
   ① 수족관에서 뜨는 알림 띠(#banner)가 위쪽 시간 · 레벨 표시(#aqTime)를 덮던 것 → 수족관에서는 그 아래로
   ② 랭킹 기본 이름 'Fish'(39명) · '물고기'(25명)가 서로 구분이 안 되던 것 → 이름을 직접 정한 적 없는 기기는 새 사람처럼 추천 이름(예: 배고픈문어42)을 붙이고 랭킹에 다시 올림
   ③ 대전 랭킹 아래쪽을 채우던 크기 1 기록(시작하자마자 먹힌 판) → 목록에서 뺌 */
(function(){try{
  if(typeof banner0==='function'){var bz0=banner0;banner0=function(){var r=bz0.apply(this,arguments);try{var b=$('banner'),a=$('aqTime');if(b){b.style.removeProperty('top');if(page==='tank'&&a&&a.offsetParent&&!b.classList.contains('low')){var ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();if(br.top<ar.bottom+6)b.style.setProperty('top',Math.round(ar.bottom+10)+'px','important')}}}catch(e){}return r}}
  setTimeout(function(){try{var n=String(save.nick||'').trim();if(!save.nickSet&&(!n||n==='Fish'||n==='물고기'||n===T('물고기'))&&typeof nickSuggest==='function'){save.nick=nickSuggest();save.lbSent={};save.lbSentW={};persist();try{if(typeof lbSync==='function')setTimeout(lbSync,1500)}catch(e){}}}catch(e){}},2500);
  if(typeof lbReq==='function'){var lq0=lbReq;lbReq=function(path,body){var r=lq0.apply(this,arguments),p=String(path||''),mp=/mode=eq\.multi/.test(p)||(body&&body.p_mode==='multi'&&/gf_top/.test(p));
    if(!mp||!r||typeof r.then!=='function')return r;return r.then(function(rows){try{if(Array.isArray(rows))return rows.filter(function(x){return !(x&&x.score!=null&&+x.score<=1)})}catch(e){}return rows})}}
}catch(e){}})();
try{(function(){var K=["🎄 마을 크리스마스 축제: 함박눈이 내리고, 산타 썰매를 누르면 종소리를 모아요 · 마지막 보상은 대형 크리스마스 트리", "🌱 처음 온 분께 첫날 할 일 3개와 선물(보석 30 · 다음 날 다시 오면 보석 10)", "🐟 싱글: 새 물고기가 처음 나올 때 화면이 멈칫하는 일을 줄였어요", "🏘 마을: 가만히 볼 때 폰이 덜 뜨거워지고 배터리를 덜 써요", "🏆 랭킹: 이름을 정하지 않은 분께 이름을 붙여 드려 서로 헷갈리지 않아요", "⚔️ 대전: 시작하자마자 먹힌 판(크기 1)은 랭킹에 올라가지 않아요"];NEWS['1.1.39']=K.map(function(k){return T(k)}).concat(NEWS['1.1.39']||[])})()}catch(e){}
try{(function(){var K=["🐟 처음 하는 분: 연습 바다에서 헤엄치는 법을 알려 주고, 첫 물고기는 꼭 먹어 볼 수 있게 했어요", "📱 처음 몇 판은 가볍게 돌아가서 끊기거나 꺼지는 일을 줄였어요"];NEWS['1.1.40']=K.map(function(k){return T(k)}).concat(NEWS['1.1.40']||[])})()}catch(e){}
