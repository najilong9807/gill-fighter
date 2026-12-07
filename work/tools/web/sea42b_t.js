// 1.1.42 싱글 후보 2차 시험: node sea42b_t.js <출력폴더> [lang] — 볼거리 4가지 사진 · 최고 기록 알림(가까움 · 돌파) · 희귀 생물 도감 창, JS 오류
const {open}=require('./lib.js');const fs=require('fs');const OUT=process.argv[2]||'.',LANG=process.argv[3]||'ko';
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.newsSeen='1.1.99';seed.lang=LANG;seed.rare={seahorse:3,dumbo:1,blobfish:2};
const {b,p,errs}=await open({w:393,h:852,dpr:2,init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
const perr=[];p.on('pageerror',e=>perr.push(e.message));
await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);
const hide=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{if(o.id!=='rare42'&&o.id!=='menu')o.hidden=true});document.body.classList.remove('ovOpen')});
await hide();
for(const k of ['whale','turtle','sub','school']){
  await p.evaluate(()=>{__sea42.start('noon');window.__gh=setInterval(__sea42.ghost,500)});await hide();await p.waitForTimeout(400);
  const got=await p.evaluate(k=>__sea42.vis(k),k);await p.waitForTimeout(500);await p.screenshot({path:`${OUT}/vis_${k}.png`});console.log('vis',k,got);
  await p.evaluate(()=>{clearInterval(window.__gh);__sea42.end()});await p.waitForTimeout(200)}
// 최고 기록: 지금 물고기 기록을 정해 두고 판 시작 → 크기를 키워 알림
const rec=await p.evaluate(async()=>{var bs=__sea42.bestSet();__sea42.start('dawn');__sea42.ghost();var r0=JSON.stringify(__sea42.rec());var cm=__sea42.grow(.85);await new Promise(r=>setTimeout(r,300));return {bs:bs,r0:r0,cm:cm,near:JSON.stringify(__sea42.rec())+' msg:'+(__sea42.s.rm&&__sea42.s.rm.a)}});
console.log('rec',JSON.stringify(rec));await p.waitForTimeout(200);await p.screenshot({path:`${OUT}/rec_near.png`});
const beat=await p.evaluate(async()=>{var cm=__sea42.grow(1.03);await new Promise(r=>setTimeout(r,300));return cm.toFixed(2)+' '+JSON.stringify(__sea42.rec())+' msg:'+(__sea42.s.rm&&__sea42.s.rm.a)});
console.log('beat',beat);await p.waitForTimeout(200);await p.screenshot({path:`${OUT}/rec_beat.png`});
await p.evaluate(()=>__sea42.end());
// 도감
await p.evaluate(()=>__sea42.tab('dex'));await hide();await p.waitForTimeout(600);
console.log('btn',await p.evaluate(()=>{var b=document.getElementById('rare42Btn');return b&&b.textContent}));
await p.screenshot({path:`${OUT}/dex_btn.png`});
await p.click('#rare42Btn');await p.waitForTimeout(2500);await p.screenshot({path:`${OUT}/rare_sheet.png`});
console.log('sheet',await p.evaluate(()=>{var o=document.getElementById('rare42');if(!o)return null;var r=o.querySelector('.panel').getBoundingClientRect();return {cells:o.querySelectorAll('canvas').length,h1:o.querySelector('h1').textContent,w:r.width,sw:document.documentElement.scrollWidth}}));
await p.evaluate(()=>__sea42.tab('home'));console.log('closed',await p.evaluate(()=>!document.getElementById('rare42')));
console.log('pageerrors',JSON.stringify(perr.slice(0,5)));await b.close()})();
