# 1.1.35 소식 맨 앞 한 줄(블록 마을 · 돌리기 · 건물 아이콘): 게임 안 소식(work/index.html + patch_add 같은 항목) 맨 앞 + 스토어 새 소식 39 로캘 맨 앞
# 저장소 맨 위에서 python3 work/lang_src/news_1135d.py (다시 돌려도 한 번만)
import json
K=["마을: 건물이 모두 블록으로 새로 지어졌어요 · ⟲ ⟳ 단추나 두 손가락으로 마을을 빙 돌려 봐요 · 건물 위 아이콘으로 소방서 · 병원이 한눈에"]
X={
'en':["Town: every building is rebuilt in blocks · spin your town with ⟲ ⟳ or two fingers · icons above buildings show the fire station, clinic and more at a glance"],
'ja':["町：建物がすべてブロックで生まれ変わりました・⟲ ⟳ や2本指で町をぐるっと回せます・建物の上のアイコンで消防署や病院がひと目でわかります"],
'es':["Pueblo: todos los edificios ahora son de bloques · gira tu pueblo con ⟲ ⟳ o con dos dedos · los iconos sobre los edificios muestran bomberos, clínica y más"],
'vi':["Làng: mọi công trình được xây lại bằng khối · xoay làng bằng ⟲ ⟳ hoặc hai ngón tay · biểu tượng trên công trình cho thấy trạm cứu hỏa, phòng khám…"],
'ar':["القرية: كل المباني أُعيد بناؤها بالمكعبات · دوّر قريتك بـ ⟲ ⟳ أو بإصبعين · أيقونات فوق المباني تُظهر الإطفاء والعيادة وغيرها"],
'ca':["Poble: tots els edificis ara són de blocs · gira el poble amb ⟲ ⟳ o amb dos dits · les icones sobre els edificis mostren bombers, clínica i més"],
'cs':["Městečko: všechny budovy jsou nově z kostek · otáčej městečkem ⟲ ⟳ nebo dvěma prsty · ikony nad budovami ukážou hasiče, ordinaci a další"],
'da':["By: alle bygninger er bygget om i klodser · drej byen med ⟲ ⟳ eller to fingre · ikoner over bygningerne viser brandstation, klinik og mere"],
'de':["Dorf: alle Gebäude jetzt aus Blöcken · dreh dein Dorf mit ⟲ ⟳ oder zwei Fingern · Symbole über den Gebäuden zeigen Feuerwache, Klinik und mehr"],
'el':["Χωριό: όλα τα κτίρια ξαναχτίστηκαν με κύβους · γύρισε το χωριό με ⟲ ⟳ ή δύο δάχτυλα · εικονίδια πάνω από τα κτίρια δείχνουν πυροσβεστική, ιατρείο κ.ά."],
'fi':["Kylä: kaikki rakennukset on tehty uudelleen palikoista · käännä kylää ⟲ ⟳ tai kahdella sormella · kuvakkeet rakennusten yllä näyttävät paloaseman, klinikan ym."],
'fr':["Village : tous les bâtiments sont désormais en blocs · faites tourner le village avec ⟲ ⟳ ou deux doigts · des icônes montrent caserne, clinique, etc."],
'he':["כפר: כל המבנים נבנו מחדש מקוביות · סובבו את הכפר עם ⟲ ⟳ או שתי אצבעות · סמלים מעל המבנים מראים כבאות, מרפאה ועוד"],
'hi':["गाँव: सारी इमारतें अब ब्लॉक से बनी हैं · ⟲ ⟳ या दो उंगलियों से गाँव घुमाएँ · इमारतों के ऊपर आइकन से दमकल, क्लिनिक आदि तुरंत दिखें"],
'hr':["Selo: sve zgrade su sad od kockica · okreni selo s ⟲ ⟳ ili dva prsta · ikone iznad zgrada pokazuju vatrogasce, ambulantu i drugo"],
'hu':["Falu: minden épület kockákból épült újjá · forgasd a falut a ⟲ ⟳ gombbal vagy két ujjal · az ikonok mutatják a tűzoltóságot, rendelőt és többit"],
'id':["Desa: semua bangunan kini dari balok · putar desamu dengan ⟲ ⟳ atau dua jari · ikon di atas bangunan menunjukkan pemadam, klinik, dan lainnya"],
'it':["Villaggio: tutti gli edifici ora sono a blocchi · ruota il villaggio con ⟲ ⟳ o due dita · le icone mostrano pompieri, ambulatorio e altro"],
'ms':["Kampung: semua bangunan kini dibina dengan blok · putar kampung dengan ⟲ ⟳ atau dua jari · ikon di atas bangunan menunjukkan bomba, klinik dan lain-lain"],
'nl':["Dorp: alle gebouwen zijn nu van blokjes · draai je dorp met ⟲ ⟳ of twee vingers · iconen boven gebouwen tonen brandweer, kliniek en meer"],
'no':["By: alle bygninger er bygd om i klosser · snu byen med ⟲ ⟳ eller to fingre · ikoner over byggene viser brannstasjon, klinikk og mer"],
'pl':["Wioska: wszystkie budynki są teraz z klocków · obracaj wioskę ⟲ ⟳ lub dwoma palcami · ikony nad budynkami pokazują straż, przychodnię i inne"],
'pt':["Vila: todos os prédios agora são de blocos · gire a vila com ⟲ ⟳ ou dois dedos · ícones sobre os prédios mostram bombeiros, clínica e mais"],
'ro':["Sat: toate clădirile sunt acum din cuburi · rotește satul cu ⟲ ⟳ sau cu două degete · iconițele arată pompierii, clinica și altele"],
'ru':["Городок: все здания теперь из кубиков · вращай городок кнопками ⟲ ⟳ или двумя пальцами · значки над зданиями показывают пожарную часть, больницу и др."],
'sk':["Mestečko: všetky budovy sú nové z kociek · otáčaj mestečkom ⟲ ⟳ alebo dvoma prstami · ikony nad budovami ukážu hasičov, ambulanciu a ďalšie"],
'sv':["By: alla byggnader är nu av klossar · vrid byn med ⟲ ⟳ eller två fingrar · ikoner över byggnaderna visar brandstation, klinik med mera"],
'th':["หมู่บ้าน: อาคารทั้งหมดสร้างใหม่ด้วยบล็อก · หมุนหมู่บ้านด้วย ⟲ ⟳ หรือสองนิ้ว · ไอคอนบนอาคารบอกสถานีดับเพลิง คลินิก และอื่นๆ"],
'tr':["Köy: tüm binalar artık bloklardan · köyünü ⟲ ⟳ ya da iki parmakla döndür · binaların üstündeki simgeler itfaiye, klinik ve diğerlerini gösterir"],
'uk':["Село: усі будівлі тепер із кубиків · обертай село кнопками ⟲ ⟳ або двома пальцями · значки над будівлями показують пожежну, клініку тощо"],
'zhs':["小镇：所有建筑都换成了方块 · 用 ⟲ ⟳ 或两指转动小镇 · 建筑上方的图标让消防站、诊所一目了然"],
'zht':["小鎮：所有建築都換成了方塊 · 用 ⟲ ⟳ 或兩指轉動小鎮 · 建築上方的圖示讓消防站、診所一目了然"]}
# 스토어 로캘 → 게임 언어
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht','ko':'ko'}
# 게임 안 소식
p='work/index.html';s=open(p,encoding='utf-8').read();pa=json.load(open('patch_add.json',encoding='utf-8'))
A='try{(function(){var K=["마을: 건물 · 집 · 장식을 🚚'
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
