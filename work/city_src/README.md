# 아가미시티(물고기 마을) 소스
- `python3 build.py` (이 폴더에서) → `city.html` 한 파일로 묶음. 결과를 `work/city.html`로 복사
- 그림: helpers.js · palace25.js(산호궁 25단계) · bart.js(건물 19종) · zart.js / zart2.js(구역 1~5단계)
- 데이터: village-data.js(비용 · 시간 · 물림 조건), village-sim.js(3개월 진행 시뮬: `node village-sim.js`)
- 1.1.35 편리성: conv.js(같은 재료 한 번에 거두기 · 같은 건물 ◀ ▶ · 주문 모두 배달 · 🦀 칩 공사 목록 · 마을 누르면 본게임 알림 띠 닫기 · 건물 · 집 놓을 때 바위 · 덤불 치우고 길 이어 한 번에 짓기 fixPlan) — build.py 가 mid.js 뒤에 붙임. 새 문구 번역은 work/lang_src/town_1135.py · town_1135b.py
- 1.1.35 더 살아 있게: life.js(🫧 보물 방울 하루 8번 · 🐟 물고기 떼 · 올릴 수 있는 건물 초록 ⬆ = game.js badge/UPOK) — build.py 가 conv.js 뒤에 붙임. 오늘의 마을 일 Lv.3 → Lv.2(mid.js). 새 문구 work/lang_src/town_1135c.py(본게임 입구 '마을이 열렸어요' 말풍선 · 결과 창 상자 줄 누르면 마을도 같이) · 소식 두 줄 news_1135b.py
- 1.1.35 테스터 피드백: move.js(🚚 옮기기 — 건물 · 집 · 장식을 꾹 누르면(0.45초) 하나만 들어 올려 끌기 · 창의 단추는 여러 개 이어서 옮기기 모드(끝내기), 고스트로 자리 고르고 ✓, MVB 는 game.js 에서 그리기 · OCC 빠짐) · game.js roadNeeded 고침(길 안 닿던 건물 하나 때문에 모든 도로 철거가 막히던 것) · cityz.js 수요 막대 옆 '더 지어요 · 알맞아요 · 넘쳐요'. 문구 work/lang_src/town_1135d.py · 소식 news_1135c.py
- 1.1.35 블록 마을: vox.js(블록 엔진 — 층 단면 쌓기 · 3° 각도마다 구워 두기 · art/drawArt/thumb/drawTer 를 다 읽힌 뒤 바깥에서 감쌈 · ⟲ ⟳ 단추 · 건물 아이콘 이름표 VLAB) + voxart.js(모형: 건물 20종 × 단계 · 집/가게/공방 3모양 × 5단계 · 장식 21 · 바위/덤불). 화면 돌리기는 game.js 의 sc · tileAt · diamond · corners · dep(앞뒤 순서) · camAt · clampCam 이 cam.r 을 씀(두 손가락 비틀기도 game.js pinch). 문구 town_1135f.py · 소식 news_1135d.py
- 본체: shell.html(화면 틀) + game.js(+cityz · gate · desc · extra~extra4 · ux가 자리표시로 들어감)
- 본게임 연결: work/parts/city_entry.js — 아래 탭 다섯째 칸 '마을'(svart/ic_town.webp, 원본 ic_town.svg) · GF_WALLET · 탭 빨간 점(gfcity.hint) · 오늘의 미션 'town' · GF_GO/GF_BUZZ
  고친 뒤: work/index.html 안 같은 자리에도 똑같이 넣기(부트 줄 바로 앞) → 저장소 맨 위에서 python3 work/city_src/to_patch.py
- 설계 문서: 프로젝트 「아가미파이터_물고기마을_9차~26차」

- 1.1.36 가볍게: sea.js SQ — 3초 평균 fps < 30 이면 물빛 무늬 한 겹, < 20 이면 물빛 끔 · 바다 눈 반. 6초 동안 55fps 넘으면 한 단계씩 되돌림(`__sea.q()` 로 단계 확인 · `__sea.q(0)` 로 강제). 헤드리스 크롬(그래픽 칩 없음)은 늘 2단계로 떨어짐
- 1.1.36 시뮬: village-sim.js 에 새 건물 효과(놀이공원 인구 한도 +6/단계 · 시장 장보는 인구 +25/단계 · 등대 세금 +1%/단계 · 놀이공원 행복 → 세금) 반영. 시험 마을 tools/web/bigtown.json 에 산소 펌프 Lv.15 10개 추가(집 303채 모두 산소 범위 안) · 주민 수를 한도 아래로
- 1.1.36 처음 이야기: ux.js PRO_S — 처음 들어올 땐 3쪽(촌장 · 목표 · 도미 비서)만, 메뉴 '🎬 이야기'는 prologue(0,1) 로 6쪽 다. 문구는 그대로라 번역 그대로
- 1.1.36 오른쪽 단추 접기: ux.js 끝 #bFold(▴/▾, order:99) — 접으면 나가기 · 빨간 점 있는 단추(em 보임)만 남음 · gfcity.fold 기억 · `__fold()`. 이야기가 떠 있는 동안 본게임 #banner 가 뜨면 닫음(proBan)
- 1.1.36 겹침: #legend 를 되돌리기(#bUndo) 위로(bottom 128px) · 오른쪽 10px 안에서 줄바꿈
- 1.1.37 🏗 공사 모드: stash.js(build.py 가 move.js 뒤에) — ☰ 메뉴 '공사 모드' → 아래 띠: 📦 모두 보관(산호궁 빼고 건물 · 집 · 장식 → G.stash.b, 도로 · 빈 구역은 값 돌려줌) · 보관함 칸 눌러 꺼내기(move.js 고스트 재사용, ↶ 는 보관함으로) · lvOf 는 보관함 레벨도 셈 · 짓기 카드/도미 비서/quickBuild 는 보관함에 있으면 꺼내기. 시험 훅 __stash
- 1.1.41 마을 가볍게(12/6 로그 점검): perf41.js(build.py 가 sea.js 뒤에) — 4초마다 느린 화면(50ms 넘음) 비율을 재서 60% 넘게 두 번 이어지면 그림 해상도 2 → 1.5 → 1배(gfcity.q 기억, 다음 방문이 내내 부드러우면 한 단계 되돌림 · 아이패드는 안 낮춤) · 마을이 떠 있는 동안 gfcity.live 표시 → 다음에 들어올 때 남아 있으면(지난번 마을에서 꺼짐) 처음부터 1.5배 · 아이폰 구운 그림 메모리 72MB → 48MB(낮춘 단계 · 꺼진 뒤엔 36MB) · clag 기록에 dq · cr · mm 더함(본게임 GF_CITYLAG 은 parts/perf_1139.js). 시험 훅 `__cityQ(단계)` · `__cq()`. sea.js SQ 는 손 뗀 뒤 30fps 그리기 동안 재지 않음
- 1.1.42 선명도(perf41.js 안): 느릴 때 해상도부터 낮추던 것 → 단계 dq 0 그대로 · 1 주민 절반(해상도 그대로) · 2 해상도 1.5배 · 3 해상도 1배. 기억 열쇠 gfcity.q2(없으면 1.1.41 gfcity.q 를 +1 해서 옮김) · 낮춘 해상도가 화면 픽셀의 딱 2 · 3분의 1이면 canvas 를 image-rendering: pixelated 로 키워 번지지 않게. clag 의 dq 는 1.1.42부터 0~3. 시험 훅 `__cityQ(단계)` 가 thin · ir 도 돌려줌
- 1.1.42 그림체 맞추기(figs.js 안 · 늑구 '옛날 코드 그림체 있나 보고 디벨롭'): 블록 마을에 남아 있던 평면 그림 · 이모지를 블록 모형으로 — ① 공사 비계 scaffold → vscaf(한 칸 20블록, 기둥 8개 중 화면 앞/뒤 반쪽만 mask 로 골라 건물 앞뒤에 나눠 그림, 높이는 12블록 단위로 만들고 topY 위는 잘라 냄) ② 산타 썰매(extra4.js) 🛷🎅🐟 → VXS.sled(블록 썰매 · 산타 · 선물 자루 + 블록 물고기 두 마리 고삐) ③ 보물 방울(life.js) 🎁 → VXS.gift(도는 블록 선물 상자). 블록이 꺼져 있으면(VX_ON false) 예전 그림. 시험 tools/web/art42_t.js
- 1.1.46 👀 구경 손님: guest.js(build.py 가 life.js 뒤에) — 45~80초마다 손님 물고기가 장식(땅값 v 클수록 자주)에 와서 9초 감탄(😍✨👏💖), 누르면 팁 진주 15+5×산호궁 단계 · 하루 10번(G.gv) · 장식별 구경 수 G.dadm → 장식 창 '👀 구경한 손님 n' · ms 기록 guest · gtip. 문구 work/lang_src/town_1146.py. 시험 tools/web/guest_t.js <폴더> [lang]
  ⚠ 주의(12/19 확인): 지금 work/city.html 에는 build.py 소스에 없는 직접 수정(1.1.43 CITY_LOFX 등)이 있어 build.py 로 다시 묶으면 그 수정이 빠짐. 1.1.46 은 guest.js 를 city.html 의 life.js 블록 뒤에 직접 넣고 I18N 묶음도 직접 고침(town_1146.py). 소스와 city.html 을 다시 맞추기 전까지 build.py 로 덮어쓰지 말 것
