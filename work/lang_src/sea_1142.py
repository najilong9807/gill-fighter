# -*- coding: utf-8 -*-
# 1.1.42 싱글 바다 분위기 · 희귀 생물 새 문구 11개 → tr_1138/tr_<언어>.json (32개 언어) → tr_crown.py 가 퍼뜨림
# 저장소 맨 위에서 python3 work/lang_src/sea_1142.py → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py
import json,glob,os
K=['🌅 새벽 바다','☀️ 한낮 바다','🌇 노을 바다','🌙 달밤 바다','🌧️ 비 내리는 바다','❄️ 눈 내리는 바다','🌸 꽃잎 날리는 바다','🌌 오로라 바다',
   '희귀 생물 발견!','처음 만났어요','또 만났어요']
T={
'en':['🌅 Dawn Sea','☀️ Midday Sea','🌇 Sunset Sea','🌙 Moonlit Sea','🌧️ Rainy Sea','❄️ Snowy Sea','🌸 Petal Sea','🌌 Aurora Sea','Rare creature found!','First meeting','Met again'],
'ja':['🌅 夜明けの海','☀️ まひるの海','🌇 夕焼けの海','🌙 月夜の海','🌧️ 雨ふる海','❄️ 雪ふる海','🌸 花びら舞う海','🌌 オーロラの海','レア生物発見！','はじめて会えた','また会えた'],
'es':['🌅 Mar del alba','☀️ Mar de mediodía','🌇 Mar del atardecer','🌙 Mar a la luz de la luna','🌧️ Mar lluvioso','❄️ Mar nevado','🌸 Mar de pétalos','🌌 Mar de aurora','¡Criatura rara encontrada!','Primer encuentro','Otra vez juntos'],
'vi':['🌅 Biển bình minh','☀️ Biển giữa trưa','🌇 Biển hoàng hôn','🌙 Biển đêm trăng','🌧️ Biển mưa','❄️ Biển tuyết rơi','🌸 Biển cánh hoa','🌌 Biển cực quang','Tìm thấy sinh vật hiếm!','Lần đầu gặp','Gặp lại rồi'],
'ar':['🌅 بحر الفجر','☀️ بحر الظهيرة','🌇 بحر الغروب','🌙 بحر ليلة مقمرة','🌧️ بحر ممطر','❄️ بحر مثلج','🌸 بحر البتلات','🌌 بحر الشفق','وجدت مخلوقًا نادرًا!','أول لقاء','التقينا مجددًا'],
'ca':["🌅 Mar de l'alba",'☀️ Mar de migdia','🌇 Mar de la posta','🌙 Mar de lluna','🌧️ Mar de pluja','❄️ Mar nevat','🌸 Mar de pètals','🌌 Mar d\'aurora','Criatura rara trobada!','Primera trobada','Ens tornem a veure'],
'cs':['🌅 Moře za úsvitu','☀️ Polední moře','🌇 Moře při západu','🌙 Moře za úplňku','🌧️ Deštivé moře','❄️ Zasněžené moře','🌸 Moře okvětních lístků','🌌 Moře polární záře','Vzácný tvor nalezen!','První setkání','Zase spolu'],
'da':['🌅 Morgenhav','☀️ Middagshav','🌇 Solnedgangshav','🌙 Månelyst hav','🌧️ Regnfuldt hav','❄️ Snedækket hav','🌸 Blomsterbladshav','🌌 Nordlyshav','Sjælden skabning fundet!','Første møde','Mødt igen'],
'de':['🌅 Morgenmeer','☀️ Mittagsmeer','🌇 Abendrotmeer','🌙 Mondscheinmeer','🌧️ Regenmeer','❄️ Schneemeer','🌸 Blütenmeer','🌌 Polarlichtmeer','Seltenes Wesen gefunden!','Erstes Treffen','Wiedergesehen'],
'el':['🌅 Θάλασσα της αυγής','☀️ Μεσημεριανή θάλασσα','🌇 Θάλασσα του δειλινού','🌙 Φεγγαρόλουστη θάλασσα','🌧️ Βροχερή θάλασσα','❄️ Χιονισμένη θάλασσα','🌸 Θάλασσα με πέταλα','🌌 Θάλασσα του σέλαος','Βρήκες σπάνιο πλάσμα!','Πρώτη γνωριμία','Ξανασυναντηθήκατε'],
'fi':['🌅 Aamunkoiton meri','☀️ Keskipäivän meri','🌇 Auringonlaskun meri','🌙 Kuutamomeri','🌧️ Sateinen meri','❄️ Luminen meri','🌸 Terälehtimeri','🌌 Revontulimeri','Harvinainen olento löytyi!','Ensitapaaminen','Taas tavattiin'],
'fr':["🌅 Mer de l'aube",'☀️ Mer de midi','🌇 Mer du couchant','🌙 Mer au clair de lune','🌧️ Mer sous la pluie','❄️ Mer enneigée','🌸 Mer de pétales','🌌 Mer d\'aurore','Créature rare trouvée !','Première rencontre','On se retrouve'],
'he':['🌅 ים של שחר','☀️ ים של צהריים','🌇 ים של שקיעה','🌙 ים של ליל ירח','🌧️ ים גשום','❄️ ים מושלג','🌸 ים של עלי כותרת','🌌 ים של זוהר קוטבי','מצאת יצור נדיר!','פגישה ראשונה','נפגשנו שוב'],
'hi':['🌅 भोर का समुद्र','☀️ दोपहर का समुद्र','🌇 सूर्यास्त का समुद्र','🌙 चाँदनी समुद्र','🌧️ बारिश वाला समुद्र','❄️ बर्फ़ीला समुद्र','🌸 पंखुड़ियों वाला समुद्र','🌌 ऑरोरा समुद्र','दुर्लभ जीव मिला!','पहली मुलाकात','फिर मिले'],
'hr':['🌅 More u zoru','☀️ Podnevno more','🌇 More u sumrak','🌙 More pod mjesečinom','🌧️ Kišno more','❄️ Snježno more','🌸 More latica','🌌 More polarne svjetlosti','Pronađeno rijetko stvorenje!','Prvi susret','Opet zajedno'],
'hu':['🌅 Hajnali tenger','☀️ Déli tenger','🌇 Naplementés tenger','🌙 Holdfényes tenger','🌧️ Esős tenger','❄️ Havas tenger','🌸 Szirmos tenger','🌌 Sarki fényes tenger','Ritka lényt találtál!','Első találkozás','Újra találkoztunk'],
'id':['🌅 Laut Fajar','☀️ Laut Siang','🌇 Laut Senja','🌙 Laut Bulan Purnama','🌧️ Laut Hujan','❄️ Laut Bersalju','🌸 Laut Kelopak','🌌 Laut Aurora','Makhluk langka ditemukan!','Pertemuan pertama','Bertemu lagi'],
'it':["🌅 Mare all'alba",'☀️ Mare di mezzogiorno','🌇 Mare al tramonto','🌙 Mare al chiaro di luna','🌧️ Mare piovoso','❄️ Mare innevato','🌸 Mare di petali','🌌 Mare dell\'aurora','Creatura rara trovata!','Primo incontro','Ci rivediamo'],
'ms':['🌅 Laut Subuh','☀️ Laut Tengah Hari','🌇 Laut Senja','🌙 Laut Bulan Terang','🌧️ Laut Hujan','❄️ Laut Bersalji','🌸 Laut Kelopak','🌌 Laut Aurora','Makhluk jarang ditemui!','Pertemuan pertama','Berjumpa lagi'],
'nl':['🌅 Ochtendgloren-zee','☀️ Middagzee','🌇 Zonsondergangzee','🌙 Maanlichtzee','🌧️ Regenachtige zee','❄️ Besneeuwde zee','🌸 Bloemblaadjeszee','🌌 Noorderlichtzee','Zeldzaam wezen gevonden!','Eerste ontmoeting','Weer gezien'],
'no':['🌅 Morgenhav','☀️ Middagshav','🌇 Solnedgangshav','🌙 Månelyst hav','🌧️ Regnfullt hav','❄️ Snødekt hav','🌸 Blomsterbladhav','🌌 Nordlyshav','Sjelden skapning funnet!','Første møte','Møttes igjen'],
'pl':['🌅 Morze o świcie','☀️ Morze w południe','🌇 Morze o zachodzie','🌙 Morze w blasku księżyca','🌧️ Deszczowe morze','❄️ Zaśnieżone morze','🌸 Morze płatków','🌌 Morze zorzy','Znaleziono rzadkie stworzenie!','Pierwsze spotkanie','Znów razem'],
'pt':['🌅 Mar do amanhecer','☀️ Mar do meio-dia','🌇 Mar do pôr do sol','🌙 Mar de lua cheia','🌧️ Mar chuvoso','❄️ Mar com neve','🌸 Mar de pétalas','🌌 Mar da aurora','Criatura rara encontrada!','Primeiro encontro','Nos vemos de novo'],
'ro':['🌅 Marea în zori','☀️ Marea la amiază','🌇 Marea la apus','🌙 Marea sub lună','🌧️ Marea ploioasă','❄️ Marea înzăpezită','🌸 Marea de petale','🌌 Marea aurorei','Creatură rară găsită!','Prima întâlnire','Ne-am revăzut'],
'ru':['🌅 Море на рассвете','☀️ Полуденное море','🌇 Море на закате','🌙 Лунное море','🌧️ Дождливое море','❄️ Снежное море','🌸 Море лепестков','🌌 Море сияния','Найдено редкое существо!','Первая встреча','Снова встретились'],
'sk':['🌅 More za úsvitu','☀️ Poludňajšie more','🌇 More pri západe','🌙 More v mesačnom svite','🌧️ Daždivé more','❄️ Zasnežené more','🌸 More lupeňov','🌌 More polárnej žiary','Vzácny tvor nájdený!','Prvé stretnutie','Znova spolu'],
'sv':['🌅 Gryningshav','☀️ Middagshav','🌇 Solnedgångshav','🌙 Månskenshav','🌧️ Regnigt hav','❄️ Snöigt hav','🌸 Kronbladshav','🌌 Norrskenshav','Sällsynt varelse hittad!','Första mötet','Sågs igen'],
'th':['🌅 ทะเลยามรุ่ง','☀️ ทะเลยามเที่ยง','🌇 ทะเลยามเย็น','🌙 ทะเลคืนเดือนหงาย','🌧️ ทะเลยามฝนตก','❄️ ทะเลหิมะตก','🌸 ทะเลกลีบดอกไม้','🌌 ทะเลแสงออโรรา','พบสัตว์หายาก!','เจอกันครั้งแรก','เจอกันอีกแล้ว'],
'tr':['🌅 Şafak Denizi','☀️ Öğle Denizi','🌇 Gün Batımı Denizi','🌙 Mehtaplı Deniz','🌧️ Yağmurlu Deniz','❄️ Karlı Deniz','🌸 Taç Yaprağı Denizi','🌌 Kutup Işığı Denizi','Nadir canlı bulundu!','İlk karşılaşma','Yine karşılaştık'],
'uk':['🌅 Море на світанку','☀️ Полуденне море','🌇 Море на заході','🌙 Місячне море','🌧️ Дощове море','❄️ Сніжне море','🌸 Море пелюсток','🌌 Море сяйва','Знайдено рідкісну істоту!','Перша зустріч','Знову зустрілися'],
'zhs':['🌅 黎明之海','☀️ 正午之海','🌇 晚霞之海','🌙 月夜之海','🌧️ 雨中之海','❄️ 飘雪之海','🌸 花瓣之海','🌌 极光之海','发现稀有生物！','初次相遇','又见面了'],
'zht':['🌅 黎明之海','☀️ 正午之海','🌇 晚霞之海','🌙 月夜之海','🌧️ 雨中之海','❄️ 飄雪之海','🌸 花瓣之海','🌌 極光之海','發現稀有生物！','初次相遇','又見面了'],
}
assert len(T)==32,len(T)
for L,v in T.items():
    assert len(v)==len(K),L
n=0
for f in glob.glob(os.path.join(os.path.dirname(__file__),'tr_1138','tr_*.json')):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1);n+=1
print('sea_1142 tr',n)
