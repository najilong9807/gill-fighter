# 1.1.36 소식 한 줄 더(🏗 공사 모드): 게임 안 소식 NEWS['1.1.36'] 맨 앞(work/index.html + patch_add 같은 항목) + 스토어 새 소식 39 로캘 맨 앞 + 심사 메모 한 줄(다시 돌려도 한 번만)
import json
K=["마을: ☰ 메뉴 「공사 모드」로 산호궁만 남기고 마을을 한꺼번에 보관했다가 다시 배치할 수 있어요"]
X={'en':["Town: ☰ Menu → \"Build Mode\" stores your whole town except the Coral Hall so you can lay it out again"],
'ja':["町：☰ メニュー「工事モード」で、サンゴ宮以外をまとめてしまって並べ直せます"],
'es':["Pueblo: ☰ Menú → «Modo obras» guarda todo el pueblo menos el Salón de Coral para que lo vuelvas a colocar"],
'vi':["Làng: ☰ Menu → \"Chế độ xây dựng\" cất cả làng trừ Cung San hô để bạn xếp lại"],
'ar':["القرية: ☰ القائمة ← «وضع البناء» يخزّن القرية كلها ما عدا قاعة المرجان لتعيد ترتيبها"],
'ca':["Poble: ☰ Menú → «Mode obres» desa tot el poble menys la Sala de Corall per tornar-lo a col·locar"],
'cs':["Městečko: ☰ Menu → „Stavební režim“ uloží celé městečko kromě Korálové síně, ať ho postavíš znovu"],
'da':["By: ☰ Menu → \"Byggetilstand\" gemmer hele byen undtagen Koralhallen, så du kan bygge den op igen"],
'de':["Dorf: ☰ Menü → „Baumodus“ lagert das ganze Dorf außer der Korallenhalle ein, damit du es neu aufbauen kannst"],
'el':["Χωριό: ☰ Μενού → «Λειτουργία κατασκευής» αποθηκεύει όλο το χωριό εκτός από το Κοραλλένιο Μέγαρο για να το στήσεις ξανά"],
'fi':["Kylä: ☰ Valikko → ”Rakennustila” varastoi koko kylän Korallisalia lukuun ottamatta, jotta voit asetella sen uudelleen"],
'fr':["Village : ☰ Menu → « Mode chantier » range tout le village sauf le Palais de corail pour le réorganiser"],
'he':["כפר: ☰ תפריט ← «מצב בנייה» מאחסן את כל הכפר חוץ מאולם האלמוגים כדי לסדר אותו מחדש"],
'hi':["गाँव: ☰ मेन्यू → «निर्माण मोड» कोरल हॉल छोड़कर पूरा गाँव रख देता है ताकि आप फिर से सजा सकें"],
'hr':["Selo: ☰ Izbornik → „Način gradnje“ spremi cijelo selo osim Koraljne dvorane da ga složiš ponovno"],
'hu':["Falu: ☰ Menü → „Építő mód” a Korallterem kivételével elrakja az egész falut, hogy újrarendezhesd"],
'id':["Desa: ☰ Menu → \"Mode bangun\" menyimpan seluruh desa kecuali Aula Karang agar bisa ditata ulang"],
'it':["Villaggio: ☰ Menu → «Modalità cantiere» mette via tutto il villaggio tranne il Palazzo di corallo per risistemarlo"],
'ms':["Kampung: ☰ Menu → \"Mod binaan\" menyimpan seluruh kampung kecuali Dewan Karang supaya boleh disusun semula"],
'nl':["Dorp: ☰ Menu → \"Bouwmodus\" bergt het hele dorp op behalve de Koraalhal, zodat je het opnieuw kunt indelen"],
'no':["By: ☰ Meny → «Byggemodus» lagrer hele byen unntatt Korallhallen så du kan bygge den opp igjen"],
'pl':["Miasteczko: ☰ Menu → „Tryb budowy” chowa całe miasteczko oprócz Koralowej Sali, by ustawić je od nowa"],
'pt':["Vila: ☰ Menu → \"Modo obras\" guarda a vila inteira, menos o Salão de Coral, para você reorganizar"],
'ro':["Sat: ☰ Meniu → „Mod construcție” pune deoparte tot satul în afară de Sala de Corali, ca să-l reorganizezi"],
'ru':["Деревня: ☰ Меню → «Режим стройки» убирает всю деревню, кроме Кораллового дворца, чтобы расставить её заново"],
'sk':["Mestečko: ☰ Menu → „Stavebný režim“ uloží celé mestečko okrem Koralovej siene, aby si ho postavil nanovo"],
'sv':["By: ☰ Meny → ”Byggläge” lägger undan hela byn utom Korallhallen så att du kan bygga om den"],
'th':["หมู่บ้าน: ☰ เมนู → «โหมดก่อสร้าง» เก็บทั้งหมู่บ้านยกเว้นวังปะการังเพื่อจัดวางใหม่"],
'tr':["Köy: ☰ Menü → «İnşaat modu» Mercan Sarayı dışında tüm köyü kaldırır, böylece yeniden dizebilirsin"],
'uk':["Село: ☰ Меню → «Режим будівництва» ховає все село, крім Коралового палацу, щоб розставити його наново"],
'zhs':["小镇：☰ 菜单 →「施工模式」可把珊瑚宫以外的整个小镇收起，再重新摆放"],
'zht':["小鎮：☰ 選單 →「施工模式」可把珊瑚宮以外的整個小鎮收起，再重新擺放"]}
assert len(X)==32
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht','ko':'ko'}
p='work/index.html';s=open(p,encoding='utf-8').read();pa=json.load(open('patch_add.json',encoding='utf-8'))
i=s.index("/* ===== 1.1.36 게임 안 소식");j=s.index("NEWS['1.1.36']||[])})()}catch(e){}",i);blk=s[i:j]
if K[0] in blk:print('news already')
else:
    a=blk.index('var K=')+6;vs=blk.index(',V=');ve=blk.index('};K.forEach')+1
    Kold=json.loads(blk[a:vs]);V=json.loads(blk[vs+3:ve])
    for L in V:V[L]=X[L]+V[L]
    nb=blk[:a]+json.dumps(K+Kold,ensure_ascii=False)+',V='+json.dumps(V,ensure_ascii=False)+blk[ve:]
    s=s.replace(blk,nb);open(p,'w',encoding='utf-8').write(s);n=0
    for r in pa:
        if 'b' in r and blk in r['b']:r['b']=r['b'].replace(blk,nb);n+=1
    assert n==1,n;open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('news ok')
f='store/whatsnew_1136.json';o=json.load(open(f,encoding='utf-8'))
for loc in o:
    L=LOC.get(loc,loc);line=(K if L=='ko' else X[L])[0]
    if line in o[loc]:continue
    o[loc]='- '+line+'\n'+o[loc];assert len(o[loc])<4000
json.dump(o,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1);print('store ok',len(o))
f='store/review_notes_1136.txt';t=open(f,encoding='utf-8').read()
L1='- Town Build Mode (Menu > Build Mode): "Store all" moves every town building, home and decoration except the Coral Hall into a storage list, refunding the in-game Pearls paid for roads and zones; items are placed back one by one with the same move controls. In-game currency only.'
if L1 not in t:
    k=t.index('\n- ');t=t[:k]+'\n'+L1+t[k:];open(f,'w',encoding='utf-8').write(t)
print('notes',len(t))
