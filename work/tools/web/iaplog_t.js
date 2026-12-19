// 1.1.46 결제 기록 시험: node iaplog_t.js <출력폴더> — 가짜 NativePurchases 로 보석 100 성공 · 350 취소 → ms shopOpen · iapLoad · iapTry · iapOk · iapNo
const {open}=require('./lib.js');const fs=require('fs');const OUT=process.argv[2];
const FAKE=`window.__iapMode='ok';window.Capacitor={isNativePlatform:function(){return true},getPlatform:function(){return 'ios'},Plugins:{NativePurchases:{
 getProducts:function(o){return Promise.resolve({products:(o.productIdentifiers||[]).map(function(id){return {identifier:id,priceString:'T$'+id.split('.').pop(),price:1,title:id}})})},
 getPurchases:function(){return Promise.resolve({purchases:[]})},addListener:function(){return {remove:function(){}}},acknowledgePurchase:function(){return Promise.resolve()},
 purchaseProduct:function(o){return window.__iapMode==='ok'?Promise.resolve({transactionId:'tx'+Date.now(),productIdentifier:o.productIdentifier,quantity:1}):Promise.reject(new Error('User cancelled'))}}}};`;
(async()=>{const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));seed.lang='ko';seed.newsSeen='9.9.9';
const {b,p,errs}=await open({w:393,h:852,dpr:1,init:FAKE+`if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});sessionStorage.s=1}`});
await p.goto('http://app.local/index.html');await p.waitForTimeout(3500);
const hide=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{o.hidden=true});document.body.classList.remove('ovOpen')});
const ms=()=>p.evaluate(()=>{const c=JSON.parse(localStorage.getItem('fishproto.save2')).msDay.c;const o={};for(const k in c)if(/^(shop|iap)/.test(k))o[k]=c[k];return o});
await hide();await p.click('#tab-sea');await p.waitForTimeout(2000);await hide();
const items=await p.evaluate(()=>Array.from(document.querySelectorAll('#sea button,#sea [role=button],#sea li')).filter(e=>/T\$/.test(e.textContent)&&e.offsetParent).map(e=>e.textContent.replace(/\s+/g,' ').slice(0,40)));console.log('price items',items.length,items.slice(0,9));
await p.screenshot({path:OUT+'/shop1.png'});console.log('chain',await p.evaluate(()=>{var e=document.getElementById('iapb-100'),r=[];while(e&&e!==document.body){var cs=getComputedStyle(e);if(e.hidden||cs.display==='none'||cs.visibility==='hidden')r.push((e.id||e.className)+':'+(e.hidden?'hidden':cs.display));e=e.parentElement}return r.join(' > ')}));console.log('tabs',await p.evaluate(()=>Array.from(document.querySelectorAll('#sea [role=tab],#sea .seg button,#sea .tabs button,#sea nav button')).map(e=>(e.id||'')+':'+e.textContent.trim().slice(0,12)).join(' | ')));const g0=await p.evaluate(()=>JSON.parse(localStorage.getItem('fishproto.save2')).gems);
const clickPrice=async s=>{const h=await p.evaluateHandle(s=>Array.from(document.querySelectorAll('#sea button,#sea [role=button]')).find(e=>e.offsetParent&&e.textContent.indexOf(s)>=0),s);const el=h.asElement();if(!el){console.log('no button',s);return}await el.scrollIntoViewIfNeeded();await el.click()};
console.log('btn',await p.evaluate(()=>{var b=document.getElementById('iapb-100');return b?b.textContent+' disabled='+b.disabled+' vis='+!!b.offsetParent:'none'}));await p.evaluate(()=>document.getElementById('iapb-100').click());await p.waitForTimeout(1500);const g1=await p.evaluate(()=>JSON.parse(localStorage.getItem('fishproto.save2')).gems);console.log('gems +',g1-g0);
await p.evaluate(()=>{window.__iapMode='cancel'});await p.evaluate(()=>document.getElementById('iapb-350').click());await p.waitForTimeout(33000);
console.log('ms',JSON.stringify(await ms()));
await p.waitForTimeout(1000);console.log('errs',errs);await b.close()})();
