# -*- coding: utf-8 -*-
# 1.1.42 손맛 이펙트 · 싱글 바다 연구 4종 · 기술 알림 새 문구 14개 → tr_1138/tr_<언어>.json (32개 언어) → tr_crown.py 가 퍼뜨림
# 저장소 맨 위에서 python3 work/lang_src/sea_1142.py → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py
# {n} = 숫자/크기
import json,glob,os
K=['연속 사냥','5콤보부터 자라는 양 +2%','위기 감각','아슬아슬 느려지는 시간 +6%','도망 지느러미','큰 물고기가 가까우면 헤엄 속도 +1.5%',
   '기록 사냥꾼','최고 기록을 넘은 판 진주 +4%','최고 기록!','이전 {n}','아슬아슬!','{n}콤보','속았다!','지금 눌러요!','냠!','따돌렸다!']
T={
'en':['Combo Hunter','+2% growth from 5 combo on','Danger Sense','Close-call slow-mo +6% longer','Escape Fins','+1.5% swim speed when big fish are near',
      'Record Hunter','+4% pearls in runs that beat your best','New best!','Prev {n}','Close call!','{n} combo','Fooled!','Tap now!','Nom!','Lost them!'],
'ja':['れんぞく狩り','5コンボから成長量 +2%','危機察知','ギリギリのスロー時間 +6%','逃げヒレ','大きな魚が近いと泳ぐ速さ +1.5%',
      '記録ハンター','自己ベストを超えた回の真珠 +4%','自己ベスト！','前回 {n}','ギリギリ！','{n}コンボ','だまされた！','今タップ！','パクッ！','まいた！'],
'es':['Cazador en racha','+2% de crecimiento desde combo 5','Sentido del peligro','Cámara lenta al salvarte +6%','Aletas de huida','+1,5% de velocidad con peces grandes cerca',
      'Cazador de récords','+4% de perlas al superar tu récord','¡Nuevo récord!','Antes {n}','¡Por poco!','Combo {n}','¡Engañado!','¡Toca ya!','¡Ñam!','¡Despistado!'],
'vi':['Săn liên hoàn','+2% tăng trưởng từ combo 5','Giác quan nguy hiểm','Chậm lại khi suýt bị ăn +6%','Vây chạy trốn','+1,5% tốc độ bơi khi cá lớn ở gần',
      'Thợ săn kỷ lục','+4% ngọc trai khi vượt kỷ lục','Kỷ lục mới!','Trước {n}','Suýt nữa!','Combo {n}','Bị lừa rồi!','Nhấn ngay!','Măm!','Cắt đuôi rồi!'],
'ar':['صيد متواصل','+2% نمو من كومبو 5','حاسة الخطر','حركة بطيئة أطول +6% عند النجاة','زعانف الهروب','+1.5% سرعة سباحة عند اقتراب سمكة كبيرة',
      'صياد الأرقام','+4% لآلئ في الجولة التي تتخطى فيها رقمك','رقم قياسي جديد!','السابق {n}','نجوت بأعجوبة!','كومبو {n}','انخدع!','اضغط الآن!','هَم!','أفلتَّ منه!'],
'ca':['Caçador en ratxa','+2% de creixement des del combo 5','Sentit del perill','Càmera lenta en salvar-te +6%','Aletes de fugida','+1,5% de velocitat amb peixos grans a prop',
      'Caçador de rècords','+4% de perles en superar el teu rècord','Nou rècord!','Abans {n}','Per poc!','Combo {n}','Enganyat!','Toca ara!','Nyam!','Despistat!'],
'cs':['Lovec komb','+2 % růstu od komba 5','Smysl pro nebezpečí','Zpomalení při těsném úniku +6 %','Únikové ploutve','+1,5 % rychlosti plavání, když je blízko velká ryba',
      'Lovec rekordů','+4 % perel v kole, kde překonáš rekord','Nový rekord!','Předtím {n}','Taktak!','Kombo {n}','Napálen!','Klepni teď!','Mňam!','Setřesen!'],
'da':['Combojæger','+2 % vækst fra combo 5','Faresans','Slowmotion ved nærved +6 %','Flugtfinner','+1,5 % svømmefart når store fisk er tæt på',
      'Rekordjæger','+4 % perler i spil, der slår din rekord','Ny rekord!','Før {n}','Tæt på!','Combo {n}','Narret!','Tryk nu!','Nam!','Rystet af!'],
'de':['Combojäger','+2 % Wachstum ab Combo 5','Gefahrensinn','Zeitlupe bei knappem Entkommen +6 %','Fluchtflossen','+1,5 % Schwimmtempo, wenn große Fische nah sind',
      'Rekordjäger','+4 % Perlen in Runden mit neuem Rekord','Neuer Rekord!','Vorher {n}','Knapp!','{n}er-Combo','Reingelegt!','Jetzt tippen!','Mampf!','Abgehängt!'],
'el':['Κυνηγός σερί','+2% ανάπτυξη από κόμπο 5','Αίσθηση κινδύνου','Αργή κίνηση στο παρά τρίχα +6%','Πτερύγια διαφυγής','+1,5% ταχύτητα κολύμβησης όταν είναι κοντά μεγάλο ψάρι',
      'Κυνηγός ρεκόρ','+4% μαργαριτάρια όταν σπας το ρεκόρ σου','Νέο ρεκόρ!','Πριν {n}','Παρά τρίχα!','Κόμπο {n}','Ξεγελάστηκε!','Πάτα τώρα!','Χαμ!','Τον ξέφυγες!'],
'fi':['Komboja','+2 % kasvua kombosta 5 alkaen','Vaaran vaisto','Hidastus täpärässä tilanteessa +6 %','Pakoevät','+1,5 % uintinopeus, kun iso kala on lähellä',
      'Ennätysmetsästäjä','+4 % helmiä kierroksella, jolla ennätys rikkoutuu','Uusi ennätys!','Ennen {n}','Täpärästi!','Kombo {n}','Huijattu!','Napauta nyt!','Nam!','Karistettu!'],
'fr':['Chasseur en série','+2 % de croissance dès le combo 5','Sens du danger','Ralenti « de justesse » +6 %','Nageoires de fuite','+1,5 % de vitesse de nage près des gros poissons',
      'Chasseur de records','+4 % de perles quand tu bats ton record','Nouveau record !','Avant {n}','De justesse !','Combo {n}','Piégé !','Touche maintenant !','Miam !','Semé !'],
'he':['צייד ברצף','+2% גדילה מקומבו 5','חוש סכנה','הילוך איטי ברגע קריטי +6%','סנפירי בריחה','+1.5% מהירות שחייה כשדג גדול קרוב',
      'צייד שיאים','+4% פנינים בסיבוב ששובר את השיא','שיא חדש!','קודם {n}','כמעט!','קומבו {n}','הוטעה!','לחצו עכשיו!','הַאם!','התחמקת!'],
'hi':['लगातार शिकार','कॉम्बो 5 से बढ़त +2%','ख़तरे की भनक','बाल-बाल बचने पर स्लो-मो +6%','भागने वाले पंख','बड़ी मछली पास हो तो तैरने की गति +1.5%',
      'रिकॉर्ड शिकारी','रिकॉर्ड तोड़ने वाले राउंड में मोती +4%','नया रिकॉर्ड!','पहले {n}','बाल-बाल बचे!','{n} कॉम्बो','धोखा खा गया!','अभी दबाएँ!','हम!','चकमा दिया!'],
'hr':['Lovac na kombo','+2 % rasta od komba 5','Osjećaj opasnosti','Usporenje pri tijesnom bijegu +6 %','Peraje za bijeg','+1,5 % brzine plivanja kad je velika riba blizu',
      'Lovac na rekorde','+4 % bisera u igri kad oboriš rekord','Novi rekord!','Prije {n}','Za dlaku!','Kombo {n}','Prevaren!','Dodirni sad!','Njam!','Izgubio ga!'],
'hu':['Kombóvadász','+2% növekedés 5-ös kombótól','Veszélyérzék','Hajszálon múló lassítás +6%','Menekülőuszony','+1,5% úszássebesség, ha nagy hal van a közelben',
      'Rekordvadász','+4% gyöngy, ha megdöntöd a rekordod','Új rekord!','Előző {n}','Hajszál híján!','{n} kombó','Becsapva!','Koppints most!','Hamm!','Lerázva!'],
'id':['Pemburu beruntun','+2% pertumbuhan mulai combo 5','Indra bahaya','Gerak lambat saat nyaris +6%','Sirip kabur','+1,5% kecepatan renang saat ikan besar dekat',
      'Pemburu rekor','+4% mutiara di ronde yang memecahkan rekor','Rekor baru!','Sebelumnya {n}','Nyaris!','Combo {n}','Tertipu!','Ketuk sekarang!','Nyam!','Lolos!'],
'it':['Cacciatore in serie','+2% di crescita dalla combo 5','Senso del pericolo','Rallentatore di un soffio +6%','Pinne di fuga','+1,5% velocità di nuoto con pesci grandi vicini',
      'Cacciatore di record','+4% perle quando batti il record','Nuovo record!','Prima {n}','Per un pelo!','Combo {n}','Ingannato!','Tocca ora!','Gnam!','Seminato!'],
'ms':['Pemburu berturut','+2% pertumbuhan dari combo 5','Deria bahaya','Gerak perlahan nyaris +6%','Sirip lari','+1.5% kelajuan berenang bila ikan besar dekat',
      'Pemburu rekod','+4% mutiara dalam pusingan yang pecah rekod','Rekod baharu!','Sebelum {n}','Nyaris!','Combo {n}','Tertipu!','Tekan sekarang!','Nyam!','Terlepas!'],
'nl':['Combojager','+2% groei vanaf combo 5','Gevaarzin','Slow-motion bij net ontsnapt +6%','Vluchtvinnen','+1,5% zwemsnelheid als grote vissen dichtbij zijn',
      'Recordjager','+4% parels in potjes met een nieuw record','Nieuw record!','Eerder {n}','Op het nippertje!','Combo {n}','Beetgenomen!','Tik nu!','Hap!','Afgeschud!'],
'no':['Kombojeger','+2 % vekst fra kombo 5','Faresans','Sakte film ved nesten-treff +6 %','Fluktfinner','+1,5 % svømmefart når store fisker er nær',
      'Rekordjeger','+4 % perler i runder som slår rekorden','Ny rekord!','Før {n}','På hengende håret!','Kombo {n}','Lurt!','Trykk nå!','Nam!','Ristet av!'],
'pl':['Łowca kombo','+2% wzrostu od komba 5','Wyczucie zagrożenia','Spowolnienie przy o włos +6%','Płetwy ucieczki','+1,5% szybkości pływania, gdy duża ryba jest blisko',
      'Łowca rekordów','+4% pereł w grze z nowym rekordem','Nowy rekord!','Wcześniej {n}','O włos!','Kombo {n}','Nabrany!','Stuknij teraz!','Mniam!','Zgubiony!'],
'pt':['Caçador em série','+2% de crescimento a partir do combo 5','Sentido de perigo','Câmera lenta por um triz +6%','Barbatanas de fuga','+1,5% de velocidade de nado com peixes grandes por perto',
      'Caçador de recordes','+4% de pérolas ao bater seu recorde','Novo recorde!','Antes {n}','Por um triz!','Combo {n}','Enganado!','Toque agora!','Nham!','Despistado!'],
'ro':['Vânător în serie','+2% creștere de la combo 5','Simțul pericolului','Încetinire la limită +6%','Aripioare de fugă','+1,5% viteză de înot când e un pește mare aproape',
      'Vânător de recorduri','+4% perle în runda cu record nou','Record nou!','Înainte {n}','La limită!','Combo {n}','Păcălit!','Apasă acum!','Ham!','Scăpat!'],
'ru':['Охотник на комбо','+2% роста начиная с комбо 5','Чувство опасности','Замедление «на волоске» +6%','Плавники побега','+1,5% к скорости, когда рядом большая рыба',
      'Охотник за рекордами','+4% жемчуга в забеге с новым рекордом','Новый рекорд!','Было {n}','На волоске!','Комбо {n}','Обманут!','Жми сейчас!','Ням!','Оторвался!'],
'sk':['Lovec kombí','+2 % rastu od komba 5','Zmysel pre nebezpečenstvo','Spomalenie pri tesnom úniku +6 %','Únikové plutvy','+1,5 % rýchlosti plávania, keď je blízko veľká ryba',
      'Lovec rekordov','+4 % perál v kole s novým rekordom','Nový rekord!','Predtým {n}','Tesne!','Kombo {n}','Oklamaný!','Ťukni teraz!','Mňam!','Striasol!'],
'sv':['Kombojägare','+2 % tillväxt från kombo 5','Faroinstinkt','Slowmotion vid nära ögat +6 %','Flyktfenor','+1,5 % simfart när stora fiskar är nära',
      'Rekordjägare','+4 % pärlor i rundor som slår rekordet','Nytt rekord!','Förut {n}','Nära ögat!','Kombo {n}','Lurad!','Tryck nu!','Nam!','Skakat av!'],
'th':['นักล่าต่อเนื่อง','โตเพิ่ม +2% ตั้งแต่คอมโบ 5','สัญชาตญาณอันตราย','สโลว์โมชันตอนรอดหวุดหวิด +6%','ครีบหลบหนี','ว่ายเร็วขึ้น +1.5% เมื่อปลาใหญ่อยู่ใกล้',
      'นักล่าสถิติ','ไข่มุก +4% ในรอบที่ทำลายสถิติ','สถิติใหม่!','เดิม {n}','หวุดหวิด!','{n} คอมโบ','โดนหลอก!','แตะเลย!','งั่ม!','สลัดหลุด!'],
'tr':['Kombo avcısı','5 kombodan itibaren büyüme +%2','Tehlike sezgisi','Kıl payı ağır çekim +%6','Kaçış yüzgeçleri','Büyük balık yakındayken yüzme hızı +%1,5',
      'Rekor avcısı','Rekorunu kırdığın turda inci +%4','Yeni rekor!','Önceki {n}','Kıl payı!','{n} kombo','Kandırıldı!','Şimdi dokun!','Hap!','Atlattın!'],
'uk':['Мисливець на комбо','+2% росту починаючи з комбо 5','Чуття небезпеки','Сповільнення «на волосині» +6%','Плавці втечі','+1,5% до швидкості, коли поруч велика риба',
      'Мисливець за рекордами','+4% перлів у забігу з новим рекордом','Новий рекорд!','Було {n}','На волосині!','Комбо {n}','Ошукано!','Тисни зараз!','Ням!','Відірвався!'],
'zhs':['连击猎手','5连击起成长量 +2%','危机感知','惊险慢动作时间 +6%','逃生鳍','大鱼靠近时游速 +1.5%',
       '纪录猎手','打破最高纪录的那局珍珠 +4%','新纪录！','之前 {n}','好险！','{n}连击','上当了！','现在按！','嗷呜！','甩掉了！'],
'zht':['連擊獵手','5連擊起成長量 +2%','危機感知','驚險慢動作時間 +6%','逃生鰭','大魚靠近時游速 +1.5%',
       '紀錄獵手','打破最高紀錄的那局珍珠 +4%','新紀錄！','之前 {n}','好險！','{n}連擊','上當了！','現在按！','嗷嗚！','甩掉了！'],
}
assert len(T)==32,len(T)
for L,v in T.items():
    assert len(v)==len(K),L
    for k,x in zip(K,v):
        for ph in ('{n}',):assert (ph in k)==(ph in x),(L,k,x)
n=0
for f in glob.glob(os.path.join(os.path.dirname(__file__),'tr_1138','tr_*.json')):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1);n+=1
print('sea_1142 tr',n)
