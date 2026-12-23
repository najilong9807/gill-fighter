/* 아가미파이터 안드로이드 전용 보정 (빌드 때 ci/android_prep.py 가 게임 본문 스크립트 맨 끝, 같은 범위 안에 넣는다. iOS 빌드에는 들어가지 않음)
   ① 뒤로가기 버튼  ② 결제(소비 · 확인 · 대기 거래)  ③ 스토어 주소를 구글 플레이로  ④ 문구  ⑤ 애플 전용 단추  ⑥ 새 버전 안내  ⑦ 광고 단위 ID  ⑧ 아동용 광고 설정(가족 정책)  ⑨ 닉네임 필터 강화 */
(function(){
  var C=window.Capacitor;
  try{if(!(C&&C.getPlatform&&C.getPlatform()==='android'))return}catch(e){return}
  var PLAY='https://play.google.com/store/apps/details?id=com.gillfighter.game';
  function cr(s){try{if(typeof crumb==='function')crumb(s)}catch(e){}}

  /* ① 뒤로가기: 판 도중 → 멈춤 창 / 멈춤 창 → 계속 / 다른 탭 → 홈 / 홈 → 앱 내리기(끄지 않음) */
  var App=C.Plugins&&C.Plugins.App;
  function topOverlay(){var o=document.querySelectorAll('.overlay'),t=null;for(var i=0;i<o.length;i++){var e=o[i];if(!e.hidden&&e.offsetParent!==null)t=e}return t}
  function onBack(){try{
    if(typeof state!=='undefined'){
      if(state==='play'){cr('abk:pause');if(typeof pauseRun==='function')pauseRun();return}
      if(state==='pause'){cr('abk:resume');if(typeof resumeRun==='function')resumeRun();return}
    }
    var ov=topOverlay();
    if(ov){var x=ov.querySelector('[data-close],.close,.x,[data-x]');cr('abk:ov:'+(ov.id||'?')+(x?':x':''));if(x)x.click();return}
    if(typeof page!=='undefined'&&page!=='home'&&typeof showTab==='function'){cr('abk:home');showTab('home');return}
    cr('abk:min');if(App&&App.minimizeApp)App.minimizeApp()
  }catch(e){}}
  try{if(App&&App.addListener){var h=App.addListener('backButton',onBack);if(h&&h.catch)h.catch(function(){})}}catch(e){}
  window.GF_ANDROID_BACK=onBack; /* 시험용 */
  window.GF_ANDROID_DBG=function(tab){try{if(tab&&typeof showTab==='function')showTab(tab)}catch(e){}return {page:typeof page!=='undefined'?page:null,state:typeof state!=='undefined'?state:null,store:typeof storeUrl==='function'?storeUrl():null,url:typeof STORE_URL!=='undefined'?STORE_URL:null,pause:typeof pauseRun,resume:typeof resumeRun,bc:(typeof CR!=='undefined'&&CR.bc||[]).slice(-6)}};

  /* ② 결제(구글 플레이). 게임은 '지급 → acknowledgePurchase' 순서이고 상품을 가리지 않는다. 안드로이드에서는
        - 소모성(보석 묶음 · 첫 선물 팩 · 저금통 · 바다 패스 · 이번 주 묶음)은 지급 뒤 '소비'해야 다시 살 수 있다 → consumePurchase
        - 비소모성(광고 없이 보상)은 소비하면 구매 기록이 사라져 복원이 안 된다 → 확인(acknowledge)만
        - 결제가 아직 '대기'(편의점 · 현금 결제 등, purchaseState 가 1 이 아님)인 거래는 지급하지 않는다(결제가 끝나면 다시 온다)
        - 소비가 실패한 거래(통신 끊김 등)는 앱으로 돌아올 때 다시 조회해 마저 소비한다(안 그러면 같은 상품을 다시 못 산다)
        - 어떤 상품인지 모르는 거래는 소비하지 않고 확인만 한다(비소모성을 잘못 소비하지 않게)
        (안드로이드에서 transactionId 는 purchaseToken 과 같은 값) */
  try{var N=C.Plugins&&C.Plugins.NativePurchases;
    if(N&&N.consumePurchase&&!N.__gfAnd){N.__gfAnd=1;
      var CONS={},tp={};['gems100','gems350','gems800','gems1800','starter','piggy','pass30','weekbundle'].forEach(function(k){CONS['com.gillfighter.game.'+k]=1});
      var paid=function(tx){return !tx||tx.purchaseState==null||String(tx.purchaseState)==='1'};
      var note=function(tx){try{if(tx&&tx.productIdentifier){if(tx.purchaseToken)tp[String(tx.purchaseToken)]=tx.productIdentifier;if(tx.transactionId)tp[String(tx.transactionId)]=tx.productIdentifier}}catch(e){}return tx};
      var pp=N.purchaseProduct&&N.purchaseProduct.bind(N);
      var swT=0,sweep=function(){try{var now=Date.now();if(now-swT<30000||!N.getPurchases||typeof iapGrant!=='function'||typeof iapPack!=='function')return;swT=now;
        N.getPurchases({}).then(function(r){(r&&r.purchases||[]).forEach(function(tx){try{if(iapPack(tx.productIdentifier))iapGrant(tx)}catch(e){}})}).catch(function(){})}catch(e){}};
      if(pp)N.purchaseProduct=function(o){return pp(o).then(function(tx){if(!paid(tx)){cr('aiap:pend');throw new Error('Purchase is pending')}return note(tx)},function(e){if(!/cancel/i.test(String(e&&e.message||e||'')))setTimeout(sweep,800);throw e})};
      document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(sweep,1500)});
      var gp=N.getPurchases&&N.getPurchases.bind(N);
      if(gp)N.getPurchases=function(o){return gp(o).then(function(r){if(r&&r.purchases&&r.purchases.filter){r.purchases=r.purchases.filter(paid);r.purchases.forEach(note)}return r})};
      var al=N.addListener&&N.addListener.bind(N);
      if(al)N.addListener=function(ev,fn){if(ev!=='transactionUpdated'||typeof fn!=='function')return al.apply(null,arguments);
        return al(ev,function(tx){if(!paid(tx)){cr('aiap:pend');return}note(tx);return fn(tx)})};
      var ack=N.acknowledgePurchase&&N.acknowledgePurchase.bind(N);
      N.acknowledgePurchase=function(o){var t=o&&o.purchaseToken;
        if(CONS[tp[String(t)]]!==1){cr('aiap:ack');return ack?ack(o):Promise.resolve()}
        cr('aiap:consume');
        return N.consumePurchase({purchaseToken:t}).catch(function(e){cr('aiap:cFail');if(ack)return ack(o);throw e})};
    }}catch(e){}

  /* ③ 스토어 주소: App Store 주소가 열리려 하면 구글 플레이 주소로 */
  try{if(typeof STORE_URL!=='undefined')STORE_URL=PLAY;if(typeof storeUrl==='function')storeUrl=function(){return PLAY}}catch(e){}
  try{var wo=window.open;window.open=function(u){var a=Array.prototype.slice.call(arguments);var ap=typeof u==='string'&&u.indexOf('apps.apple.com')>=0;if(ap)a[0]=PLAY;var w=wo.apply(window,a);
    if(ap&&!w){try{location.href=PLAY}catch(e){}return {}} /* 창이 안 열려도 부른 쪽이 애플 주소로 넘어가지 않게 */
    return w}}catch(e){}

  /* ④ 문구: 안드로이드에서 맞지 않는 '앱스토어 · 아이폰' 글자 3곳(평가 안내 · 알림 설정 안내 · 자랑 카드).
        번역표는 그대로 두고, 이 세 문구만 T() 결과에서 스토어 이름 · 기기 이름을 바꾼다(언어 32개 공통). */
  try{
    var STO=[[/(u|na) App Storeu/,'na Google Playu'],[/(^| )i App Store/,'$1på Google Play'],['on the App Store','on Google Play'],['en la App Store','en Google Play'],['na App Store','no Google Play'],
      ["sull'App Store",'su Google Play'],["l'App Store",'Google Play'],['in de App Store','in Google Play'],['im App Store','bei Google Play'],
      ['v App Storu','na Google Play'],['App Storeen','Google Playhin'],['App Storesta','Google Playsta'],['az App Store-ban','a Google Playen'],
      ["App Store'da","Google Play'de"],['App Store','Google Play'],['앱스토어','구글 플레이']];
    var fSto=function(v){for(var i=0;i<STO.length;i++)v=v.replace(STO[i][0],STO[i][1]);return v};
    var fSet=function(v){return v.replace('아이폰 설정','휴대폰 설정').replace(/ (de l'|del |do |di )iPhone/,'').replace(' של האייפון','')
      .replace(/ iPhon(e’a|u|e)(?= ›)/,'').replace(/iPhone-(.)/,function(m,c){return c.toUpperCase()}).replace(/iPhone(n|の)? ?/,'').replace('من إعدادات ›','من الإعدادات ›')};
    var AK={'재미있었다면 앱스토어에 별점을 남겨 주세요':fSto,'App Store에서 「아가미 파이터」 · 같이 해요!':fSto,'아이폰 설정 › 아가미 파이터 › 알림에서 켤 수 있어요':fSet};
    if(typeof T==='function'){var T0=T;T=function(s){var v=T0(s),f=AK.hasOwnProperty(s)&&AK[s];return f&&typeof v==='string'?f(v):v};window.GF_ANDROID_T=function(s){return T(s)}} /* 시험용 */
  }catch(e){}

  /* ⑤ 애플 전용 단추: 'Apple 계정 연동 · Apple로 불러오기'(설정 › 저장)와 Game Center 순위표 단추는
        플러그인이 있을 때만 생긴다. 안드로이드에서는 플러그인이 잡히더라도 없는 것으로 본다. */
  try{if(typeof applePlug==='function')applePlug=function(){return null}}catch(e){}
  try{if(typeof gcPlug==='function')gcPlug=function(){return null}}catch(e){}
  try{var gb=document.getElementById('gcBtn');if(gb&&gb.parentNode)gb.parentNode.removeChild(gb)}catch(e){}

  /* ⑥ 새 버전 안내: 게임은 App Store 버전을 조회해 '새 버전' 띠를 띄운다. 안드로이드에서는 조회하지 않는다
        (구글 플레이에 올라간 버전과 다를 수 있음. 플레이용 안내는 따로 만들 때까지 끔). */
  try{if(typeof updCheck==='function')updCheck=function(){}}catch(e){}

  /* ⑦ 광고: 보상형 광고 단위 ID 는 빌드 때 넣는다(ci/android_prep.py 가 아래 자리표시를 저장소 변수 ADMOB_ANDROID_REWARD_ID 로 바꾼다).
        값이 없으면 게임에 든 구글 시험용 ID 그대로(광고 수익 없음 → 출시용 검사에서 막힘). 모양이 틀린 값은 빌드가 실패한다. */
  try{var RW='__GF_ADMOB_REWARD__';if(/^ca-app-pub-\d{16}\/\d{6,}$/.test(RW)&&typeof ADS!=='undefined'&&ADS.android)ADS.android.reward=RW}catch(e){}
  window.GF_ANDROID_AD=function(){try{return ADS.android.reward}catch(e){return null}}; /* 시험용 */

  /* ⑧ 가족 정책(구글 플레이 대상 연령에 아동 포함): 모든 이용자를 아동으로 보고 광고를 요청한다.
        COPPA 아동 대상 표시(TFCD) · EU 동의 연령 미만 표시(TFUA) · 광고 등급 '전체 이용가'만. 광고는 원래부터 비개인화(npa)로만 요청한다.
        게임은 AdMob 플러그인을 adNative() 로 매번 가져와 initialize 를 부른다. 두 겹으로 막는다:
        (가) 게임 함수 adNative 를 감싼 것으로 바꾼다(같은 범위에서 이름으로 부르므로 항상 적용)
        (나) Capacitor.Plugins.AdMob 자리도 감싼 것으로 바꾼다(다른 곳에서 바로 꺼내 써도 적용)
        플러그인 Proxy 는 없는 이름에도 함수를 돌려주므로 감쌌는지는 '값이 1 인지'로만 본다. */
  var KID={tagForChildDirectedTreatment:true,tagForUnderAgeOfConsent:true,maxAdContentRating:'General'},kidW=null,kidO=null;
  function kidWrap(AM){if(!AM)return AM;if(AM.__gfKid===1)return AM;if(kidO===AM&&kidW)return kidW;
    var kInit=function(o){var p={},k;o=o||{};for(k in o)if(Object.prototype.hasOwnProperty.call(o,k))p[k]=o[k];for(k in KID)p[k]=KID[k];cr('aad:kid');return AM.initialize(p)};
    kidO=AM;kidW=new Proxy(AM,{get:function(t,p){if(p==='__gfKid')return 1;if(p==='initialize')return kInit;var v=t[p];return typeof v==='function'?v.bind(t):v}});return kidW}
  try{if(typeof adNative==='function'){var an0=adNative;adNative=function(){return kidWrap(an0())}}else cr('aad:noAN')}catch(e){cr('aad:anErr')}
  try{var PL=C.Plugins,AM=PL&&PL.AdMob;
    if(AM&&AM.__gfKid!==1){var W=kidWrap(AM);
      try{PL.AdMob=W}catch(e){}
      if(PL.AdMob!==W){try{Object.defineProperty(PL,'AdMob',{value:W,configurable:true,writable:true,enumerable:true})}catch(e){}}
      if(PL.AdMob!==W)cr('aad:kidFail');
    }
  }catch(e){cr('aad:kidErr')}
  window.GF_ANDROID_KID=function(){try{var a=typeof adNative==='function'?adNative():null;return {adNative:!!(a&&a.__gfKid===1),plugins:!!(C.Plugins.AdMob&&C.Plugins.AdMob.__gfKid===1),opts:KID}}catch(e){return null}}; /* 시험용 */

  /* ⑨ 닉네임 필터 강화(가족 정책): 게임의 badName 은 입력 경고 · 내 이름 · 순위표 · 대전 상대 이름에 모두 쓰인다.
        여기서 감싸 (가) 욕설 · 성적 표현 낱말을 늘리고(여러 언어) (나) 0→o 같은 숫자 바꿔 쓰기 · 전각 글자 우회를 잡고
        (다) 전화번호 · 이메일 · 주소(URL) · 메신저 아이디 같은 개인정보 노출을 막는다. 걸리면 게임이 '물고기'로 바꿔 보여 준다. */
  try{if(typeof badName==='function'&&!badName.__gf9){
    var NB=['씹','씨빨','시빨','썅','쌍놈','쌍년','창녀','걸레','느개비','니애미','앰창','엄창','염병','옘병','김치녀','보빨','꼬추','야짤','벗방','자살','죽어','죽여','뒤져','디져',
      'sibal','ssibal','tlqkf','qudtls','whssk','rotorl',
      'asshole','bastard','retard','faggot','motherf','wtf','stfu','suicide','killyou','penis','vagina','boobs','tits','naked','hentai','milf','jizz','dildo','blowjob','handjob','orgasm','fck','phuck','biatch','terrorist',
      'mierda','pendejo','cabron','joder','coño','caralho','scheisse','scheiße','fotze','wichser','putain','salope','connard','cazzo','stronzo','vaffanculo','kurwa','pizda','blyat','блять','сука','хуй','пизд','ебат','sikerim','orospu','siktir','死ね','ちんこ','まんこ','ちんぽ','セックス','傻逼','操你','他妈','鸡巴'];
    /* 짧아서 다른 낱말 안에 잘 섞이는 것(성기사 · 한남동 · 메갈로돈 · instant · thorny · Nudel 등)은 이름 전체가 같을 때만 막는다 */
    var NX=['성기','등신','한남','메갈','자위','살인','디코','insta','horny','nude','kys','puta','thot','foda','kkk','merda','merde','naver'];
    /* 정상 낱말 속에 욕이 끼어 있는 경우(Grape · Shiitake · Merdeka · Canaveral 등)는 먼저 지우고 검사한다 */
    var OK=['grape','drape','scrape','therap','shiitake','merdeka','canaveral','kkkk'];
    var NP=['kakao','katalk','카톡','카카오','오픈채팅','오픈톡','instagram','인스타','tiktok','틱톡','discord','디스코드','telegram','텔레그램','snapchat','스냅챗','whatsapp','wechat','위챗','youtube','유튜브','facebook','페북','twitch','트위치','gmail','네이버','번호','전화','폰번','주소','공일공','디엠'];
    var LT={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','8':'b','@':'a','$':'s','а':'a','е':'e','о':'o','р':'p','с':'c','у':'y','х':'x','к':'k','і':'i','ѕ':'s'};
    var nz=function(s){s=String(s||'');try{s=s.normalize('NFKC')}catch(e){}return s.toLowerCase().replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g,'')};
    var RL=null;try{RL=new RegExp('[^\\p{L}]','gu')}catch(e){}
    var lt=function(s){return RL?s.replace(RL,''):s.replace(/[\s\d!-\/:-@\[-`{-~]/g,'').replace(/[\ud800-\udfff\u2600-\u27bf\ufe0f]/g,'')};
    var rp=function(s){return s.replace(/(.)\1+/g,'$1')};                                          /* 낱말 목록용 */
    var r3=function(s){return s.replace(/(.)\1{2,}/g,'$1')};                                      /* 이름: 세 번 이상 반복만 줄임(fuuuck → fuck, Fuuka 는 그대로) */
    var ok=function(v){for(var i=0;i<OK.length;i++)v=v.split(OK[i]).join('|');return v};
    var lk=function(s){return s.replace(/[0134578@$аеорсухкіѕ]/g,function(c){return LT[c]})};
    var prep=function(L){var o=[],i,w;for(i=0;i<L.length;i++){w=lt(nz(L[i]));if(!w)continue;o.push(w);if(rp(w)!==w&&rp(w).length>=5)o.push(rp(w))}return o};
    var WS=prep(BAD_WORDS.concat(NB,NP)),WX=prep(NX),cache={},cn=0;
    var chk=function(n){
      var s=nz(n);if(!s)return false;
      if(/@|https?|www\.|\.(com|net|org|kr|io|me|gg|ly)\b/.test(s))return true;            /* 이메일 · 주소 */
      if((s.match(/[0-9]/g)||[]).length>=5)return true;                                      /* 전화번호 같은 긴 숫자 */
      if(/insta(?![a-z])|(^|[^a-z])(ig|dc|kt)[_.:]/.test(s))return true;                     /* insta_아이디 · ig:아이디 */
      var a=ok(lt(s)),b=ok(lt(lk(s))),V=[a,b,r3(a),r3(b)],i,j;
      for(j=0;j<V.length;j++){if(!V[j])continue;
        for(i=0;i<WS.length;i++)if(V[j].indexOf(WS[i])>=0)return true;
        for(i=0;i<WX.length;i++)if(V[j]===WX[i])return true}
      return false};
    badName=function(n){var k=String(n||'');if(Object.prototype.hasOwnProperty.call(cache,k))return cache[k];   /* 매 프레임 불리므로 결과를 기억 */
      if(++cn>300){cache={};cn=1}return cache[k]=chk(k)};
    badName.__gf9=1;cr('nick:f9');
  }}catch(e){cr('nick:f9Err')}
})();
