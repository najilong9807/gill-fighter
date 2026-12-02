// 퍼즐 프레임 재기: node pzperf.js <html> [cpu배속]
const {open}=require('./lib.js');const fs=require('fs');
(async()=>{const file=process.argv[2]||'index.html',thr=+process.argv[3]||4;
const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.newsSeen='9.9.9';seed.up137=1;seed.nick='테스트';seed.nickSet=1;
const {b,p,errs}=await open({w:393,h:852,dpr:3,init:`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/'+file);await p.waitForTimeout(3000);
await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
await p.evaluate(()=>window.__pz.start('c'));await p.waitForTimeout(1500);
const L=await p.evaluate(()=>{const L=__pz.L();return {ax:L.ax,aw:L.aw}});
for(let i=0;i<26;i++){await p.evaluate(x=>__pz.drop(x),L.ax+20+((i*53)%(L.aw-40)));await p.waitForTimeout(520)}
const cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:thr});
const fr=()=>p.evaluate(()=>new Promise(res=>{const ts=[];let last=performance.now();function f(t){ts.push(t-last);last=t;if(ts.length<180)requestAnimationFrame(f);else res(ts)}requestAnimationFrame(f)}));
const r=await fr();r.sort((a,b)=>a-b);const n=await p.evaluate(()=>__pz.st().b.length);
console.log(file,'물고기',n,'평균',(r.reduce((a,b)=>a+b,0)/r.length).toFixed(1),'중간',r[90].toFixed(1),'느린5%',r[171].toFixed(1),'최악',r[179].toFixed(1));
if(process.argv[4]){await cdp.send('Profiler.enable');await cdp.send('Profiler.start');await fr();const {profile}=await cdp.send('Profiler.stop');
const self={};const dt=profile.timeDeltas;const id2n={};profile.nodes.forEach(n=>id2n[n.id]=n);profile.samples.forEach((s,i)=>{const n=id2n[s];const k=n.callFrame.functionName+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+(dt[i]||0)});
Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,25).forEach(([k,v])=>console.log((v/1000).toFixed(0).padStart(6),'ms',k))}
console.log('errs',errs.slice(0,3));await b.close()})();
