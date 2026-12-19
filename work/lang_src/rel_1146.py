# 1.1.46 첫 판 가볍게 + 꺼짐 기록 보강 + 퍼즐 손맛(next-1145) + 마을 구경 손님(guest.js) (12/19). 게임 안 소식(NEWS)은 넣지 않음(보이는 기능 변화 없음).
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
P={
'ko':'먹이사슬 퍼즐: 연쇄할수록 소리가 높아지고, 큰 물고기가 자라면 화면이 살짝 흔들리고, 고래상어가 되면 번쩍여요',
'en':'Food Chain Puzzle: chains rise in pitch, big fish make the screen shake, and a whale shark makes it flash',
'ja':'食物連鎖パズル：連鎖するほど音が高くなり、大きな魚が育つと画面が揺れ、ジンベエザメで光ります',
'es':'Puzle Cadena Alimentaria: las cadenas suben de tono, los peces grandes sacuden la pantalla y el tiburón ballena la hace destellar',
'vi':'Giải đố Chuỗi thức ăn: chuỗi càng dài âm càng cao, cá lớn làm màn hình rung và cá mập voi làm màn hình lóe sáng',
'ar':'لغز السلسلة الغذائية: يرتفع الصوت مع كل سلسلة، وتهتز الشاشة مع الأسماك الكبيرة وتومض مع القرش الحوتي',
'ca':'Puzle Cadena Alimentària: les cadenes pugen de to, els peixos grans fan tremolar la pantalla i el tauró balena la fa brillar',
'cs':'Puzzle Potravní řetězec: řetězení zvyšuje tón, velké ryby rozechvějí obrazovku a žralok obrovský ji rozzáří',
'da':'Fødekæde-puslespil: kæder stiger i tone, store fisk får skærmen til at ryste, og hvalhajen får den til at blinke',
'de':'Nahrungsketten-Puzzle: Ketten werden höher im Ton, große Fische lassen den Bildschirm wackeln und der Walhai lässt ihn aufblitzen',
'el':'Παζλ τροφικής αλυσίδας: οι αλυσίδες ανεβαίνουν σε τόνο, τα μεγάλα ψάρια κουνούν την οθόνη και ο φαλαινοκαρχαρίας την κάνει να αστράφτει',
'fi':'Ravintoketjupulma: ketjut nousevat sävelkorkeudessa, isot kalat tärisyttävät näyttöä ja valashai saa sen välähtämään',
'fr':'Puzzle chaîne alimentaire : les chaînes montent en tonalité, les gros poissons font trembler l\'écran et le requin-baleine le fait briller',
'he':'פאזל שרשרת המזון: הצליל עולה עם כל שרשרת, דגים גדולים מרעידים את המסך וכריש הלווייתן גורם לו להבהב',
'hi':'फ़ूड चेन पज़ल: हर चेन के साथ आवाज़ ऊँची होती है, बड़ी मछलियाँ स्क्रीन हिलाती हैं और व्हेल शार्क पर स्क्रीन चमकती है',
'hr':'Slagalica hranidbenog lanca: lanci podižu ton, velike ribe tresu zaslon, a kitopsina ga obasja bljeskom',
'hu':'Táplálékláncos kirakó: a láncok egyre magasabb hangot adnak, a nagy halak megrázzák a képernyőt, a cetcápa pedig felvillantja',
'id':'Puzzle Rantai Makanan: nada naik di setiap rantai, ikan besar membuat layar bergetar, dan hiu paus membuat layar berkilau',
'it':'Puzzle catena alimentare: le catene salgono di tono, i pesci grandi fanno tremare lo schermo e lo squalo balena lo fa lampeggiare',
'ms':'Teka-teki Rantai Makanan: nada naik setiap rantaian, ikan besar menggegarkan skrin dan jerung paus membuatnya berkelip',
'nl':'Voedselketenpuzzel: ketens klinken steeds hoger, grote vissen laten het scherm schudden en de walvishaai laat het oplichten',
'no':'Næringskjede-puslespill: kjeder stiger i tone, store fisker får skjermen til å riste, og hvalhaien får den til å blinke',
'pl':'Łańcuch pokarmowy: łańcuchy brzmią coraz wyżej, duże ryby trzęsą ekranem, a rekin wielorybi sprawia, że błyska',
'pt':'Puzzle da Cadeia Alimentar: as cadeias sobem de tom, peixes grandes tremem a tela e o tubarão-baleia faz ela brilhar',
'ro':'Puzzle Lanțul trofic: lanțurile urcă în ton, peștii mari fac ecranul să tremure, iar rechinul-balenă îl face să strălucească',
'ru':'Пищевая цепочка: с каждой цепочкой звук выше, крупные рыбы трясут экран, а китовая акула заставляет его вспыхнуть',
'sk':'Potravinový reťazec: reťazenie zvyšuje tón, veľké ryby rozochvejú obrazovku a žralok veľrybí ju rozžiari',
'sv':'Näringskedjan: kedjor stiger i tonhöjd, stora fiskar skakar skärmen och valhajen får den att blixtra',
'th':'ปริศนาห่วงโซ่อาหาร: ต่อคอมโบเสียงจะสูงขึ้น ปลาตัวใหญ่ทำให้จอสั่น และฉลามวาฬทำให้จอวาบ',
'tr':'Besin Zinciri: zincirlerde ses yükselir, büyük balıklar ekranı sallar ve balina köpekbalığı ekranı parlatır',
'uk':'Харчовий ланцюг: з кожним ланцюжком звук вищий, великі риби трясуть екран, а китова акула змушує його спалахнути',
'zhs':'食物链拼图：连锁越多音调越高，大鱼长大时画面轻晃，鲸鲨出现时画面闪光',
'zht':'食物鏈拼圖：連鎖越多音調越高，大魚長大時畫面輕晃，鯨鯊出現時畫面閃光',
}
assert len(P)==33
V={
'ko':'마을: 꾸민 장식을 보러 구경 손님이 찾아와요 · 감탄하는 손님을 누르면 팁 진주',
'en':'Town: visitors now come to admire your decorations · tap an admiring visitor for a pearl tip',
'ja':'町：飾りを見に見物のお客さんが来ます · 感心しているお客さんをタップすると真珠のチップ',
'es':'Pueblo: ahora vienen visitantes a admirar tus adornos · toca a uno para recibir una propina de perlas',
'vi':'Làng: khách đến ngắm đồ trang trí của bạn · chạm vào khách đang trầm trồ để nhận tiền boa ngọc trai',
'ar':'القرية: يأتي زوار للإعجاب بزيناتك · المس زائرًا معجبًا لتحصل على إكرامية من اللآلئ',
'ca':'Poble: ara venen visitants a admirar les teves decoracions · toca\'n un per rebre una propina de perles',
'cs':'Městečko: návštěvníci teď chodí obdivovat tvé dekorace · klepni na ně a dostaneš perlové spropitné',
'da':'By: besøgende kommer nu for at beundre din pynt · tryk på en for perle-drikkepenge',
'de':'Dorf: Besucher bestaunen jetzt deine Deko · tippe einen an für Perlen-Trinkgeld',
'el':'Χωριό: επισκέπτες έρχονται να θαυμάσουν τα στολίδια σου · πάτησέ τους για φιλοδώρημα σε μαργαριτάρια',
'fi':'Kylä: vierailijat tulevat ihailemaan koristeitasi · napauta vierailijaa saadaksesi helmitippiä',
'fr':'Village : des visiteurs viennent admirer tes décorations · touche-les pour un pourboire en perles',
'he':'כפר: מבקרים באים להתפעל מהקישוטים שלך · הקש על מבקר כדי לקבל טיפ בפנינים',
'hi':'गाँव: मेहमान अब आपकी सजावट देखने आते हैं · तारीफ़ करते मेहमान को छूकर मोती की टिप पाएँ',
'hr':'Selo: posjetitelji sada dolaze diviti se tvojim ukrasima · dodirni ih za napojnicu u biserima',
'hu':'Falu: látogatók jönnek megcsodálni a díszeidet · koppints rájuk gyöngy borravalóért',
'id':'Desa: pengunjung datang mengagumi dekorasimu · ketuk pengunjung untuk tip mutiara',
'it':'Villaggio: arrivano visitatori ad ammirare le tue decorazioni · toccali per una mancia in perle',
'ms':'Kampung: pelawat datang mengagumi hiasan anda · ketik pelawat untuk tip mutiara',
'nl':'Dorp: bezoekers komen je versiering bewonderen · tik erop voor een parelfooi',
'no':'Landsby: besøkende kommer for å beundre pynten din · trykk på dem for perletips',
'pl':'Wioska: goście przychodzą podziwiać twoje dekoracje · stuknij gościa, by dostać napiwek w perłach',
'pt':'Vila: visitantes vêm admirar suas decorações · toque em um para ganhar gorjeta em pérolas',
'ro':'Sat: vizitatorii vin să-ți admire decorațiunile · atinge-i pentru un bacșiș în perle',
'ru':'Городок: гости приходят полюбоваться твоими украшениями · нажми на гостя, чтобы получить чаевые жемчугом',
'sk':'Mestečko: návštevníci prichádzajú obdivovať tvoje dekorácie · ťukni na nich a dostaneš perlové prepitné',
'sv':'By: besökare kommer för att beundra din dekor · tryck på dem för pärldricks',
'th':'หมู่บ้าน: ผู้มาเยือนแวะมาชมของตกแต่ง · แตะผู้มาเยือนที่กำลังชื่นชมเพื่อรับทิปเป็นไข่มุก',
'tr':'Kasaba: ziyaretçiler süslerini hayranlıkla izlemeye geliyor · inci bahşişi için onlara dokun',
'uk':'Містечко: гості приходять помилуватися твоїми прикрасами · торкнися гостя, щоб отримати чайові перлинами',
'zhs':'小镇：观光客会来欣赏你的装饰 · 点一下正在赞叹的观光客可获得珍珠小费',
'zht':'小鎮：觀光客會來欣賞你的裝飾 · 點一下正在讚嘆的觀光客可獲得珍珠小費',
}
assert len(V)==33
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht'}
old=json.load(open('store/whatsnew_1145.json',encoding='utf-8'));o={}
for loc in old:k=LOC.get(loc,loc);o[loc]='- '+V[k]+'\n- '+P[k]+'\n- '+L[k]
json.dump(o,open('store/whatsnew_1146.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('whatsnew',len(o))
open('store/review_notes_1146.txt','w',encoding='utf-8').write("""What's new in 1.1.46 (no new accounts, permissions, SDKs, tracking, data collection or in-app purchase products):
- Stability fix for the very first game after a fresh install: during the first 20 seconds of that game, optional high-resolution artwork is loaded a little later to reduce memory and loading spikes. Gameplay, rewards and prices are unchanged.
- How to check: install fresh, open the app; the tutorial game starts automatically.
- Food Chain Puzzle feedback only: chain sounds rise in pitch, the screen shakes briefly when a big fish grows, and flashes when a whale shark forms. Scoring and rewards are unchanged. How to see it: Play > Food Chain Puzzle.
- Town visitors (offline, no other players involved): a visitor fish occasionally swims to one of the player's own decorations and shows a reaction bubble; tapping it gives a small pearl tip (up to 10 per day). No new data is sent or shared. How to see it: Town tab after Town Hall Lv.2 with at least one decoration placed.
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
