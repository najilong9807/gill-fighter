// 가로 화면 사진첩: node land.js <언어> <폭> <높이> → /tmp/qa/land/<언어>_<폭>x<높이>_NN_<화면>.png (+ 오류 · 화면 밖 단추 목록)
// 홈 · 수족관 · 도감 · 상점 · 설정 · 모드 고르기 · 싱글(판 · 멈춤 · 결과) · 생존(챕터 · 판) · 탐험 지도 · 처음 사람 연습(안내 띠 · 끌기 안내)
const {open}=require('./lib.js');const fs=require('fs');
const [LG,W,H]=[process.argv[2]||'ko',+(process.argv[3]||844),+(process.argv[4]||390)];const OUT='/tmp/qa/land';fs.mkdirSync(OUT,{recursive:true});
const pre=`${OUT}/${LG}_${W}x${H}_`;let n=0;const log=[];
// 화면 밖으로 나간 · 누를 수 없게 가려진 단추 찾기
const probe=p=>p.evaluate(()=>{const o=[];document.querySelectorAll('button,.btn,[role=button]').forEach(b=>{if(!b.offsetParent)return;const r=b.getBoundingClientRect();if(r.width<4||r.height<4)return;const cs=getComputedStyle(b);if(cs.visibility==='hidden'||+cs.opacity===0)return;
  let hid=false;for(let x=b;x;x=x.parentElement){if(x.hidden){hid=true;break}}if(hid)return;
  const t=(b.innerText||b.getAttribute('aria-label')||b.id||'').replace(/\s+/g,' ').trim().slice(0,24);
  if(r.right>innerWidth+2||r.bottom>innerHeight+2||r.left<-2||r.top<-2){o.push('밖:'+t+' '+[r.left|0,r.top|0,r.width|0,r.height|0]);return}
  const cx=r.left+r.width/2,cy=r.top+r.height/2,e=document.elementFromPoint(cx,cy);if(e&&e!==b&&!b.contains(e)&&!e.contains(b)){const id=(e.id||e.className||e.tagName).toString().slice(0,20);o.push('가림:'+t+' ← '+id)}});return o});
(async()=>{
 const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));Object.assign(seed,{lang:LG,up137:1,newsSeen:'9.9.9',newsMute:'9.9.9',pearls:123456,gems:4321,energy:50});
 const {b,p,errs}=await open({w:W,h:H,dpr:1,init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
 const hide=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);document.body.classList.remove('ovOpen');const bn=document.getElementById('banner');if(bn)bn.hidden=true});
 const click=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('no '+s);e.click()},s);
 const shot=async(tag)=>{await p.waitForTimeout(900);const f=pre+String(++n).padStart(2,'0')+'_'+tag+'.png';await p.screenshot({path:f});const pr=await probe(p);log.push(tag+(pr.length?' → '+pr.join(' | '):''))};
 const step=async(tag,fn)=>{try{await fn();await shot(tag)}catch(e){log.push(tag+' ERR '+e.message.slice(0,80))}};
 await p.goto('http://app.local/index.html');await p.waitForTimeout(4000);await hide();await p.waitForTimeout(500);await hide();
 await step('home',async()=>{});
 await step('tank',async()=>{await click('#tab-tank')});
 await step('dex',async()=>{await click('#tab-dex')});
 await step('shop',async()=>{await click('#tab-sea')});
 await step('home2',async()=>{await click('#tab-home')});
 await step('settings',async()=>{await click('#setBtn')});
 await step('modePick',async()=>{await hide();await click('#mpBtn').catch(()=>p.evaluate(()=>{const b=[...document.querySelectorAll('.btn.play')].find(x=>x.offsetParent);b&&b.click()}))});
 await step('svCh',async()=>{await click('#mpSurv')});
 await step('campMap',async()=>{await hide();await p.evaluate(()=>{document.getElementById('modePick').hidden=false});await click('#mpCamp')});
 await step('single',async()=>{await hide();await p.evaluate(()=>{document.getElementById('modePick').hidden=false;document.getElementById('mpRec').click()});await p.waitForTimeout(2500)});
 await step('pause',async()=>{await click('#pauseBtn')});
 await step('over',async()=>{await p.evaluate(()=>{document.getElementById('pause').hidden=true;document.getElementById('over').hidden=false})});
 await b.close();
 // 처음 하는 사람: 연습 바다(안내 띠 · 끌기 안내)
 {const {b,p,errs:e2}=await open({w:W,h:H,dpr:1,init:`if(!sessionStorage.s){localStorage.clear();localStorage.setItem('fishproto.save2',JSON.stringify({lang:'${LG}'}));sessionStorage.s=1}`});
  await p.goto('http://app.local/index.html');await p.waitForTimeout(3500);let f=pre+String(++n).padStart(2,'0')+'_tut.png';await p.screenshot({path:f});log.push('tut '+(await probe(p)).join(' | '));
  await p.waitForTimeout(3000);f=pre+String(++n).padStart(2,'0')+'_tutDrag.png';await p.screenshot({path:f});log.push('tutDrag '+(await probe(p)).join(' | '));errs.push(...e2);await b.close()}
 console.log(LG,W+'x'+H,'errs',errs.length,errs.slice(0,3).join(' / '));log.forEach(l=>console.log('  '+l))})();
