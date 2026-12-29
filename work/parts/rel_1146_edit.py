# 1.1.46 본문 수정: 바다 위 글씨(큰 글씨 포함)가 좁은 폰(360px)에서 화면 밖으로 잘리던 것
#  - 글씨가 화면 폭의 88%를 넘으면 그만큼 작게 그림
#  - 글씨 가운데가 내 물고기라서 화면 가장자리 근처면 화면 안(가장자리 16px, 왼쪽 깊이 막대와 안 겹치게)으로 밀어 넣음
# 사용: python -X utf8 work/parts/rel_1146_edit.py  (여러 번 돌려도 한 번만 바뀜)
import io, json
P = 'work/index.html'
s = io.open(P, encoding='utf-8').read()
MARK = '/* 1.1.46 글씨 화면 맞춤 */'
A = "ctx.font=(fsS/zoom)+'px \"Black Han Sans\", Jua, sans-serif';\n    if(texts.length<=30){var hw=ctx.measureText(tx.txt).width*zoom/2+4,sp=w2s(tx.x,ty),"
B = ("ctx.font=(fsS/zoom)+'px \"Black Han Sans\", Jua, sans-serif';\n    " + MARK +
     "var mw0=ctx.measureText(tx.txt).width*zoom,txX=tx.x;if(mw0>cw*.88){fsS*=cw*.88/mw0;mw0=cw*.88;ctx.font=(fsS/zoom)+'px \"Black Han Sans\", Jua, sans-serif'}"
     "var sx0=(tx.x-cam.x)*zoom+cw/2,hw0=mw0/2+4;if(sx0>=0&&sx0<=cw){if(sx0-hw0<16)txX+=(16-(sx0-hw0))/zoom;else if(sx0+hw0>cw-16)txX-=(sx0+hw0-(cw-16))/zoom}\n"
     "    if(texts.length<=30){var hw=ctx.measureText(tx.txt).width*zoom/2+4,sp=w2s(txX,ty),")
C = "ctx.strokeText(tx.txt,tx.x,ty+2/zoom);ctx.strokeText(tx.txt,tx.x,ty);ctx.fillStyle=tx.big?'#FF9F2E':'#FFE45C';ctx.fillText(tx.txt,tx.x,ty);"
D = "ctx.strokeText(tx.txt,txX,ty+2/zoom);ctx.strokeText(tx.txt,txX,ty);ctx.fillStyle=tx.big?'#FF9F2E':'#FFE45C';ctx.fillText(tx.txt,txX,ty);"
OLDC = "if(sx0-hw0<16)txX+=(16-(sx0-hw0))/zoom;else if(sx0+hw0>cw-16)txX-=(sx0+hw0-(cw-16))/zoom;\n"
NEWC = "if(sx0>=0&&sx0<=cw){if(sx0-hw0<16)txX+=(16-(sx0-hw0))/zoom;else if(sx0+hw0>cw-16)txX-=(sx0+hw0-(cw-16))/zoom}\n"
# 앞 버전(화면 밖 글씨까지 끌어오던 것)을 고친 버전으로 올림
if OLDC in s:
    s = s.replace(OLDC, NEWC); io.open(P, 'w', encoding='utf-8', newline='').write(s); print('index.html upgraded')
if MARK not in s:
    assert s.count(A) == 1 and s.count(C) == 1, (s.count(A), s.count(C))
    s = s.replace(A, B).replace(C, D)
    io.open(P, 'w', encoding='utf-8', newline='').write(s)
    print('index.html ok')
# 빌드(app.zip + patch + patch_add)에도 같은 바꿈을 항목으로 넣음
pa = json.load(io.open('patch_add.json', encoding='utf-8'))
for r in pa:
    if MARK in r.get('b', '') and OLDC in r['b']:
        r['b'] = r['b'].replace(OLDC, NEWC)
        io.open('patch_add.json', 'w', encoding='utf-8').write(json.dumps(pa, ensure_ascii=False)); print('patch_add upgraded')
if not any(MARK in r.get('b', '') for r in pa):
    pa.append({'a': A, 'b': B}); pa.append({'a': C, 'b': D})
    io.open('patch_add.json', 'w', encoding='utf-8').write(json.dumps(pa, ensure_ascii=False))
    print('patch_add', len(pa))
