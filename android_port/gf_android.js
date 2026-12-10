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
  try{var wo=window.open;window.open=function(u){var a=Array.prototype.slice.call(arguments);if(typeof u==='string'&&u.indexOf('apps.apple.com')>=0)a[0]=PLAY;return wo.apply(window,a)}}catch(e){}
})();
