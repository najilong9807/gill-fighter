# 1.1.44 소식 · 번역: 게임 안 소식 NEWS['1.1.44'] 4줄(32개 언어 → tr_1138 → tr_crown.py) · 스토어 새 소식 store/whatsnew_1144.json(이모지 없이, ⚡ 든 조각은 뺌) · 심사 메모 store/review_notes_1144.txt
# 저장소 맨 위에서 python3 work/lang_src/rel_1144.py [--bump] → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py → python3 work/tools/addsync2.py
import json,re,glob,os,sys
exec(open(os.path.join(os.path.dirname(__file__),'news_1144.py'),encoding='utf-8').read())  # K · T
assert len(T)==32
for f in glob.glob('work/lang_src/tr_1138/tr_*.json'):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('tr_1138',len(T))
p='work/parts/polish_1144.js';s=open(p,encoding='utf-8').read();MK='/* news_1144 */'
if MK in s:s=s[:s.index(MK)].rstrip('\n')+'\n'
s+=MK+"try{(function(){var K="+json.dumps(K,ensure_ascii=False)+";NEWS['1.1.44']=K.map(function(k){return T(k)}).concat(NEWS['1.1.44']||[])})()}catch(e){}\n"
open(p,'w',encoding='utf-8').write(s);print('NEWS 1.1.44',len(K))
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
EMO=re.compile('^[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⏩-⏿]+\\s*')
def nozap(x):
    if '⚡' not in x:return x
    sep=': ' if ': ' in x else '：' if '：' in x else None
    h,t=x.split(sep,1) if sep else ('',x)
    seg=[q for q in t.split(' · ') if '⚡' not in q]
    return (h+sep if sep else '')+' · '.join(seg)
def strip(x):x=EMO.sub('',x).strip();assert not re.search('[\U0001F000-\U0001FAFF☀-➿️]',x),x;return x
old=json.load(open('store/whatsnew_1143.json',encoding='utf-8'));o={}
for loc in old:
    L=LOC.get(loc,loc);assert L=='ko' or L in T,loc;lines=[strip(nozap(k)) for k in (K if L=='ko' else T[L])]
    txt='\n'.join('- '+x for x in lines);assert len(txt)<4000,loc;o[loc]=txt
json.dump(o,open('store/whatsnew_1144.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
open('store/review_notes_1144.txt','w',encoding='utf-8').write("""What's new in 1.1.44 (no new accounts, permissions, SDKs, tracking, data collection or in-app purchase products):
- First games: during a player's first three games, the player's fish is highlighted, seasonal visual effects are hidden and the background is dimmed so the fish stands out; eating shows a larger size-gain popup.
- Town: lower memory use when entering a large town (fewer drawing surfaces), and town graphics are released as soon as the town is closed.
- Food Chain Puzzle: the first game each day does not use energy (energy is an existing in-game resource; no in-app purchase products were added or changed); combos chain more easily; whale shark stage goals no longer double.
- Puzzle layout is wider in landscape; shop item names wrap by word; aquarium tips close when leaving the aquarium.
- How to see it: Home > Play (new game); Play > Food Chain Puzzle; Home > Town.
""");print('review notes')
if '--bump' in sys.argv:
    pa=json.load(open('patch_add.json',encoding='utf-8'));p='work/index.html';s=open(p,encoding='utf-8').read()
    A,B="var APP_VER='1.1.43',","var APP_VER='1.1.44',"
    if A in s:
        assert s.count(A)==1;s=s.replace(A,B);open(p,'w',encoding='utf-8').write(s);pa.append({"a":A,"b":B})
        idx=[i for i,r in enumerate(pa) if r.get('f','').endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.43;' in r.get('b','')];assert len(idx)==2,idx
        for i in idx:r=pa[i];pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.43;','MARKETING_VERSION = 1.1.44;')})
        open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('version 1.1.44',len(pa))
    else:print('version already')
