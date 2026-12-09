// ===== 1.1.42 손맛 2차(fx-juice): 싱글 연구 4종 · 기술 이펙트/알림 · 먹는 맛 · 배경 섞기 — 원래 브랜치에선 sea_1142.js 이름이었음 =====
/* ===== 1.1.42 싱글 바다 연구 4종 + 기술 이펙트 · 리밸런싱 — 12/9 늑구 '싱글 바다연구 내용 좀 더 추가하고 기술 이펙트나 기술 리밸런싱'
   [데이터 30일] 기술 기록(kind sk): 떼 분신(멸치 · 처음 물고기)이 판의 70%. 5판 이하 신규는 절반(159/305)이 기술을 한 번도 안 누름.
     누른 판 중간 51초 · 18.6cm vs 안 누른 판 42초 · 9.8cm → 누르게 만들고, 누르면 확실히 살아나게.
   [기술]
   - 기술 쓸 때(싱글): 내 물고기 위에 기술 이름이 톡 튀어나오고 기술 색 고리
   - 떼 분신(decoy): 누르면 0.35초 짧게 튀어나감(도망) · 큰 물고기가 분신을 물면 '속았다!' 1.3초 멍해짐(전엔 분신만 사라짐)
   - 처음 10판: 큰 물고기가 쫓아오는데 기술이 준비돼 있고 이번 판에 아직 안 눌렀으면 기술 단추가 반짝이며 '지금 눌러요!'
   [바다 연구 — 싱글용 4종, 원래 10종 바로 뒤에]
   - 연속 사냥: 5콤보부터 자라는 양 +2%/단계 · 위기 감각: 아슬아슬 느려지는 시간 +6%/단계
   - 도망 지느러미: 큰 물고기가 가까우면 헤엄 속도 +1.5%/단계 · 기록 사냥꾼: 최고 기록을 넘은 판 진주 +4%/단계 ===== */
(function(){
/* ---------- 바다 연구 ---------- */
var NEW=[{id:'combo',name:T('연속 사냥'),unit:T('5콤보부터 자라는 양 +2%'),per:2,ico:'✦',col:'linear-gradient(180deg,#FFE27A,#FF7A3D)'},
  {id:'near',name:T('위기 감각'),unit:T('아슬아슬 느려지는 시간 +6%'),per:6,ico:'!',col:'linear-gradient(180deg,#FFC2CB,#E84A5F)'},
  {id:'flee',name:T('도망 지느러미'),unit:T('큰 물고기가 가까우면 헤엄 속도 +1.5%'),per:1.5,ico:'»',col:'linear-gradient(180deg,#C2F5FF,#2B8FD8)'},
  {id:'record',name:T('기록 사냥꾼'),unit:T('최고 기록을 넘은 판 진주 +4%'),per:4,ico:'★',col:'linear-gradient(180deg,#E3D6FF,#7B5CFF)'}];
var at=10;for(var i=0;i<RESEARCH.length;i++)if(RESEARCH[i].id==='scale'){at=i+1;break}
RESEARCH.splice.apply(RESEARCH,[at,0].concat(NEW));
function single(){return juOn()}
/* 연속 사냥: 이번에 먹으면 5콤보 이상이 되는 한 입은 더 자람(먹이 크기² 에 비례해 자라므로 √) */
var growO=grow;grow=function(preyS,x,y){try{var lv=rsLv('combo');if(lv>0&&single()){var nx=((P.time||0)-JU.cbT<1.5)?JU.cb+1:1;if(nx>=5)preyS*=Math.sqrt(1+.02*lv)}}catch(e){}return growO.apply(this,[preyS,x,y].concat([].slice.call(arguments,3)))};
/* 위기 감각 + 쫓김 감지(도망 지느러미 · 기술 알림에 씀) */
var nearO=juNear;juNear=function(f,d,R){try{if(single()&&d<R+P.s*4+40/zoom)JU.chT=P.time||0}catch(e){}var was=JU.sl;nearO(f,d,R);try{if(JU.sl>0&&!(was>0)){var lv=rsLv('near');if(lv>0)JU.sl*=1+.06*lv}}catch(e){}};
juSpdK=function(){var lv=rsLv('flee');if(!lv||!single()||!(JU.chT>=0)||(P.time||0)-JU.chT>.4)return 1;return 1+.015*lv};
/* 기록 사냥꾼 */
var gainO=runGain;runGain=function(w){var g=gainO.apply(this,arguments);try{var lv=rsLv('record');if(lv>0&&mode==='single'&&P&&!P.surv&&!P.camp&&JU.bestHit)g=Math.round(g*(1+.04*lv))}catch(e){}return g};
var resetO=juReset;juReset=function(){resetO();JU.chT=-9;JU.skN=0;JU.skPop=null;JU.coach=0};

/* ---------- 기술 이펙트 · 떼 분신 ---------- */
var SKC={decoy:'200,240,255',camo:'140,220,170',ink:'120,100,200',dash:'255,236,140',leap:'255,255,255',blink:'190,170,255',shock:'255,230,90',flash:'235,250,255',venom:'150,235,90',bite:'255,79,123',frenzy:'255,79,123',ambush:'255,120,90',slash:'255,120,90',snap:'255,255,255',gulp:'255,255,255',suck:'150,220,255',lure:'255,220,120',gold:'255,214,90',puff:'255,200,120',feast:'255,170,90',scan:'140,255,190',stalk:'200,160,255',slow:'150,200,255',repel:'255,255,255'};
var skO=useSkill;useSkill=function(){var cd0=P&&P.cd,dc0=decoy;skO.apply(this,arguments);try{
  if(!single()||!(P.cd>0)||cd0>0)return; /* 실제로 나간 때만 */
  var L=P.look,col=SKC[L.sk]||'255,255,255';JU.skN=(JU.skN|0)+1;JU.coach=0;skBtn(false);
  JU.skPop={txt:(L.skill||'')+(LANG==='ja'?'！':'!'),col:col,t:.9};
  rings.push({x:P.x,y:P.y,r:P.s*3.4,life:.4,max:.4,col:col});
  if(L.sk==='camo'||L.sk==='ink'){var lost=0,lr=P.s*6+Math.min(cw,ch)/zoom*.35;for(var q=0;q<fish.length;q++){var g=fish[q];if(g.bot||g.s<P.s*1.1||Math.hypot(g.x-P.x,g.y-P.y)>lr+g.s)continue;g.stun=Math.max(g.stun||0,.9);g.vx*=.3;g.vy*=.3;lost++}
    if(lost)texts.push({x:P.x,y:P.y-P.s*2.2,txt:T('따돌렸다!'),life:1})} /* 숨기(11종) · 먹물: 쓰는 순간 가까이 쫓던 큰 물고기가 0.9초 놓침 — 실제 기록에서 숨기는 64% 판이 안 누름, 봇 시험 효과 0% */
  if(L.sk==='decoy'&&decoy&&decoy!==dc0){P.fx.dash=Math.max(P.fx.dash||0,.35);if(!reduce)for(var k=0;k<6;k++)fxs.push({x:P.x+rnd(-1,1)*P.s,y:P.y+rnd(-1,1)*P.s*.6,vy:-P.s*.6,r:P.s*.12,life:.4,col:'#FFFFFF'})}
}catch(e){}};
/* 큰 물고기가 분신을 물면 '속았다!' 멍해짐 — 원래 코드(분신만 사라짐)보다 먼저 확인 */
function decoyCatch(){if(!decoy||!(decoy.t>0)||state!=='play'||mode!=='single'||!P||P.surv||P.camp)return;
  for(var i=0;i<fish.length;i++){var f=fish[i];if(f.s<P.s*1.1||f.stun>0)continue;if(Math.hypot(decoy.x-f.x,decoy.y-f.y)<f.s*.7){
    f.stun=1.3;f.vx*=.2;f.vy*=.2;decoy.t=0;burst(decoy.x,decoy.y,decoy.s,6);rings.push({x:decoy.x,y:decoy.y,r:f.s*1.6,life:.4,max:.4,col:'200,240,255'});
    texts.push({x:f.x,y:f.y-f.s*1.4,txt:T('속았다!'),life:1.1});buzz(12);try{MUS.sfx('gulp',.6)}catch(e){}break}}}
/* 처음 10판: 쫓기는데 기술을 안 쓰면 단추 반짝 + 말풍선 */
var bub=null;
function skBtn(on){var b=$('skill');if(!b)return;b.classList.toggle('juPulse',!!on);if(!on&&bub){bub.remove();bub=null}
  if(on&&!bub){bub=document.createElement('div');bub.className='juBub';bub.textContent=T('지금 눌러요!');document.body.appendChild(bub)}
  if(on&&bub){var r=b.getBoundingClientRect();bub.style.left=Math.round(r.left+r.width/2)+'px';bub.style.top=Math.round(r.top-10)+'px'}}
function coachTick(dt){var on=false;try{if(single()&&!TUT.on&&(save.runs|0)<=10&&!(JU.skN>0)&&P.cd<=0&&!fair()&&(P.time||0)>4&&(P.time||0)-JU.chT<.6){JU.coach=(JU.coach||0)+dt;on=JU.coach>.25}else if(JU.coach>0&&(P.time||0)-JU.chT>1.2)JU.coach=0;else on=JU.coach>.25}catch(e){}
  if(on&&!(JU.skN>0)&&state==='play'){if(!JU.coachSeen){JU.coachSeen=1;try{crumb('skCoach')}catch(e){}}skBtn(true)}else if(bub||($('skill')&&$('skill').classList.contains('juPulse')))skBtn(false)}
var tickO=juTick;juTick=function(dt){try{decoyCatch()}catch(e){}try{coachTick(dt)}catch(e){}try{if(JU.skPop){JU.skPop.t-=dt;if(JU.skPop.t<=0)JU.skPop=null}}catch(e){}return tickO(dt)};
var drawO=juDraw;juDraw=function(){drawO();try{var Q=JU.skPop;if(!Q||!single())return;var k=Q.t/.9,px=(P.x-cam.x)*zoom+cw/2,py=(P.y-cam.y)*zoom+ch/2-Math.max(P.s*P.look.ratio,P.s*.4)*1.9*zoom-86-(1-k)*16,sc=1+Math.max(0,k-.8)*3;
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=Math.min(1,k*3);ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.font=Math.round(20*sc)+'px Jua, "Black Han Sans", sans-serif';
  ctx.lineWidth=6;ctx.strokeStyle='#0B2C4A';ctx.strokeText(Q.txt,px,py);ctx.fillStyle='rgb('+Q.col+')';ctx.fillText(Q.txt,px,py);ctx.restore()}catch(e){}};
try{var st=document.createElement('style');st.textContent='#skill.juPulse{animation:juPulse .7s ease-in-out infinite;box-shadow:0 0 0 4px rgba(255,214,90,.9),0 0 22px rgba(255,214,90,.8)!important}'+
  '@keyframes juPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}'+
  '.juBub{position:fixed;z-index:60;transform:translate(-50%,-100%);background:#FFD23F;color:#0B2C4A;font:16px Jua,"Black Han Sans",sans-serif;padding:6px 12px;border-radius:14px;pointer-events:none;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.25)}'+
  '.juBub:after{content:"";position:absolute;left:50%;bottom:-7px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:#FFD23F}'+
  '@media (prefers-reduced-motion:reduce){#skill.juPulse{animation:none}}';document.head.appendChild(st)}catch(e){}
})();
/* ===== 1.1.42 (12/9 늑구 '물고기도 먹을 맛나게 하고 수심 기본 배경도 랜덤으로') — 싱글 기록 도전 판만 =====
   [먹는 맛] 가까운 먹을 수 있는 물고기에 은은한 빛 · 제일 가까운 한 마리는 '!' 하고 놀람 /
            내 크기 70% 넘는 큰 한 입은 0.06초 멈칫(히트스톱) + 더 크게 눌림 + 물방울 더 + '냠!'
   [배경] 판마다 같은 밝기끼리 순서를 섞음: 얕은 바다(석호 · 산호초, 30% 확률로 하나가 빙하 바다) · 중간(다시마 숲 · 해저 동굴) · 깊은 곳(난파선 · 고래 무덤).
          빛나는 심해 · 열수구 화산은 맨 아래 그대로. 화면 위 수심 이름도 배경을 따라감(물고기 · 어둠 · 서식지 규칙은 그대로) ===== */
(function(){
function single(){return juOn()}
/* ---------- 먹는 맛 ---------- */
var cO=consume;consume=function(f,i){var r=0,x=f.x,y=f.y,s=f.s;try{r=f.s/P.s}catch(e){}var out=cO.apply(this,arguments);
  try{if(single()&&r>=.7&&!P.dead){JU.hs=.06;JU.sq=.25;JU.sqA=.34;burst(x,y,s,8);rings.push({x:x,y:y,r:s*3.4,life:.35,max:.35,col:'255,255,255'});
    texts.push({x:P.x+P.s*1.2,y:P.y-P.s*1.4,txt:T('냠!'),life:.8});if(!reduce)shake=Math.max(shake,.12);buzz([12,18])}else if(single())JU.sqA=.22}catch(e){}return out};
var tkO=juTick;juTick=function(dt){var d=tkO(dt);try{if(JU.hs>0){JU.hs-=dt;if(single())return d*.08}}catch(e){}return d};
var dwO=juDraw;juDraw=function(){dwO();try{if(!single()||P.dead)return;var er=eatRatio(),m=mouthOf(P.x,P.y,P.s,P.ang,P.look),lim=P.s*5+70/zoom,near=[],i,f,d;
  for(i=0;i<fish.length;i++){f=fish[i];if(f.bot||f.boss||f.s>P.s*er)continue;d=Math.hypot(f.x-m[0],f.y-m[1]);if(d<lim)near.push([d,f])}
  if(!near.length)return;near.sort(function(a,b){return a[0]-b[0]});var dk=1;try{dk=1-Math.min(.7,darkAt(cam.y))}catch(e){}
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalCompositeOperation='lighter';
  for(i=0;i<near.length&&i<4;i++){f=near[i][1];var sx=(f.x-cam.x)*zoom+cw/2,sy=(f.y-cam.y)*zoom+ch/2,gr=Math.max(10,f.s*zoom*2.1);ctx.globalAlpha=(.16+.06*Math.sin(t*5+i))*dk;ctx.drawImage(glow('255,250,210'),sx-gr,sy-gr,gr*2,gr*2)}
  ctx.globalCompositeOperation='source-over';f=near[0][1];if(near[0][0]<P.s*3+40/zoom){var ex=(f.x-cam.x)*zoom+cw/2,ey=(f.y-cam.y)*zoom+ch/2-Math.max(f.s*zoom*1.1,9)-8+Math.sin(t*14)*2;
    ctx.globalAlpha=.95;ctx.font='16px Jua, "Black Han Sans", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeStyle='#0B2C4A';ctx.strokeText('!',ex,ey);ctx.fillStyle='#FFE45C';ctx.fillText('!',ex,ey)}
  ctx.restore()}catch(e){}};
/* ---------- 판마다 배경 섞기 ---------- */
var DEF=BGSEQ.map(function(e){return e[0]}),ZN=null;
function thName(id){for(var i=0;i<THEMES.length;i++)if(THEMES[i].id===id)return THEMES[i].name;return null}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),q=a[i];a[i]=a[j];a[j]=q}return a}
function bgRoll(){for(var i=0;i<BGSEQ.length;i++)BGSEQ[i][0]=DEF[i];ZN=null;
  if(!(mode==='single'&&P&&!P.camp&&!P.surv&&save.bgMix!==false))return;
  var a=shuf(['lagoon','reef']);if(Math.random()<.3)a[Math.floor(Math.random()*2)]='arctic';var b=shuf(['kelp','cave']),c=shuf(['deep','whalefall']);
  var seq=[a[0],a[1],b[0],b[1],c[0],c[1],DEF[6],DEF[7]];for(i=0;i<BGSEQ.length&&i<seq.length;i++)if(BG[seq[i]])BGSEQ[i][0]=seq[i];
  ZN=[0,1,2,3,4,6,7].map(function(k){return thName(BGSEQ[k][0])});P.bgMix=BGSEQ.map(function(e){return e[0]}).join(',')}
var srO=startRun;startRun=function(){var r=srO.apply(this,arguments);try{if(state==='play')bgRoll();else{for(var i=0;i<BGSEQ.length;i++)BGSEQ[i][0]=DEF[i];ZN=null}}catch(e){}return r};
zoneName=function(z){if(ZN&&ZN[z]&&mode==='single'&&P&&!P.camp&&!P.surv)return ZN[z];return ZONES[z].name};
})();
/* news_1142 */try{(function(){var K=["🐟 손맛 업: 콤보 · 아슬아슬 슬로모션 · 최고 기록 연출 · 큰 한 입 · 기술 이펙트", "🌅 판마다 다른 바다: 분위기 8가지 · 수심 배경 섞기 · 숨은 희귀 생물 14종 도감", "🔬 새 바다 연구: 연속 사냥 · 위기 감각 · 도망 지느러미 · 기록 사냥꾼", "🏘 마을: 느린 폰에서도 더 또렷하게, 공사 발판 · 산타 썰매를 블록 그림으로"];NEWS['1.1.42']=K.map(function(k){return T(k)}).concat(NEWS['1.1.42']||[])})()}catch(e){}
