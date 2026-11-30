// 1.1.37 업데이트 소개 그림: 언어마다 실제 게임 화면 7장 → svart/up137_<장면>_<언어>.webp — node up137_shots.js [언어,…]
const {open}=require('./lib.js');const fs=require('fs');const {execFileSync}=require('child_process');
const OUT=__dirname+'/up137';fs.mkdirSync(OUT,{recursive:true});
const ALL='ko en ja es vi ar ca cs da de el fi fr he hi hr hu id it ms nl no pl pt ro ru sk sv th tr uk zhs zht'.split(' ');
const LS=(process.argv[2]||ALL.join(',')).split(',');
const ROWS=[['Coral','whaleshark',48210],['Minnow','shark',35560],['Bubbles','tuna',29880],['Kelp','seabream',21300],['Tide','mackerel',15110],['Ray','bluetang',9800]].map(r=>({nick:r[0],fish:r[1],score:r[2],cc:''}));
const SROWS=[['Coral','whaleshark',14],['Minnow','shark',11],['Bubbles','tuna',9],['Kelp','seabream',7],['Tide','mackerel',5]].map(r=>({nick:r[0],fish:r[1],score:r[2],cc:''}));
async function one(LG){const seed=JSON.parse(fs.readFileSync(__dirname+'/seed.json','utf8'));Object.assign(seed,{lang:LG,pearls:186400,gems:1240,newsSeen:'9.9.9',nick:'Kelp',up137:1});seed.research=Object.assign({},seed.research||{},{pearl:12,start:10,magnet:6,light:4,speed:8,grow:7,mp:3,lucky:2});
  function wkId(){var d=new Date(Date.now()+9*3600e3),day=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-day+3);var y=d.getUTCFullYear(),j=new Date(Date.UTC(y,0,4)),w=1+Math.round(((d-j)/864e5-3+((j.getUTCDay()+6)%7))/7);return y+'-W'+(w<10?'0':'')+w}
  seed.wk={w:wkId(),single:0,multi:0,puz:21300,f:{puz:'seabream'}};seed.pz={best:21300,n:12,sum:90000,tip:1,bt:5};seed.pzs={lv:4,st:{1:3,2:3,3:2,4:2}};
  const city=fs.readFileSync(__dirname+'/bigtown.json','utf8');
  const {b,c,p,errs}=await open({w:390,h:844,dpr:1,init:`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});sessionStorage.s=1}`});
  await p.route(/supabase/,r=>{const d=r.request().postData()||'',u=r.request().url();let body='[]';
    if(/gf_top_cc|gf_top_week/.test(u)&&/"puzs"/.test(d))body=JSON.stringify(SROWS);else if(/gf_top_cc|gf_top_week/.test(u)&&/"puz"/.test(d)&&!/"p_prev":true/.test(d))body=JSON.stringify(ROWS);else if(/gf_top_cc|gf_top_week/.test(u)&&/"puz"/.test(d))body=JSON.stringify(ROWS.slice(0,3));
    else if(/gf_rank|gf_submit/.test(u)&&/"puzs?"/.test(d))body=JSON.stringify([{rank:4,total:57,best:21300}]);return r.fulfill({status:200,contentType:'application/json',body})});
  const clean=()=>p.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>{if(o.id!=='pause'&&!o.classList.contains('page'))o.hidden=true});document.body.classList.remove('ovOpen');var bn=document.getElementById('banner');if(bn)bn.hidden=true;document.querySelectorAll('.toast,#toast,#cityTip,.cityTip').forEach(e=>e.style.display='none');var n=document.getElementById('news');if(n)n.hidden=true});
  const shot=async k=>{await clean();await p.waitForTimeout(150);const f=OUT+'/'+k+'_'+LG+'.png';await p.screenshot({path:f})};
  const drop=async(n,w)=>{for(let i=0;i<n;i++){await p.evaluate(()=>{var L=window.__pz.L(),s=window.__pz.st();if(s&&!s.end)window.__pz.drop(L.ax+L.aw*(.12+.76*Math.random()))});await p.waitForTimeout(w||470)}};
  await p.goto('http://app.local/index.html');await p.waitForTimeout(3200);await clean();
  const ONLY=process.env.ONLY||'';if(!ONLY){
  // ① 퍼즐 클래식
  await p.evaluate(()=>{window.__pz.start('c');document.querySelectorAll('.pzTip').forEach(e=>e.remove())});await drop(26);await p.waitForTimeout(900);await shot('puzzle');await p.evaluate(()=>window.__pz.close());
  // ② 스테이지(목표 카드)
  await p.evaluate(()=>{delete window.__x;window.__pz.start('s',5);document.querySelectorAll('.pzTip').forEach(e=>e.remove())});await drop(12);await p.waitForTimeout(700);
  await p.evaluate(()=>{var s=window.__pz.st();if(s&&s.end)return;});await shot('stage');await p.evaluate(()=>{var s=window.__pz.st();if(s){s.end=true}window.__pz.close()});
  // ③ 싱글 멈춤 › 저장하고 나가기
  await clean();await p.evaluate(()=>{document.getElementById('modePick').hidden=false;document.getElementById('mpRec').click()});await p.waitForTimeout(9000);await p.evaluate(()=>document.getElementById('pauseBtn').click());await p.waitForTimeout(500);
  await p.evaluate(()=>{var b=document.getElementById('holdBtn');if(b){b.hidden=false;b.style.boxShadow='0 0 0 4px #FFD23F,0 6px 0 rgba(0,0,0,.25)'}});await shot('hold');
  await p.evaluate(()=>{document.getElementById('pause').hidden=true;try{document.getElementById('quitBtn')}catch(e){}});await p.evaluate(()=>document.getElementById('tab-home').click());await p.waitForTimeout(600);
  // ④ 상점 추천 · ⑤ 연구
  await p.evaluate(()=>{document.getElementById('tab-sea').click()});await p.waitForTimeout(800);await p.evaluate(()=>{window.__shop.mock();document.querySelector('.seanav [data-go="secHot"]').click()});await p.waitForTimeout(700);await shot('shop');
  await p.evaluate(()=>document.querySelector('.seanav [data-go="secRs"]').click());await p.waitForTimeout(600);await p.evaluate(()=>{var s=document.getElementById('sea'),r=document.getElementById('rs-mp');if(s&&r)s.scrollTop=r.getBoundingClientRect().top+s.scrollTop-330});await p.waitForTimeout(300);await shot('research');
  // ⑥ 랭킹 퍼즐
  await p.evaluate(()=>document.getElementById('tab-home').click());await p.waitForTimeout(400);await clean();await p.evaluate(()=>document.getElementById('recBtn').click());await p.waitForTimeout(500);await p.evaluate(()=>document.getElementById('lbT-puz').click());await p.waitForTimeout(1500);await shot('rank');
  }
  // ⑦ 마을(돌린 화면)
  await p.evaluate(()=>document.getElementById('tab-home').click());await p.waitForTimeout(300);await p.evaluate(()=>document.getElementById('tab-city').click());
  let f=null;for(let i=0;i<80&&!f;i++){f=p.frames().find(x=>x.url().includes('city.html'));await p.waitForTimeout(100)}
  if(f){try{await f.waitForFunction(()=>window.__cityArt,null,{timeout:20000});await p.waitForTimeout(3000);await f.evaluate(()=>{const x=document.getElementById('pX');if(x)x.click();try{window.__cv('closePanel()')}catch(e){}window.__cityArt.focus('hall',1.0);try{window.__vox.night(0);window.__vox.rot(1.27)}catch(e){}});await p.waitForTimeout(+process.env.TW||7000);
    await f.evaluate(()=>{try{window.__cv('closePanel()')}catch(e){}document.querySelectorAll('#tut,#arrN,#giftN').forEach(function(e){e.hidden=true;e.style.display='none'});const t=document.getElementById('toast');if(t)t.style.display='none'})}catch(e){console.log('town',LG,e.message.slice(0,80))}}
  await clean();await p.screenshot({path:OUT+'/town_'+LG+'.png'});
  await b.close();return {LG,errs:errs.slice(0,3)}}
(async()=>{let i=0;const res=[];async function w(){while(i<LS.length){const L=LS[i++];try{res.push(await one(L))}catch(e){res.push({LG:L,fail:e.message.slice(0,100)})}}}await Promise.all(Array.from({length:+process.env.W||4},(_,k)=>k).map(w));
  for(const r of res)console.log(JSON.stringify(r));
  // webp 300px
  execFileSync('python3',['-c',`
import glob,os
from PIL import Image
for f in glob.glob('${OUT}/*.png'):
    k,l=os.path.basename(f)[:-4].split('_',1)
    im=Image.open(f).convert('RGB');im=im.resize((300,int(im.height*300/im.width)),Image.LANCZOS)
    im.save('/home/claude/gill-fighter/svart/up137_%s_%s.webp'%(k,l),'WEBP',quality=72,method=6)
print('webp ok')`],{stdio:'inherit'})})();
