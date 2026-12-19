// 1.1.43 마을 되돌리기 같은 결 점검: 짓기 뒤 1분 안에 한 다른 '돈 쓰는 행동'들이 ↶ 로 마을과 지갑이 함께 맞게 돌아오는지
const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang='ko';seed.pearls=87000;seed.gems=900;
const city=fs.readFileSync(__dirname+'/bigtown.json','utf8');
const {b,p,errs}=await open({w:393,h:852,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
await p.click('#tab-city');await p.waitForTimeout(4000); /* 1.1.43: 켠 지 3초 안 마을 진입은 iframe 을 3초째까지 미룸 → 0.5초 더 기다림 */
const f=p.frames().find(x=>x.url().includes('city.html'));const ev=s=>f.evaluate(src=>window.__cv(src),s);
await ev(`(function(){var x=document.getElementById('proSkip');if(x)x.click();try{closePanel()}catch(e){}window.askOk=function(m,y){y()};return 1})()`);
const SNAP=`(function(){var g=JSON.parse(JSON.stringify(G));delete g.res;delete g.tb;var b=g.b.map(function(x){return [x.id,x.k,x.lv,x.x,x.y,x.job?x.job.L+':'+(x.job.end>NOW()):''].join('|')}).sort().join(';');return {p:WAL.get('pearl'),g:WAL.get('gem'),st:Math.round(G.res.stone||0),b:b,rt:JSON.stringify(G.rt||{}),rail:Object.keys(G.rail||{}).length,rd:Object.keys(G.road).length,tr:JSON.stringify(G.tr||{}),pt:JSON.stringify(G.pt||{}),inc:G.b.filter(function(x){return x.inc}).length}})()`;
const PRE=`(function(){var ks=Object.keys(B).filter(function(k){return !isZ(k)&&k!=='hall'&&!bOf(k)&&!canStart(k,1).length});if(!ks.length)return false;quickBuild(ks[0]);return ks[0]})()`;
const ACTS={
 '도로 올리기(rt)':`(function(){var k=Object.keys(G.road).find(function(k){return rTier(k)<2&&!(G.groad&&G.groad[k])});var a=k.split(',');var s=sc(+a[0],+a[1]);TOOL='rup';lastPaint='';pushUndo(TOOLN.rup);paintAt(s.x,s.y);endAct();TOOL=null;return k+' → '+JSON.stringify(G.rt[k])})()`,
 '선로 놓기':`(function(){for(var x=0;x<N;x++)for(var y=0;y<N;y++){var k=x+','+y;if(own(x,y)&&!G.road[k]&&!OCC[k]&&!G.ter[k]&&!(G.rail&&G.rail[k])){var s=sc(x,y);TOOL='rail';lastPaint='';pushUndo(TOOLN.rail);paintAt(s.x,s.y);endAct();TOOL=null;return k}}return 'none'})()`,
 '사건 고치기(보석)':`(function(){var b=G.b.find(function(x){return x.inc});if(!b){var c=G.b.find(function(x){return B[x.k]&&!isZ(x.k)&&x.k!=='hall'});c.inc={k:Object.keys(INCT)[0],at:NOW()};b=c}incFix(b,true);return b.k})()`,
};
let bad=0;
for(const [name,code] of Object.entries(ACTS)){
 const u0=await ev('UNDO.length');const a=await ev(SNAP);const pk=await ev(PRE);await p.waitForTimeout(150);const r=await ev(code);await p.waitForTimeout(300);const m=await ev(SNAP);
 await ev(`(function(){var n=0;while(UNDO.length>${u0}&&n<3){doUndo();n++}return n})()`);await p.waitForTimeout(300);const z=await ev(SNAP);
 const diff=Object.keys(a).filter(k=>k==='p'?Math.abs(z.p-a.p)>60:k==='st'?Math.abs(z.st-a.st)>2:z[k]!==a[k]);
 if(diff.length)bad++;console.log(name,'(앞 짓기 '+pk+') →',r,'| 지갑 전',a.p,a.g,'중',m.p,m.g,'뒤',z.p,z.g,'|',diff.length?'안 맞음: '+diff.join(','):'OK');}
console.log(bad?'FAIL '+bad:'ALL PASS','errs',errs.slice(0,3));await b.close()})();
