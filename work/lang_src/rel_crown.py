# 1.1.37 왕관 · 망토: 스토어 새 소식(39 로캘)에 두 줄 더하고 심사 메모에 한 줄 (다시 돌려도 한 번만)
# 저장소 맨 위에서 python3 work/lang_src/rel_crown.py
import json,re,glob,os
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
K=['🏆 주간 1위 전용 꾸미기 3종: 챔피언 리본(1회) · 금 트로피(3회) · 챔피언 왕관(5회)','👑 랭킹에 왕관 등급과 주간 1위 횟수 표시']
OLD='🧥 꾸미기에 「망토」 칸 새로: 망토 5종 · 주간 1위 전용 꾸미기 4종(리본 · 트로피 · 왕관 · 전설 망토)'  # 망토는 1.1.37 에서 뺌 → 예전 줄 지움
TR={os.path.basename(f)[3:-5]:json.load(open(f,encoding='utf-8')) for f in glob.glob('work/lang_src/tr_1138/tr_*.json')}
EMO=re.compile('^[\U0001F000-\U0001FAFF☀-➿⬀-⯿️‍⏩-⏿]+\\s*')
def strip(x):x=EMO.sub('',x).strip();assert not re.search('[\U0001F000-\U0001FAFF☀-➿️]',x),x;return x
f='store/whatsnew_1137.json';d=json.load(open(f,encoding='utf-8'));n=0
for loc,txt in d.items():
    L=LOC.get(loc,loc);lines=[strip(k if L=='ko' else TR[L][k]) for k in K]
    old='- '+strip(OLD if L=='ko' else TR[L][OLD]);txt='\n'.join(x for x in txt.split('\n') if x!=old and x!='- '+lines[1])
    txt=txt.rstrip('\n')+'\n'+'\n'.join('- '+x for x in lines);assert len(txt)<4000,loc;d[loc]=txt;n+=1
json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew +',n)
f='store/review_notes_1137.txt';s=open(f,encoding='utf-8').read()
NEW='- Leaderboards: rows now show a crown tier (I-VIII, from the player\'s best Solo score) and how many times that player finished a week at #1. Finishing a week at #1 (Solo, Arena or Puzzle Classic) unlocks 3 visual-only cosmetics (ribbon trail, trophy pet, crown) at 1, 3 and 5 wins; they cannot be bought and have no gameplay effect.'
lines=[x for x in s.split('\n') if not x.startswith('- Cosmetics: new "Cape" slot') and not x.startswith('- Leaderboards: rows now show a crown tier')]
j=next(k for k,x in enumerate(lines) if k>0 and not x.startswith('- '));lines.insert(j,NEW);s='\n'.join(lines);assert len(s)<4000,len(s);open(f,'w',encoding='utf-8').write(s);print('notes',len(s))
