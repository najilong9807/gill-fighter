// 1.1.39 연습 바다 도움 확인 — node tdh_t.js [lang]
// 안 만지고 기다리면: 4초 넘게 '누른 채 끌어서' 안내 → 첫 단계 7초 뒤 물고기가 와서 먹힘(0/3 → 1/3) → 만지면 안내 사라짐
const {open}=require('./lib.js');const LG=process.argv[2]||'en';
const LOC={en:'en-US',ko:'ko-KR',ja:'ja-JP',ru:'ru-RU',de:'de-DE',ar:'ar-SA',th:'th-TH',zht:'zh-TW',es:'es-ES'};
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
(async()=>{const {b,p,errs}=await open({w:390,h:844,dpr:3,locale:LOC[LG]||'en-US',init:`if(!sessionStorage.s){localStorage.clear();localStorage.setItem('fishproto.save2',JSON.stringify({lang:'${LG}'}));sessionStorage.s=1}`});
 await p.goto('http://app.local/index.html');
 const st=()=>p.evaluate(()=>{const d=document.getElementById('tutDrag'),t=document.querySelector('#tutBox small');return {drag:!!(d&&!d.hidden),txt:d?d.innerText.replace(/\s+/g,' '):'',cnt:t?t.textContent:''}});
 let seenDrag=null,ate=null;for(let i=0;i<40;i++){await p.waitForTimeout(500);const s=await st();if(s.drag&&seenDrag==null)seenDrag=i*.5;if(ate==null&&/^1 \//.test(s.cnt))ate=i*.5;if(seenDrag!=null&&ate!=null)break}
 const s=await st();ok(seenDrag!=null,'안 만지면 안내 뜸('+seenDrag+'초쯤) "'+s.txt+'"');ok(ate!=null,'안 만져도 첫 물고기 먹음('+ate+'초쯤)');
 await p.screenshot({path:__dirname+'/tdh_'+LG+'.png'});
 await p.mouse.move(200,600);await p.mouse.down();await p.mouse.move(150,560,{steps:8});await p.waitForTimeout(400);ok(!(await st()).drag,'만지면 안내 사라짐');await p.mouse.up();
 ok(errs.length===0,'오류 '+errs.length+' '+errs.slice(0,2));console.log(fail?'FAIL '+fail:'ALL PASS');await b.close()})();
