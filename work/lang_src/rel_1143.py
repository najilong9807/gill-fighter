# 1.1.43 소식 · 번역: 게임 안 소식 NEWS['1.1.43'] 4줄(32개 언어 → tr_1138 → tr_crown.py) · 스토어 새 소식 store/whatsnew_1143.json(이모지 없이) · 심사 메모 store/review_notes_1143.txt
# 저장소 맨 위에서 python3 work/lang_src/rel_1143.py [--bump] → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py → python3 work/tools/addsync.py <기준> --check
import json,re,glob,os,sys
exec(open(os.path.join(os.path.dirname(__file__),'news_1143.py'),encoding='utf-8').read())  # K · T
assert len(T)==32
for f in glob.glob('work/lang_src/tr_1138/tr_*.json'):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('tr_1138',len(T))
p='work/parts/lb_1143.js';s=open(p,encoding='utf-8').read();MK='/* news_1143 */'
if MK in s:s=s[:s.index(MK)].rstrip('\n')+'\n'
s+=MK+"try{(function(){var K="+json.dumps(K,ensure_ascii=False)+";NEWS['1.1.43']=K.map(function(k){return T(k)}).concat(NEWS['1.1.43']||[])})()}catch(e){}\n"
open(p,'w',encoding='utf-8').write(s);print('NEWS 1.1.43',len(K))
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
EMO=re.compile('^[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⏩-⏿]+\\s*')
def strip(x):x=EMO.sub('',x).strip();assert not re.search('[\U0001F000-\U0001FAFF☀-➿️]',x),x;return x
old=json.load(open('store/whatsnew_1142.json',encoding='utf-8'));o={}
for loc in old:
    L=LOC.get(loc,loc);assert L=='ko' or L in T,loc;lines=[strip(k) for k in (K if L=='ko' else T[L])]
    txt='\n'.join('- '+x for x in lines);assert len(txt)<4000,loc;o[loc]=txt
json.dump(o,open('store/whatsnew_1143.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
open('store/review_notes_1143.txt','w',encoding='utf-8').write("""What's new in 1.1.43 (no new accounts, permissions, SDKs, tracking, data collection or in-app purchase products):
- Sharper graphics: higher-resolution fish and sea background images are used where the screen shows them enlarged, and menus render at the device's full resolution.
- Leaderboard: fish now swim in place and show the cosmetic items (hat, glasses, effect, pet, cape) the player's fish wore when the record was set. Only item IDs are stored with the existing anonymous leaderboard entry; no personal data.
- Gentler first games for new players; the Arena unlocks after the first game, and the result screen may suggest another mode.
- Single-player energy cap is now 5 (a full refill costs 5 in-game gems). Players who already hold more keep it until used. Gems are an existing in-game currency; no in-app purchase products were added or changed.
- Town: fewer slowdowns/crashes when entering right after returning to the app; Undo also refunds gems spent to finish construction instantly.
- Food Chain Puzzle: the top score bar now stays below the camera notch / Dynamic Island.
- How to see it: Home > trophy (Ranking) button; Play > Score Challenge.
""");print('review notes')
if '--bump' in sys.argv:
    pa=json.load(open('patch_add.json',encoding='utf-8'));p='work/index.html';s=open(p,encoding='utf-8').read()
    A,B="var APP_VER='1.1.42',","var APP_VER='1.1.43',"
    if A in s:
        assert s.count(A)==1;s=s.replace(A,B);open(p,'w',encoding='utf-8').write(s);pa.append({"a":A,"b":B})
        idx=[i for i,r in enumerate(pa) if r.get('f','').endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.42;' in r.get('b','')];assert len(idx)==2,idx
        for i in idx:r=pa[i];pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.42;','MARKETING_VERSION = 1.1.43;')})
        open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('version 1.1.43',len(pa))
    else:print('version already')
