# 1.1.46 소식 · 번역: 게임 안 소식 NEWS['1.1.46'] 1줄(32개 언어 → tr_1138 → tr_crown.py) · 스토어 새 소식 store/whatsnew_1146.json(이모지 없이, ⚡ 든 조각은 뺌) · 심사 메모 store/review_notes_1146.txt
# 저장소 맨 위에서 python3 work/lang_src/rel_1146.py [--bump] → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py → python3 work/tools/addsync2.py
import json,re,glob,os,sys
exec(open(os.path.join(os.path.dirname(__file__),'news_1146.py'),encoding='utf-8').read())  # K · T
assert len(T)==32 and all(len(v)==2 for v in T.values())
for f in glob.glob('work/lang_src/tr_1138/tr_*.json'):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('tr_1138',len(T))
p='work/parts/f3_1146.js';s=open(p,encoding='utf-8').read();MK='/* news_1146 */'
if MK in s:s=s[:s.index(MK)].rstrip('\n')+'\n'
s+=MK+"try{(function(){var K="+json.dumps(K,ensure_ascii=False)+";NEWS['1.1.46']=K.map(function(k){return T(k)}).concat(NEWS['1.1.46']||[])})()}catch(e){}\n"
open(p,'w',encoding='utf-8').write(s);print('NEWS 1.1.46',len(K))
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
EMO=re.compile('^[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⏩-⏿]+\\s*')
def nozap(x):
    if '⚡' not in x:return x
    sep=': ' if ': ' in x else '：' if '：' in x else None
    h,t=x.split(sep,1) if sep else ('',x)
    seg=[q for q in t.split(' · ') if '⚡' not in q]
    return (h+sep if sep else '')+' · '.join(seg)
def strip(x):x=EMO.sub('',x).strip();assert not re.search('[\U0001F000-\U0001FAFF☀-➿️]',x),x;return x
old=json.load(open('store/whatsnew_1145.json',encoding='utf-8'));o={}
for loc in old:
    L=LOC.get(loc,loc);assert L=='ko' or L in T,loc;lines=[strip(nozap(k)) for k in (K if L=='ko' else T[L])]
    txt='\n'.join('- '+x for x in lines);assert len(txt)<4000,loc;o[loc]=txt
json.dump(o,open('store/whatsnew_1146.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
open('store/review_notes_1146.txt','w',encoding='utf-8').write("""What's new in 1.1.46 (no new accounts, permissions, SDKs, ads, tracking, data collection or in-app purchase products):
- Gameplay tuning for new players' first games in Solo: you grow a little faster in the first few games, and an on-screen message tells you when a bigger fish has become small enough to eat.
- The results screen shows a short line listing the bigger fish you outgrew in that game and the fish to beat next time. This is local game text only; nothing is shared or sent.
- Fixes: the first game after the tutorial now gets the same help, and long on-screen messages no longer get cut off at the screen edge on narrow phones.
- How to see it: Play > Solo, then get eaten to see the results screen.
""");print('review notes')
if '--bump' in sys.argv:
    pa=json.load(open('patch_add.json',encoding='utf-8'));p='work/index.html';s=open(p,encoding='utf-8').read()
    A,B="var APP_VER='1.1.45',","var APP_VER='1.1.46',"
    if A in s:
        assert s.count(A)==1;s=s.replace(A,B);open(p,'w',encoding='utf-8').write(s);pa.append({"a":A,"b":B})
        idx=[i for i,r in enumerate(pa) if r.get('f','').endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.45;' in r.get('b','')];assert len(idx)==2,idx
        for i in idx:r=pa[i];pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.45;','MARKETING_VERSION = 1.1.46;')})
        open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('version 1.1.46',len(pa))
    else:print('version already')
