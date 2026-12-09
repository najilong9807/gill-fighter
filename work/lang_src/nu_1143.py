# -*- coding: utf-8 -*-
# 1.1.43 결과 화면 '이번엔 ○○ 어때요?' 새 문구 5개 → tr_1138/tr_<언어>.json (32개 언어) → tr_crown.py 가 퍼뜨림
# 저장소 맨 위에서 python3 work/lang_src/nu_1143.py → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py
# {m} = 모드 이름(게임 안 번역을 끼움)
import json,glob,os
K=['이번엔 {m} 어때요?','{m} 해 보기','다른 물고기들과 누가 제일 커지나 겨뤄요','저절로 공격하며 몰려오는 적을 버텨요','층마다 미션을 깨며 깊이 내려가요']
T={
'en':['Try {m} next?','Play {m}','Race other fish to become the biggest','Auto-attack and hold out against swarms','Clear a mission on each floor as you dive deeper'],
'ja':['次は{m}はどう？','{m}をあそぶ','ほかの魚とだれが一番大きくなるか勝負','自動で攻撃しながら押し寄せる敵に耐えよう','階ごとのミッションをクリアして深く潜ろう'],
'es':['¿Probamos {m}?','Jugar {m}','Compite con otros peces por ser el más grande','Ataca solo y resiste a las oleadas','Supera una misión en cada piso y baja más hondo'],
'vi':['Lần này thử {m} nhé?','Chơi {m}','Đua với cá khác xem ai lớn nhất','Tự động tấn công và trụ vững trước bầy kẻ thù','Vượt nhiệm vụ mỗi tầng và lặn sâu hơn'],
'ar':['ما رأيك بـ{m} هذه المرة؟','العب {m}','نافس أسماكًا أخرى لتصبح الأكبر','هاجم تلقائيًا واصمد أمام الأسراب','أنجز مهمة في كل طابق وانزل أعمق'],
'ca':['I si proves {m}?','Juga a {m}','Competeix amb altres peixos per ser el més gran','Ataca sol i resisteix les onades','Supera una missió a cada pis i baixa més avall'],
'cs':['Co zkusit {m}?','Hrát {m}','Závoď s ostatními rybami o největší velikost','Útoč automaticky a vydrž proti hejnům','Plň mise v každém patře a potápěj se hlouběji'],
'da':['Hvad med {m}?','Spil {m}','Kæmp mod andre fisk om at blive størst','Angrib automatisk og hold stand mod stimer','Klar en mission på hver etage og dyk dybere'],
'de':['Wie wär’s mit {m}?','{m} spielen','Werde größer als die anderen Fische','Greif automatisch an und halte den Schwärmen stand','Schaffe auf jeder Ebene eine Mission und tauche tiefer'],
'el':['Τι λες για {m};','Παίξε {m}','Ανταγωνίσου άλλα ψάρια για το ποιο θα γίνει μεγαλύτερο','Επίθεση αυτόματα και άντεξε τα κοπάδια','Πέρνα μια αποστολή σε κάθε όροφο και βούτα βαθύτερα'],
'fi':['Kokeilisitko {m}?','Pelaa: {m}','Kilpaile muiden kalojen kanssa, kuka kasvaa suurimmaksi','Hyökkää automaattisesti ja kestä parvet','Suorita tehtävä joka kerroksessa ja sukella syvemmälle'],
'fr':['Et si tu essayais {m} ?','Jouer à {m}','Deviens le plus gros face aux autres poissons','Attaque auto et résiste aux vagues d’ennemis','Réussis une mission par étage et plonge plus profond'],
'he':['מה דעתך על {m}?','לשחק {m}','התחרו בדגים אחרים מי יגדל הכי הרבה','תוקפים אוטומטית ושורדים מול להקות','משלימים משימה בכל קומה וצוללים עמוק יותר'],
'hi':['इस बार {m} कैसा रहेगा?','{m} खेलें','दूसरी मछलियों से होड़: सबसे बड़ा कौन बनेगा','अपने-आप हमला करें और झुंडों से बचे रहें','हर मंज़िल का मिशन पूरा करें और गहरे उतरें'],
'hr':['Što kažeš na {m}?','Igraj {m}','Natječi se s drugim ribama tko će biti najveći','Napadaj automatski i izdrži jata','Riješi misiju na svakom katu i rokni dublje'],
'hu':['Mi lenne, ha {m}?','{m} indítása','Versenyezz más halakkal, ki nő a legnagyobbra','Támadj automatikusan, és tarts ki a rajok ellen','Teljesíts egy küldetést minden szinten, és merülj mélyebbre'],
'id':['Coba {m} sekarang?','Main {m}','Berlomba dengan ikan lain siapa yang terbesar','Serang otomatis dan bertahan dari gerombolan','Selesaikan misi tiap lantai dan menyelam lebih dalam'],
'it':['Che ne dici di {m}?','Gioca a {m}','Sfida gli altri pesci a chi diventa più grande','Attacca da solo e resisti agli sciami','Completa una missione per piano e scendi più in fondo'],
'ms':['Cuba {m} kali ini?','Main {m}','Berlumba dengan ikan lain siapa paling besar','Serang automatik dan bertahan daripada kawanan','Selesaikan misi setiap tingkat dan selam lebih dalam'],
'nl':['Zin in {m}?','{m} spelen','Strijd met andere vissen wie de grootste wordt','Val automatisch aan en houd zwermen tegen','Haal op elke verdieping een missie en duik dieper'],
'no':['Hva med {m}?','Spill {m}','Konkurrer med andre fisker om å bli størst','Angrip automatisk og hold stand mot stimer','Klar et oppdrag på hver etasje og dykk dypere'],
'pl':['Może teraz {m}?','Graj: {m}','Ścigaj się z innymi rybami, kto urośnie najbardziej','Atakuj automatycznie i przetrwaj ławice','Wykonaj misję na każdym piętrze i schodź głębiej'],
'pt':['Que tal {m} agora?','Jogar {m}','Dispute com outros peixes quem fica maior','Ataque automático e resista às ondas','Cumpra uma missão a cada andar e mergulhe mais fundo'],
'ro':['Ce zici de {m}?','Joacă {m}','Concurează cu alți pești cine devine cel mai mare','Atacă automat și rezistă bancurilor','Termină o misiune pe fiecare etaj și coboară mai adânc'],
'ru':['Может, теперь {m}?','Играть: {m}','Соревнуйся с другими рыбами, кто вырастет больше','Автоатака — продержись против стай','Проходи задание на каждом этаже и ныряй глубже'],
'sk':['Čo tak {m}?','Hrať {m}','Súťaž s ostatnými rybami, kto bude najväčší','Útoč automaticky a vydrž proti kŕdľom','Splň misiu na každom poschodí a ponáraj sa hlbšie'],
'sv':['Vad sägs om {m}?','Spela {m}','Tävla mot andra fiskar om att bli störst','Anfall automatiskt och stå emot stimmen','Klara ett uppdrag per våning och dyk djupare'],
'th':['รอบนี้ลอง{m}ไหม?','เล่น{m}','แข่งกับปลาตัวอื่นว่าใครจะตัวใหญ่ที่สุด','โจมตีอัตโนมัติ แล้วต้านฝูงศัตรูให้ได้','ผ่านภารกิจทีละชั้นแล้วดำลึกลงไป'],
'tr':['Bu sefer {m} nasıl?','{m} oyna','Diğer balıklarla en büyük olmak için yarış','Otomatik saldır, sürülere karşı dayan','Her katta bir görevi geç ve daha derine dal'],
'uk':['Може, тепер {m}?','Грати: {m}','Змагайся з іншими рибами, хто виросте найбільшим','Автоатака — протримайся проти зграй','Виконуй завдання на кожному поверсі й пірнай глибше'],
'zhs':['这次试试{m}？','玩{m}','和其他鱼比比谁长得最大','自动攻击，顶住汹涌的敌群','每层完成任务，越潜越深'],
'zht':['這次試試{m}？','玩{m}','和其他魚比比誰長得最大','自動攻擊，頂住洶湧的敵群','每層完成任務，越潛越深'],
}
assert len(T)==32,len(T)
for L,v in T.items():
    assert len(v)==len(K),L
    for k,x in zip(K,v):assert ('{m}' in k)==('{m}' in x),(L,k,x)
n=0
for f in glob.glob(os.path.join(os.path.dirname(__file__),'tr_1138','tr_*.json')):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1);n+=1
print('nu_1143 tr',n)
