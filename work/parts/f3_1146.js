/* ===== 1.1.46 첫 3분 개편 — 첫 판이 짧게 끝나고 다시 오지 않는 문제
   원인: 나보다 큰 물고기가 늘 '내 크기의 1.15~1.8배'로 새로 나와서, 커져도 바다가 같이 커짐 → 커진 느낌 · 역전이 없음
   ① 천적 사다리(처음 10판 · 싱글 기록 도전만): 나보다 큰 물고기는 시작 크기 × 1.45^k 의 정해진 단을 쓰고, 단마다 어종을 하나로 고정(단끼리 어종 안 겹침).
      한 단을 넘어서면 방금까지 쫓던 그 물고기가 먹이가 된다 → '이제 ○○도 먹을 수 있어요!'
   · 처음 10판은 나보다 큰 물고기의 35%를 먹이 크기로 바꿔 수를 줄임(시뮬: 큰 물고기가 많으면 첫 판이 오히려 짧아짐)
   ② 복수: 나를 먹은 물고기(단 · 어종)를 기억해 다음 판 그 단에 그 어종을 내보내고, 넘어서면 '복수할 시간!', 먹으면 '복수 성공!'
   ③ 처음 3판: 자라는 속도 1.3배 · 천적이 쫓는 힘 15% 약하게 · 시즌 보스 아귀(내 2배)는 150~180초 뒤에 등장
   결과 화면: '이번 판에 넘어선 천적: 멸치 → ○○ → ○○' + 복수 안내를 한 덩어리로
   이어하기(RESUME)로 다시 시작한 판에는 적용하지 않음 ===== */
(function(){
window.F3CFG=window.F3CFG||{runs:10,step:1.45,thin:.35,early:3,grow:1.3,slow:.15};
var K={up:'이제 {n}도 먹을 수 있어요!',pay:'복수할 시간! {n} 잡아먹기',paid:'복수 성공! 꺼-억!',nem:'다음 판에는 {n}보다 커져서 복수해요!',chain:'이번 판에 넘어선 천적: '};
var KO=['up','pay','paid','nem','chain'];
var TL={
en:['Now you can eat the {n}!','Payback time! Eat the {n}','Payback! Gulp!','Next time, grow bigger than the {n} and get payback!','Predators you outgrew: '],
ja:['{n}も食べられるようになった！','仕返しのチャンス！{n}を食べよう','仕返し成功！ゴクン！','次は{n}より大きくなって仕返ししよう！','この回で追い越した天敵：'],
zht:['現在可以吃掉{n}了！','復仇時間！吃掉{n}','復仇成功！咕嚕！','下次長得比{n}更大來復仇吧！','這局超越的天敵：'],
zhs:['现在可以吃掉{n}了！','复仇时间！吃掉{n}','复仇成功！咕噜！','下次长得比{n}更大来复仇吧！','这局超越的天敌：'],
es:['¡Ya puedes comerte a {n}!','¡Hora de la revancha! Cómete a {n}','¡Revancha! ¡Glup!','¡La próxima vez, crece más que {n} y toma revancha!','Depredadores superados: '],
pt:['Agora você pode comer {n}!','Hora da vingança! Coma {n}','Vingança! Glup!','Na próxima, cresça mais que {n} e se vingue!','Predadores superados: '],
fr:['Tu peux maintenant manger : {n} !','C’est l’heure de la revanche ! Mange : {n}','Revanche ! Glup !','La prochaine fois, deviens plus gros que {n} et prends ta revanche !','Prédateurs dépassés : '],
de:['Jetzt kannst du {n} fressen!','Zeit für Rache! Friss {n}','Rache! Schluck!','Werde nächstes Mal größer als {n} und räche dich!','Überholte Räuber: '],
it:['Ora puoi mangiare {n}!','Ora della rivincita! Mangia {n}','Rivincita! Gulp!','La prossima volta diventa più grande di {n} e prenditi la rivincita!','Predatori superati: '],
nl:['Nu kun je {n} opeten!','Tijd voor wraak! Eet {n} op','Wraak! Slok!','Word de volgende keer groter dan {n} en neem wraak!','Roofvissen ingehaald: '],
ru:['Теперь можно съесть: {n}!','Время мести! Съешь: {n}','Месть удалась! Глоть!','В следующий раз вырасти больше, чем {n}, и отомсти!','Обогнанные хищники: '],
uk:['Тепер можна з’їсти: {n}!','Час помсти! З’їж: {n}','Помста вдалася! Ковть!','Наступного разу вирости більшим за {n} і помстися!','Обігнані хижаки: '],
pl:['Teraz możesz zjeść: {n}!','Czas na zemstę! Zjedz: {n}','Zemsta! Glup!','Następnym razem urośnij większy niż {n} i się zemścij!','Prześcignięte drapieżniki: '],
tr:['Artık yiyebilirsin: {n}!','İntikam zamanı! Ye: {n}','İntikam alındı! Hap!','Bir dahaki sefere büyü ve intikam al: {n}!','Geçtiğin avcılar: '],
id:['Sekarang kamu bisa makan {n}!','Waktunya balas dendam! Makan {n}','Balas dendam berhasil! Glek!','Lain kali, tumbuh lebih besar dari {n} dan balas dendam!','Predator yang kamu lampaui: '],
ms:['Kini kamu boleh makan {n}!','Masa untuk balas dendam! Makan {n}','Balas dendam berjaya! Glup!','Lain kali, membesar lebih daripada {n} dan balas dendam!','Pemangsa yang kamu atasi: '],
vi:['Giờ bạn có thể ăn {n} rồi!','Đến lúc trả thù! Ăn {n}','Trả thù thành công! Ực!','Lần sau hãy lớn hơn {n} để trả thù!','Kẻ săn mồi đã vượt qua: '],
th:['ตอนนี้กิน{n}ได้แล้ว!','ถึงเวลาแก้แค้น! กิน{n}','แก้แค้นสำเร็จ! อึก!','คราวหน้าโตให้ใหญ่กว่า{n}แล้วแก้แค้นกัน!','ผู้ล่าที่แซงได้: '],
hi:['अब तुम {n} को खा सकते हो!','बदले का समय! {n} को खाओ','बदला पूरा! गटक!','अगली बार {n} से बड़े बनो और बदला लो!','पीछे छोड़े शिकारी: '],
ar:['يمكنك الآن أكل {n}!','حان وقت الانتقام! كُل {n}','تم الانتقام! غلب!','في المرة القادمة، اكبر أكثر من {n} وانتقم!','مفترسون تجاوزتهم: '],
he:['עכשיו אפשר לאכול את {n}!','זמן נקמה! תאכל את {n}','נקמה! גלפ!','בפעם הבאה, תגדל יותר מ-{n} ותנקום!','טורפים שעקפת: '],
sv:['Nu kan du äta {n}!','Dags för hämnd! Ät {n}','Hämnd! Glupp!','Nästa gång, väx dig större än {n} och ta hämnd!','Rovdjur du vuxit förbi: '],
da:['Nu kan du spise {n}!','Tid til hævn! Spis {n}','Hævn! Glup!','Næste gang skal du blive større end {n} og tage hævn!','Rovdyr du er vokset forbi: '],
no:['Nå kan du spise {n}!','Tid for hevn! Spis {n}','Hevn! Glupp!','Neste gang, bli større enn {n} og ta hevn!','Rovdyr du har vokst forbi: '],
fi:['Nyt voit syödä: {n}!','Kostonhetki! Syö: {n}','Kosto onnistui! Hotkaisu!','Ensi kerralla kasva isommaksi kuin {n} ja kosta!','Ohitetut pedot: '],
cs:['Teď můžeš sníst: {n}!','Čas na pomstu! Sněz: {n}','Pomsta! Hlt!','Příště vyrosti větší než {n} a pomsti se!','Překonaní predátoři: '],
sk:['Teraz môžeš zjesť: {n}!','Čas na pomstu! Zjedz: {n}','Pomsta! Hlt!','Nabudúce vyrasti väčší ako {n} a pomsti sa!','Prekonaní predátori: '],
hu:['Most már megeheted: {n}!','Bosszú ideje! Edd meg: {n}','Bosszú! Hamm!','Legközelebb nőj nagyobbra, mint {n}, és állj bosszút!','Lehagyott ragadozók: '],
ro:['Acum poți mânca: {n}!','E timpul răzbunării! Mănâncă: {n}','Răzbunare! Gulp!','Data viitoare crește mai mare decât {n} și răzbună-te!','Prădători depășiți: '],
hr:['Sad možeš pojesti: {n}!','Vrijeme za osvetu! Pojedi: {n}','Osveta! Gut!','Sljedeći put postani veći od {n} i osveti se!','Prestignuti grabežljivci: '],
el:['Τώρα μπορείς να φας: {n}!','Ώρα για εκδίκηση! Φάε: {n}','Εκδίκηση! Γκλουπ!','Την επόμενη φορά γίνε μεγαλύτερος από {n} και εκδικήσου!','Θηρευτές που ξεπέρασες: '],
ca:['Ara pots menjar-te: {n}!','Hora de la revenja! Menja’t: {n}','Revenja! Glup!','La propera vegada, fes-te més gran que {n} i pren-te la revenja!','Depredadors superats: ']};
try{KO.forEach(function(k,i){var key=K[k];TRT[key]=TL.en[i];TRJ[key]=TL.ja[i];if(SUBL&&TL[SUBL])TRX[key]=TL[SUBL][i]})}catch(e){}
function say(k,nm){return T(K[k]).replace('{n}',nm||'')}

function f3On(){try{return mode==='single'&&!P.camp&&!P.surv&&!fair()&&(save.runs|0)<=F3CFG.runs&&!(typeof TUT!=='undefined'&&TUT&&TUT.on)}catch(e){return false}}
function tier(k){return P.startS*Math.pow(F3CFG.step,k)}
function realSp(id){for(var i=0;i<SPECIES.length;i++)if(SPECIES[i].id===id)return SPECIES[i];return null}
function nemOk(n){return !!(n&&typeof n.id==='string'&&n.k===(n.k|0)&&n.k>=1&&n.k<=40&&realSp(n.id))}
function bigText(t){for(var j=texts.length-1;j>=0;j--)if(texts[j].big)texts.splice(j,1);texts.push({x:P.x,y:P.y-P.s*2.4-40/zoom,txt:t,life:1.8,big:1})}
function pop(col){rings.push({x:P.x,y:P.y,r:P.s*3.4,life:.6,max:.6,col:col||'255,214,90'});rings.push({x:P.x,y:P.y,r:P.s*2,life:.45,max:.45,col:'255,255,255'});shake=reduce?0:Math.max(shake,.12);buzz([20,30,45]);try{MUS.sfx('big',1)}catch(e){}}

/* 판 시작 때 켬. 처음 하는 사람의 첫 판은 연습(튜토리얼)으로 시작해서 그때는 꺼져 있으므로, 연습이 끝나 같은 판이 이어지면 그때 켠다 */
function f3Init(mid){P.f3=null;if((state==='play'||mid&&state==='pause')&&!P.f3rs&&f3On()){P.f3={sp:{},used:{},done:{},nem:null,early:(save.runs|0)<=F3CFG.early};
    if(P.f3.early){if(P.k)P.k.grow*=F3CFG.grow;try{if(typeof XMB!=='undefined'&&XMB)XMB.next=Math.max(XMB.next||0,rnd(150,180))}catch(e){}try{if(typeof HWB!=='undefined'&&HWB)HWB.next=Math.max(HWB.next||0,rnd(150,180))}catch(e){}}
    var n=save.f3nem;if(n){if(nemOk(n)&&n.id!==P.look.id){var L=realSp(n.id);P.f3.sp[n.k]=L;P.f3.used[L.id]=1;P.f3.nem={id:n.id,k:n.k,name:L.name}}else{save.f3nem=null;try{persist()}catch(e){}}}
    var vr=mid?viewR():0;for(var q=0;q<fish.length;q++){var fq=fish[q];if(mid&&Math.hypot(fq.x-cam.x,fq.y-cam.y)-fq.s*1.5<vr)continue;ladder(fq)}}}
var srO=startRun;startRun=function(){var resumed=false;try{resumed=!!(typeof RESUME!=='undefined'&&RESUME)}catch(e){}
  try{P.f3=null}catch(e){}
  var r=srO.apply(this,arguments);
  try{P.f3rs=resumed;f3Init()}catch(e){P.f3=null}
  return r};
try{var teO=tutEnd;tutEnd=function(done){var was=!!(TUT&&TUT.on);var r=teO.apply(this,arguments);
  try{if(was&&(state==='play'||state==='pause')&&!P.f3)f3Init(1)}catch(e){P.f3=null}
  return r}}catch(e){}

/* 단마다 어종 하나 · 다른 단과 안 겹침 · 내 어종은 빼고 */
function pickSp(k,f){var sp=P.f3.sp;if(sp[k])return sp[k];var c=f.look;
  if(!c||c.id===P.look.id||P.f3.used[c.id]){c=null;for(var t=0;t<30&&!c;t++){var s=SPECIES[(Math.random()*SPECIES.length)|0];if(s.id!==P.look.id&&!P.f3.used[s.id])c=s}}
  if(c){sp[k]=c;P.f3.used[c.id]=1}return c}
function ladder(f){if(!P.f3||!f||f.bot||f.boss||f.school||f.f3k||!(f.s>P.s*1.15))return;
  if(Math.random()<F3CFG.thin){f.s=P.s*rnd(.5,.85);return}
  var k=1;while(tier(k)<P.s*1.2&&k<40)k++;
  f.s=tier(k)*rnd(.96,1.04)*(f.giant?1.3:1);f.f3k=k;if(P.f3.early&&f.chase)f.chase*=1-F3CFG.slow;
  var L=pickSp(k,f);if(L)f.look=L}
var sfO=spawnFish;spawnFish=function(initial,prey){var n0=fish.length,r=sfO.apply(this,arguments);
  try{if(P.f3&&fish.length>n0)ladder(fish[fish.length-1])}catch(e){}
  return r};

var grO=grow;grow=function(preyS,x,y){var r=grO.apply(this,arguments);
  try{if(P.f3&&state==='play'&&!P.dead){var eR=eatRatio();for(var k in P.f3.sp){if(P.f3.done[k])continue;if(P.s*eR>=tier(+k)*1.05){P.f3.done[k]=1;var L=P.f3.sp[k],nm=L&&L.name||'';
      if(P.f3.nem&&P.f3.nem.k==k){bigText(say('pay',nm));pop('255,107,90')}
      else{bigText(say('up',nm));pop()}
      try{crumb('f3up:'+k)}catch(e){}}}}}catch(e){}
  return r};

var csO=consume;consume=function(f,i){
  try{if(P.f3&&state==='play'&&P.f3.nem&&f&&f.f3k&&f.look&&f.look.id===P.f3.nem.id&&!P.f3.paid){P.f3.paid=1;save.f3nem=null;try{persist()}catch(e){}
    setTimeout(function(){bigText(say('paid'));pop('255,107,90')},0);try{crumb('f3pay')}catch(e){}}}catch(e){}
  return csO.apply(this,arguments)};

/* 결과 화면: 넘어선 천적 + 복수 안내를 한 덩어리(.f3res)로, .tryM(다른 모드 추천) 앞에 */
var erO=endRun;endRun=function(win,quit,by){var st=state,f3=P.f3;var r=erO.apply(this,arguments);
  try{if(st!=='play')return r;var o=$('over'),pn=o&&o.querySelector('.panel');if(pn){var old=pn.querySelectorAll('.f3res,.f3nem,.f3chain');for(var j=0;j<old.length;j++)old[j].remove()}
    if(st!=='play'||!f3||!pn)return r;
    var nemTxt='';if(!win&&!quit&&by&&by.f3k&&by.look&&!by.bot&&realSp(by.look.id)&&(save.runs|0)<F3CFG.runs){save.f3nem={id:by.look.id,k:by.f3k};try{persist()}catch(e){}nemTxt=say('nem',by.look.name)}
    var ks=Object.keys(f3.done).map(Number).sort(function(a,b){return a-b}),nm=[P.look.name];ks.forEach(function(k){var L=f3.sp[k];if(L)nm.push(L.name)});
    var chTxt=nm.length>1?T(K.chain)+nm.join(' → '):'';
    if(chTxt||nemTxt){var d=document.createElement('div');d.className='f3res';
      if(chTxt){var a=document.createElement('span');a.className='f3c';a.textContent=chTxt;d.appendChild(a)}
      if(nemTxt){var b=document.createElement('span');b.className='f3n';b.textContent=nemTxt;d.appendChild(b)}
      /* 1.1.47: 아래쪽 버튼 묶음(.row)이 화면 아래에 붙어 있어 작은 화면에선 가려짐 → 성적 칸(dl.stats) 바로 다음, 첫 화면에 보이게 */
      var sb=pn.querySelector('dl.stats');
      var at=sb?sb.nextSibling:(pn.querySelector('.tryM')||pn.querySelector('.orow')||pn.querySelector('.row'));if(at&&at.parentNode)at.parentNode.insertBefore(d,at);else pn.appendChild(d)}}catch(e){}
  return r};

try{var cs=document.createElement('style');cs.textContent='.f3res{margin:6px auto 2px;max-width:320px;text-align:center;font-weight:800;font-size:12.5px;line-height:1.35;word-break:keep-all}.f3res span{display:block}.f3c{color:#9a5b00}.f3n{color:#b3261e;margin-top:2px}';document.head.appendChild(cs)}catch(e){}
})();
/* news_1146 */try{(function(){var K=["🐟 처음 몇 판은 더 빨리 자라고, 먹을 수 있게 된 천적을 바로 알려줘요", "⚔️ 결과 화면에 이번 판에 넘어선 천적과 다음 판 복수 상대가 나와요"];NEWS['1.1.46']=K.map(function(k){return T(k)}).concat(NEWS['1.1.46']||[])})()}catch(e){}
