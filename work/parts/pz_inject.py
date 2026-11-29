# 먹이사슬 퍼즐(work/parts/puzzle.js)을 work/index.html 부트 줄 바로 앞 + patch_add.json 에 넣거나 새 내용으로 바꿈(다시 돌려도 됨)
# 저장소 맨 위에서 python3 work/parts/pz_inject.py
import json
BOOT="if(window.claude&&window.claude.hot&&window.claude.hot.ready)window.claude.hot.ready(boot);else boot();"
A,Z='/* PZ-BEGIN */','/* PZ-END */'
js=open('work/parts/puzzle.js',encoding='utf-8').read().replace('</script','<\\/script')
blk=A+'\n'+js.rstrip('\n')+'\n'+Z+'\n'
p='work/index.html';s=open(p,encoding='utf-8').read()
if A in s:
    i=s.index(A);j=s.index(Z,i)+len(Z)+1;old=s[i:j];s=s[:i]+blk+s[j:]
else:
    old=None;assert s.count(BOOT)==1;s=s.replace(BOOT,blk+BOOT)
open(p,'w',encoding='utf-8').write(s)
pa=json.load(open('patch_add.json',encoding='utf-8'))
hit=[r for r in pa if A in r.get('b','')]
if hit:
    r=hit[0];i=r['b'].index(A);j=r['b'].index(Z,i)+len(Z)+1;r['b']=r['b'][:i]+blk+r['b'][j:]
else:
    pa.append({"a":BOOT,"b":blk+BOOT})
open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('pz inject',len(pa),'updated' if hit else 'added')
