# 1.1.37 릴리스 준비: APP_VER · MARKETING_VERSION 1.1.36 → 1.1.37 (work/index.html + patch_add) · 스토어 새 소식 store/whatsnew_1137.json(39 로캘, 이모지 없이) · 심사 메모 store/review_notes_1137.txt
# 게임 안 소식 NEWS['1.1.37'] 은 parts/up_1137.js(업데이트 소개)에 있고 번역은 tr_1137 에 있음. 저장소 맨 위에서 python3 work/lang_src/rel_1137.py (다시 돌려도 한 번만)
import json,re,glob,os
pa=json.load(open('patch_add.json',encoding='utf-8'));p='work/index.html';s=open(p,encoding='utf-8').read()
A,B="var APP_VER='1.1.36',","var APP_VER='1.1.37',"
if A in s:
    assert s.count(A)==1;s=s.replace(A,B);open(p,'w',encoding='utf-8').write(s);pa.append({"a":A,"b":B})
    idx=[i for i,r in enumerate(pa) if r.get('f','').endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.36;' in r.get('b','')];assert len(idx)==2,idx
    for i in idx:r=pa[i];pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.36;','MARKETING_VERSION = 1.1.37;')})
    open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('version 1.1.37',len(pa))
else:print('version already')
# 스토어 새 소식: 1.1.37 소식 6줄(앞 이모지 빼고) + 1.1.36 마을 소식(1.1.36 은 따로 안 나감)
K=['🧩 새 모드 「먹이사슬 퍼즐」: 클래식(나갔다 와도 이어서) · 스테이지(목표 · 별 3개)','⏸ 싱글 기록 도전: 멈춤 › 저장하고 나가기 → 다음에 그대로 이어서','🛍 상점 새 단장: 탭으로 바로 찾기 · 추천 · 오늘의 특가 · 바다 패스 · 이번 주 묶음 · 보석 첫 구매 2배','🔬 바다 연구 20단계 + 새 연구 6종','🏆 랭킹: 싱글 · 대전 · 심해 · 퍼즐 네 칸','🏘 마을이 더 부드러워지고, 화면을 돌려도 물고기가 앞으로 헤엄쳐요']
TR={os.path.basename(f)[3:-5]:json.load(open(f,encoding='utf-8')) for f in glob.glob('work/lang_src/tr_1137/tr_*.json')}
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
EMO=re.compile('^[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⏩-⏿]+\\s*')
def strip(x):x=EMO.sub('',x).strip();assert not re.search('[\U0001F000-\U0001FAFF☀-➿️]',x),x;return x
old=json.load(open('store/whatsnew_1136.json',encoding='utf-8'));o={}
for loc,prev in old.items():
    L=LOC.get(loc,loc);lines=[strip(k if L=='ko' else TR[L][k]) for k in K]
    p36=[x[2:] if x.startswith('- ') else x for x in prev.split('\n') if x.strip()]
    txt=''.join('- '+x+'\n' for x in lines[:5]+p36+lines[5:]).rstrip('\n');assert len(txt)<4000 and not re.search('[\U0001F000-\U0001FAFF☀-➿️]',txt),loc
    o[loc]=txt
json.dump(o,open('store/whatsnew_1137.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
