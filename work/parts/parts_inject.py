# work/parts/ 의 덧붙이는 조각들을 work/index.html 부트 줄 바로 앞 + patch_add.json 항목으로 넣거나 새 내용으로 바꿈(다시 돌려도 됨)
# 저장소 맨 위에서 python3 work/parts/parts_inject.py
import json
BOOT="if(window.claude&&window.claude.hot&&window.claude.hot.ready)window.claude.hot.ready(boot);else boot();"
PARTS=[('work/parts/tr_1137.js','TR1137'),('work/parts/puzzle.js','PZ'),('work/parts/ui_1137.js','UI1137'),('work/parts/shop_1137.js','SHOP1137'),('work/parts/hold_1137.js','HOLD1137'),('work/parts/up_1137.js','UP1137'),('work/parts/tr_crown.js','TRCROWN'),('work/parts/crown_1137.js','CROWN1137'),('work/parts/ui_1138.js','UI1138'),('work/parts/onb_1139.js','ONB1139'),('work/parts/perf_1139.js','PERF1139'),('work/parts/land_1141.js','LAND1141'),('work/parts/nu7_1141.js','NU71141'),('work/parts/sea_1142.js','SEA1142'),('work/parts/fx_1142.js','FX1142'),('work/parts/nu_1143.js','NU1143'),('work/parts/lb_1143.js','LB1143'),('work/parts/polish_1144.js','POL1144'),('work/parts/santa_1145.js','SANTA1145'),('work/parts/f3_1146.js','F31146'),('work/parts/fg_1146.js','FG1146')]
p='work/index.html';s=open(p,encoding='utf-8').read();pa=json.load(open('patch_add.json',encoding='utf-8'))
import os
for f,tag in PARTS:
    if not os.path.exists(f):continue
    A,Z='/* %s-BEGIN */'%tag,'/* %s-END */'%tag
    js=open(f,encoding='utf-8').read().replace('</script','<\\/script');blk=A+'\n'+js.rstrip('\n')+'\n'+Z+'\n'
    if A in s:i=s.index(A);j=s.index(Z,i)+len(Z)+1;s=s[:i]+blk+s[j:]
    else:assert s.count(BOOT)==1;s=s.replace(BOOT,blk+BOOT)
    hit=[r for r in pa if A in r.get('b','')]
    if hit:r=hit[0];i=r['b'].index(A);j=r['b'].index(Z,i)+len(Z)+1;r['b']=r['b'][:i]+blk+r['b'][j:]
    else:pa.append({"a":BOOT,"b":blk+BOOT})
    print(tag,'updated' if hit else 'added')
open(p,'w',encoding='utf-8').write(s);open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('patch_add',len(pa))
