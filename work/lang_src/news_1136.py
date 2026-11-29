# 1.1.36 버전 · 소식 3줄: 게임 안 소식 NEWS['1.1.36'](work/index.html + patch_add 새 항목) · APP_VER · MARKETING_VERSION · 스토어 새 소식 store/whatsnew_1136.json(39 로캘, 이모지 없이 — 애플이 거절함)
# 저장소 맨 위에서 python3 work/lang_src/news_1136.py (다시 돌려도 한 번만)
import json
K=["마을: 처음 들어올 때 이야기를 3쪽으로 줄였어요 · 메뉴 「이야기」에서 전부 다시 볼 수 있어요",
   "마을: 오른쪽 단추 줄을 맨 아래 화살표로 접을 수 있어요 · 알림이 있는 단추는 그대로 보여요",
   "마을: 느린 폰에서는 바닷속 물빛 효과를 저절로 줄여 더 부드럽게 움직여요"]
X={
'en':["Town: the intro story is now 3 pages · see the full story any time from Menu → Story","Town: fold the right-side buttons with the arrow at the bottom · buttons with alerts stay visible","Town: on slower phones the underwater light effect turns down automatically for smoother play"],
'ja':["町：はじめのお話を3ページに短くしました · メニューの「ストーリー」でいつでも全部見られます","町：右側のボタン列を一番下の矢印でたためます · お知らせのあるボタンはそのまま表示","町：動きが重いスマホでは海中の光の効果を自動で控えめにして、なめらかに動きます"],
'es':["Pueblo: la historia inicial ahora tiene 3 páginas · mírala completa cuando quieras en Menú → Historia","Pueblo: pliega los botones de la derecha con la flecha de abajo · los botones con avisos siguen visibles","Pueblo: en móviles más lentos el efecto de luz submarina se reduce solo para que todo vaya más fluido"],
'vi':["Làng: câu chuyện mở đầu giờ chỉ 3 trang · xem lại toàn bộ trong Menu → Câu chuyện","Làng: thu gọn cột nút bên phải bằng mũi tên ở dưới cùng · nút có thông báo vẫn hiện","Làng: trên máy chậm, hiệu ứng ánh sáng dưới nước tự giảm để chạy mượt hơn"],
'ar':["القرية: أصبحت قصة البداية 3 صفحات · شاهد القصة كاملة من القائمة ← القصة","القرية: اطوِ أزرار الجانب الأيمن بالسهم في الأسفل · تبقى الأزرار التي عليها تنبيه ظاهرة","القرية: في الهواتف الأبطأ يُخفَّف تأثير الضوء تحت الماء تلقائيًا لحركة أكثر سلاسة"],
'ca':["Poble: la història inicial ara té 3 pàgines · mira-la sencera quan vulguis a Menú → Història","Poble: plega els botons de la dreta amb la fletxa de baix · els botons amb avisos es continuen veient","Poble: en mòbils més lents l'efecte de llum submarina es redueix sol perquè tot vagi més fluid"],
'cs':["Městečko: úvodní příběh má teď 3 strany · celý ho najdeš v Menu → Příběh","Městečko: pravý sloupec tlačítek sbalíš šipkou dole · tlačítka s upozorněním zůstanou vidět","Městečko: na pomalejších telefonech se efekt podvodního světla sám ztlumí pro plynulejší běh"],
'da':["By: introhistorien er nu 3 sider · se hele historien når som helst under Menu → Historie","By: fold knapperne i højre side sammen med pilen nederst · knapper med besked bliver stående","By: på langsommere telefoner skrues der automatisk ned for undervandslyset, så alt kører glattere"],
'de':["Dorf: die Einführungsgeschichte hat jetzt 3 Seiten · die ganze Geschichte jederzeit unter Menü → Geschichte","Dorf: die Knopfleiste rechts lässt sich mit dem Pfeil unten einklappen · Knöpfe mit Hinweis bleiben sichtbar","Dorf: auf langsameren Handys wird der Unterwasser-Lichteffekt automatisch reduziert – für flüssigeres Spielen"],
'el':["Χωριό: η εισαγωγική ιστορία έχει τώρα 3 σελίδες · δείτε όλη την ιστορία από Μενού → Ιστορία","Χωριό: διπλώστε τα κουμπιά δεξιά με το βέλος κάτω · τα κουμπιά με ειδοποίηση μένουν ορατά","Χωριό: σε πιο αργά κινητά το εφέ υποβρύχιου φωτός μειώνεται αυτόματα για πιο ομαλή κίνηση"],
'fi':["Kylä: aloitustarina on nyt 3 sivua · koko tarina löytyy aina kohdasta Valikko → Tarina","Kylä: oikean reunan painikkeet saa taitettua alimmasta nuolesta · ilmoituksen sisältävät painikkeet jäävät näkyviin","Kylä: hitaammissa puhelimissa vedenalaista valotehostetta kevennetään automaattisesti sujuvamman pelin vuoksi"],
'fr':["Village : l'histoire d'intro tient maintenant en 3 pages · revoyez-la en entier dans Menu → Histoire","Village : repliez les boutons de droite avec la flèche du bas · les boutons avec une alerte restent visibles","Village : sur les téléphones plus lents, l'effet de lumière sous-marine baisse tout seul pour plus de fluidité"],
'he':["כפר: סיפור הפתיחה מקוצר ל-3 עמודים · את הסיפור המלא אפשר לראות בתפריט ← סיפור","כפר: אפשר לקפל את טור הכפתורים בצד ימין עם החץ למטה · כפתורים עם התראה נשארים גלויים","כפר: בטלפונים איטיים אפקט האור התת-ימי מוחלש אוטומטית לתנועה חלקה יותר"],
'hi':["गाँव: शुरुआती कहानी अब 3 पन्नों की है · पूरी कहानी कभी भी मेन्यू → कहानी में देखें","गाँव: दाईं ओर के बटन नीचे वाले तीर से समेटें · सूचना वाले बटन दिखते रहते हैं","गाँव: धीमे फ़ोन पर पानी के नीचे की रोशनी का असर अपने-आप कम होता है ताकि खेल सहज चले"],
'hr':["Selo: uvodna priča sada ima 3 stranice · cijelu priču pogledaj u Izbornik → Priča","Selo: desni stupac gumba sklopi strelicom na dnu · gumbi s obavijesti ostaju vidljivi","Selo: na sporijim mobitelima efekt podvodnog svjetla sam se smanji za glađi rad"],
'hu':["Falu: a bevezető történet most 3 oldal · a teljes történet bármikor a Menü → Történet alatt","Falu: a jobb oldali gombsor az alsó nyíllal összecsukható · az értesítéses gombok látszanak","Falu: lassabb telefonon a víz alatti fényhatás magától visszavesz, hogy simábban fusson"],
'id':["Desa: cerita pembuka kini 3 halaman · lihat cerita lengkap kapan saja di Menu → Cerita","Desa: lipat deretan tombol kanan dengan panah di bawah · tombol yang ada pemberitahuannya tetap terlihat","Desa: di ponsel yang lebih lambat, efek cahaya bawah laut otomatis dikurangi agar lebih mulus"],
'it':["Villaggio: la storia iniziale ora è di 3 pagine · rivedila tutta quando vuoi da Menu → Storia","Villaggio: chiudi i pulsanti a destra con la freccia in basso · i pulsanti con un avviso restano visibili","Villaggio: sui telefoni più lenti l'effetto di luce sottomarina si riduce da solo per una maggiore fluidità"],
'ms':["Kampung: cerita permulaan kini 3 halaman · lihat cerita penuh bila-bila masa di Menu → Cerita","Kampung: lipat butang di sebelah kanan dengan anak panah di bawah · butang yang ada pemberitahuan kekal kelihatan","Kampung: pada telefon yang lebih perlahan, kesan cahaya bawah laut dikurangkan secara automatik supaya lebih lancar"],
'nl':["Dorp: het introverhaal is nu 3 pagina's · bekijk het hele verhaal altijd via Menu → Verhaal","Dorp: klap de knoppen rechts in met de pijl onderaan · knoppen met een melding blijven zichtbaar","Dorp: op tragere telefoons wordt het onderwaterlicht automatisch getemperd voor soepeler spelen"],
'no':["By: introhistorien er nå 3 sider · se hele historien når som helst under Meny → Historie","By: brett sammen knappene til høyre med pilen nederst · knapper med varsel blir stående","By: på tregere telefoner skrus undervannslyset automatisk ned så alt går jevnere"],
'pl':["Miasteczko: historia na start ma teraz 3 strony · całą obejrzysz w Menu → Historia","Miasteczko: prawy rząd przycisków zwiniesz strzałką na dole · przyciski z powiadomieniem zostają widoczne","Miasteczko: na wolniejszych telefonach efekt podwodnego światła sam się zmniejsza, by gra działała płynniej"],
'pt':["Vila: a história inicial agora tem 3 páginas · veja a história completa quando quiser em Menu → História","Vila: recolha os botões da direita com a seta de baixo · botões com aviso continuam visíveis","Vila: em celulares mais lentos o efeito de luz submarina diminui sozinho para rodar mais liso"],
'ro':["Sat: povestea de început are acum 3 pagini · o vezi întreagă oricând din Meniu → Poveste","Sat: strânge coloana de butoane din dreapta cu săgeata de jos · butoanele cu notificare rămân vizibile","Sat: pe telefoanele mai lente, efectul de lumină subacvatică scade singur pentru o mișcare mai fluidă"],
'ru':["Деревня: вступительная история теперь на 3 страницы · всю историю можно посмотреть в Меню → История","Деревня: правый ряд кнопок сворачивается стрелкой внизу · кнопки с уведомлением остаются на виду","Деревня: на более медленных телефонах эффект подводного света сам приглушается для плавной игры"],
'sk':["Mestečko: úvodný príbeh má teraz 3 strany · celý ho nájdeš v Menu → Príbeh","Mestečko: pravý stĺpec tlačidiel zbalíš šípkou dole · tlačidlá s upozornením zostanú viditeľné","Mestečko: na pomalších telefónoch sa efekt podvodného svetla sám stlmí pre plynulejší chod"],
'sv':["By: introberättelsen är nu 3 sidor · se hela berättelsen när du vill under Meny → Berättelse","By: fäll ihop knapparna till höger med pilen längst ner · knappar med avisering syns kvar","By: på långsammare telefoner dras undervattensljuset ner automatiskt så att allt flyter bättre"],
'th':["หมู่บ้าน: เรื่องเล่าตอนเริ่มเหลือ 3 หน้า · ดูทั้งหมดได้ทุกเมื่อที่ เมนู → เรื่องราว","หมู่บ้าน: พับแถวปุ่มด้านขวาได้ด้วยลูกศรด้านล่าง · ปุ่มที่มีการแจ้งเตือนยังแสดงอยู่","หมู่บ้าน: บนมือถือที่ช้ากว่า เอฟเฟกต์แสงใต้น้ำจะลดลงเองเพื่อให้ลื่นขึ้น"],
'tr':["Köy: giriş hikâyesi artık 3 sayfa · tüm hikâyeyi istediğin zaman Menü → Hikâye'den izle","Köy: sağdaki düğme sırasını alttaki okla katla · bildirimi olan düğmeler görünür kalır","Köy: daha yavaş telefonlarda su altı ışık efekti daha akıcı oynanış için kendiliğinden azalır"],
'uk':["Село: вступна історія тепер на 3 сторінки · усю історію можна переглянути в Меню → Історія","Село: правий ряд кнопок згортається стрілкою внизу · кнопки зі сповіщенням лишаються на виду","Село: на повільніших телефонах ефект підводного світла сам приглушується для плавнішої гри"],
'zhs':["小镇：开场故事缩短为3页 · 随时可在菜单 → 故事中看完整版","小镇：右侧按钮列可用最下方的箭头收起 · 有提醒的按钮仍会显示","小镇：在较慢的手机上会自动减弱海底光影效果，运行更流畅"],
'zht':["小鎮：開場故事縮短為3頁 · 隨時可在選單 → 故事中看完整版","小鎮：右側按鈕列可用最下方的箭頭收起 · 有提醒的按鈕仍會顯示","小鎮：在較慢的手機上會自動減弱海底光影效果，運行更流暢"],
}
assert all(len(v)==3 for v in X.values()) and len(X)==32
LOC={'ar-SA':'ar','de-DE':'de','en-AU':'en','en-CA':'en','en-GB':'en','en-US':'en','es-ES':'es','es-MX':'es','fr-CA':'fr','fr-FR':'fr','nl-NL':'nl','pt-BR':'pt','pt-PT':'pt','zh-Hans':'zhs','zh-Hant':'zht','ko':'ko'}
BOOT="if(window.claude&&window.claude.hot&&window.claude.hot.ready)window.claude.hot.ready(boot);else boot();"
p='work/index.html';s=open(p,encoding='utf-8').read();pa=json.load(open('patch_add.json',encoding='utf-8'))
if "NEWS['1.1.36']" in s:print('news already')
else:
    V={L:X[L] for L in sorted(X)}
    blk="/* ===== 1.1.36 게임 안 소식(스토어 새 소식 store/whatsnew_1136.json 과 같은 글) ===== */\ntry{(function(){var K="+json.dumps(K,ensure_ascii=False)+",V="+json.dumps(V,ensure_ascii=False)+";K.forEach(function(k,i){TRT[k]=V.en[i];TRJ[k]=V.ja[i];if(typeof SUBL!=='undefined'&&SUBL&&V[SUBL])TRX[k]=V[SUBL][i]});\n  NEWS['1.1.36']=K.map(function(k){return T(k)}).concat(NEWS['1.1.36']||[])})()}catch(e){}\n"
    assert s.count(BOOT)==1;s=s.replace(BOOT,blk+BOOT)
    assert s.count("var APP_VER='1.1.35',")==1;s=s.replace("var APP_VER='1.1.35',","var APP_VER='1.1.36',")
    open(p,'w',encoding='utf-8').write(s)
    pa.append({"a":BOOT,"b":blk+BOOT})
    pa.append({"a":"var APP_VER='1.1.35',","b":"var APP_VER='1.1.36',"})
    for r in pa[234:236]:
        assert r['f'].endswith('project.pbxproj') and 'MARKETING_VERSION = 1.1.35;' in r['b']
        pa.append({"f":r['f'],"a":r['b'],"b":r['b'].replace('MARKETING_VERSION = 1.1.35;','MARKETING_VERSION = 1.1.36;')})
    open('patch_add.json','w',encoding='utf-8').write(json.dumps(pa,ensure_ascii=False));print('news + version ok',len(pa))
o={}
for loc in json.load(open('store/whatsnew_1135.json',encoding='utf-8')):
    L=LOC.get(loc,loc);lines=K if L=='ko' else X[L]
    o[loc]=''.join('- '+x+'\n' for x in lines).rstrip('\n');assert len(o[loc])<4000
json.dump(o,open('store/whatsnew_1136.json','w',encoding='utf-8'),ensure_ascii=False,indent=1);print('store ok',len(o))
