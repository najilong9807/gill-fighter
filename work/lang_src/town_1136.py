# 1.1.36: 메뉴 '이야기' 아이콘을 📜 → 🎬 로 바꾸면서(1.1.35 d989201) 번역 열쇠가 어긋나 모든 언어에서 한국어로 나오던 것
# → 옛 열쇠(📜…)의 번역을 🎬 열쇠로 복사. i18n/en·ja·es·vi.json + lang/city_<언어>.js 끝(다시 돌려도 한 번만)
# 저장소 맨 위에서 python3 work/lang_src/town_1136.py
import json,os,re,glob
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* town_1136 */'
OLD='📜<b>이야기</b><small>처음 이야기 다시 보기</small>';NEW='🎬<b>이야기</b><small>처음 이야기 다시 보기</small>'
n=0
for L in ('en','ja','es','vi'):
    f=ROOT+'work/city_src/i18n/'+L+'.json';o=json.load(open(f,encoding='utf-8'))
    o['d'][NEW]=o['d'][OLD].replace('📜','🎬',1);json.dump(o,open(f,'w',encoding='utf-8'),ensure_ascii=False);n+=1
for f in sorted(glob.glob(ROOT+'lang/city_*.js')):
    s=open(f,encoding='utf-8').read()
    if MK in s:s=s[:s.index(MK)].rstrip('\n')+'\n'
    k=json.dumps(OLD,ensure_ascii=False);i=s.find(k+':')
    if i<0:
        i=s.find(k.replace('/','\\/')+':')
        if i<0: raise SystemExit('no key in '+f)
        k=k.replace('/','\\/')
    m=re.match(r'"((?:[^"\\]|\\.)*)"',s[i+len(k)+1:]);v=json.loads('"'+m.group(1)+'"')
    add='try{I18N_X.d['+json.dumps(NEW,ensure_ascii=False)+']='+json.dumps(v.replace('📜','🎬',1),ensure_ascii=False)+';}catch(e){}'
    open(f,'w',encoding='utf-8').write(s.rstrip('\n')+'\n'+MK+add+'\n');n+=1
print('town_1136',n)
