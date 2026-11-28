# 1.1.35 블록 마을 · 돌리기(vox.js) 새 문구 → i18n/en·ja·es·vi.json + lang/city_<언어>.js 끝(다시 돌려도 한 번만)
# 저장소 맨 위에서 python3 work/lang_src/town_1135f.py
import json,os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* town_1135f */'
K=['⟲ ⟳ 단추나 두 손가락 비틀기로 마을을 돌려 볼 수 있어요','왼쪽으로 돌리기','오른쪽으로 돌리기']
X={
'en':["Rotate your town with ⟲ ⟳ or by twisting with two fingers","Rotate left","Rotate right"],
'ja':["⟲ ⟳ ボタンか2本指でひねると町を回せます","左に回す","右に回す"],
'es':["Gira tu pueblo con ⟲ ⟳ o girando con dos dedos","Girar a la izquierda","Girar a la derecha"],
'vi':["Xoay làng bằng ⟲ ⟳ hoặc vặn bằng hai ngón tay","Xoay trái","Xoay phải"],
'ar':["دوّر قريتك بزر ⟲ ⟳ أو بلفّ إصبعين","تدوير لليسار","تدوير لليمين"],
'ca':["Gira el teu poble amb ⟲ ⟳ o girant amb dos dits","Gira a l'esquerra","Gira a la dreta"],
'cs':["Městečko otočíš tlačítky ⟲ ⟳ nebo otočením dvěma prsty","Otočit doleva","Otočit doprava"],
'da':["Drej din by med ⟲ ⟳ eller ved at dreje med to fingre","Drej til venstre","Drej til højre"],
'de':["Dreh dein Dorf mit ⟲ ⟳ oder mit zwei Fingern","Nach links drehen","Nach rechts drehen"],
'el':["Γύρισε το χωριό σου με ⟲ ⟳ ή στρίβοντας με δύο δάχτυλα","Περιστροφή αριστερά","Περιστροφή δεξιά"],
'fi':["Käännä kylää ⟲ ⟳ -napeilla tai kiertämällä kahdella sormella","Käännä vasemmalle","Käännä oikealle"],
'fr':["Faites tourner le village avec ⟲ ⟳ ou en tournant deux doigts","Tourner à gauche","Tourner à droite"],
'he':["סובבו את הכפר עם ⟲ ⟳ או בסיבוב בשתי אצבעות","סיבוב שמאלה","סיבוב ימינה"],
'hi':["⟲ ⟳ बटन या दो उंगलियों से घुमाकर गाँव घुमाएँ","बाएँ घुमाएँ","दाएँ घुमाएँ"],
'hr':["Okreni selo tipkama ⟲ ⟳ ili zakretanjem s dva prsta","Okreni ulijevo","Okreni udesno"],
'hu':["Forgasd a falut a ⟲ ⟳ gombokkal vagy két ujjal csavarva","Forgatás balra","Forgatás jobbra"],
'id':["Putar desamu dengan ⟲ ⟳ atau memutar dua jari","Putar ke kiri","Putar ke kanan"],
'it':["Ruota il villaggio con ⟲ ⟳ o girando due dita","Ruota a sinistra","Ruota a destra"],
'ms':["Putar kampung dengan ⟲ ⟳ atau pusing dua jari","Putar ke kiri","Putar ke kanan"],
'nl':["Draai je dorp met ⟲ ⟳ of door met twee vingers te draaien","Naar links draaien","Naar rechts draaien"],
'no':["Snu byen med ⟲ ⟳ eller ved å vri med to fingre","Snu til venstre","Snu til høyre"],
'pl':["Obracaj wioskę przyciskami ⟲ ⟳ lub dwoma palcami","Obróć w lewo","Obróć w prawo"],
'pt':["Gire sua vila com ⟲ ⟳ ou girando dois dedos","Girar para a esquerda","Girar para a direita"],
'ro':["Rotește satul cu ⟲ ⟳ sau răsucind cu două degete","Rotește la stânga","Rotește la dreapta"],
'ru':["Поворачивай городок кнопками ⟲ ⟳ или двумя пальцами","Повернуть влево","Повернуть вправо"],
'sk':["Mestečko otočíš tlačidlami ⟲ ⟳ alebo otočením dvoma prstami","Otočiť doľava","Otočiť doprava"],
'sv':["Vrid din by med ⟲ ⟳ eller genom att vrida med två fingrar","Vrid åt vänster","Vrid åt höger"],
'th':["หมุนหมู่บ้านด้วยปุ่ม ⟲ ⟳ หรือบิดด้วยสองนิ้ว","หมุนซ้าย","หมุนขวา"],
'tr':["Köyünü ⟲ ⟳ ile ya da iki parmakla çevirerek döndür","Sola döndür","Sağa döndür"],
'uk':["Обертай село кнопками ⟲ ⟳ або двома пальцями","Повернути ліворуч","Повернути праворуч"],
'zhs':["用 ⟲ ⟳ 或两指旋转来转动小镇","向左转","向右转"],
'zht':["用 ⟲ ⟳ 或兩指旋轉來轉動小鎮","向左轉","向右轉"]}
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
print('town_1135f',len(X))
