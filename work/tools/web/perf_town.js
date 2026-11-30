// 1.1.36 마을 렉 재기: node perf_town.js — 큰 마을(bigtown.json)을 폰 크기로 열고 12초 뒤부터 확대 · 돌리기 · 옮기기를 24초 하며 한 화면 시간 · 50ms 넘은 화면 수 · 구운 그림 수/메모리(VXBN · MB) · FERR. 헤드리스는 그래픽 칩이 없어 숫자는 비교용
const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang='ko';const city=fs.readFileSync(__dirname+'/bigtown.json','utf8');
const {b,c,p,errs}=await open({w:390,h:844,dpr:3,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('tab-city').click()});
let f;for(let i=0;i<60&&!f;i++){f=p.frames().find(x=>x.url().includes('city.html'));await p.waitForTimeout(100)}
await f.waitForFunction(()=>window.__cv,null,{timeout:30000});const ev=s=>f.evaluate(src=>window.__cv(src),s);
await ev(`(function(){var ob=vxBake;window.__bk={n:0,ms:0};vxBake=function(){var t=performance.now();var r=ob.apply(this,arguments);__bk.n++;__bk.ms+=performance.now()-t;return r};var ofb=frameB;window.__fb={n:0,ms:0,max:0};frameB=function(){var t=performance.now();var r=ofb.apply(this,arguments);var d=performance.now()-t;__fb.n++;__fb.ms+=d;if(d>__fb.max)__fb.max=d;return r};var od=drawWorld;window.__dw={ms:0};drawWorld=function(){var t=performance.now();var r=od.apply(this,arguments);__dw.ms+=performance.now()-t;return r};return 1})()`).catch(e=>console.log('hook',e.message.slice(0,100)));
await p.waitForTimeout(12000);
await ev(`(function(){var o=frameB;window.__h={n:0,big:0,max:0,ms:0};frameB=function(){var t=performance.now();var r=o.apply(this,arguments);var d=performance.now()-t;__h.n++;__h.ms+=d;if(d>50)__h.big++;if(d>__h.max)__h.max=d;return r};return 1})()`);
const acts=['cam.z*=1.35','cam.z/=1.35','rotTo((cam.r||0)+Math.PI/2)','cam.x+=150','cam.z*=0.75','cam.z/=0.75','rotTo((cam.r||0)-Math.PI/2)','cam.y+=150'];
for(let k=0;k<16;k++){await ev(`(${acts[k%acts.length]},0)`);await p.waitForTimeout(1500)}
console.log(await ev(`JSON.stringify({frames:__h.n,avg:(__h.ms/__h.n).toFixed(1),over50ms:__h.big,max:__h.max.toFixed(0),VXBN:VXBN,MB:(function(){var t=0,n=0,big=0;for(var ck in VXB)for(var k in VXB[ck]){var c=VXB[ck][k];t+=c.width*c.height*4;n++;if(c.width*c.height>250000)big++}return (t/1048576).toFixed(0)+'MB/'+n+' big'+big})(),zb:vxZB(cam.z),FERR:FERR})`));
await b.close()})();
