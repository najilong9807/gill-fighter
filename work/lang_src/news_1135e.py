# 1.1.35 소식 둘째 줄(새 건물 3종): 게임 안 소식(work/index.html + patch_add 같은 항목) 맨 앞 + 스토어 새 소식 39 로캘 맨 앞
# 저장소 맨 위에서 python3 work/lang_src/news_1135e.py (다시 돌려도 한 번만)
import json
K=["마을: 새 건물 🏪 조개 시장 · 🎡 해파리 놀이공원 · 🗼 산호 등대 · 집 · 가게 · 공방 모양 6가지씩 · 물고기 동상"]
X={"en": ["Town: 🏪 Shell Market · 🎡 Jellyfish Fair · 🗼 Coral Lighthouse"], "ja": ["町：🏪 貝の市場 · 🎡 クラゲ遊園地 · 🗼 サンゴの灯台"], "es": ["Pueblo: 🏪 Mercado de conchas · 🎡 Feria de medusas · 🗼 Faro de coral"], "vi": ["Làng: 🏪 Chợ vỏ sò · 🎡 Hội chợ sứa · 🗼 Ngọn hải đăng san hô"], "ar": ["القرية: 🏪 سوق الأصداف · 🎡 مدينة ملاهي قناديل البحر · 🗼 منارة المرجان"], "ca": ["Poble: 🏪 Mercat de petxines · 🎡 Fira de meduses · 🗼 Far de corall"], "cs": ["Městečko: 🏪 Mušlový trh · 🎡 Medúzí pouť · 🗼 Korálový maják"], "da": ["By: 🏪 Muslingemarked · 🎡 Vandmandstivoli · 🗼 Koralfyrtårn"], "de": ["Dorf: 🏪 Muschelmarkt · 🎡 Quallen-Rummel · 🗼 Korallen-Leuchtturm"], "el": ["Χωριό: 🏪 Αγορά κοχυλιών · 🎡 Λούνα παρκ μεδουσών · 🗼 Κοραλλένιος φάρος"], "fi": ["Kylä: 🏪 Simpukkatori · 🎡 Meduusahuvipuisto · 🗼 Korallimajakka"], "fr": ["Village : 🏪 Marché aux coquillages · 🎡 Fête foraine des méduses · 🗼 Phare de corail"], "he": ["כפר: 🏪 שוק הצדפים · 🎡 יריד המדוזות · 🗼 מגדלור האלמוגים"], "hi": ["गाँव: 🏪 सीप बाज़ार · 🎡 जेलीफ़िश मेला · 🗼 मूंगा प्रकाश-स्तंभ"], "hr": ["Selo: 🏪 Tržnica školjki · 🎡 Sajam meduza · 🗼 Koraljni svjetionik"], "hu": ["Falu: 🏪 Kagylópiac · 🎡 Medúzavidámpark · 🗼 Korallvilágítótorony"], "id": ["Desa: 🏪 Pasar Kerang · 🎡 Pasar Malam Ubur-ubur · 🗼 Mercusuar Karang"], "it": ["Villaggio: 🏪 Mercato delle conchiglie · 🎡 Luna park delle meduse · 🗼 Faro di corallo"], "ms": ["Kampung: 🏪 Pasar Kerang · 🎡 Pesta Ria Obor-obor · 🗼 Rumah Api Karang"], "nl": ["Dorp: 🏪 Schelpenmarkt · 🎡 Kwallenkermis · 🗼 Koraalvuurtoren"], "no": ["By: 🏪 Skjellmarked · 🎡 Manettfornøyelsespark · 🗼 Korallfyr"], "pl": ["Wioska: 🏪 Targ muszli · 🎡 Wesołe miasteczko meduz · 🗼 Koralowa latarnia"], "pt": ["Vila: 🏪 Mercado de conchas · 🎡 Parque das águas-vivas · 🗼 Farol de coral"], "ro": ["Sat: 🏪 Piața de scoici · 🎡 Bâlciul meduzelor · 🗼 Farul de corali"], "ru": ["Городок: 🏪 Ракушечный рынок · 🎡 Парк медуз · 🗼 Коралловый маяк"], "sk": ["Mestečko: 🏪 Mušľový trh · 🎡 Medúzová púť · 🗼 Koralový maják"], "sv": ["By: 🏪 Snäckmarknad · 🎡 Manettivoli · 🗼 Korallfyr"], "th": ["หมู่บ้าน: 🏪 ตลาดเปลือกหอย · 🎡 สวนสนุกแมงกะพรุน · 🗼 ประภาคารปะการัง"], "tr": ["Köy: 🏪 Deniz Kabuğu Pazarı · 🎡 Denizanası Lunaparkı · 🗼 Mercan Feneri"], "uk": ["Село: 🏪 Мушлевий ринок · 🎡 Парк медуз · 🗼 Кораловий маяк"], "zhs": ["小镇：🏪 贝壳市场 · 🎡 水母游乐园 · 🗼 珊瑚灯塔"], "zht": ["小鎮：🏪 貝殼市場 · 🎡 水母遊樂園 · 🗼 珊瑚燈塔"]}
# 스토어 로캘 → 게임 언어
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht','ko':'ko'}
# 게임 안 소식
p='work/index.html';s=open(p,encoding='utf-8').read();pa=json.load(open('patch_add.json',encoding='utf-8'))
A='try{(function(){var K=["마을: 건물이 모두 블록으로'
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
