# 1.1.35 바닷속 장식 6종 · 땅 손님(수달 · 펭귄 관광객) 이름 → i18n/en·ja·es·vi.json + lang/city_<언어>.js 끝(다시 돌려도 한 번만)
import json,os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* town_1135i */'
K=['말미잘과 흰동가리','오래된 닻','거대 진주 조개','보물 상자','문어 놀이터','노란 잠수함','🦦 수달 관광객','🐧 펭귄 관광객']
X={
'en':["Anemone & Clownfish","Old Anchor","Giant Pearl Clam","Treasure Chest","Octopus Playground","Yellow Submarine","🦦 Otter tourist","🐧 Penguin tourist"],
'ja':["イソギンチャクとカクレクマノミ","古いいかり","大きな真珠貝","宝箱","タコの遊び場","黄色い潜水艦","🦦 カワウソの観光客","🐧 ペンギンの観光客"],
'es':["Anémona y pez payaso","Ancla vieja","Almeja perlera gigante","Cofre del tesoro","Parque del pulpo","Submarino amarillo","🦦 Turista nutria","🐧 Turista pingüino"],
'vi':["Hải quỳ và cá hề","Mỏ neo cũ","Trai ngọc khổng lồ","Rương kho báu","Sân chơi bạch tuộc","Tàu ngầm vàng","🦦 Du khách rái cá","🐧 Du khách chim cánh cụt"],
'ar':["شقائق النعمان وسمكة المهرج","مرساة قديمة","محارة لؤلؤ عملاقة","صندوق كنز","ملعب الأخطبوط","غواصة صفراء","🦦 سائح قضاعة","🐧 سائح بطريق"],
'ca':["Anemone i peix pallasso","Àncora vella","Cloïssa perlera gegant","Cofre del tresor","Parc del pop","Submarí groc","🦦 Turista llúdriga","🐧 Turista pingüí"],
'cs':["Sasanka a klaun","Stará kotva","Obří perlorodka","Truhla s pokladem","Chobotnicové hřiště","Žlutá ponorka","🦦 Turista vydra","🐧 Turista tučňák"],
'da':["Søanemone og klovnefisk","Gammelt anker","Kæmpe perlemusling","Skattekiste","Blæksprutte-legeplads","Gul ubåd","🦦 Odderturist","🐧 Pingvinturist"],
'de':["Anemone & Clownfisch","Alter Anker","Riesen-Perlmuschel","Schatztruhe","Oktopus-Spielplatz","Gelbes U-Boot","🦦 Otter-Tourist","🐧 Pinguin-Tourist"],
'el':["Ανεμώνη και ψάρι-κλόουν","Παλιά άγκυρα","Γιγάντιο μαργαριταρένιο όστρακο","Σεντούκι θησαυρού","Παιδική χαρά χταποδιού","Κίτρινο υποβρύχιο","🦦 Τουρίστας βίδρα","🐧 Τουρίστας πιγκουίνος"],
'fi':["Merivuokko ja vuokkokala","Vanha ankkuri","Jättihelmisimpukka","Aarrearkku","Mustekalaleikkipuisto","Keltainen sukellusvene","🦦 Saukkoturisti","🐧 Pingviinituristi"],
'fr':["Anémone et poisson-clown","Vieille ancre","Bénitier perlier géant","Coffre au trésor","Aire de jeux de la pieuvre","Sous-marin jaune","🦦 Touriste loutre","🐧 Touriste manchot"],
'he':["שושנת ים ודג ליצן","עוגן ישן","צדפת פנינה ענקית","תיבת אוצר","מגרש משחקים של התמנון","צוללת צהובה","🦦 תייר לוטרה","🐧 תייר פינגווין"],
'hi':["समुद्री एनीमोन और क्लाउनफ़िश","पुराना लंगर","विशाल मोती सीप","ख़ज़ाने का संदूक","ऑक्टोपस खेल का मैदान","पीली पनडुब्बी","🦦 ऊदबिलाव पर्यटक","🐧 पेंगुइन पर्यटक"],
'hr':["Moruzgva i riba klaun","Staro sidro","Divovska biserna školjka","Škrinja s blagom","Igralište hobotnice","Žuta podmornica","🦦 Turist vidra","🐧 Turist pingvin"],
'hu':["Tengerirózsa és bohóchal","Régi horgony","Óriás gyöngykagyló","Kincsesláda","Polipos játszótér","Sárga tengeralattjáró","🦦 Vidra turista","🐧 Pingvin turista"],
'id':["Anemon & ikan badut","Jangkar tua","Kerang mutiara raksasa","Peti harta karun","Taman bermain gurita","Kapal selam kuning","🦦 Turis berang-berang","🐧 Turis penguin"],
'it':["Anemone e pesce pagliaccio","Vecchia ancora","Ostrica perlifera gigante","Forziere del tesoro","Parco giochi del polpo","Sottomarino giallo","🦦 Turista lontra","🐧 Turista pinguino"],
'ms':["Anemon & ikan badut","Sauh lama","Kerang mutiara gergasi","Peti harta karun","Taman permainan sotong kurita","Kapal selam kuning","🦦 Pelancong memerang","🐧 Pelancong penguin"],
'nl':["Zeeanemoon & clownvis","Oud anker","Reuzenparelmossel","Schatkist","Octopusspeeltuin","Gele onderzeeër","🦦 Ottertoerist","🐧 Pinguïntoerist"],
'no':["Sjøanemone og klovnefisk","Gammelt anker","Kjempeperlemusling","Skattekiste","Blekksprut-lekeplass","Gul ubåt","🦦 Oterturist","🐧 Pingvinturist"],
'pl':["Ukwiał i błazenek","Stara kotwica","Olbrzymia perłopławka","Skrzynia skarbów","Plac zabaw ośmiornicy","Żółta łódź podwodna","🦦 Turysta wydra","🐧 Turysta pingwin"],
'pt':["Anêmona e peixe-palhaço","Âncora antiga","Concha de pérola gigante","Baú do tesouro","Parquinho do polvo","Submarino amarelo","🦦 Turista lontra","🐧 Turista pinguim"],
'ro':["Anemonă și pește-clovn","Ancoră veche","Scoică uriașă cu perlă","Cufăr cu comori","Locul de joacă al caracatiței","Submarin galben","🦦 Turist vidră","🐧 Turist pinguin"],
'ru':["Актиния и рыба-клоун","Старый якорь","Гигантская жемчужница","Сундук с сокровищами","Площадка осьминога","Жёлтая подлодка","🦦 Турист-выдра","🐧 Турист-пингвин"],
'sk':["Sasanka a klaun","Stará kotva","Obria perlorodka","Truhlica s pokladom","Chobotnicové ihrisko","Žltá ponorka","🦦 Turista vydra","🐧 Turista tučniak"],
'sv':["Havsanemon och clownfisk","Gammalt ankare","Jättepärlmussla","Skattkista","Bläckfisklekplats","Gul ubåt","🦦 Utterturist","🐧 Pingvinturist"],
'th':["ดอกไม้ทะเลกับปลาการ์ตูน","สมอเก่า","หอยมุกยักษ์","หีบสมบัติ","สนามเด็กเล่นปลาหมึก","เรือดำน้ำสีเหลือง","🦦 นักท่องเที่ยวนาก","🐧 นักท่องเที่ยวเพนกวิน"],
'tr':["Deniz şakayığı ve palyaço balığı","Eski çapa","Dev inci midyesi","Hazine sandığı","Ahtapot oyun parkı","Sarı denizaltı","🦦 Su samuru turist","🐧 Penguen turist"],
'uk':["Актинія й риба-клоун","Старий якір","Велетенська перлова мушля","Скриня зі скарбами","Майданчик восьминога","Жовтий підводний човен","🦦 Турист-видра","🐧 Турист-пінгвін"],
'zhs':["海葵和小丑鱼","旧船锚","巨型珍珠贝","宝箱","章鱼游乐场","黄色潜水艇","🦦 水獭游客","🐧 企鹅游客"],
'zht':["海葵和小丑魚","舊船錨","巨型珍珠貝","寶箱","章魚遊樂場","黃色潛水艇","🦦 水獺遊客","🐧 企鵝遊客"]}
for L,v in X.items():
    assert len(v)==len(K),L
    if L in('en','ja','es','vi'):
        f=ROOT+'work/city_src/i18n/'+L+'.json';o=json.load(open(f,encoding='utf-8'))
        for k,t in zip(K,v):o['d'][k]=t
        json.dump(o,open(f,'w',encoding='utf-8'),ensure_ascii=False)
    else:
        f=ROOT+'lang/city_'+L+'.js';s=open(f,encoding='utf-8').read()
        if MK in s:s=s[:s.index(MK)]
        add='try{'+''.join('I18N_X.d['+json.dumps(k,ensure_ascii=False)+']='+json.dumps(t,ensure_ascii=False)+';' for k,t in zip(K,v))+'}catch(e){}'
        open(f,'w',encoding='utf-8').write(s.rstrip('\n')+'\n'+MK+add+'\n')
print('town_1135i',len(X))
