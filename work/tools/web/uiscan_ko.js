// 사용: node uiscan.js <언어> <폭> <높이> → /tmp/qa/ui/<언어>_<폭>x<높이>.json + 문제 화면 사진 (1.1.38 UI 점검)
// UI 점검: 언어 × 화면 크기 마다 주요 화면을 돌며 __uiScan(글자 겹침 · 잘림 · 화면 밖 · 말줄임) → /tmp/qa/ui/<lang>_<w>x<h>.json + 문제 있는 화면만 사진
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = '/home/claude/gill-fighter/work'; const DET = fs.readFileSync('/home/claude/gill-fighter/work/tools/web/uiscan_detect.js', 'utf8');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const [LG, W, H] = [process.argv[2] || 'ko', +(process.argv[3] || 390), +(process.argv[4] || 844)];
const OUT = '/tmp/qa/ko'; fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const seed = JSON.parse(fs.readFileSync(ROOT + '/tools/web/seed.json', 'utf8')); seed.lang = LG; seed.up137 = 1; seed.newsSeen = '9.9.9'; seed.pearls = 123456; seed.gems = 4321; seed.energy = 50;
  seed.pz = { best: 88200, n: 5, sum: 20000, tip: 1 }; seed.pzs = { lv: 14, st: { 1: 3, 2: 3, 3: 2, 4: 3, 5: 1, 6: 2, 7: 3, 8: 3, 9: 2, 10: 1, 11: 3, 12: 2, 13: 3, 14: 1 } };
  const city = fs.readFileSync(ROOT + '/tools/web/bigtown.json', 'utf8');
  const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  await c.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname === 'app.local') { let f = path.join(ROOT, decodeURIComponent(u.pathname)); if (!fs.existsSync(f)) f = path.join(ROOT, '..', decodeURIComponent(u.pathname)); if (fs.existsSync(f) && fs.statSync(f).isFile()) { let body = fs.readFileSync(f); if (path.extname(f) === '.html') { let t = body.toString('utf8'); if (t.indexOf('name="viewport"') < 0) t = '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">' + t; body = Buffer.from(t) } return r.fulfill({ status: 200, contentType: MT[path.extname(f)] || 'application/octet-stream', body }) } return r.fulfill({ status: 404, body: '' }) } if (u.protocol === 'data:') return r.continue(); return r.abort() });
  await c.addInitScript("try{Object.defineProperty(window,'GF_TOWN_OFF',{get:function(){return 0},set:function(){}})}catch(e){}");
  await c.addInitScript(`window.__GF_TEST=1;if(!sessionStorage.s){localStorage.setItem('fishproto.save2',${JSON.stringify(JSON.stringify(seed))});localStorage.setItem('gfcity.v1',${JSON.stringify(city)});sessionStorage.s=1}`);
  await c.addInitScript(DET);
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 120)));
  await p.goto('http://app.local/index.html'); await p.waitForTimeout(3500);
  const res = []; let shot = 0;
  const hide = () => p.evaluate(() => { document.querySelectorAll('.overlay').forEach(o => { o.hidden = true }); document.body.classList.remove('ovOpen'); const bn = document.getElementById('banner'); if (bn) bn.hidden = true; document.querySelectorAll('.pzMenu,.pzTip,.pzEnd').forEach(e => e.remove()) });
  const scan = async (tag, frame) => { await p.waitForTimeout(700); const f = frame || p; let r; try { r = await f.evaluate(t => window.__uiScan(t), tag); try{ r.ko = await f.evaluate(()=>{const o=new Set();const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){const e=x.parentElement;if(!e||e.closest('[hidden]')||e.closest('script,style'))continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const s=x.textContent.trim();if(/[가-힣]/.test(s))o.add(s.slice(0,70))}document.querySelectorAll('[aria-label],[placeholder],[title]').forEach(e=>{['aria-label','placeholder','title'].forEach(a=>{const v=e.getAttribute(a);if(v&&/[가-힣]/.test(v)&&e.getBoundingClientRect().width)o.add('@'+a+':'+v.slice(0,50))})});return [...o]}) }catch(e){}
      /* 스크롤 칸은 끝까지 내려가며 다시 봄 */
      for (let k = 0; k < 10; k++) { const moved = await f.evaluate(() => { let m = false; document.querySelectorAll('*').forEach(a => { if (!a.offsetParent && a !== document.body) return; const cs = getComputedStyle(a); if (/auto|scroll/.test(cs.overflowY) && a.scrollHeight > a.clientHeight + 4 && a.scrollTop + a.clientHeight < a.scrollHeight - 2) { a.scrollTop += a.clientHeight * .8; m = true } }); return m }); if (!moved) break; await p.waitForTimeout(250);
        const r2 = await f.evaluate(t => window.__uiScan(t), tag); const seen = new Set(r.out.map(o => o.k + o.t + o.at)); r2.out.forEach(o => { if (!seen.has(o.k + o.t + o.at)) { o.scroll = k + 1; r.out.push(o) } });
        if (r2.out.length && !r.shotDone) { const fn = `${OUT}/${LG}_${W}x${H}_${String(++shot).padStart(2, '0')}_${tag}_s${k + 1}.png`; await p.screenshot({ path: fn }); r.shot2 = fn } }
      await f.evaluate(() => document.querySelectorAll('*').forEach(a => { if (a.scrollTop) a.scrollTop = 0 }));
    } catch (e) { r = { tag, err: e.message.slice(0, 80), out: [] } }
    if (r.out && r.out.length) { const fn = `${OUT}/${LG}_${W}x${H}_${String(++shot).padStart(2, '0')}_${tag}.png`; await p.screenshot({ path: fn }); r.shot = fn } res.push(r) };
  const step = async (tag, fn, frame) => { try { await fn(); await scan(tag, frame) } catch (e) { res.push({ tag, err: e.message.slice(0, 100), out: [] }) } };
  const click = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e) throw new Error('no ' + s); e.click() }, sel);
  await hide(); await p.waitForTimeout(800); await hide();
  await step('home', async () => { });
  await step('modePick', async () => { await p.evaluate(() => { const b=[...document.querySelectorAll('.btn.play')].find(x=>!x.classList.contains('mp')&&x.offsetParent); if(!b) throw new Error('no play'); b.click() }); await p.waitForTimeout(600) }); await hide();
  await step('ranking', async () => { await click('#recBtn') }); await hide();
  for (const t of ['tank', 'dex']) { await step(t, async () => { await click('#tab-' + t) }); await hide() }
  await step('shop', async () => { await click('#tab-sea') });
  for (const t of ['secHot', 'secGem', 'secRs', 'secBoost', 'secAcc', 'secTankBg']) await step('shop_' + t, async () => { await click('.seanav [data-go="' + t + '"]') });
  await hide(); await click('#tab-home'); await p.waitForTimeout(500); await hide();
  for (const id of ['setBtn', 'misBtn', 'lvBtn', 'frBtn', 'decoBtn']) { await step(id, async () => { await click('#' + id) }); await hide() }
  const OPEN={boostSheet:'boostSheetOpen',camp:'campOpen',svCh:'svChOpen',svAch:'svAchShow',svBud:'svBudShow',svEq:'svEqShow'};
  for (const id of ['daily', 'news', 'sheet', 'boostSheet', 'camp', 'svUp', 'svCh', 'svAch', 'svTr', 'svBud', 'svEq', 'svGuide']) { await step('ov_' + id, async () => { await p.evaluate(([i,fn]) => { if (fn && typeof window[fn] === 'function') { try { window[fn]() } catch (e) {} } const o = document.getElementById(i); if (!o) throw new Error('none'); o.hidden = false; if (window.__uiFit) __uiFit() }, [id, OPEN[id]]) }); await hide() }
  // 퍼즐
  await step('pz_menu', async () => { await p.evaluate(() => __pz.menu()) });
  await step('pz_map', async () => { await click('#pzMS') });
  await step('pz_tip', async () => { await click('.pzSB[data-n="3"]'); await p.waitForTimeout(800) });
  await step('pz_play', async () => { await p.evaluate(() => { const b = document.querySelector('.pzTip .btn'); if (b) b.click() }) });
  await step('pz_help', async () => { await click('#pzHelp') });
  await p.evaluate(() => { document.querySelectorAll('.pzTip').forEach(e => e.remove()); __pz.close() });
  // 싱글 한 판 → 멈춤
  await step('single_play', async () => { await p.evaluate(() => { document.getElementById('modePick').hidden = false; document.getElementById('mpRec').click() }); await p.waitForTimeout(6000) });
  await step('single_pause', async () => { await click('#pauseBtn') });
  await step('single_over', async () => { await p.evaluate(() => { document.getElementById('pause').hidden = true; document.getElementById('over').hidden = false }) });
  await hide(); await p.evaluate(() => { const q = document.getElementById('quitBtn'); if (q) q.click() }); await p.waitForTimeout(800); await hide();
  // 마을
  try {
    await p.evaluate(() => document.getElementById('tab-city').click()); await p.waitForTimeout(6000);
    for (let i = 0; i < 4; i++) { await p.evaluate(() => { [...document.querySelectorAll('button')].filter(b => b.offsetParent && /^(확인|닫기|좋아요|OK)$/i.test(b.textContent.trim())).forEach(b => b.click()) }); await p.waitForTimeout(300) }
    const f = p.frames().find(x => x.url().includes('city.html'));
    if (f) { await f.evaluate(DET); await f.evaluate(() => { const x = document.getElementById('proSkip'); if (x) x.click() });
      await step('town', async () => { }, f);
      for (const id of ['bBuild', 'bOrd', 'bWq', 'bStore', 'bMenu', 'bEvt']) { await step('town_' + id, async () => { await f.evaluate(i => { const x = document.getElementById(i); if (!x) throw new Error('no ' + i); x.click() }, id) }, f);
        await f.evaluate(() => { [...document.querySelectorAll('button')].filter(b => b.offsetParent && /^(✕|×)$/.test(b.textContent.trim())).forEach(b => b.click()) }) }
    } else res.push({ tag: 'town', err: 'no frame', out: [] });
  } catch (e) { res.push({ tag: 'town', err: e.message.slice(0, 100), out: [] }) }
  fs.writeFileSync(`${OUT}/${LG}_${W}x${H}.json`, JSON.stringify({ errs, res }, null, 1));
  const tot = res.reduce((a, r) => a + (r.out || []).length, 0); console.log(LG, W + 'x' + H, 'screens', res.length, 'issues', tot, 'errs', errs.length, res.filter(r => r.err).map(r => r.tag + ':' + r.err.slice(0, 30)).join(' ; '));
  await b.close()
})();
