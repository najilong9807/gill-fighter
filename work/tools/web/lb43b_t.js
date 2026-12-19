// 1.1.43 새 기록 → 그때 꾸미기 찍기 → gf_set_look 올리기(첫 실행 때 있던 기록은 old 로 안 올림)
const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.pid='testpid0000000000001';seed.acc={own:['crown','shades'],eq:{anchovy:{head:'crown',face:'shades'}}};delete seed.lk;delete seed.lkW;
const {b,c,p,errs}=await open({init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
const calls=[];await c.route('**/rest/v1/**',r=>{const path=r.request().url().split('/rest/v1/')[1];let body=null;try{body=JSON.parse(r.request().postData()||'null')}catch(e){}calls.push([path,body]);
  if(path.startsWith('rpc/gf_submit'))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify([{rank:1,total:2,best:body.p_score}])});
  if(path.startsWith('rpc/gf_set_look'))return r.fulfill({status:200,contentType:'application/json',body:'true'});
  return r.fulfill({status:200,contentType:'application/json',body:'[]'})});
await p.goto('http://app.local/index.html');await p.waitForTimeout(12000);
const n0=calls.filter(x=>x[0]==='rpc/gf_set_look').length;
const st=await p.evaluate(()=>{const s=window.__en43.save();return {lk:JSON.stringify(s.lk),board0:s.board&&s.board[0]&&s.board[0].f,top:s.top&&s.top.score}});
console.log('first run set_look calls',n0,'lk',st.lk.slice(0,200));
/* 새 기록: 싱글 최고 점수를 멸치로 올림 */
await p.evaluate(()=>{const s=window.__en43.save();s.top=s.top||{};s.top.score=(s.top.score||0)+12345;s.board=s.board||[];s.board.unshift({sc:s.top.score,f:'anchovy',cm:30});if(s.wk){s.wk.single=0}});
await p.evaluate(()=>{window.__lb43.snap()});
await p.waitForTimeout(500);await p.evaluate(()=>{window.__lb43.upload()});await p.waitForTimeout(1500);
const looks=calls.filter(x=>x[0]==='rpc/gf_set_look').map(x=>x[1]);console.log('set_look',JSON.stringify(looks));
const lk=await p.evaluate(()=>JSON.stringify(window.__en43.save().lk.single));console.log('lk.single',lk);
const ok=n0===0&&looks.some(x=>x.p_mode==='single'&&!x.p_week&&x.p_fish==='anchovy'&&x.p_q.head==='crown'&&x.p_q.face==='shades');
console.log(ok?'PASS':'FAIL','errs',errs);await b.close()})();
