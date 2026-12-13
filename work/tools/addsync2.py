# 1.1.43: 체인(app.zip + patch + patch_add) 결과와 work/index.html 의 차이 중 머리말(기준 REF 때도 있던 차이) 말고 나머지를 patch_add 끝에 a→b 로 붙임.
#  addsync.py 는 patch_add 가 기준과 같아야 해서, 부분(parts) 주입 · 다른 브랜치 합치기 뒤 체인이 빠진 줄을 메울 때 씀. 저장소 맨 위에서: python3 work/tools/addsync2.py [REF]
import json,zipfile,difflib,sys,subprocess
REF=sys.argv[1] if len(sys.argv)>1 else 'origin/main'
base=zipfile.ZipFile('app.zip').read('www/index.html').decode('utf-8')
def chain(add):
    s=base
    for i,r in enumerate(json.load(open('patch.json',encoding='utf-8'))+add):
        if r.get('f','www/index.html')!='www/index.html':continue
        if 'new' in r:s=r['new'];continue
        assert s.count(r['a'])==1,('patch',i,s.count(r['a']));s=s.replace(r['a'],r['b'])
    return s
def dd(x,y):return [l for l in difflib.unified_diff(x.split('\n'),y.split('\n'),lineterm='',n=0) if not l.startswith('@@')]
git=lambda p:subprocess.run(['git','show',REF+':'+p],capture_output=True,text=True,check=True).stdout
D0=dd(chain(json.loads(git('patch_add.json'))),git('work/index.html'))
A=json.load(open('patch_add.json',encoding='utf-8'));B=chain(A);W=open('work/index.html',encoding='utf-8').read()
if dd(B,W)==D0:print('chain ok');sys.exit(0)
a=B.split('\n');b=W.split('\n');H=200  # 머리말 줄(앞 200줄 안 차이)은 기준 때와 같은지만 봄
FT={'</body>','</html>',''}
ops=[o for o in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes() if o[0]!='equal' and o[1]>=H and not (o[0]=='delete' and set(a[o[1]:o[2]])<=FT)]  # 끝의 </body></html> 차이도 기준 때부터 있던 것
def ctx(i1,i2):
    c=1
    while True:
        s0=max(H,i1-c);e0=min(len(a),i2+c);t='\n'.join(a[s0:e0])
        if B.count(t)==1:return s0,e0
        c+=1
hunks=[]
for o in ops:
    s0,e0=ctx(o[1],o[2])
    if hunks and s0<=hunks[-1][1]:h=hunks[-1];h[1]=max(h[1],e0);h[3]=o
    else:hunks.append([s0,e0,o,o])
for s0,e0,f,l in hunks:
    bj0=f[3]-(f[1]-s0);bj1=l[4]+(e0-l[2]);A.append({'a':'\n'.join(a[s0:e0]),'b':'\n'.join(b[bj0:bj1])})
ok=dd(chain(A),W)==D0
print('added',len(hunks),'hunks · patch_add',len(A),'· chain',ok)
if not ok:
    import collections;X=dd(chain(A),W);print(len(X),len(D0),collections.Counter(X)-collections.Counter(D0),collections.Counter(D0)-collections.Counter(X));sys.exit('체인 확인 실패')
open('patch_add.json','w',encoding='utf-8').write(json.dumps(A,ensure_ascii=False))
