# 1.1.41 소식 · 번역: 게임 안 소식 NEWS['1.1.41'] 3줄(32개 언어 → tr_1138 → tr_crown.py) · 스토어 새 소식 store/whatsnew_1141.json(이모지 없이) · 심사 메모 store/review_notes_1141.txt
# 저장소 맨 위에서 python3 work/lang_src/rel_1141.py → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py (다시 돌려도 한 번만)
# 버전 올리기(APP_VER · MARKETING_VERSION 1.1.40 → 1.1.41)는 출시할 때 따로: python3 work/lang_src/rel_1141.py --bump
import json,re,glob,os,sys
exec(open(os.path.join(os.path.dirname(__file__),'news_1141.py'),encoding='utf-8').read())  # K · T
# 마을 · 퍼즐 줄 머리말은 예전 소식과 같은 이름으로(🏘 Town: · 🧩 Food Chain Puzzle: …)
SEP=re.compile('\\s*[:：]\\s*')
for f in glob.glob('work/lang_src/tr_1138/tr_*.json'):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for i,mk in ((1,'🏘 마을'),(2,'🧩 먹이사슬 퍼즐')):
        ref=[d[k] for k in d if k.startswith(mk+':')][0];m=SEP.search(ref);head=ref[:m.end()]
        T[L][i]=head+SEP.split(T[L][i],1)[1]
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('tr_1138',len(T))
# 게임 안 소식 줄: 1.1.41 조각(nu7_1141.js) 끝에
p='work/parts/nu7_1141.js';s=open(p,encoding='utf-8').read();MK='/* news_1141 */'
if MK in s:s=s[:s.index(MK)].rstrip('\n')+'\n'
s+=MK+"try{(function(){var K="+json.dumps(K,ensure_ascii=False)+";NEWS['1.1.41']=K.map(function(k){return T(k)}).concat(NEWS['1.1.41']||[])})()}catch(e){}\n"
open(p,'w',encoding='utf-8').write(s);print('NEWS 1.1.41',len(K))
# 스토어 새 소식
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
EMO=re.compile('^[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⏩-⏿]+\\s*')
def strip(x):x=EMO.sub('',x).strip();assert not re.search('[\U0001F000-\U0001FAFF☀-➿️]',x),x;return x
old=json.load(open('store/whatsnew_1140.json',encoding='utf-8'));o={}
for loc in old:
    L=LOC.get(loc,loc);lines=[strip(k) for k in (K if L=='ko' else T[L])]
    txt='\n'.join('- '+x for x in lines);assert len(txt)<4000,loc;o[loc]=txt
json.dump(o,open('store/whatsnew_1141.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
open('store/review_notes_1141.txt','w',encoding='utf-8').write("""What's new in 1.1.41 (no new accounts, permissions, SDKs, tracking, data collection or in-app purchase products):
- Welcome event for new players: for 14 days after first launch, checking in on 7 different days gives free in-game rewards (boosters, cosmetic items, and on day 7 a "Dumbo Octopus" fish). No purchase or account is needed. It replaces the earlier "thank-you" event; players whose first launch was more than 14 days ago, or who have collected everything, no longer see the banner.
- Town (the 5th tab): on slower phones the town now lowers its drawing resolution automatically (2x -> 1.5x -> 1x) to reduce stutter and memory use, and starts lighter if the app closed unexpectedly during the previous town visit. Nothing changes for the player's data.
- Food Chain Puzzle: later stages that ask for two or more of the biggest fish now give more fish to drop; during the first few games a short speech bubble explains that a fish eats the one just below its size.
- How to see it: Play > Food Chain Puzzle; the 5th tab "Town". The welcome event banner appears on the home screen for a fresh install.
""");print('review notes')
if '--bump' in sys.argv:
    pa=json.load(open('patch_add.json',encoding='utf-8'));p='work/index.html';s=open(p,encoding='utf-8').read()
    A,B="var APP_VER='1.1.40',","var APP_VER='1.1.41',"
    if A in s:
        assert s.count(A)==1;s=s.replace(A,B);open(p,'w',encoding='utf-8').write(s);pa.append({"a":A,"b":B})
        idx=[i for i,r in enumerate(pa) if r.get('f','').endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.40;' in r.get('b','')];assert len(idx)==2,idx
        for i in idx:r=pa[i];pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.40;','MARKETING_VERSION = 1.1.41;')})
        open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('version 1.1.41',len(pa))
    else:print('version already')
