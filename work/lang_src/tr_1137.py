# 1.1.37 새 문구(퍼즐 · 스테이지 · 상점 · 바다 연구 · 랭킹 · 싱글 이어하기 · 업데이트 소개) 32개 언어
#  - en · ja · es · vi → work/parts/tr_1137.js (parts_inject 가 맨 앞에 넣음) · 이미 있는 번역은 안 덮음(abyTr)
#  - 나머지 28개 → lang/<언어>.js 끝 /* tr_1137 */ (다시 돌려도 한 번만, build_lang.py 로 꾸러미를 다시 만들면 다시 돌릴 것)
# 저장소 맨 위에서 python3 work/lang_src/tr_1137.py
import json,os,glob
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* tr_1137 */'
D={os.path.basename(f)[3:-5]:json.load(open(f,encoding='utf-8')) for f in glob.glob(ROOT+'work/lang_src/tr_1137/tr_*.json')}
js=["/* ===== 1.1.37 새 문구 번역(en · ja · es · vi) — work/lang_src/tr_1137.py 로 만듦, 손으로 고치지 말 것 ===== */",
 "try{abyTr(TRT,"+json.dumps(D['en'],ensure_ascii=False)+")}catch(e){}",
 "try{abyTr(TRJ,"+json.dumps(D['ja'],ensure_ascii=False)+")}catch(e){}",
 "try{var TR1137={es:"+json.dumps(D['es'],ensure_ascii=False)+",vi:"+json.dumps(D['vi'],ensure_ascii=False)+"};if(SUBL&&TR1137[SUBL]&&TRX)abyTr(TRX,TR1137[SUBL])}catch(e){}"]
open(ROOT+'work/parts/tr_1137.js','w',encoding='utf-8').write('\n'.join(js)+'\n')
n=0
for L,d in D.items():
    if L in('en','ja','es','vi'):continue
    f=ROOT+'lang/'+L+'.js';s=open(f,encoding='utf-8').read()
    if MK in s:s=s[:s.index(MK)]
    add=MK+'try{(function(X){var T=window.GF_TRX;for(var k in X)if(!(k in T))T[k]=X[k]})('+json.dumps(d,ensure_ascii=False)+')}catch(e){}'
    open(f,'w',encoding='utf-8').write(s.rstrip('\n')+'\n'+add+'\n');n+=1
print('parts/tr_1137.js + lang',n)
