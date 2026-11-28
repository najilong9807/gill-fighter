# 1.1.35 소식 한 줄 더(move.js 🚚 옮기기 · 도로 철거 고침 · 수요 글): 게임 안 소식(work/index.html + patch_add 같은 항목) 맨 앞 + 스토어 새 소식 39 로캘 맨 앞
# 저장소 맨 위에서 python3 work/lang_src/news_1135c.py (다시 돌려도 한 번만)
import json
K=["마을: 건물 · 집 · 장식을 🚚 옮길 수 있어요 · 길이 안 이어진 도로도 철거돼요 · 수요 막대에 글 설명"]
X={
'en':["Town: 🚚 move buildings, homes and decor · loose road tiles can now be removed · the demand bars now say what they mean"],
'ja':["町：建物・家・飾りを🚚移動できます・つながっていない道も撤去できるように・需要バーに説明を追加"],
'es':["Pueblo: 🚚 mueve edificios, casas y adornos · ya se pueden quitar tramos de camino sueltos · las barras de demanda ahora dicen qué significan"],
'vi':["Làng: 🚚 di chuyển công trình, nhà và đồ trang trí · gỡ được đoạn đường lẻ · thanh nhu cầu có chữ giải thích"],
'ar':["القرية: 🚚 انقل المباني والبيوت والزينة · يمكن الآن إزالة الطرق غير المتصلة · أشرطة الطلب تشرح معناها"],
'ca':["Poble: 🚚 mou edificis, cases i decoració · ara es poden treure trams de camí solts · les barres de demanda expliquen què volen dir"],
'cs':["Městečko: 🚚 přesouvej budovy, domy i ozdoby · volné kusy cesty jde teď zbourat · pruhy poptávky mají popisek"],
'da':["By: 🚚 flyt bygninger, huse og pynt · løse vejstykker kan nu fjernes · efterspørgselsbjælkerne forklarer, hvad de betyder"],
'de':["Dorf: 🚚 Gebäude, Häuser und Deko versetzen · lose Straßenstücke lassen sich jetzt abreißen · Bedarfsbalken mit Erklärung"],
'el':["Χωριό: 🚚 μετακίνησε κτίρια, σπίτια και διακοσμητικά · οι ασύνδετοι δρόμοι γκρεμίζονται πλέον · οι μπάρες ζήτησης εξηγούν τι σημαίνουν"],
'fi':["Kylä: 🚚 siirrä rakennuksia, taloja ja koristeita · irralliset tienpätkät voi nyt purkaa · kysyntäpalkeissa on selitys"],
'fr':["Village : 🚚 déplacez bâtiments, maisons et décos · les bouts de route isolés peuvent être démolis · les barres de demande s’expliquent"],
'he':["כפר: 🚚 הזיזו מבנים, בתים וקישוטים · אפשר להסיר עכשיו קטעי דרך מנותקים · פסי הביקוש מסבירים מה הם אומרים"],
'hi':["गाँव: 🚚 इमारतें, घर और सजावट हटाएँ · बिना जुड़ी सड़कें अब हटाई जा सकती हैं · माँग की पट्टियों पर मतलब लिखा है"],
'hr':["Selo: 🚚 premještaj zgrade, kuće i ukrase · nepovezani komadi ceste sada se mogu ukloniti · trake potražnje imaju objašnjenje"],
'hu':["Falu: 🚚 helyezd át az épületeket, házakat és díszeket · a lógó útszakaszok már lebonthatók · a keresletsávok elmondják, mit jelentenek"],
'id':["Desa: 🚚 pindahkan bangunan, rumah, dan hiasan · jalan yang tidak tersambung kini bisa dibongkar · bilah permintaan kini ada penjelasannya"],
'it':["Villaggio: 🚚 sposta edifici, case e decorazioni · ora si possono demolire i tratti di strada isolati · le barre della domanda spiegano cosa indicano"],
'ms':["Kampung: 🚚 alih bangunan, rumah dan hiasan · jalan yang tidak bersambung kini boleh dirobohkan · bar permintaan ada penerangan"],
'nl':["Dorp: 🚚 verplaats gebouwen, huizen en decoratie · losse wegstukjes kun je nu slopen · vraagbalken leggen uit wat ze betekenen"],
'no':["By: 🚚 flytt bygninger, hus og pynt · løse veibiter kan nå fjernes · etterspørselsstolpene forklarer hva de betyr"],
'pl':["Wioska: 🚚 przenoś budynki, domy i ozdoby · luźne kawałki drogi można teraz usunąć · paski popytu mają opis"],
'pt':["Vila: 🚚 mova prédios, casas e enfeites · trechos de rua soltos agora podem ser removidos · as barras de demanda explicam o que significam"],
'ro':["Sat: 🚚 mută clădiri, case și decorațiuni · bucățile de drum neconectate se pot demola acum · barele de cerere spun ce înseamnă"],
'ru':["Городок: 🚚 перемещай здания, дома и украшения · теперь можно убрать несвязанные куски дороги · полосы спроса подписаны"],
'sk':["Mestečko: 🚚 presúvaj budovy, domy aj ozdoby · voľné kúsky cesty sa dajú zbúrať · pruhy dopytu majú popis"],
'sv':["By: 🚚 flytta byggnader, hus och dekor · lösa vägbitar kan nu tas bort · efterfrågestaplarna förklarar vad de betyder"],
'th':["หมู่บ้าน: 🚚 ย้ายอาคาร บ้าน และของตกแต่งได้ · รื้อถนนที่ไม่ได้เชื่อมต่อได้แล้ว · แถบความต้องการมีคำอธิบาย"],
'tr':["Köy: 🚚 binaları, evleri ve süsleri taşı · bağlantısız yol parçaları artık kaldırılabiliyor · talep çubukları ne anlama geldiğini söylüyor"],
'uk':["Село: 🚚 переміщуй будівлі, будинки й прикраси · тепер можна прибрати від'єднані шматки дороги · смуги попиту мають підпис"],
'zhs':["小镇：🚚 可以移动建筑、房屋和装饰 · 没连上的道路现在也能拆除 · 需求条加了文字说明"],
'zht':["小鎮：🚚 可以移動建築、房屋和裝飾 · 沒連上的道路現在也能拆除 · 需求條加了文字說明"]}
# 스토어 로캘 → 게임 언어
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht','ko':'ko'}
# 게임 안 소식
p='work/index.html';s=open(p,encoding='utf-8').read();pa=json.load(open('patch_add.json',encoding='utf-8'))
A='try{(function(){var K=["마을: 🫧 보물 방울'
if K[0] in s:print('news already')
else:
    i=s.index(A);j=s.index("NEWS['1.1.35']||[])})()}catch(e){}",i);blk=s[i:j]
    vs=blk.index(',V=')+3;ve=blk.index('};K.forEach')+1;V=json.loads(blk[vs:ve]);Kold=json.loads(blk[len('try{(function(){var K='):vs-3])
    for L in V:V[L]=X[L]+V[L]
    nb='try{(function(){var K='+json.dumps(K+Kold,ensure_ascii=False)+',V='+json.dumps(V,ensure_ascii=False)+blk[ve:]
    s=s.replace(blk,nb);open(p,'w',encoding='utf-8').write(s)
    n=0
    for r in pa:
        if 'b' in r and blk in r['b']:r['b']=r['b'].replace(blk,nb);n+=1
    assert n==1,n;open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('news ok',len(V))
# 스토어 새 소식
f='store/whatsnew_1135.json';o=json.load(open(f,encoding='utf-8'))
for loc in o:
    L=LOC.get(loc,loc);lines=K if L=='ko' else X[L]
    if lines[0] in o[loc]:continue
    o[loc]=''.join('- '+x+'\n' for x in lines)+o[loc];assert len(o[loc])<4000
json.dump(o,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1);print('store ok',len(o))
