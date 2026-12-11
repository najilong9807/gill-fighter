/* 아가미파이터 안드로이드 전용 보정 (빌드 때 ci/android_prep.py 가 게임 본문 스크립트 맨 끝, 같은 범위 안에 넣는다. iOS 빌드에는 들어가지 않음)
   ① 뒤로가기 버튼  ② 보석 결제 '소비' 처리(다시 살 수 있게)  ③ 스토어 주소를 구글 플레이로 */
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

  /* ② 결제: 게임은 '보석 지급 → acknowledgePurchase' 순서. 안드로이드에서 보석은 소비형이라
        확인(acknowledge)만 하면 같은 상품을 다시 못 산다 → 지급 뒤 consumePurchase 로 바꿔 부른다.
        (안드로이드에서 transactionId 는 purchaseToken 과 같은 값) */
  try{var N=C.Plugins&&C.Plugins.NativePurchases;
    if(N&&N.consumePurchase&&!N.__gfAnd){N.__gfAnd=1;
      var ack=N.acknowledgePurchase&&N.acknowledgePurchase.bind(N);
      N.acknowledgePurchase=function(o){cr('aiap:consume');
        return N.consumePurchase({purchaseToken:o&&o.purchaseToken}).catch(function(e){cr('aiap:cFail');if(ack)return ack(o);throw e})};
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
})();
