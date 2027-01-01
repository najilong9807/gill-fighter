# 1.1.48: 새해 판 분위기 「🌄 새해 일출 바다」(누런 색 입히기) → 「🏮 새해 등불 바다」(원래 색 + 홍등·매화·금빛 반짝이)
# 스토어 새 소식 store/whatsnew_1148.json = 1.1.47 것에서 일출 바다 이름만 등불 바다로 · 심사 메모 store/review_notes_1148.txt
# 저장소 맨 위에서 python3 work/lang_src/rel_1148.py [--bump]
import json,os,sys
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
R={'ko':('새해 일출 바다','새해 등불 바다'),
 'en':('the New Year Sunrise Sea','the New Year Lantern Sea'),
 'ja':('新年の日の出の海','新年の灯りの海'),
 'zhs':('新年日出之海','新年灯笼之海'),
 'zht':('新年日出之海','新年燈籠之海'),
 'de':('das Neujahrs-Sonnenaufgangsmeer','das Neujahrs-Laternenmeer'),
 'fr':('la Mer du lever de soleil du Nouvel An','la Mer des lanternes du Nouvel An'),
 'es':('el Mar del amanecer de Año Nuevo','el Mar de farolillos de Año Nuevo'),
 'it':('il Mare dell’alba di Capodanno','il Mare delle lanterne di Capodanno'),
 'pt':('o Mar do nascer do sol de Ano Novo','o Mar das Lanternas de Ano Novo'),
 'ru':('Море новогоднего рассвета','Новогоднее море фонариков'),
 'uk':('Море новорічного світанку','Новорічне море ліхтариків'),
 'ar':('وبحر شروق رأس السنة','وبحر فوانيس العام الجديد'),
 'he':('ים הזריחה של השנה החדשה','ים הפנסים של השנה החדשה'),
 'hi':('नववर्ष सूर्योदय सागर','नए साल का लालटेन सागर'),
 'id':('Laut Matahari Terbit Tahun Baru','Laut Lentera Tahun Baru'),
 'ms':('Laut Matahari Terbit Tahun Baru','Laut Tanglung Tahun Baru'),
 'th':('ทะเลรุ่งอรุณปีใหม่','ทะเลโคมไฟปีใหม่'),
 'vi':('Biển Bình Minh Năm Mới','Biển Đèn Lồng Năm Mới'),
 'tr':('Yeni Yıl Gün Doğumu Denizi','Yeni Yıl Fener Denizi'),
 'pl':('Morze noworocznego wschodu słońca','Noworoczne morze lampionów'),
 'nl':('de Nieuwjaars-zonsopgangzee','de Nieuwjaarslantaarnzee'),
 'sv':('Nyårsgryningens hav','Nyårets lykthav'),
 'da':('Nytårsdaggryets hav','Nytårets lygtehav'),
 'no':('Nyttårsgryets hav','Nyttårets lyktehav'),
 'fi':('Uudenvuoden aamunkoiton meri','Uudenvuoden lyhtymeri'),
 'cs':('Moře novoročního úsvitu','Novoroční moře lampionů'),
 'sk':('More novoročného úsvitu','Novoročné more lampiónov'),
 'hu':('az Újévi napfelkelte-tenger','az Újévi lampiontenger'),
 'ro':('Marea răsăritului de Anul Nou','Marea lampioanelor de Anul Nou'),
 'hr':('More novogodišnjeg izlaska sunca','Novogodišnje more lampiona'),
 'el':('η Θάλασσα της πρωτοχρονιάτικης ανατολής','η Πρωτοχρονιάτικη θάλασσα φαναριών'),
 'ca':('el Mar de l’alba d’Any Nou','el Mar de fanalets d’Any Nou')}
old=json.load(open('store/whatsnew_1147.json',encoding='utf-8'));o={}
for loc,txt in old.items():
    a,b=R[LOC.get(loc,loc)];assert txt.count(a)==1,(loc,a);o[loc]=txt.replace(a,b);assert len(o[loc])<500
json.dump(o,open('store/whatsnew_1148.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
open('store/review_notes_1148.txt','w',encoding='utf-8').write("""What's new in 1.1.48 (no new accounts, permissions, SDKs, ads, tracking, data collection or in-app purchase products):
- Visual update to the New Year event mood in Solo: the orange "sunrise" color filter is removed so the sea keeps its normal colors; instead, softly glowing red lanterns rise in the background and plum blossom petals and small gold sparkles drift in front. The mood is now called "New Year Lantern Sea".
- Everything else is the same as 1.1.47 (limited-time New Year event "Lucky New Year Sea", Jan 1 - Feb 9, 2027, by device date; all rewards are free in-game items, nothing is sold).
- How to see it: open the app between Jan 1 and Feb 9, 2027 and play Solo. Outside those dates the app looks the same as 1.1.46.
""");print('review notes')
if '--bump' in sys.argv:
    pa=json.load(open('patch_add.json',encoding='utf-8'));p='work/index.html';s=open(p,encoding='utf-8').read()
    A,B="var APP_VER='1.1.47',","var APP_VER='1.1.48',"
    if A in s:
        assert s.count(A)==1;s=s.replace(A,B);open(p,'w',encoding='utf-8').write(s);pa.append({"a":A,"b":B})
        idx=[i for i,r in enumerate(pa) if r.get('f','').endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.47;' in r.get('b','')];assert len(idx)==2,idx
        for i in idx:r=pa[i];pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.47;','MARKETING_VERSION = 1.1.48;')})
        open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('version 1.1.48',len(pa))
    else:print('version already')
