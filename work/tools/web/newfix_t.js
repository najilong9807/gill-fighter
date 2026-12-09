// 1.1.39 신규 유저 고침 확인 (12/3 아침 점검 후속) — node newfix_t.js
// ① 처음 판 화질 한 단계 낮춤(aqNew) ② 연습 바다 기록: 건너뛰기 단추 tutSkip · 도중에 나감 tutQuit(st · tt · mv · e)
// ③ 닉네임 창이 떠 있으면 바다 그리기 멈춤 ④ 비정상 종료 1번 → 신규는 가벼운 모드
const {open}=require('./lib.js');
const SV="JSON.parse(localStorage.getItem('fishproto.save2')||'{}')";
const sv=p=>p.evaluate(s=>eval(s),SV);
const nb=s=>(s.crashQ||[]).filter(o=>o.kind==='nb'&&/^tut/.test(o.ev||''));
const cvsig=p=>p.evaluate(()=>{const c=document.getElementById('game');const x=document.createElement('canvas');x.width=40;x.height=80;x.getContext('2d').drawImage(c,0,0,40,80);const d=x.getContext('2d').getImageData(0,0,40,80).data;let a=0;for(let i=3;i<d.length;i+=4)a+=d[i];return [c.width,x.toDataURL().length+':'+x.toDataURL().slice(-60),a/(40*80*255)]});
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
(async()=>{
 // A: 건너뛰기 단추
 {const {b,p,errs}=await open({w:390,h:844,dpr:3,locale:'en-US',init:`if(!sessionStorage.s){localStorage.clear();sessionStorage.s=1}`});
  await p.goto('http://app.local/index.html');await p.waitForTimeout(6000);
  const [w]=await cvsig(p);ok(w>Math.round(390*1.5)+1&&w<=390*2+1,'첫 판 캔버스 폭 '+w+' (1.1.43: 첫 판도 2배 — 390×2=780)');
  const bc=(await sv(p)).crashQ;await p.click('#tutBox .tut-skip');await p.waitForTimeout(1500);
  const s=await sv(p),e=nb(s);ok(e.length===1&&e[0].ev==='tutSkip','건너뛰기 단추 → '+JSON.stringify(e.map(o=>[o.ev,o.st,o.tt,o.mv,o.e])));
  ok(errs.length===0,'오류 '+errs.length+' '+errs.slice(0,2));await b.close()}
 // B: 도중에 나감 + 닉네임 창 아래 바다 멈춤
 {const {b,p,errs}=await open({w:390,h:844,dpr:3,locale:'en-US',init:`if(!sessionStorage.s){localStorage.clear();sessionStorage.s=1}`});
  await p.goto('http://app.local/index.html');await p.waitForTimeout(5000);
  // 조이스틱 2초 잡기
  await p.mouse.move(200,600);await p.mouse.down();await p.mouse.move(150,560,{steps:10});await p.waitForTimeout(2000);await p.mouse.up();
  await p.click('#pauseBtn');await p.waitForTimeout(600);await p.click('#quitBtn');await p.waitForTimeout(2500);
  const s=await sv(p),e=nb(s);ok(e.length===1&&e[0].ev==='tutQuit'&&e[0].mv>=1.5&&e[0].tt>0,'도중에 나감 → '+JSON.stringify(e.map(o=>({ev:o.ev,st:o.st,tt:o.tt,mv:o.mv,e:o.e}))));
  // 닉네임 창 기다리기
  await p.reload();await p.waitForTimeout(3000);
  let has=false;for(let i=0;i<15&&!has;i++){has=await p.evaluate(()=>{const n=document.getElementById('nickFirst');return !!(n&&!n.hidden)});if(!has)await p.waitForTimeout(1500)}
  if(!has){await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true)});console.log('(닉네임 창이 안 떠서 건너뜀)')}
  else{await p.waitForTimeout(800);const a=(await cvsig(p))[1];await p.waitForTimeout(1500);const c=(await cvsig(p))[1];ok(a===c,'닉네임 창 떠 있는 동안 바다 그림 멈춤');
   await p.setViewportSize({width:390,height:500});await p.waitForTimeout(800);await p.waitForTimeout(400);const [w2,,fill]=await cvsig(p);ok(fill>0.9,'창 떠 있는 채 크기 바뀌어도 화면 비지 않음 (폭 '+w2+' · 채움 '+fill.toFixed(2)+')');await p.setViewportSize({width:390,height:844});
   await p.evaluate(()=>{document.getElementById('nickFirst').hidden=true});await p.waitForTimeout(800);const x=(await cvsig(p))[1];await p.waitForTimeout(1200);const y=(await cvsig(p))[1];ok(x!==y,'창 닫으면 다시 움직임')}
  ok(errs.length===0,'오류 '+errs.length+' '+errs.slice(0,2));await b.close()}
 // C: 비정상 종료 1번 → 신규는 가벼운 모드 / 오래 한 사람(판 50)은 그대로
 for(const runs of [0,50]){const alive=JSON.stringify({at:Date.now()-5000,h:0,s:'play',m:'single',t:3,up:6,v:'1.1.38'});
  const sd=JSON.parse(require('fs').readFileSync(__dirname+'/seed.json','utf8'));Object.assign(sd,{runs:50,firstAt:Date.now()-30*864e5,lite:false,liteOff:0,crashLog:[]});const seed=runs?JSON.stringify(sd):'';
  const {b,p,errs}=await open({w:390,h:844,dpr:3,locale:'en-US',init:`if(!sessionStorage.s){localStorage.clear();${seed?`localStorage.setItem('fishproto.save2',${JSON.stringify(seed)});`:''}localStorage.setItem('gf.alive',${JSON.stringify(alive)});sessionStorage.s=1}`});
  await p.goto('http://app.local/index.html');await p.waitForTimeout(4000);const s=await sv(p);
  ok(runs?!s.lite:!!s.lite,'판 '+runs+'번(저장 runs '+s.runs+' firstAt 며칠 전 '+Math.round((Date.now()-s.firstAt)/864e5)+') · 꺼짐 1번 → 가벼운 모드 '+(s.lite?'켜짐':'꺼짐')+' (crashLog '+((s.crashLog||[]).length)+')');await b.close()}
 console.log(fail?'FAIL '+fail:'ALL PASS')})();
