// 업데이트 소개 창 시험: node up137_t.js [lang]
const {open}=require('./lib.js');const fs=require('fs');const LG=process.argv[2]||'ko';const OUT=__dirname+'/up137';
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));Object.assign(seed,{lang:LG,newsSeen:'9.9.9'});
const {b,p,errs}=await open({w:390,h:844,dpr:2,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(3000);await p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true})});
await p.evaluate(()=>window.__up137.show());await p.waitForTimeout(900);await p.screenshot({path:OUT+'/intro1_'+LG+'.png'});
for(let i=0;i<3;i++){await p.evaluate(()=>document.querySelector('#up137 .un').click());await p.waitForTimeout(500)}await p.screenshot({path:OUT+'/intro4_'+LG+'.png'});
for(let i=0;i<3;i++){await p.evaluate(()=>document.querySelector('#up137 .un').click());await p.waitForTimeout(500)}await p.screenshot({path:OUT+'/intro7_'+LG+'.png'});
await p.evaluate(()=>document.querySelector('#up137 .ul').click());await p.waitForTimeout(800);await p.screenshot({path:OUT+'/intro_news_'+LG+'.png'});
console.log('closed',await p.evaluate(()=>!document.getElementById('up137')),'news',await p.evaluate(()=>!document.getElementById('news').hidden),'errs',errs);await b.close()})();
