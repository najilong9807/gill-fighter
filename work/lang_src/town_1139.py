# 1.1.39 🎅 크리스마스 축제 · 대형 트리 · 산타 썰매 문구 → i18n/en·ja·es·vi.json + lang/city_<언어>.js 끝(다시 돌려도 한 번만)
# 저장소 맨 위에서 python3 work/lang_src/town_1139.py
import json,os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* town_1139 */'
K=['🎅 크리스마스 축제','종소리','대형 크리스마스 트리','🎄 대형 크리스마스 트리를 받았어요 · 놓을 곳을 골라요','🎅 산타 썰매를 잡았어요!']
X={
'en':['🎅 Christmas Festival','Bells','Giant Christmas Tree','🎄 You got the Giant Christmas Tree · pick a spot for it','🎅 You caught Santa\'s sleigh!'],
'ja':['🎅 クリスマス祭り','ベル','大きなクリスマスツリー','🎄 大きなクリスマスツリーをもらいました · 置く場所を選んでね','🎅 サンタのそりをつかまえた！'],
'es':['🎅 Fiesta de Navidad','Campanas','Árbol de Navidad gigante','🎄 ¡Tienes el árbol de Navidad gigante! · elige dónde ponerlo','🎅 ¡Atrapaste el trineo de Papá Noel!'],
'vi':['🎅 Lễ hội Giáng sinh','Chuông','Cây thông Noel khổng lồ','🎄 Bạn nhận được cây thông Noel khổng lồ · chọn chỗ đặt nhé','🎅 Bạn đã bắt được xe trượt của ông già Noel!'],
'ar':['🎅 مهرجان عيد الميلاد','أجراس','شجرة عيد ميلاد عملاقة','🎄 حصلت على شجرة عيد الميلاد العملاقة · اختر مكانها','🎅 أمسكت بزلّاجة سانتا!'],
'ca':['🎅 Festa de Nadal','Campanes','Arbre de Nadal gegant','🎄 Tens l\'arbre de Nadal gegant · tria on posar-lo','🎅 Has atrapat el trineu del Pare Noel!'],
'cs':['🎅 Vánoční slavnost','Zvonky','Obří vánoční strom','🎄 Získal jsi obří vánoční strom · vyber pro něj místo','🎅 Chytil jsi Santovy sáně!'],
'da':['🎅 Julefest','Klokker','Kæmpe juletræ','🎄 Du fik det kæmpe juletræ · vælg en plads til det','🎅 Du fangede julemandens kane!'],
'de':['🎅 Weihnachtsfest','Glöckchen','Riesiger Weihnachtsbaum','🎄 Du hast den riesigen Weihnachtsbaum · such ihm einen Platz','🎅 Du hast den Schlitten vom Weihnachtsmann gefangen!'],
'el':['🎅 Χριστουγεννιάτικη γιορτή','Καμπανάκια','Γιγάντιο χριστουγεννιάτικο δέντρο','🎄 Πήρες το γιγάντιο χριστουγεννιάτικο δέντρο · διάλεξε θέση','🎅 Έπιασες το έλκηθρο του Αϊ-Βασίλη!'],
'fi':['🎅 Joulujuhla','Kellot','Jättimäinen joulukuusi','🎄 Sait jättimäisen joulukuusen · valitse sille paikka','🎅 Nappasit joulupukin reen!'],
'fr':['🎅 Fête de Noël','Clochettes','Sapin de Noël géant','🎄 Tu as reçu le sapin de Noël géant · choisis où le placer','🎅 Tu as attrapé le traîneau du Père Noël !'],
'he':['🎅 פסטיבל חג המולד','פעמונים','עץ חג מולד ענק','🎄 קיבלת את עץ חג המולד הענק · בחר לו מקום','🎅 תפסת את המזחלת של סנטה!'],
'hi':['🎅 क्रिसमस उत्सव','घंटियाँ','विशाल क्रिसमस ट्री','🎄 आपको विशाल क्रिसमस ट्री मिला · इसकी जगह चुनें','🎅 आपने सांता की स्लेज पकड़ ली!'],
'hr':['🎅 Božićni festival','Zvončići','Divovsko božićno drvce','🎄 Dobio si divovsko božićno drvce · odaberi mu mjesto','🎅 Uhvatio si Djedove saonice!'],
'hu':['🎅 Karácsonyi ünnep','Csengők','Óriás karácsonyfa','🎄 Megkaptad az óriás karácsonyfát · válassz neki helyet','🎅 Elkaptad a Mikulás szánját!'],
'id':['🎅 Festival Natal','Lonceng','Pohon Natal Raksasa','🎄 Kamu dapat Pohon Natal Raksasa · pilih tempatnya','🎅 Kamu menangkap kereta luncur Santa!'],
'it':['🎅 Festa di Natale','Campanelle','Albero di Natale gigante','🎄 Hai ricevuto l\'albero di Natale gigante · scegli dove metterlo','🎅 Hai preso la slitta di Babbo Natale!'],
'ms':['🎅 Pesta Krismas','Loceng','Pokok Krismas Gergasi','🎄 Anda dapat Pokok Krismas Gergasi · pilih tempatnya','🎅 Anda tangkap kereta salji Santa!'],
'nl':['🎅 Kerstfeest','Belletjes','Reuzenkerstboom','🎄 Je kreeg de reuzenkerstboom · kies een plek','🎅 Je hebt de slee van de Kerstman gevangen!'],
'no':['🎅 Julefest','Bjeller','Kjempejuletre','🎄 Du fikk kjempejuletreet · velg en plass til det','🎅 Du fanget julenissens slede!'],
'pl':['🎅 Święto Bożego Narodzenia','Dzwoneczki','Ogromna choinka','🎄 Masz ogromną choinkę · wybierz dla niej miejsce','🎅 Złapałeś sanie Mikołaja!'],
'pt':['🎅 Festa de Natal','Sinos','Árvore de Natal gigante','🎄 Você ganhou a árvore de Natal gigante · escolha onde colocar','🎅 Você pegou o trenó do Papai Noel!'],
'ro':['🎅 Festivalul de Crăciun','Clopoței','Brad de Crăciun uriaș','🎄 Ai primit bradul de Crăciun uriaș · alege-i un loc','🎅 Ai prins sania lui Moș Crăciun!'],
'ru':['🎅 Рождественский праздник','Колокольчики','Огромная ёлка','🎄 Вы получили огромную ёлку · выберите место','🎅 Вы поймали сани Санты!'],
'sk':['🎅 Vianočná slávnosť','Zvončeky','Obrovský vianočný stromček','🎄 Získal si obrovský vianočný stromček · vyber mu miesto','🎅 Chytil si Santove sane!'],
'sv':['🎅 Julfest','Bjällror','Jättejulgran','🎄 Du fick jättejulgranen · välj en plats för den','🎅 Du fångade tomtens släde!'],
'th':['🎅 เทศกาลคริสต์มาส','กระดิ่ง','ต้นคริสต์มาสยักษ์','🎄 ได้ต้นคริสต์มาสยักษ์แล้ว · เลือกที่วางเลย','🎅 จับเลื่อนของซานต้าได้แล้ว!'],
'tr':['🎅 Noel Festivali','Çanlar','Dev Noel Ağacı','🎄 Dev Noel Ağacını aldın · ona bir yer seç','🎅 Noel Baba\'nın kızağını yakaladın!'],
'uk':['🎅 Різдвяне свято','Дзвіночки','Велика ялинка','🎄 Ви отримали велику ялинку · виберіть для неї місце','🎅 Ви впіймали сани Санти!'],
'zhs':['🎅 圣诞节庆典','铃铛','巨型圣诞树','🎄 获得巨型圣诞树 · 选个地方放下吧','🎅 抓到圣诞老人的雪橇了！'],
'zht':['🎅 聖誕節慶典','鈴鐺','巨型聖誕樹','🎄 獲得巨型聖誕樹 · 選個地方放下吧','🎅 抓到聖誕老人的雪橇了！'],
}
assert len(X)==32
for L,v in X.items():
    assert len(v)==len(K),L
    if L in('en','ja','es','vi'):
        f=ROOT+'work/city_src/i18n/'+L+'.json';o=json.load(open(f,encoding='utf-8'))
        for k,t in zip(K,v):o['d'][k]=t
        json.dump(o,open(f,'w',encoding='utf-8'),ensure_ascii=False)
    else:
        f=ROOT+'lang/city_'+L+'.js';s=open(f,encoding='utf-8').read()
        if MK in s:s=s[:s.index(MK)].rstrip('\n')+'\n'
        add='try{'+''.join('I18N_X.d['+json.dumps(k,ensure_ascii=False)+']='+json.dumps(t,ensure_ascii=False)+';' for k,t in zip(K,v))+'}catch(e){}'
        open(f,'w',encoding='utf-8').write(s.rstrip('\n')+'\n'+MK+add+'\n')
print('town_1139',len(X))
