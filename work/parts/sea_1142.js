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
