# 1.1.42: work/index.html 을 직접 고친 뒤 빌드 패치(patch_add.json)에 반영.
#  빌드 체인(app.zip 기준본 + patch.json + patch_add.json → www/index.html)은 work/index.html 과 머리말(doctype · head) 몇 줄만 다름.
#  기준 커밋(REF, 기본 origin/main)의 work/index.html → 지금 work/index.html 의 바뀐 줄 묶음을 a→b 항목으로 patch_add 끝에 붙이고,
#  체인 결과와 work 의 차이가 기준 때와 똑같은지(머리말만 다른지) 확인. 저장소 맨 위에서: python3 work/tools/addsync.py [REF] [--check]
import json,zipfile,difflib,sys,subprocess
args=[x for x in sys.argv[1:] if not x.startswith('--')];CHECK='--check' in sys.argv;REF=args[0] if args else 'origin/main'
base=zipfile.ZipFile('app.zip').read('www/index.html').decode('utf-8')
def chain(add):
    s=base
    for i,r in enumerate(json.load(open('patch.json',encoding='utf-8'))+add):
        if r.get('f','www/index.html')!='www/index.html':continue
        if 'new' in r:s=r['new'];continue
        assert s.count(r['a'])==1,('patch',i,s.count(r['a']));s=s.replace(r['a'],r['b'])
    return s
def dd(x,y):return [l for l in difflib.unified_diff(x.split('\n'),y.split('\n'),lineterm='',n=0) if not l.startswith('@@')]
A=json.load(open('patch_add.json',encoding='utf-8'));B=chain(A);W=open('work/index.html',encoding='utf-8').read()
W0=subprocess.run(['git','show',REF+':work/index.html'],capture_output=True,text=True,check=True).stdout
A0=json.loads(subprocess.run(['git','show',REF+':patch_add.json'],capture_output=True,text=True,check=True).stdout)
D0=dd(chain(A0),W0)
if dd(B,W)==D0:print('chain ok (머리말만 다름, 기준과 같음)');sys.exit(0)
if CHECK:print('chain 다름 → python3 work/tools/addsync.py');sys.exit(1)
if A!=A0:sys.exit('patch_add.json 이 기준('+REF+')과 달라요 — 기준을 맞춰 주세요')
a=W0.split('\n');b=W.split('\n')
ops=[o for o in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes() if o[0]!='equal']
def ctx(i1,i2):
    c=1
    while True:
        s0=max(0,i1-c);e0=min(len(a),i2+c);t='\n'.join(a[s0:e0])
        if B.count(t)==1 and W0.count(t)==1:return s0,e0
        c+=1
hunks=[]
for o in ops:
    s0,e0=ctx(o[1],o[2])
    if hunks and s0<=hunks[-1][1]:h=hunks[-1];h[1]=max(h[1],e0);h[3]=o
    else:hunks.append([s0,e0,o,o])
for s0,e0,f,l in hunks:
    bj0=f[3]-(f[1]-s0);bj1=l[4]+(e0-l[2]);A.append({'a':'\n'.join(a[s0:e0]),'b':'\n'.join(b[bj0:bj1])})
assert dd(chain(A),W)==D0,'체인 확인 실패'
open('patch_add.json','w',encoding='utf-8').write(json.dumps(A,ensure_ascii=False))
print('added',len(hunks),'hunks · patch_add',len(A),'· chain ok')
