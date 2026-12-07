# -*- coding: utf-8 -*-
# 1.1.42 싱글 후보 2차(12/7 늑구 '싱글 후보 더 넣기'): 최고 기록 알림 · 희귀 생물 도감 새 문구 6개 → tr_1138/tr_<언어>.json (32개 언어)
# 저장소 맨 위에서 python3 work/lang_src/sea2_1142.py → python3 work/lang_src/tr_crown.py → python3 work/parts/parts_inject.py
import json,glob,os
K=['최고 기록까지 {n}!','🏆 최고 기록 돌파!','✨ 희귀 생물','싱글 바다에 판마다 한 마리가 숨어 있어요. 찾아서 닿으면 진주를 받아요','{n}번 만남','아직 못 만났어요']
T={
'en':['{n} to your best!','🏆 New best size!','✨ Rare Creatures','One hides somewhere in every Solo run. Find it and touch it for pearls','Met {n}×','Not met yet'],
'ja':['最高記録まで あと{n}！','🏆 最高記録 突破！','✨ レア生物','ソロでは毎回どこかに1匹かくれています。見つけてふれると真珠がもらえます','{n}回 出会った','まだ出会っていない'],
'es':['¡A {n} de tu récord!','🏆 ¡Récord superado!','✨ Criaturas raras','En cada partida Solo se esconde una. Encuéntrala y tócala para ganar perlas','Visto {n}×','Aún no encontrada'],
'vi':['Còn {n} là tới kỷ lục!','🏆 Phá kỷ lục!','✨ Sinh vật hiếm','Mỗi ván Chơi đơn có một con trốn đâu đó. Tìm và chạm vào để nhận ngọc trai','Đã gặp {n} lần','Chưa gặp'],
'ar':['بقي {n} على رقمك القياسي!','🏆 رقم قياسي جديد!','✨ مخلوقات نادرة','في كل جولة فردية يختبئ واحد. اعثر عليه والمسه لتحصل على لآلئ','التقيته {n}×','لم تلتقه بعد'],
'ca':['A {n} del teu rècord!','🏆 Rècord superat!','✨ Criatures rares',"En cada partida Solo se n'amaga una. Troba-la i toca-la per guanyar perles",'Vista {n}×','Encara no trobada'],
'cs':['Do rekordu zbývá {n}!','🏆 Nový rekord!','✨ Vzácní tvorové','V každé hře Sólo se jeden někde schovává. Najdi ho a dotkni se ho pro perly','Potkáno {n}×','Zatím nepotkáno'],
'da':['{n} fra din rekord!','🏆 Ny rekord!','✨ Sjældne skabninger','I hvert Solo-spil gemmer én sig. Find den og rør ved den for perler','Mødt {n}×','Ikke mødt endnu'],
'de':['Noch {n} bis zum Rekord!','🏆 Neuer Rekord!','✨ Seltene Wesen','In jeder Solo-Runde versteckt sich eines. Finde und berühre es für Perlen','{n}× getroffen','Noch nicht getroffen'],
'el':['Ακόμα {n} για το ρεκόρ σου!','🏆 Νέο ρεκόρ!','✨ Σπάνια πλάσματα','Σε κάθε παρτίδα Σόλο κρύβεται ένα. Βρες το και άγγιξέ το για μαργαριτάρια','Το βρήκες {n}×','Δεν το βρήκες ακόμα'],
'fi':['Ennätykseen {n}!','🏆 Uusi ennätys!','✨ Harvinaiset olennot','Joka Soolo-pelissä yksi piileskelee. Löydä ja kosketa sitä saadaksesi helmiä','Tavattu {n}×','Ei vielä tavattu'],
'fr':['Plus que {n} avant ton record !','🏆 Nouveau record !','✨ Créatures rares',"Dans chaque partie Solo, une se cache. Trouve-la et touche-la pour des perles",'Vue {n}×','Pas encore vue'],
'he':['עוד {n} לשיא שלך!','🏆 שיא חדש!','✨ יצורים נדירים','בכל משחק סולו מסתתר אחד. מצא אותו וגע בו כדי לקבל פנינים','נפגשתם {n}×','עוד לא נפגשתם'],
'hi':['रिकॉर्ड से बस {n} दूर!','🏆 नया रिकॉर्ड!','✨ दुर्लभ जीव','हर सोलो खेल में एक कहीं छिपा होता है। उसे ढूँढकर छुएँ और मोती पाएँ','{n} बार मिले','अभी नहीं मिले'],
'hr':['Još {n} do rekorda!','🏆 Novi rekord!','✨ Rijetka stvorenja','U svakoj Solo igri jedno se skriva. Pronađi ga i dodirni za bisere','Viđeno {n}×','Još nije viđeno'],
'hu':['Még {n} a rekordig!','🏆 Új rekord!','✨ Ritka lények','Minden Szóló játékban elbújik egy. Találd meg és érintsd meg gyöngyért','{n}× találkoztatok','Még nem találkoztatok'],
'id':['{n} lagi ke rekormu!','🏆 Rekor baru!','✨ Makhluk langka','Di setiap main Solo ada satu yang bersembunyi. Temukan dan sentuh untuk dapat mutiara','Ditemui {n}×','Belum ditemui'],
'it':['Ancora {n} al tuo record!','🏆 Nuovo record!','✨ Creature rare','In ogni partita Solo se ne nasconde una. Trovala e toccala per avere perle','Vista {n}×','Non ancora vista'],
'ms':['{n} lagi ke rekod anda!','🏆 Rekod baharu!','✨ Makhluk jarang','Setiap main Solo ada satu yang bersembunyi. Cari dan sentuh untuk dapat mutiara','Ditemui {n}×','Belum ditemui'],
'nl':['Nog {n} tot je record!','🏆 Nieuw record!','✨ Zeldzame wezens','In elk Solo-potje verstopt er zich één. Vind en raak het aan voor parels','{n}× gezien','Nog niet gezien'],
'no':['{n} igjen til rekorden!','🏆 Ny rekord!','✨ Sjeldne skapninger','I hvert Solo-spill gjemmer én seg. Finn den og rør den for perler','Møtt {n}×','Ikke møtt ennå'],
'pl':['Jeszcze {n} do rekordu!','🏆 Nowy rekord!','✨ Rzadkie stworzenia','W każdej grze Solo jedno się ukrywa. Znajdź je i dotknij, by dostać perły','Spotkane {n}×','Jeszcze nie spotkane'],
'pt':['Faltam {n} para o recorde!','🏆 Novo recorde!','✨ Criaturas raras','Em cada partida Solo uma se esconde. Encontre e toque nela para ganhar pérolas','Vista {n}×','Ainda não vista'],
'ro':['Mai ai {n} până la record!','🏆 Record nou!','✨ Creaturi rare','În fiecare joc Solo se ascunde una. Găsește-o și atinge-o pentru perle','Întâlnită de {n}×','Încă neîntâlnită'],
'ru':['До рекорда {n}!','🏆 Новый рекорд!','✨ Редкие существа','В каждой игре Соло где-то прячется одно. Найди и коснись — получишь жемчуг','Встречено {n}×','Ещё не встречено'],
'sk':['Do rekordu chýba {n}!','🏆 Nový rekord!','✨ Vzácne tvory','V každej hre Sólo sa jeden niekde skrýva. Nájdi ho a dotkni sa ho pre perly','Stretnuté {n}×','Zatiaľ nestretnuté'],
'sv':['{n} kvar till rekordet!','🏆 Nytt rekord!','✨ Sällsynta varelser','I varje Solo-spel gömmer sig en. Hitta och rör vid den för pärlor','Mött {n}×','Inte mött än'],
'th':['อีก {n} ถึงสถิติ!','🏆 ทำลายสถิติ!','✨ สัตว์หายาก','ทุกเกมเดี่ยวจะมีตัวหนึ่งซ่อนอยู่ หาให้เจอแล้วแตะเพื่อรับไข่มุก','เจอ {n} ครั้ง','ยังไม่เคยเจอ'],
'tr':['Rekoruna {n} kaldı!','🏆 Yeni rekor!','✨ Nadir canlılar','Her Solo oyunda biri saklanır. Bul ve dokun, inci kazan','{n} kez görüldü','Henüz görülmedi'],
'uk':['До рекорду {n}!','🏆 Новий рекорд!','✨ Рідкісні істоти','У кожній грі Соло десь ховається одна. Знайди й торкнися — отримаєш перли','Зустрінуто {n}×','Ще не зустрінуто'],
'zhs':['离最高纪录还差 {n}！','🏆 打破最高纪录！','✨ 稀有生物','单人模式每局都有一只藏在某处。找到并碰到它就能得到珍珠','遇见 {n} 次','还没遇见'],
'zht':['離最高紀錄還差 {n}！','🏆 打破最高紀錄！','✨ 稀有生物','單人模式每局都有一隻藏在某處。找到並碰到牠就能得到珍珠','遇見 {n} 次','還沒遇見'],
}
assert len(T)==32,len(T)
for L,v in T.items():
    assert len(v)==len(K),L
    assert '{n}' in v[0] and '{n}' in v[4],L
n=0
for f in glob.glob(os.path.join(os.path.dirname(__file__),'tr_1138','tr_*.json')):
    L=os.path.basename(f)[3:-5];d=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,T[L]):d[k]=v
    json.dump(d,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1);n+=1
print('sea2_1142 tr',n)
