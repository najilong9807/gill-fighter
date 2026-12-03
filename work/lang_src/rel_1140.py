# 1.1.40 릴리스 준비: APP_VER · MARKETING_VERSION 1.1.39 → 1.1.40 · 게임 안 소식 NEWS['1.1.40'] 2줄(번역 32개 → tr_1138 → tr_crown.py) · 스토어 새 소식 store/whatsnew_1140.json(39 로캘, 이모지 없이)
# 저장소 맨 위에서 python3 work/lang_src/rel_1140.py → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py (다시 돌려도 한 번만)
import json,re,glob,os
exec(open(os.path.join(os.path.dirname(__file__),'news_1140.py'),encoding='utf-8').read())  # K(한국어 3줄) · T(32개 언어)
pa=json.load(open('patch_add.json',encoding='utf-8'));p='work/index.html';s=open(p,encoding='utf-8').read()
A,B="var APP_VER='1.1.39',","var APP_VER='1.1.40',"
if A in s:
    assert s.count(A)==1;s=s.replace(A,B);open(p,'w',encoding='utf-8').write(s);pa.append({"a":A,"b":B})
    idx=[i for i,r in enumerate(pa) if r.get('f','').endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.39;' in r.get('b','')];assert len(idx)==2,idx
    for i in idx:r=pa[i];pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.39;','MARKETING_VERSION = 1.1.40;')})
    open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('version 1.1.40',len(pa))
else:print('version already')
# 번역: tr_1138 json 에 4줄 넣기(tr_crown.py 가 32개 언어로 퍼뜨림)
for f in glob.glob('work/lang_src/tr_1138/tr_*.json'):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
# 스토어 새 소식
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
EMO=re.compile('^[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⏩-⏿]+\\s*')
def strip(x):x=EMO.sub('',x).strip();assert not re.search('[\U0001F000-\U0001FAFF☀-➿️]',x),x;return x
old=json.load(open('store/whatsnew_1139.json',encoding='utf-8'));o={}
for loc in old:
    L=LOC.get(loc,loc);lines=[strip(k) for k in (K if L=='ko' else T[L])]
    txt='\n'.join('- '+x for x in lines);assert len(txt)<4000,loc;o[loc]=txt
json.dump(o,open('store/whatsnew_1140.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
