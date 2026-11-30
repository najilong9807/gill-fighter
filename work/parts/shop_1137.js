/* ===== 1.1.37 상점 대규모 업데이트(수익화) + 바다 연구 늘리기 — 11/30 늑구 '특별 상품 켜고 새 상품까지' · '단계 + 새 연구 둘 다' =====
   [상점]
   - 맨 위 새 칸 '추천'(#secHot · 바로가기 맨 앞): 특별 상품(첫 선물 팩 · 바다 패스 · 이번 주 묶음 · 진주조개 저금통 · 광고 없이 보상) + 오늘의 특가 2개
   - 특별 상품 켬(SP_ON=true). 애플에서 상품 정보를 받아온 것만 보임 → App Store Connect 에 상품을 만들기 전엔 숨겨져 있음(웹 시험판은 '앱에서만')
   - 새 실제 돈 상품 2개
     · 바다 패스 30일(소모성 com.gillfighter.game.pass30): 바로 보석 300 + 30일 동안 날마다 보석 50(앱을 켜면 그날 것 자동) = 1,800. 다시 사면 30일 늘어남
     · 이번 주 묶음(소모성 com.gillfighter.game.weekbundle): 보석 600 + 진주 2만 + 부스터 10종 ×5 — 한 주(월요일 시작)에 한 번
   - 보석 묶음 4종 '첫 구매 2배': 상품마다 처음 한 번은 보석 두 배(save.iapX2)
   - 오늘의 특가(진주 · 보석, 날마다 한 번씩): 보석 300 → 진주 3.6만(평소 1.8만의 2배) · 부스터 세트 ×3 진주 40% 할인
   [바다 연구]
   - 10단계 → 20단계(11단계부터 값이 더 오르고 효과는 단계마다 절반) · rsLv 는 '효과 단계'(최대 15), 화면은 rsRaw(최대 20)
   - 새 연구 6종: 대전 상금(대전 진주 +4%) · 탐험 보물(심해 탐험 진주 +4%) · 빠른 충전(에너지 회복 -2%) · 행운의 보석(판 끝날 때 2% 확률 보석 1~3) · 퍼즐 손재주(퍼즐 진주 +4%) · 수족관 샘(수족관 진주 샘 +3%) ===== */
(function(){
/* ---------- 번역(영 · 일, 나머지 언어는 번역 작업 때) ---------- */
try{abyTr(TRT,{'상점 추천':'Featured','바다 패스':'Sea Pass','30일 동안 날마다 보석 50':'50 gems every day for 30 days','바로 보석 ':'Gems now ','오늘 보석 받음 · ':'Today\'s gems claimed · ','일 남음':' days left','바다 패스: 오늘 보석':'Sea Pass: today\'s gems','이번 주 묶음':'Weekly Bundle','한 주에 한 번 · 월요일에 새로':'Once a week · resets Monday','이번 주는 샀어요':'Bought this week','이번 주 묶음을 받았어요!':'Weekly Bundle received!','부스터 10종 ×5':'10 boosters ×5','바다 패스를 시작했어요!':'Sea Pass started!','첫 구매 2배':'First buy 2×','첫 구매 보석 2배!':'First purchase: 2× gems!','오늘의 특가':'Today\'s deal','하루 한 번':'Once a day','오늘 샀어요':'Bought today','진주 2배 교환':'2× pearl exchange','부스터 세트 할인':'Booster set sale','부스터 10종을 3개씩 · 40% 할인':'3 of each booster · 40% off','대전 상금':'Arena prize','대전 진주 +4%':'Arena pearls +4%','탐험 보물':'Expedition loot','심해 탐험 진주 +4%':'Expedition pearls +4%','빠른 충전':'Quick recharge','에너지 회복 시간 -2%':'Energy refill time -2%','행운의 보석':'Lucky gems','판이 끝날 때 2% 확률로 보석 1~3':'2% chance of 1-3 gems after a run','퍼즐 손재주':'Puzzle knack','퍼즐 진주 +4%':'Puzzle pearls +4%','수족관 샘':'Aquarium spring','수족관 진주 샘 +3%':'Aquarium pearl spring +3%','11단계부터는 효과가 절반씩':'From Lv 11, half effect per level','행운의 보석!':'Lucky gems!'});
  abyTr(TRJ,{'상점 추천':'おすすめ','바다 패스':'海パス','30일 동안 날마다 보석 50':'30日間 毎日宝石50','바로 보석 ':'すぐ宝石 ','오늘 보석 받음 · ':'今日の宝石受取済 · ','일 남음':'日残り','바다 패스: 오늘 보석':'海パス：今日の宝石','이번 주 묶음':'今週のセット','한 주에 한 번 · 월요일에 새로':'週に1回 · 月曜に更新','이번 주는 샀어요':'今週は購入済み','이번 주 묶음을 받았어요!':'今週のセットを受け取りました！','부스터 10종 ×5':'ブースター10種×5','바다 패스를 시작했어요!':'海パス開始！','첫 구매 2배':'初回2倍','첫 구매 보석 2배!':'初回購入で宝石2倍！','오늘의 특가':'今日の特価','하루 한 번':'1日1回','오늘 샀어요':'今日は購入済み','진주 2배 교환':'真珠2倍交換','부스터 세트 할인':'ブースターセット割引','부스터 10종을 3개씩 · 40% 할인':'ブースター10種を3個ずつ · 40%オフ','대전 상금':'対戦の賞金','대전 진주 +4%':'対戦の真珠 +4%','탐험 보물':'探検のお宝','심해 탐험 진주 +4%':'深海探検の真珠 +4%','빠른 충전':'はやい充電','에너지 회복 시간 -2%':'エネルギー回復時間 -2%','행운의 보석':'幸運の宝石','판이 끝날 때 2% 확률로 보석 1~3':'プレイ後 2%の確率で宝石1~3','퍼즐 손재주':'パズルの腕前','퍼즐 진주 +4%':'パズルの真珠 +4%','수족관 샘':'水族館の泉','수족관 진주 샘 +3%':'水族館の真珠の泉 +3%','11단계부터는 효과가 절반씩':'Lv11からは効果が半分ずつ','행운의 보석!':'幸運の宝石！'})}catch(e){}

/* ================= 바다 연구 ================= */
var RS_MAX=20;
[14000,19000,25000,32000,40000,50000,62000,76000,92000,110000].forEach(function(p){RS_COST.push(pkP(p*1.5))});
var RS_NEW=[{id:'mp',name:T('대전 상금'),unit:T('대전 진주 +4%'),per:4,ico:'⚔',col:'linear-gradient(180deg,#FFD0B8,#E5643A)'},
  {id:'camp',name:T('탐험 보물'),unit:T('심해 탐험 진주 +4%'),per:4,ico:'⚓',col:'linear-gradient(180deg,#B8D8FF,#2F5FCE)'},
  {id:'energy',name:T('빠른 충전'),unit:T('에너지 회복 시간 -2%'),per:2,neg:1,ico:'⚡',col:'linear-gradient(180deg,#E6FFB0,#6CBF2A)'},
  {id:'lucky',name:T('행운의 보석'),unit:T('판이 끝날 때 2% 확률로 보석 1~3'),per:2,ico:'◆',col:'linear-gradient(180deg,#F2D9FF,#9A4BE0)'},
  {id:'pz',name:T('퍼즐 손재주'),unit:T('퍼즐 진주 +4%'),per:4,ico:'◍',col:'linear-gradient(180deg,#E3D6FF,#6A4BD8)'},
  {id:'tank',name:T('수족관 샘'),unit:T('수족관 진주 샘 +3%'),per:3,ico:'❀',col:'linear-gradient(180deg,#C8F7F0,#1FA394)'}];
RS_NEW.forEach(function(r){RESEARCH.push(r)});
function rsRaw(id){return clamp(Math.floor((save.research&&save.research[id])||0),0,RS_MAX)}
/* 효과 단계: 10단계까지 1씩, 11~20단계는 0.5씩(최대 15) — 효과를 쓰는 곳은 모두 rsLv 를 부름 */
rsLv=function(id){var r=rsRaw(id);return Math.min(r,10)+Math.max(0,r-10)*.5};
window.__rs={raw:rsRaw,lv:function(id){return rsLv(id)}};
/* 새 연구 효과 */
var runGainRS=runGain;runGain=function(win){var g=runGainRS.apply(this,arguments);try{if(typeof fair==='function'&&fair())return g;if(mode==='multi')g=Math.floor(g*(1+.04*rsLv('mp')));else if(P&&P.camp)g=Math.floor(g*(1+.04*rsLv('camp')))}catch(e){}return g};
try{var EN_BASE=ENERGY.regen;Object.defineProperty(ENERGY,'regen',{configurable:true,get:function(){return Math.round(EN_BASE*(1-.02*rsLv('energy')))},set:function(v){EN_BASE=v}})}catch(e){}
var houseRateRS=houseRate;houseRate=function(){var r=houseRateRS.apply(this,arguments);try{if(r>0&&rsLv('tank')>0)r=Math.max(r,Math.round(r*(1+.03*rsLv('tank'))))}catch(e){}return r};
var endRunRS=endRun;endRun=function(win,quit){var st=state,t=P?(P.time||0):0,tut=false;try{tut=!!(typeof TUT!=='undefined'&&TUT&&TUT.on)}catch(e){}var r=endRunRS.apply(this,arguments);
  try{var L=rsLv('lucky');if(L>0&&st==='play'&&state!=='play'&&!tut&&t>=20&&mode!=='race'&&P&&!P.rsLuck){P.rsLuck=1;if(Math.random()<.02*L){var g=1+Math.floor(Math.random()*3);save.gems=(save.gems||0)+g;persist();setTimeout(function(){try{banner(T('행운의 보석!'),T('보석 +')+g)}catch(e){}},1400)}}}catch(e){}return r};
var startRunRS=startRun;startRun=function(){try{if(P)P.rsLuck=0}catch(e){}return startRunRS.apply(this,arguments)};
/* 연구 칸 다시 그리기(20단계 · 새 연구 6종) */
var RS_K4={pearl:'r_pearl',start:'r_start',magnet:'b_magnet',light:'b_light',speed:'b_speed',grow:'b_grow',cd:'r_cd',hunt:'r_hunt',school:'b_school',scale:'r_scale'};
function rsRender(){var box=$('goodsRs');if(!box)return;box.textContent='';
  RESEARCH.forEach(function(rs){var lv=rsRaw(rs.id),mx=lv>=RS_MAX,eff=rsLv(rs.id),c={cur:'pearls',price:Math.round(RS_COST[Math.min(lv,RS_MAX-1)]*(rs.per&&RS_NEW.indexOf(rs)>=0?1.2:1))};
    var g=document.createElement('div');g.className='good'+(lv>=10?' rs2':'');g.id='rs-'+rs.id;
    var ic=document.createElement('div');ic.className='ico';ic.style.background=rs.col;ic.innerHTML=(typeof ICON_SVG!=='undefined'&&ICON_SVG[rs.id==='magnet'?'sense':rs.id])||rs.ico;try{var k4=RS_K4[rs.id];if(k4&&typeof icImg==='function'){ic.textContent='';ic.appendChild(icImg(k4));ic.classList.add('has3d')}}catch(_){}
    var nm=document.createElement('b');nm.className='rsnm';nm.textContent=rs.name;var lvb=document.createElement('i');lvb.className='rslv';lvb.textContent='Lv.'+lv+' / '+RS_MAX;nm.appendChild(lvb);
    var ds=document.createElement('span');ds.textContent=T('단계마다 ')+rs.unit+(lv>=10?' · '+T('11단계부터는 효과가 절반씩'):T(' · 최대 ')+RS_MAX+T('단계'));
    var hv=document.createElement('em');hv.textContent=rs.per?(lv?T('지금 ')+(rs.neg?'-':'+')+(Math.round(eff*rs.per*10)/10)+'%':T('아직 없음')):lv?T('지금 ')+lv+T('단계'):T('아직 없음');
    var bt=document.createElement('button');bt.type='button';bt.className='buy';bt.id='buyrs-'+rs.id;if(mx){bt.textContent=T('최대');bt.disabled=true}else{bt.appendChild(costEl(c));bt.disabled=!canPay(c)}
    bt.addEventListener('click',function(){if(mx)return;if(pay(c)){if(!save.research)save.research={};save.research[rs.id]=lv+1;persist();try{buzz([20,30,40])}catch(e){}renderSea()}else{try{short(c)}catch(e){}}});
    g.appendChild(ic);g.appendChild(nm);g.appendChild(ds);g.appendChild(hv);g.appendChild(bt);box.appendChild(g)})}

/* ================= 상점: 특별 상품 켬 + 새 상품 ================= */
SP_ON=true;
SP_ID.pass='com.gillfighter.game.pass30';SP_ID.bundle='com.gillfighter.game.weekbundle';
var PASS={now:300,day:50,days:30},WB={g:600,p:20000,n:5};
function passS(){if(!save.pass||typeof save.pass!=='object')save.pass={until:0,day:''};return save.pass}
function passOn(){return passS().until>Date.now()}
function passLeft(){return Math.max(0,Math.ceil((passS().until-Date.now())/864e5))}
/* 날마다 보석: 앱을 켜거나 상점을 열 때 그날 것 자동 */
function passTick(){try{var S=passS();if(!passOn()||S.day===today())return;S.day=today();save.gems=(save.gems||0)+PASS.day;save.iapGems=(save.iapGems||0)+PASS.day;persist();banner(T('바다 패스: 오늘 보석'),T('보석 +')+PASS.day+' · '+passLeft()+T('일 남음'))}catch(e){}}
function wbBought(){try{return save.wbW===wkId()}catch(e){return false}}
/* 지급(거래 번호마다 한 번) */
var spGrantNew=spGrant;spGrant=function(tx){var k=tx&&spPack(tx.productIdentifier);if(k!=='pass'&&k!=='bundle')return spGrantNew.apply(this,arguments);
  if(!tx.transactionId)return false;var N=iapNative(),id=String(tx.transactionId);if(!save.iapDone)save.iapDone={};
  if(!save.iapDone[id]&&!tx.revocationDate){save.iapDone[id]=Date.now();
    if(k==='pass'){var S=passS(),base=Math.max(Date.now(),S.until||0);S.until=base+PASS.days*864e5;save.gems=(save.gems||0)+PASS.now;save.iapGems=(save.iapGems||0)+PASS.now;persist();buzz([30,40,60]);banner(T('바다 패스를 시작했어요!'),T('보석 +')+PASS.now+' · '+T('30일 동안 날마다 보석 50'));setTimeout(passTick,2500)}
    else{save.wbW=wkId();save.gems=(save.gems||0)+WB.g;save.iapGems=(save.iapGems||0)+WB.g;save.pearls=(save.pearls||0)+WB.p;ITEMS.forEach(function(it){save.items[it.id]=(save.items[it.id]||0)+WB.n});persist();buzz([30,40,60]);banner(T('이번 주 묶음을 받았어요!'),T('보석 +')+WB.g+' · '+T('진주 +')+nf(WB.p)+' · '+T('부스터 10종 ×5'))}}
  if(N&&N.acknowledgePurchase)N.acknowledgePurchase({purchaseToken:id}).catch(function(){});
  try{if(page==='sea')renderSea();else if(typeof refreshHome==='function')refreshHome(true)}catch(e){}return true};
/* 보석 묶음 첫 구매 2배 */
var iapGrantX2=iapGrant;iapGrant=function(tx){var pk=null,fresh=false;try{pk=tx&&IAP_PACKS.filter(function(p){return p.id===tx.productIdentifier})[0];fresh=!!(pk&&tx.transactionId&&!(save.iapDone&&save.iapDone[String(tx.transactionId)])&&!tx.revocationDate)}catch(e){}
  var r=iapGrantX2.apply(this,arguments);
  try{if(fresh&&save.iapDone&&save.iapDone[String(tx.transactionId)]){if(!save.iapX2)save.iapX2={};if(!save.iapX2[pk.id]){save.iapX2[pk.id]=Date.now();save.gems=(save.gems||0)+pk.n;save.iapGems=(save.iapGems||0)+pk.n;persist();setTimeout(function(){banner(T('첫 구매 보석 2배!'),T('보석 +')+pk.n)},1800);if(page==='sea')renderSea()}}}catch(e){}return r};
/* 상품 불러오기: 특별 상품 5개 */
spLoad=function(){var N=iapNative();if(!SP_ON||!N||SP.tried)return;SP.tried=true;var ids=[];for(var k in SP_ID)ids.push(SP_ID[k]);
  N.getProducts({productIdentifiers:ids}).then(function(r){(r&&r.products||[]).forEach(function(p){IAP.prod[p.identifier]=p});if(page==='sea')renderSea()}).catch(function(){})};
/* 보석 칸에 그리던 특별 상품은 '추천' 칸으로 옮김 */
spRender=function(){};

/* ---------- '추천' 칸 ---------- */
/* '추천'은 다른 곳에서 '기본값'으로 번역돼 있어 따로 '상점 추천' — 번역 없는 언어는 ⭐ */
function hotLbl(){if(LANG==='ko')return '추천';var t=T('상점 추천');return t==='상점 추천'?'⭐':t}
function hotBox(){var b=$('goodsHot');if(b)return b;var acc=$('secAcc');if(!acc)return null;
  var h=document.createElement('h3');h.className='sec';h.id='secHot';h.innerHTML='';h.appendChild(document.createTextNode(hotLbl()+' '));var sm=document.createElement('small');sm.textContent=T('특별 상품')+' · '+T('오늘의 특가');h.appendChild(sm);
  b=document.createElement('div');b.className='goods';b.id='goodsHot';acc.parentNode.insertBefore(h,acc);acc.parentNode.insertBefore(b,acc);
  var nav=document.querySelector('.seanav');if(nav&&!nav.querySelector('[data-go="secHot"]')){var nb=document.createElement('button');nb.type='button';nb.dataset.go='secHot';nb.textContent=hotLbl();nb.addEventListener('click',function(){try{seaJump('secHot',0)}catch(e){}});nav.insertBefore(nb,nav.firstChild)}
  return b}
function dealCard(box,o){var g=document.createElement('div');g.className='good deal'+(o.done?' own':'');var ic=document.createElement('div');ic.className='ico';ic.style.background=o.bg;if(o.num!=null)iconNum(ic,o.num);else ic.textContent=o.ico;
  var nm=document.createElement('b');nm.textContent=o.n;var ds=document.createElement('span');ds.textContent=o.d;var tg=document.createElement('em');tg.className='sp-tag';tg.textContent=o.tag;
  var bt=document.createElement('button');bt.type='button';bt.className='buy';if(o.done){bt.textContent=T('오늘 샀어요');bt.disabled=true}else{bt.appendChild(costEl(o.c));bt.disabled=!canPay(o.c);bt.addEventListener('click',function(){if(!pay(o.c)){try{short(o.c)}catch(e){}return}o.give();if(!save.deal||save.deal.d!==today())save.deal={d:today()};save.deal[o.k]=1;persist();try{buzz([20,30,40])}catch(e){}renderSea()})}
  g.appendChild(ic);g.appendChild(nm);g.appendChild(ds);g.appendChild(tg);g.appendChild(bt);box.appendChild(g)}
function hotRender(){var box=hotBox();if(!box)return;box.textContent='';var NP=iapNative(),web=!NP&&(BUILD!=='release'||!!window.__GF_TEST)&&!window.__shopMock;if(window.__shopMock)NP=1; /* 시험 화면(소개 그림)용 가격 흉내 */
  if(SP_ON&&(NP||web)){spLoad();var has=function(k){return web||!!IAP.prod[SP_ID[k]]},L=[];
    if(spStarterOpen()&&has('starter'))L.push({k:'starter',ico:'🎁',bg:'linear-gradient(180deg,#FFE7A8,#FF9F2E)',n:T('첫 선물 팩'),d:T('보석 ')+SP_ST.g+' · '+T('진주 ')+nf(SP_ST.p)+'\n'+(spLeft()||T('설치 7일 안 · 한 번만'))});
    if(has('pass'))L.push({k:'pass',ico:'🌊',bg:'linear-gradient(180deg,#BFF0FF,#1E8FD6)',n:T('바다 패스'),d:passOn()?(passS().day===today()?T('오늘 보석 받음 · '):'')+passLeft()+T('일 남음'):T('바로 보석 ')+PASS.now+'\n'+T('30일 동안 날마다 보석 50')});
    if(has('bundle'))L.push({k:'bundle',ico:'📦',bg:'linear-gradient(180deg,#FFE0C2,#F07F2E)',n:T('이번 주 묶음'),d:T('보석 ')+WB.g+' · '+T('진주 ')+nf(WB.p)+' · '+T('부스터 10종 ×5')+'\n'+(wbBought()?T('이번 주는 샀어요'):T('한 주에 한 번 · 월요일에 새로')),lock:wbBought()});
    if(has('piggy')){var pg=spPig();L.push({k:'piggy',ico:'🐚',bg:'linear-gradient(180deg,#FFE3F0,#F59AC0)',n:T('진주조개 저금통'),d:T('보석 ')+(pg.g|0)+' / '+SP_PIG.max+'\n'+((pg.g|0)>=SP_PIG.min?T('판을 할 때마다 보석이 쌓여요'):T('보석 ')+SP_PIG.min+T('개부터 깰 수 있어요')),bar:Math.min(1,(pg.g|0)/SP_PIG.max),lock:(pg.g|0)<SP_PIG.min})}
    if(has('noads')||spNoAds())L.push({k:'noads',ico:'⚡',bg:'linear-gradient(180deg,#D7F5FF,#56B6F0)',n:T('광고 없이 보상'),d:T('광고 보고 받던 보상을 영원히 바로 받아요'),own:spNoAds()});
    if(L.length){var h=document.createElement('div');h.className='sp-h';var ht=document.createElement('span');ht.textContent=T('특별 상품');var rb=document.createElement('button');rb.type='button';rb.textContent=T('구매 복원');rb.addEventListener('click',function(){spRestore(rb)});h.appendChild(ht);h.appendChild(rb);box.appendChild(h);
      L.forEach(function(o){var c=spCard(box,null,o);if(web&&c){var b=c.querySelector('.buy');if(b){b.textContent=T('앱에서만');b.disabled=true}}})}}
  /* 오늘의 특가 */var D=save.deal&&save.deal.d===today()?save.deal:{};var h2=document.createElement('div');h2.className='sp-h';var t2=document.createElement('span');t2.textContent=T('오늘의 특가');var s2=document.createElement('small');s2.textContent=T('하루 한 번');s2.style.cssText='font:700 11.5px system-ui,sans-serif;color:#2B6CB0';h2.appendChild(t2);h2.appendChild(s2);box.appendChild(h2);
  dealCard(box,{k:'bag',num:36000,bg:'linear-gradient(180deg,#FFB3D6,#D9488F)',n:T('진주 2배 교환'),d:T('보석을 진주로 바꿔요')+' · 300 → '+nf(36000),tag:'×2',c:{cur:'gems',price:300},done:!!D.bag,give:function(){save.pearls+=36000}});
  dealCard(box,{k:'boost',ico:'×3',bg:'linear-gradient(180deg,#FFF08A,#F0A012)',n:T('부스터 세트 할인'),d:T('부스터 10종을 3개씩 · 40% 할인'),tag:'-40%',c:{cur:'pearls',price:Math.round(4200*.6)},done:!!D.boost,give:function(){ITEMS.forEach(function(it){save.items[it.id]=(save.items[it.id]||0)+3});try{bundleNote()}catch(e){}}})}
/* 보석 묶음 카드에 '첫 구매 2배' 표 */
function x2Tags(){IAP_PACKS.forEach(function(pk){var g=$('iap-'+pk.n);if(!g||(save.iapX2&&save.iapX2[pk.id])||g.querySelector('.sp-tag'))return;g.classList.add('sp');var tg=document.createElement('em');tg.className='sp-tag';tg.textContent=T('첫 구매 2배');g.appendChild(tg);var ds=g.querySelector('span');if(ds)ds.textContent=T('보석 ')+nf(pk.n*2)+' ('+T('첫 구매 2배')+')'})}
(function(){var st=document.createElement('style');st.textContent='#goodsHot .good.sp>span,#goodsHot .good.deal>span{white-space:pre-line}#goodsHot .good.deal{position:relative}#goodsHot .good.deal.own .buy{background:#5CC27A!important;color:#fff}#goodsRs .good.rs2 .rslv{color:#C2410C}';document.head.appendChild(st)})();
var renderSeaHot=renderSea;renderSea=function(){var o=rsLv;rsLv=rsRaw;var r;try{r=renderSeaHot.apply(this,arguments)}finally{rsLv=o} /* 본문 연구 칸은 정수 단계로 그린 뒤 rsRender 가 다시 그림 */try{passTick()}catch(e){}try{rsRender()}catch(e){}try{hotRender()}catch(e){}try{x2Tags()}catch(e){}try{setTimeout(hotSpy,60)}catch(e){}try{var nt=document.querySelector('#secGem~.note');if(nt&&!nt.dataset.fx){nt.dataset.fx=1;nt.textContent=T('보석은 공유하면 하루 한 번 10개를 무료로 받고, 물고기를 처음으로 끝까지 키우면 별 보상으로도 받아요. 보석 전용 물고기·꾸미기·수족관 배경과 소품, 부스터 꾸러미, 에너지 통, 진주 교환에 쓰고, 먹혔을 때 이어하기에도 쓸 수 있어요.')}}catch(e){}return r};
/* 바로가기 줄 주황 표시: 본문은 꾸미기~보석만 보므로 '추천' 칸 위에 있을 땐 추천을 켬 */
function hotSpy(){var nav=document.querySelector('.seanav'),a=$('secAcc');if(!nav||!a||!$('secHot'))return;if(a.getBoundingClientRect().top>nav.getBoundingClientRect().bottom+40)Array.prototype.forEach.call(nav.querySelectorAll('button'),function(b){b.classList.toggle('on',b.dataset.go==='secHot')})}
(function(){var s=$('sea');if(s)s.addEventListener('scroll',function(){requestAnimationFrame(function(){requestAnimationFrame(hotSpy)})},{passive:true})})();
/* ===== 11/30 늑구 '쭉 내리니까 맨 밑 보석템 찾기 힘들 것 같다' → 상점을 탭으로: 바로가기 줄을 누르면 그 칸만 보임(긴 스크롤 없음) =====
   칸 = h3.sec 하나 + 다음 h3.sec 전까지 형제들. 처음엔 '추천'(마지막으로 본 탭은 save.shTab 에 기억). seaJump 를 부르는 다른 곳(예: 연구로 가기)도 탭으로 바뀜 */
var SH_TAB=null;
function shGroups(){var pn=document.querySelector('#sea .panel');if(!pn)return null;var G={},cur=null;Array.prototype.forEach.call(pn.children,function(e){if(e.tagName==='H3'&&e.classList.contains('sec')&&e.id){cur=e.id;G[cur]=[]}if(cur)G[cur].push(e)});return G}
function shTab(id){var G=shGroups();if(!G||!G[id])return false;SH_TAB=id;try{save.shTab=id}catch(e){}
  for(var k in G)G[k].forEach(function(e){if(k===id){if(e.dataset.shHid){e.hidden=false;delete e.dataset.shHid}}else if(!e.hidden){e.hidden=true;e.dataset.shHid='1'}});
  shNav();return true}
function shNav(){var nav=document.querySelector('.seanav');if(!nav||!SH_TAB)return;Array.prototype.forEach.call(nav.querySelectorAll('button'),function(b){b.classList.toggle('on',b.dataset.go===SH_TAB)})}
var seaJumpT=seaJump;seaJump=function(id,k){if(k)return;hotBox();if(shTab(id)){var s=$('sea');if(s)s.scrollTo({top:0,behavior:'auto'});return}return seaJumpT.apply(this,arguments)};
/* 본문 스크롤 표시(지금 보는 칸 주황)가 숨긴 칸 때문에 헷갈리지 않게 → 늘 지금 탭 */
hotSpy=function(){shNav()};
(function(){var st=document.createElement('style');st.textContent='#sea .panel>h3.sec{margin-top:10px}';document.head.appendChild(st)})();
var renderSeaTab=renderSea;renderSea=function(){var r=renderSeaTab.apply(this,arguments);try{hotBox();var G=shGroups(),t=SH_TAB||save.shTab||'secHot';if(!G||!G[t])t='secHot';shTab(t)}catch(e){}return r};
/* 앱을 켤 때: 상품 불러오기 · 패스 오늘 보석 */
setTimeout(function(){try{if(iapNative()){iapInit();spLoad()}}catch(e){}try{passTick()}catch(e){}},3000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(function(){try{passTick()}catch(e){}},800)});
if(BUILD!=='release'||window.__GF_TEST)window.__shop={mock:function(){var P={ko:['₩3,300','₩7,700','₩3,300','₩5,500','₩7,700'],ja:['¥400','¥900','¥400','¥700','¥900']}[LANG]||['$2.99','$5.99','$2.99','$4.99','$5.99'];['starter','noads','piggy','pass','bundle'].forEach(function(k,j){IAP.prod[SP_ID[k]]={identifier:SP_ID[k],priceString:P[j]}});window.__shopMock=1;renderSea()},pass:passS,passTick:passTick,grant:function(k){var id=k.indexOf('com.')===0?k:SP_ID[k];var tx={transactionId:'t'+Date.now()+Math.random(),productIdentifier:id};if(spPack(id))return spGrant(tx);return iapGrant(tx)},hot:hotRender}; /* 시험판에서만 */
})();
