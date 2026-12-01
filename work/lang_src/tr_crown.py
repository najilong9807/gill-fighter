# 1.1.37 왕관 · 망토 새 문구 32개 언어 (tr_1137.py 와 같은 방식)
#  - en · ja · es · vi → work/parts/tr_crown.js · 나머지 28개 → lang/<언어>.js 끝 /* tr_crown */ (다시 돌려도 한 번만)
# 저장소 맨 위에서 python3 work/lang_src/tr_crown.py
import json,os,glob
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* tr_crown */'
D={os.path.basename(f)[3:-5]:json.load(open(f,encoding='utf-8')) for f in glob.glob(ROOT+'work/lang_src/tr_1138/tr_*.json')}
assert len(D)==32,len(D)
js=["/* ===== 1.1.37 왕관 · 망토 새 문구 번역(en · ja · es · vi) — work/lang_src/tr_crown.py 로 만듦, 손으로 고치지 말 것 ===== */",
 "try{abyTr(TRT,"+json.dumps(D['en'],ensure_ascii=False)+")}catch(e){}",
 "try{abyTr(TRJ,"+json.dumps(D['ja'],ensure_ascii=False)+")}catch(e){}",
 "try{var TRCR={es:"+json.dumps(D['es'],ensure_ascii=False)+",vi:"+json.dumps(D['vi'],ensure_ascii=False)+"};if(SUBL&&TRCR[SUBL]&&TRX)abyTr(TRX,TRCR[SUBL])}catch(e){}"]
open(ROOT+'work/parts/tr_crown.js','w',encoding='utf-8').write('\n'.join(js)+'\n')
n=0
for L,d in D.items():
    if L in('en','ja','es','vi'):continue
    f=ROOT+'lang/'+L+'.js';s=open(f,encoding='utf-8').read()
    if MK in s:s=s[:s.index(MK)]
    add=MK+'try{(function(X){var T=window.GF_TRX;for(var k in X)if(!(k in T))T[k]=X[k]})('+json.dumps(d,ensure_ascii=False)+')}catch(e){}'
    open(f,'w',encoding='utf-8').write(s.rstrip('\n')+'\n'+add+'\n');n+=1
print('parts/tr_crown.js + lang',n)
