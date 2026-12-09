(function(cfg){var out=[];
function steer(){var eatR=eatRatio(),best=null,bd=1e9,fx=0,fy=0,R=viewR();
 for(var i=0;i<fish.length;i++){var f=fish[i],dx=f.x-P.x,dy=f.y-P.y,d=Math.hypot(dx,dy)-f.s-P.s;if(d>R*1.2)continue;
  var dang=f.s>=P.s*dangerThr(f),ed=f.s<=P.s*(f.bot?eatThr(f):eatR);
  if(dang&&d<P.s*10+f.s*4){var w=(P.s*10+f.s*4-d)/(P.s*10+f.s*4);fx-=dx/Math.hypot(dx,dy)*w*4;fy-=dy/Math.hypot(dx,dy)*w*4}
  else if(ed){var sc=d/Math.max(.3,f.s/P.s);if(sc<bd){bd=sc;best=f}}
  else if(f.hwb||(!dang&&!ed)){ /* 큰데 위험하지 않은 것: 몸통 물기 시도 */ if(d<bd*0.8){bd=d*1.2;best={x:f.x-Math.cos(f.ang)*f.s*.8,y:f.y-Math.sin(f.ang)*f.s*.8}}}}
 for(var j=0;j<plank.length&&j<60;j++){var p=plank[j];if(!p.candy)continue;var d2=Math.hypot(p.x-P.x,p.y-P.y);if(d2<R&&d2<bd){bd=d2;best=p}}
 var tx=0,ty=0;if(best){var dx=best.x-P.x,dy=best.y-P.y,l=Math.hypot(dx,dy)||1;tx=dx/l;ty=dy/l}else{ty=.6;tx=Math.sin(P.time*.3)}
 if(DPZ.gull&&!DPZ.gull.hit){var g=DPZ.gull,gdx=P.x-g.x,gdy=P.y-g.y,gd=Math.hypot(gdx,gdy)||1;if(gd<g.r*1.6){fx+=gdx/gd*3;fy+=Math.abs(gdy/gd)*3+2}}
 tx+=fx;ty+=fy;if(P.y<H*.02)ty=Math.abs(ty)+.3;var l2=Math.hypot(tx,ty)||1;joy={x:tx/l2*56,y:ty/l2*56,ox:0,oy:0,pad:false}}
function one(){var p0=save.pearls;save.pick=cfg.fish;sel=cfg.fish;try{EN().n=ENERGY.max}catch(e){}if(cfg.lv){save.lv=save.lv||{};save.lv[cfg.fish]=cfg.lv}
 document.querySelectorAll('.overlay').forEach(function(o){o.hidden=true});startRun('single');var dt=1/30,n=0,bossSeen=0,maxS=0,depth=0,deathBy='';
 var skN=0;while(state==='play'&&!P.dead&&n<cfg.cap*30){steer();if(cfg.skill&&P.cd<=0&&n%3===0){var sk=P.look.sk,OFF={bite:1,snap:1,gulp:1,slash:1,ambush:1,suck:1,lure:1,feast:1,frenzy:1,stalk:1},UT={scan:1,gold:1},go=false,R0=viewR(),er=eatRatio();
  if(UT[sk])go=true;else for(var q=0;q<fish.length&&!go;q++){var ff=fish[q],dd=Math.hypot(ff.x-P.x,ff.y-P.y)-ff.s-P.s,rt=ff.s/P.s;
   if(OFF[sk]){var fa=Math.atan2(ff.y-P.y,ff.x-P.x)-P.ang;fa=Math.abs(Math.atan2(Math.sin(fa),Math.cos(fa)));if(rt<1.35&&dd<P.s*4+R0*.12&&fa<.9)go=true}
   else if(sk==='venom'){if(rt>er&&rt<3&&dd<P.s*4)go=true}
   else{if(rt>=dangerThr(ff)&&dd<P.s*5+ff.s*1.5)go=true}}
  if(go){try{useSkill();skN++}catch(e){}}}try{update(dt)}catch(e){out.push({err:String(e).slice(0,120)});break}n++;if(HWB.f)bossSeen=1;maxS=Math.max(maxS,P.s);depth=Math.max(depth,P.y/H)}
 var nan0=0;var nan=!isFinite(P.s)||!isFinite(P.x)||!isFinite(P.y);var r={st:state,fish:cfg.fish,lv:cfg.lv,t:Math.round(P.time),cm:+cmRel(P.s).toFixed(1),maxCm:+cmRel(maxS).toFixed(1),capCm:P.look.cap,nan:nan,fishN:fish.length,fx:fxs.length,eaten:P.eaten,nib:P.nibbles|0,full:!!P.full,deep:+depth.toFixed(2),boss:bossSeen,bossDown:HWB.done?1:0,candy:P.candyN|0,bonus:P.bonus|0,dead:!!P.dead||state!=='play'};
 if(state==='play'&&!P.dead){try{endRun(false,true)}catch(e){}}
 r.pearls=save.pearls-p0;r.skN=skN;r.sk=P.look.sk;r.score=P.score|0;joy=null;out.push(r)}
var L0=cfg.list||[cfg.fish];L0.forEach(function(fid){cfg.fish=fid;if(save.owned.indexOf(fid)<0)save.owned.push(fid);save.lv=save.lv||{};save.lv[fid]=cfg.lv;[0,1].forEach(function(sk){cfg.skill=sk;for(var k=0;k<cfg.runs;k++)one()})});return out})