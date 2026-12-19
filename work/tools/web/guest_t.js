// 1.1.46 구경 손님 시험: node guest_t.js <출력폴더> [lang] — 큰 마을에서 손님을 불러 도착 · 감탄 · 팁(실제 화면 누르기) · 하루 상한 · 장식 창 줄 확인
const {open}=require('./lib.js');const fs=require('fs');const OUT=process.argv[2];const LANG=process.argv[3]||'ko';const W=__dirname+'/';
(async()=>{const seed=JSON.parse(fs.readFileSync(W+'seed.json','utf8'));seed.lang=LANG;const city=fs.readFileSync(W+'bigtown.json','utf8');
const {b,p}=await open({w:393,h:852,dpr:2,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});sessionStorage.s=1}`});
const perr=[];p.on('pageerror',e=>perr.push(e.message));
await p.goto('http://app.local/index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.getElementById('tab-city').click()});
let f;for(let i=0;i<60&&!f;i++){f=p.frames().find(x=>x.url().includes('city.html'));await p.waitForTimeout(100)}
await f.waitForFunction(()=>window.__cv&&window.__guest,null,{timeout:30000});
await f.evaluate(()=>{window.__ferr=[];window.addEventListener('error',e=>window.__ferr.push(String(e.message)))});
await p.waitForTimeout(5000);const ev=x=>f.evaluate(src=>window.__cv(src),x);
var R0=await ev(`(function(){var h=bOf('hall');var n=0;[['d_fount',3,0],['d_coral',-2,0],['d_statue',0,4]].forEach(function(q){placeDeco(q[0],h.x+q[1],h.y+q[2]+3);n++});return G.b.filter(function(b){return DEC[b.k]&&!DEC[b.k].fac}).length})()`);
await f.evaluate(()=>{document.querySelectorAll('.ov,.modal,#pro,.sheet,#panel').forEach(function(e){e.style.display='none'})});
const R={};R.decos=R0;R.ok=await f.evaluate(()=>__guest.ok());R.go=await f.evaluate(()=>__guest.go());
await p.waitForTimeout(1200);R.in=await f.evaluate(()=>__guest.st());
await ev(`(function(){var s=__guest.st();var b=G.b.filter(function(x){return x.id===s.id})[0];var w=wpos(b.x,b.y);CAMGO=null;cam.z=1.2;cam.x=w.x;cam.y=w.y-30;return 1})()`);
await f.evaluate(()=>__guest.stay());await p.waitForTimeout(1500);
R.stay=await f.evaluate(()=>__guest.st());await p.screenshot({path:OUT+'/guest_stay_'+LANG+'.png'});await p.screenshot({path:OUT+'/guest_crop_'+LANG+'.png',clip:{x:Math.max(0,R.stay.x-90),y:Math.max(0,R.stay.y-90),width:180,height:180}});
const before=await ev(`WAL.get('pearl')`);
R.pre=await f.evaluate(()=>__guest.st());R.top=await f.evaluate(([x,y])=>{var e=document.elementFromPoint(x,y);return e?(e.id||e.tagName)+'.'+e.className:null},[R.pre.x,R.pre.y]);await p.mouse.click(R.pre.x,R.pre.y);await p.waitForTimeout(700);
R.tipByClick=await f.evaluate(()=>({tip:__guest.st()&&__guest.st().tip,day:__guest.day()}));R.pearlGain=(await ev(`WAL.get('pearl')`))-before;
await p.screenshot({path:OUT+'/guest_tip_'+LANG+'.png'});
// 하루 상한: 9번 더 + 1번(상한 넘음)
for(let i=0;i<10;i++){await f.evaluate(()=>{__guest.go();__guest.stay();__guest.tap()})}
R.cap=await f.evaluate(()=>__guest.day());
R.adm=await f.evaluate(()=>{var a=__guest.adm();return Object.keys(a).length+' decos, max '+Math.max.apply(null,Object.values(a))});
// 장식 창
R.panel=await ev(`(function(){var id=+Object.keys(__guest.adm())[0];var b=G.b.filter(function(x){return x.id===id})[0];document.getElementById('panel').style.display='';openPanel(b);return Array.prototype.map.call(document.getElementById('panel').querySelectorAll('.prod'),function(x){return x.textContent}).join(' | ')})()`);
await p.waitForTimeout(500);await p.screenshot({path:OUT+'/guest_panel_'+LANG+'.png'});
await p.waitForTimeout(800);R.ms=await p.evaluate(()=>{try{return JSON.parse(localStorage.getItem('fishproto.save2')).msDay.c}catch(e){return 'none'}});R.ferr=await f.evaluate(()=>window.__ferr);console.log(JSON.stringify(R,null,0));console.log('errs',JSON.stringify(perr.slice(0,3)));await b.close()})();
