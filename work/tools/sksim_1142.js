const {chromium}=require('playwright');const fs=require('fs');
const BOT=fs.readFileSync(__dirname+'/sksim_bot_1142.js','utf8');
const LIST=JSON.parse(process.argv[2]);const RUNS=+process.argv[3]||2,CAP=+process.argv[4]||90,PAR=+process.argv[5]||4,OUT=process.argv[6]||'sksim.jsonl';
(async()=>{const b=await chromium.launch();const q=LIST.slice();fs.writeFileSync(OUT,'');
async function worker(){const c=await b.newContext({viewport:{width:390,height:844},locale:'ko-KR'});await c.addInitScript(()=>{window.__GF_TEST=1});
 await c.route('**/*',r=>{const u=r.request().url();(u.startsWith('file:')||u.startsWith('data:')||u.startsWith('blob:'))?r.continue():r.abort();});
 const p=await c.newPage();await p.goto('file://'+(process.env.SIMF||'/home/claude/gill-fighter/work/index.html')+'');await p.waitForTimeout(2500);
 await p.evaluate(()=>window.__crown.run("try{tutEnd(false)}catch(e){};state='home';save.onb=1;save.runs=40;save.pearls=1e7;try{MUS.stop()}catch(e){};persist=function(){};lbSync=function(){};1"));
 while(q.length){const fid=q.shift();const t0=Date.now();
  const res=await p.evaluate(a=>{try{return JSON.stringify(window.__crown.run('('+a[0]+')')(a[1]))}catch(e){return JSON.stringify([{err:String(e)}])}},[BOT,{fish:fid,lv:1,runs:RUNS,cap:CAP}]);
  for(const r of JSON.parse(res))fs.appendFileSync(OUT,JSON.stringify(r)+'\n');console.log(fid,((Date.now()-t0)/1000).toFixed(0)+'s')}
 await c.close()}
await Promise.all(Array.from({length:PAR},worker));await b.close()})();
