# 1.1.46 첫 판 가볍게 + 꺼짐 기록 보강 (12/19). 게임 안 소식(NEWS)은 넣지 않음(보이는 기능 변화 없음).
# 스토어 새 소식 store/whatsnew_1146.json(1줄) · 심사 메모 store/review_notes_1146.txt · --bump 로 버전 1.1.45 → 1.1.46
# 저장소 맨 위에서 python3 work/lang_src/rel_1146.py --bump → python3 work/parts/parts_inject.py → python3 work/tools/addsync2.py
import json,sys
L={
'ko':'첫 판을 시작할 때 더 안정적으로 동작하도록 고쳤어요',
'en':'Improved stability when starting your first game',
'ja':'最初のゲームを始めるときの安定性を高めました',
'es':'Mejoramos la estabilidad al empezar tu primera partida',
'vi':'Cải thiện độ ổn định khi bắt đầu ván đầu tiên',
'ar':'تحسين الثبات عند بدء أول جولة',
'ca':'Hem millorat l\'estabilitat en començar la primera partida',
'cs':'Vylepšená stabilita při spuštění první hry',
'da':'Bedre stabilitet, når du starter dit første spil',
'de':'Verbesserte Stabilität beim Start deiner ersten Runde',
'el':'Βελτιωμένη σταθερότητα κατά την έναρξη του πρώτου παιχνιδιού',
'fi':'Parannettu vakautta ensimmäistä peliä aloitettaessa',
'fr':'Stabilité améliorée au lancement de votre première partie',
'he':'שיפור היציבות בתחילת המשחק הראשון',
'hi':'पहला गेम शुरू करते समय स्थिरता बेहतर की गई',
'hr':'Poboljšana stabilnost pri pokretanju prve igre',
'hu':'Javított stabilitás az első játék indításakor',
'id':'Stabilitas saat memulai permainan pertama ditingkatkan',
'it':'Migliorata la stabilità all\'avvio della prima partita',
'ms':'Kestabilan dipertingkat semasa memulakan permainan pertama',
'nl':'Verbeterde stabiliteit bij het starten van je eerste spel',
'no':'Bedre stabilitet når du starter ditt første spill',
'pl':'Poprawiona stabilność przy rozpoczynaniu pierwszej gry',
'pt':'Melhoramos a estabilidade ao iniciar sua primeira partida',
'ro':'Stabilitate îmbunătățită la începerea primului joc',
'ru':'Повышена стабильность при запуске первой игры',
'sk':'Vylepšená stabilita pri spustení prvej hry',
'sv':'Förbättrad stabilitet när du startar ditt första spel',
'th':'ปรับปรุงความเสถียรเมื่อเริ่มเกมแรก',
'tr':'İlk oyununu başlatırken kararlılık iyileştirildi',
'uk':'Покращено стабільність під час запуску першої гри',
'zhs':'提升了开始第一局游戏时的稳定性',
'zht':'提升了開始第一局遊戲時的穩定性',
}
assert len(L)==33
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
old=json.load(open('store/whatsnew_1145.json',encoding='utf-8'));o={}
for loc in old:o[loc]='- '+L[LOC.get(loc,loc)]
json.dump(o,open('store/whatsnew_1146.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
open('store/review_notes_1146.txt','w',encoding='utf-8').write("""What's new in 1.1.46 (no new accounts, permissions, SDKs, tracking, data collection or in-app purchase products):
- Stability fix for the very first game after a fresh install: during the first 20 seconds of that game, optional high-resolution artwork is loaded a little later to reduce memory and loading spikes. Gameplay, rewards and prices are unchanged.
- How to check: install fresh, open the app; the tutorial game starts automatically.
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
