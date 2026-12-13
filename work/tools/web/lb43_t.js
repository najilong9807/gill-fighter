// 1.1.43 랭킹: 기록 당시 꾸미기(gf_top_cc3 의 lk) · 제자리 헤엄 캔버스 · 서버 없을 때(cc3 실패 → cc2) · 새 기록 때 꾸미기 찍기 · gf_set_look 올리기
// node lb43_t.js [cc3|cc2] [w] [h]
const {open}=require('./lib.js');const fs=require('fs');
const OUT='/tmp/claude-0/-home-claude-gill-fighter/53cf278a-3f2c-5999-bef0-05fb97ed7256/scratchpad/';
const MODE=process.argv[2]||'cc3',W=+process.argv[3]||393,H=+process.argv[4]||852;
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.pid='testpid0000000000001';seed.nick='테스트';
 seed.acc={own:['crown','shades','sparkle','pirate','heartg'],eq:{anchovy:{head:'crown',face:'shades'}}};
const {b,c,p,errs}=await open({w:W,h:H,dpr:2,init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
const FISH=['shark','marlin','tuna','grouper','anchovy','clownfish','seabass','mahi','barracuda','cod'];
const rows=FISH.map((f,i)=>({nick:'플레이어'+(i+1),fish:f,score:90000-i*7000,cc:'KR',ct:8-(i%8),w1:i<2?3-i:0,lk:i===0?{head:'crown',fx:'sparkle'}:i===1?{head:'pirate',face:'patch'}:i===3?{face:'heartg'}:null}));
const calls=[];
await c.route('**/rest/v1/**',r=>{const u=r.request().url(),path=u.split('/rest/v1/')[1];let body=null;try{body=JSON.parse(r.request().postData()||'null')}catch(e){}calls.push([path,body]);
  if(path.startsWith('rpc/gf_top_cc3'))return MODE==='cc3'?r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(rows)}):r.fulfill({status:404,body:'{}'});
  if(path.startsWith('rpc/gf_top_cc2'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(rows.map(x=>{const y={...x};delete y.lk;return y}))});
  if(path.startsWith('rpc/gf_rank'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{rank:14,total:200,best:500}])});
  if(path.startsWith('rpc/gf_submit'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{rank:14,total:200,best:body&&body.p_score}])});
  if(path.startsWith('rpc/gf_set_look'))return r.fulfill({status:200,contentType:'application/json',body:'true'});
  return r.fulfill({status:200,contentType:'application/json',body:'[]'})});
await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{if(o.id!=='rec')o.hidden=true})});
/* 새 기록: 1.1.43 첫 실행엔 기존 기록 old → 새 기록(점수 올림) 뒤엔 꾸미기 찍힘 */
const s1=await p.evaluate(()=>{window.__lb43.snap();return JSON.stringify(window.__fpS?0:1)});
await p.click('#recBtn').catch(e=>console.log('rec',e.message.slice(0,80)));await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>{const li=document.querySelector('#lbList li');return li?li.outerHTML.slice(0,600):'none'}));const info=await p.evaluate(()=>({sw:window.__lb43.sw(),hidden:Array.from(document.querySelectorAll('#lbList .bth img')).filter(i=>i.style.visibility==='hidden').length,cv:document.querySelectorAll('#lbList canvas.swf').length}));
console.log(MODE,'canvas',info.cv,'imgHidden',info.hidden,'deco rows',info.sw.filter(x=>x.q).map(x=>x.id+':'+Object.values(x.q).join('+')).join(' '));
/* 헤엄치는지: 두 장면 픽셀이 다름 */
const px=async()=>p.evaluate(()=>{const c=document.querySelector('#lbList canvas.swf');return c?c.toDataURL().length+':'+c.toDataURL().slice(-60):''});
const a1=await px();await p.waitForTimeout(500);const a2=await px();console.log('moving',a1!==a2);
await p.screenshot({path:OUT+'lb43_'+MODE+'_'+W+'.png'});
const el=await p.$('#lbList');if(el)await el.screenshot({path:OUT+'lb43_'+MODE+'_list.png'}).catch(()=>{});
console.log('calls',[...new Set(calls.map(x=>x[0].split('?')[0]))].join(' '));
console.log('errs',errs);await b.close()})();
