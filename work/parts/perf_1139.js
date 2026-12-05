/* ===== 1.1.39 싱글 끊김 줄이기 + 원인 기록
   보고서: 싱글 끊김 기록 14명 · 느린 장면 8~17% · 가장 긴 멈춤 0.1~0.48초 · 모두 화면 2~3배 아이폰
   의심: 새 물고기 종이 처음 나올 때 그 종의 '빛 그림'(litCanvas)을 만들며 그림 전체 픽셀을 읽고 다시 쓰는 일(getImageData)이 한 장면 안에서 일어남
   ① 기기가 그림 필터를 지원하면 같은 색 보정(채도 +14% · 대비 +6%)을 픽셀 읽기 없이 그래픽 처리로 함
   ② 판 중 종 그림 만들기 시간 · 가장 긴 멈춤 때의 판 시간과 직전 기록을 끊김 기록에 덧붙임(다음 개선용) */
(function(){
var FOK=(function(){try{var c=document.createElement('canvas');c.width=c.height=2;var x=c.getContext('2d');if(typeof x.filter!=='string')return false;x.fillStyle='#f00';x.filter='grayscale(1)';x.fillRect(0,0,2,2);x.filter='none';var d=x.getImageData(0,0,1,1).data;return Math.abs(d[0]-d[1])<8&&d[0]>20}catch(e){return false}})();
var litOrig=litCanvas;
if(FOK)litCanvas=function(img){
  var w=img.width,hh=img.height,c=sprCv(w,hh);var x=c.getContext('2d');
  try{x.filter='saturate(1.14) contrast(1.06)';x.drawImage(img,0,0);x.filter='none'}catch(e){x.filter='none';x.clearRect(0,0,w,hh);x.drawImage(img,0,0)}
  x.globalCompositeOperation='source-atop';
  var g=x.createLinearGradient(0,0,0,hh);
  g.addColorStop(0,'rgba(255,252,225,.24)');g.addColorStop(.36,'rgba(255,255,255,0)');g.addColorStop(.6,'rgba(10,70,120,0)');g.addColorStop(1,'rgba(6,52,104,.42)');
  x.fillStyle=g;x.fillRect(0,0,w,hh);
  x.fillStyle='rgba(60,190,220,.06)';x.fillRect(0,0,w,hh);
  x.globalCompositeOperation='source-over';
  var band=Math.max(2,Math.round(hh*.045));
  var lo=edgeBand(img,-band),hi=edgeBand(img,band);
  var sc=scratch('litSc',w,hh);var sx=sc.getContext('2d');
  var sg=sx.createLinearGradient(0,0,0,hh);sg.addColorStop(0,'rgba(4,40,80,0)');sg.addColorStop(.45,'rgba(4,40,80,.16)');sg.addColorStop(1,'rgba(3,32,68,.44)');
  sx.drawImage(lo,0,0);sx.globalCompositeOperation='source-in';sx.fillStyle=sg;sx.fillRect(0,0,w,hh);
  var hc=scratch('litHc',w,hh);var hx=hc.getContext('2d');
  var lg=hx.createLinearGradient(0,0,0,hh);lg.addColorStop(0,'rgba(255,255,255,.46)');lg.addColorStop(.42,'rgba(255,255,255,.1)');lg.addColorStop(1,'rgba(255,255,255,0)');
  hx.drawImage(hi,0,0);hx.globalCompositeOperation='source-in';hx.fillStyle=lg;hx.fillRect(0,0,w,hh);
  x.globalCompositeOperation='source-atop';x.drawImage(sc,0,0);x.drawImage(hc,0,0);
  return c};
/* ② 기록 */
var PF={bt:0,bn:0,bw:0,dep:0,wd:0,wt:0,wc:''};
function timed(f){return function(){if(PF.dep>0||state!=='play')return f.apply(this,arguments);PF.dep++;var t=performance.now();try{return f.apply(this,arguments)}finally{PF.dep--;var d=performance.now()-t;PF.bt+=d;PF.bn++;if(d>PF.bw)PF.bw=d}}}
litCanvas=timed(litCanvas);tintCanvas=timed(tintCanvas);glowCanvas=timed(glowCanvas);
var rs=aqReset;aqReset=function(){PF.bt=PF.bn=PF.bw=PF.wd=PF.wt=0;PF.wc='';return rs.apply(this,arguments)};
var lt=0;(function loop(ts){try{var d=lt?ts-lt:0;lt=ts;if(state==='play'&&!document.hidden&&d>100&&d<1500&&d>PF.wd){PF.wd=d;PF.wt=Math.round(P&&P.time||0);try{PF.wc=CR.bc.slice(-2).join(',').slice(0,60)}catch(e){}}}catch(e){}requestAnimationFrame(loop)})(0);
var rp=aqReport;aqReport=function(){var n=(save.crashQ||[]).length,r=rp.apply(this,arguments);try{var q=save.crashQ||[],L=q[q.length-1];if(q.length>n&&L&&L.kind==='lag'&&Date.now()-L.at<5000){L.bt=Math.round(PF.bt);L.bn=PF.bn;L.bw=Math.round(PF.bw);L.wt=PF.wt;L.wc=PF.wc;L.fo=FOK?1:0;persist()}}catch(e){}return r};
/* ③ 마을 끊김 기록(마을 쪽 quest.js 가 보냄) */
window.GF_CITYLAG=function(o){try{if(!o||typeof o!=='object')return;var r={kind:'clag',v:APP_VER,at:Date.now()};['n','sr','w','t','b','z','vx','dpr','dq','cr','mm'].forEach(function(k){if(typeof o[k]==='number'&&isFinite(o[k]))r[k]=o[k]});save.crashQ=(save.crashQ||[]).concat([r]).slice(-40);persist();setTimeout(function(){try{crashSend()}catch(e){}},3000)}catch(e){}};
})();
