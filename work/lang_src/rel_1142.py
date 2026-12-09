# 1.1.42 소식 · 번역: 게임 안 소식 NEWS['1.1.42'] 4줄(32개 언어 → tr_1138 → tr_crown.py) · 스토어 새 소식 store/whatsnew_1142.json(이모지 없이) · 심사 메모 store/review_notes_1142.txt
# 저장소 맨 위에서 python3 work/lang_src/rel_1142.py [--bump] → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py → python3 work/tools/addsync.py <기준> --check
import json,re,glob,os,sys
exec(open(os.path.join(os.path.dirname(__file__),'news_1142.py'),encoding='utf-8').read())  # K · T
assert len(T)==32
for f in glob.glob('work/lang_src/tr_1138/tr_*.json'):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('tr_1138',len(T))
p='work/parts/fx_1142.js';s=open(p,encoding='utf-8').read();MK='/* news_1142 */'
if MK in s:s=s[:s.index(MK)].rstrip('\n')+'\n'
s+=MK+"try{(function(){var K="+json.dumps(K,ensure_ascii=False)+";NEWS['1.1.42']=K.map(function(k){return T(k)}).concat(NEWS['1.1.42']||[])})()}catch(e){}\n"
open(p,'w',encoding='utf-8').write(s);print('NEWS 1.1.42',len(K))
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
EMO=re.compile('^[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⏩-⏿]+\\s*')
def strip(x):x=EMO.sub('',x).strip();assert not re.search('[\U0001F000-\U0001FAFF☀-➿️]',x),x;return x
old=json.load(open('store/whatsnew_1141.json',encoding='utf-8'));o={}
for loc in old:
    L=LOC.get(loc,loc);assert L=='ko' or L in T,loc;lines=[strip(k) for k in (K if L=='ko' else T[L])]
    txt='\n'.join('- '+x for x in lines);assert len(txt)<4000,loc;o[loc]=txt
json.dump(o,open('store/whatsnew_1142.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
open('store/review_notes_1142.txt','w',encoding='utf-8').write("""What's new in 1.1.42 (no new accounts, permissions, SDKs, tracking, data collection or in-app purchase products):
- Single-player "Score Challenge" feel: eat combos, a short slow-motion when a big fish narrowly misses you, a banner when you pass your best size, small visual effects when a fish skill is used, and a short on-screen hint on the skill button during a player's first 10 games.
- Each Score Challenge run now has a random mood (dawn, sunset, rain, snow, aurora, etc.) and a shuffled order of depth backgrounds; 14 rare creatures can be found and are listed in Dex > Rare Creatures. Difficulty, fish spawning and scoring rules are unchanged.
- 4 new Sea Research upgrades bought with in-game pearls (Shop > Research). No real-money items were added or changed.
- Town (5th tab): sharper rendering on slower phones and some art redrawn in block style.
- How to see it: Play > Score Challenge.
""");print('review notes')
if '--bump' in sys.argv:
    pa=json.load(open('patch_add.json',encoding='utf-8'));p='work/index.html';s=open(p,encoding='utf-8').read()
    A,B="var APP_VER='1.1.41',","var APP_VER='1.1.42',"
    if A in s:
        assert s.count(A)==1;s=s.replace(A,B);open(p,'w',encoding='utf-8').write(s);pa.append({"a":A,"b":B})
        idx=[i for i,r in enumerate(pa) if r.get('f','').endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.41;' in r.get('b','')];assert len(idx)==2,idx
        for i in idx:r=pa[i];pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.41;','MARKETING_VERSION = 1.1.42;')})
        open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('version 1.1.42',len(pa))
    else:print('version already')
