/* ===== 1.1.37 업데이트 소개(프롤로그처럼) — 11/30 늑구 '바뀌는 부분이 많으니 장면 스샷으로 한 번 소개하고 넘어가기' =====
   - 1.1.37 이상으로 처음 켠 '이미 하던 사람'에게 한 번: 소식 창(newsOpen) 대신 장면 7장(화면 그림 + 제목 + 한 줄) → 마지막에 '시작하기' · '전체 소식'
   - 그림: svart/up137_<장면>_<언어>.webp (그 언어로 실제 게임을 찍은 것 · 없으면 en) — work/tools/web/up137_shots.js 로 만듦
   - 다시 보기: 설정 › 업데이트 소식에서 1.1.37 을 열면 같은 소개(newsOpen) · 시험 window.__up137.show() ===== */
(function(){
var UPV='1.1.37';
var PG=[{k:'puzzle',t:'🧩 새 모드: 먹이사슬 퍼즐',d:'작은 물고기를 떨어뜨려 한 단계 큰 물고기에게 먹여요 · 고래상어까지 키워 바다로!'},
  {k:'stage',t:'⭐ 퍼즐 스테이지',d:'단계마다 목표를 채우고 별 3개에 도전해요 · 클래식은 나갔다 와도 그대로 이어서'},
  {k:'hold',t:'⏸ 싱글 이어하기',d:'멈춤 › 저장하고 나가기 — 다음에 그 크기 그대로 에너지 없이 이어서 해요'},
  {k:'shop',t:'🛍 새 상점',d:'위 탭으로 바로 찾고, 추천에서 오늘의 특가와 특별 상품을 만나요'},
  {k:'research',t:'🔬 바다 연구 20단계',d:'연구가 20단계까지 · 대전 · 탐험 · 퍼즐 · 수족관을 키우는 새 연구 6종'},
  {k:'rank',t:'🏆 랭킹 정리',d:'싱글 · 대전 · 심해 · 퍼즐 네 칸 · 퍼즐은 클래식과 스테이지 랭킹'},
  {k:'town',t:'🏘 더 부드러운 마을',d:'큰 마을도 덜 버벅이고, 화면을 돌려도 물고기가 앞으로 헤엄쳐요'}];
var LANGS='ko en ja es vi ar ca cs da de el fi fr he hi hr hu id it ms nl no pl pt ro ru sk sv th tr uk zhs zht'.split(' ');
function lg(){var l=(typeof SUBL==='string'&&SUBL)||LANG;return LANGS.indexOf(l)>=0?l:'en'}
function img(k){return 'svart/up137_'+k+'_'+lg()+'.webp'}
var st=document.createElement('style');st.textContent='#up137{position:fixed;inset:0;z-index:80;background:radial-gradient(circle at 50% 30%,#1F6FB0 0,#0B2C4A 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(14px + env(safe-area-inset-top,0px)) 16px calc(16px + env(safe-area-inset-bottom,0px));color:#fff;font-family:Jua,sans-serif;touch-action:pan-y}'+
 '#up137 .uh{font-size:13px;letter-spacing:.06em;color:#9FD8FF;margin-bottom:6px}#up137 .uf{position:relative;width:min(62vw,270px,calc((100vh - 290px)*.462));aspect-ratio:390/844;border-radius:26px;border:4px solid #fff;box-shadow:0 10px 0 rgba(0,0,0,.25),0 0 0 7px rgba(255,255,255,.12);overflow:hidden;background:#123}'+
 '#up137 .uf img{width:100%;height:100%;object-fit:cover;display:block}#up137 .uf img.out{opacity:0}#up137 .uf img{transition:opacity .25s}#up137 h2{margin:14px 0 4px;font-size:clamp(20px,5.6vw,26px);font-weight:400;text-align:center;-webkit-text-stroke:0;text-shadow:0 2px 0 rgba(0,0,0,.35)}'+
 '#up137 p{margin:0 auto;max-width:330px;font-size:15px;line-height:1.4;text-align:center;color:#DDF2FF;min-height:2.8em}#up137 .ud{display:flex;gap:7px;margin:12px 0}#up137 .ud i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.35)}#up137 .ud i.on{background:#FFD23F;width:20px;border-radius:5px}'+
 '#up137 .ub{display:flex;gap:10px;width:min(100%,340px)}#up137 .ub .btn{flex:1}#up137 .us{position:absolute;right:calc(14px + env(safe-area-inset-right,0px));top:calc(12px + env(safe-area-inset-top,0px));background:rgba(255,255,255,.16);border:0;color:#fff;font:700 13px system-ui,sans-serif;padding:7px 12px;border-radius:999px}#up137 .ul{background:none;border:0;color:#9FD8FF;font:700 13px system-ui,sans-serif;text-decoration:underline;margin-top:10px}';
document.head.appendChild(st);
var el=null,i=0,after=null;
function close(){if(!el)return;el.remove();el=null;try{save.up137=Date.now();persist()}catch(e){}if(after){var a=after;after=null;try{a()}catch(e){}}}
function draw(){var p=PG[i],im=el.querySelector('img');im.classList.add('out');var nu=new Image();nu.onload=nu.onerror=function(){im.src=nu.naturalWidth?nu.src:img(p.k).replace(/_[a-z]+\.webp$/,'_en.webp');im.alt=T(p.t);im.classList.remove('out')};nu.src=img(p.k);
  el.querySelector('h2').textContent=T(p.t);el.querySelector('p').textContent=T(p.d);
  Array.prototype.forEach.call(el.querySelectorAll('.ud i'),function(d,k){d.className=k===i?'on':''});
  var last=i===PG.length-1;el.querySelector('.un').textContent=last?T('시작하기'):T('다음');el.querySelector('.up').hidden=i===0;el.querySelector('.ul').hidden=!last;el.querySelector('.us').hidden=last}
function go(d){var n=i+d;if(n<0)return;if(n>=PG.length){close();return}i=n;try{buzz(8)}catch(e){}draw()}
function show(cb){if(el)return;after=cb||null;i=0;el=document.createElement('div');el.id='up137';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
  el.innerHTML='<button type="button" class="us"></button><div class="uh"></div><div class="uf"><img alt=""></div><h2></h2><p></p><div class="ud">'+PG.map(function(){return '<i></i>'}).join('')+'</div><div class="ub"><button type="button" class="btn ghost up"></button><button type="button" class="btn un"></button></div><button type="button" class="ul"></button>';
  document.body.appendChild(el);el.querySelector('.uh').textContent=UPV+' '+T('새로워진 바다');el.querySelector('.us').textContent=T('건너뛰기');el.querySelector('.up').textContent=T('이전');el.querySelector('.ul').textContent=T('전체 소식 보기');
  el.querySelector('.un').onclick=function(){go(1)};el.querySelector('.up').onclick=function(){go(-1)};el.querySelector('.us').onclick=close;
  el.querySelector('.ul').onclick=function(){after=function(){setTimeout(function(){try{newsOpenU(UPV)}catch(e){}},300)};close()};
  var sx=null;el.addEventListener('pointerdown',function(e){sx=e.clientX});el.addEventListener('pointerup',function(e){if(sx==null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>50)go(dx<0?1:-1)});
  PG.forEach(function(p){var q=new Image();q.src=img(p.k)});draw();try{crumb('up137')}catch(e){}}
/* 소식 창 대신 소개 → 끝나면 다음 소식(건너뛴 버전 소식)이 있으면 이어서 */
var newsOpenU=newsOpen;newsOpen=function(v){if(v===UPV&&!el&&!save.up137){show(function(){if(NEWS_Q.length){var nv=NEWS_Q.shift();setTimeout(function(){newsOpenU(nv)},350)}else setTimeout(function(){try{updShow()}catch(e){}},600)});return true}return newsOpenU.apply(this,arguments)};
/* 돌아왔을 때 보상 · 출석 등과 소식이 같이 있으면 '어서 오세요' 창(welShow)에 소식이 들어감 → 1.1.37 소식은 빼고 소개를 먼저, 끝나면 나머지 창 */
try{var welShowU=welShow;welShow=function(news,away,got,rows){if(news&&news.indexOf(UPV)>=0&&!el&&!save.up137){var rest=news.filter(function(v){return v!==UPV}),nn=rest.length?rest:null;show(function(){if(nn||away||(got&&got.length)||(rows&&rows.length))setTimeout(function(){try{welShowU(nn,away,got,rows)}catch(e){}},300)});return}return welShowU.apply(this,arguments)}}catch(e){}
/* 1.1.37 소식 줄(설정 › 업데이트 소식 · 스토어 글과 같은 내용) */
try{NEWS[UPV]=['🧩 새 모드 「먹이사슬 퍼즐」: 클래식(나갔다 와도 이어서) · 스테이지(목표 · 별 3개)','⏸ 싱글 기록 도전: 멈춤 › 저장하고 나가기 → 다음에 그대로 이어서','🛍 상점 새 단장: 탭으로 바로 찾기 · 추천 · 오늘의 특가 · 바다 패스 · 이번 주 묶음 · 보석 첫 구매 2배','🔬 바다 연구 20단계 + 새 연구 6종','🏆 랭킹: 싱글 · 대전 · 심해 · 퍼즐 네 칸','🏘 마을이 더 부드러워지고, 화면을 돌려도 물고기가 앞으로 헤엄쳐요']}catch(e){}
if(BUILD!=='release'||window.__GF_TEST)window.__up137={show:show,go:go,pages:PG};
})();
