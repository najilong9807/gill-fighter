// 1.1.41 신규 7일 환영 이벤트 시험: node nu7_t.js [언어] → /tmp/qa/nu7/<언어>_<경우>.png + 결과 줄
const {open}=require('./lib.js');const fs=require('fs');
const LG=process.argv[2]||'ko',OUT='/tmp/qa/nu7';fs.mkdirSync(OUT,{recursive:true});
const DAY=864e5,NOW=Date.now();
function past(n){const a=[];for(let i=n;i>0;i--){const d=new Date(NOW-i*DAY);a.push(d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate())}return a}
const AFTER=new Date(2026,11,10,12).getTime(); // 12월 7일 뒤로 시계를 돌려 새 규칙만 보기
async function run(tag,c1,extra,claim,shiftTo){
  const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));
  const now=shiftTo||NOW;
  Object.assign(seed,{lang:LG,dev:0,up137:1,newsSeen:'9.9.9',newsMute:'9.9.9',firstAt:now-2*DAY,owned:['anchovy'],acc:{own:[],eq:{}},items:{}},extra||{});
  if(c1===null)delete seed.c1;else seed.c1=c1;
  const clock=shiftTo?`(function(){var D=Date,off=${shiftTo}-D.now();function N(...a){return a.length?new D(...a):new D(D.now()+off)}N.prototype=D.prototype;N.now=function(){return D.now()+off};N.UTC=D.UTC;N.parse=D.parse;window.Date=N})();`:'';
  const {b,p,errs}=await open({w:393,h:852,init:clock+`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
  await p.goto('http://app.local/index.html');await p.waitForTimeout(4500);
  const hide=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.hidden=true);document.body.classList.remove('ovOpen')});
  await hide();await p.waitForTimeout(400);await hide();
  const bar=await p.evaluate(()=>{const b=document.getElementById('c1Bar');return b?(b.hidden?'(숨김)':b.innerText.replace(/\s+/g,' ')):'(없음)'});
  let out=tag+' | 띠: '+bar;
  if(bar!=='(숨김)'&&bar!=='(없음)'){
    await p.evaluate(()=>document.getElementById('c1Bar').click());await p.waitForTimeout(800);
    out+=' | 안내: '+await p.evaluate(()=>document.querySelector('#c1Ev .lead').innerText)+' | 합계: '+await p.evaluate(()=>document.getElementById('c1Tot').innerText);
    out+=' | 칸: '+await p.evaluate(()=>[...document.querySelectorAll('#c1A .hwe-m')].map(d=>(d.querySelector('b')||{}).innerText).join(','));
    await p.screenshot({path:`${OUT}/${LG}_${tag}.png`});
    if(claim){const ok=await p.evaluate(()=>{const b=[...document.querySelectorAll('#c1A .hwe-m.rd button')][0];if(!b)return false;b.click();return true});await p.waitForTimeout(1200);
      const s=await p.evaluate(()=>JSON.parse(localStorage.getItem('fishproto.save2')));
      out+=' | 받기:'+ok+' → 출석 '+s.c1.d.length+' leg '+s.c1.leg+' · 부스터 '+JSON.stringify(s.items)+' · 꾸미기 '+JSON.stringify(s.acc.own)+' · 덤보 '+(s.owned.indexOf('dumbo')>=0)+' · 보석 '+s.gems+' · 진주 '+s.pearls;
      out+=' | 알림: '+await p.evaluate(()=>{const n=document.getElementById('banner');return n?n.innerText.replace(/\s+/g,' '):''});
      await p.screenshot({path:`${OUT}/${LG}_${tag}_after.png`})}
  }
  out+=' | 오류 '+errs.length+(errs.length?' '+errs.slice(0,2).join(' / '):'');console.log(out);await b.close();
}
(async()=>{
  await run('A_new_day1',null,{gems:100,pearls:1000},true,AFTER);
  if(process.argv[3]==='quick'){return}
  await run('B_day6',{d:past(5),v:{},got:{},g0:1,leg:0},{gems:100,pearls:1000},true,AFTER);
  await run('C_day7',{d:past(6),v:{},got:{},g0:1,leg:0},{gems:100,pearls:1000},true,AFTER);
  await run('C2_day7_owned',{d:past(6),v:{},got:{},g0:1,leg:0},{gems:100,pearls:1000,owned:['anchovy','dumbo']},true,AFTER);
  await run('D_legacy3',{d:past(3),v:{},got:{},g0:1},{gems:100,pearls:1000},true,AFTER);
  await run('E_old_user',{d:[],v:{},got:{},g0:1},{firstAt:AFTER-30*DAY},false,AFTER);
  await run('F_fin',{d:past(7),v:{},got:{},g0:1,fin:1},{},false,AFTER);
  await run('G_before1207',null,{firstAt:NOW-60*DAY},false,0);
})();
