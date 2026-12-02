// 화면에 보이는 글자(텍스트 노드)마다 실제 글자 상자를 재서
//  ① 다른 글자와 겹침  ② 넘침을 자르는 조상(overflow hidden) 밖으로 잘림  ③ 화면 밖으로 나감  ④ 말줄임(…)으로 잘림 을 찾는다
window.__uiScan = function (tag) {
  const vw = innerWidth, vh = innerHeight, out = [];
  const vis = e => { for (let x = e; x && x !== document.documentElement; x = x.parentElement) { const s = getComputedStyle(x); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0 || x.hidden) return false } return true };
  const nm = e => { let s = e.tagName.toLowerCase(); if (e.id) s += '#' + e.id; else if (e.className && typeof e.className === 'string') s += '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.'); return s };
  const path = e => { const a = []; for (let x = e; x && a.length < 3 && x !== document.body; x = x.parentElement) a.unshift(nm(x)); return a.join('>') };
  const T = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while (n = w.nextNode()) {
    const s = n.textContent.replace(/\s+/g, ' ').trim(); if (!s) continue;
    const e = n.parentElement; if (!e || e.closest('script,style,noscript,svg') || !vis(e)) continue;
    const r = document.createRange(); r.selectNodeContents(n); const rs = [...r.getClientRects()].filter(q => q.width > 1 && q.height > 1); if (!rs.length) continue;
    // 위에 덮인 창(모달) 뒤의 글자는 빼기: 글자 가운데 점의 맨 위 요소가 이 글자 쪽이어야 봄
    const q0 = rs[0], cx = q0.left + Math.min(q0.width / 2, 6), cy = q0.top + q0.height / 2;
    const inScroll = (() => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (/auto|scroll/.test(cs.overflowX) && a.scrollWidth > a.clientWidth + 2) return true } return false })();
    if (cy < 0 || cy > vh) continue; // 세로로 화면 밖 = 스크롤하면 보임(문제 아님)
    if ((cx < 0 || cx > vw) && !inScroll) { out.push({ k: 'offscreen', t: s.slice(0, 30), at: path(e), r: [q0.left | 0, q0.top | 0, q0.width | 0, q0.height | 0] }); continue }
    if (cx < 0 || cx > vw) continue;
    const top = document.elementFromPoint(cx, cy); if (!top || !(top === e || e.contains(top) || top.contains(e))) continue;
    T.push({ s, e, rs });
    // 화면 밖으로 일부 나감
    if (!inScroll) for (const q of rs) if (q.right > vw + 1 || q.left < -1) { out.push({ k: 'offscreen', t: s.slice(0, 30), at: path(e), r: [q.left | 0, q.top | 0, q.width | 0, q.height | 0] }); break }
    // 자르는 조상 밖으로 나감
    for (let a = e; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a); if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      if (/auto|scroll/.test(cs.overflowX + cs.overflowY)) break; // 스크롤 칸은 잘림이 아님
      const b = a.getBoundingClientRect();
      const bad = rs.some(q => q.right > b.right + 1.5 || q.left < b.left - 1.5 || q.bottom > b.bottom + 1.5 || q.top < b.top - 1.5);
      if (bad) { out.push({ k: 'clipped', t: s.slice(0, 30), at: path(e), by: nm(a) }); }
      break;
    }
    // 말줄임으로 잘림
    const es = getComputedStyle(e);
    if (es.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) out.push({ k: 'ellipsis', t: s.slice(0, 30), at: path(e) });
  }
  // 낱말 가운데 줄바꿈(12/3): 띄어쓰기 언어에서 한 낱말이 두 줄에 걸치면 'midbreak'
  for (const A of T) { if (A.rs.length < 2) continue; let n = null; const w2 = document.createTreeWalker(A.e, NodeFilter.SHOW_TEXT); let x; while (x = w2.nextNode()) { const tx = x.textContent; const re = /[^\s\-‐·/—–]+/g; let m; while (m = re.exec(tx)) { const wd = m[0]; if (wd.length < 3 || /[぀-ヿ㐀-鿿가-힯฀-๿]/.test(wd)) continue; const r = document.createRange(); r.setStart(x, m.index); r.setEnd(x, m.index + wd.length); const tops = [...r.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top)); if (new Set(tops).size > 1 && Math.max(...tops) - Math.min(...tops) > 4) { n = wd; break } } if (n) break } if (n) out.push({ k: 'midbreak', t: n.slice(0, 30), at: path(A.e) }) }
  // 글자끼리 겹침(다른 요소의 글자 상자가 4px² 넘게 겹치면)
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
    const A = T[i], B = T[j]; if (A.e === B.e) continue;
    let hit = 0;
    for (const a of A.rs) for (const b of B.rs) { const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left), iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (ix > 2 && iy > 2) hit = Math.max(hit, ix * iy) }
    if (hit > 4) out.push({ k: 'overlap', t: A.s.slice(0, 24) + ' ⨯ ' + B.s.slice(0, 24), at: path(A.e) + ' | ' + path(B.e) });
  }
  return { tag, n: T.length, out };
};
