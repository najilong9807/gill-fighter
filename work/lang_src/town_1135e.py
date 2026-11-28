# 1.1.35 옮기기 꾹 누르기 · 여러 개 모드(move.js) 새 문구 2개 → i18n/en·ja·es·vi.json + lang/city_<언어>.js 끝(다시 돌려도 한 번만)
# 저장소 맨 위에서 python3 work/lang_src/town_1135e.py
import json,os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* town_1135e */'
K=['옮길 건물을 눌러요 · 하나만 옮길 땐 건물을 꾹 눌러도 돼요','끝내기']
X={
'en':["Tap a building to move · to move just one, you can also press and hold it","Done"],
'ja':["移す建物をタップ・1つだけなら建物を長押ししてもOK","おわる"],
'es':["Toca un edificio para moverlo · para mover solo uno, también puedes mantenerlo pulsado","Listo"],
'vi':["Chạm công trình cần chuyển · chỉ chuyển một cái thì nhấn giữ công trình cũng được","Xong"],
'ar':["المس مبنى لنقله · لنقل مبنى واحد فقط يمكنك أيضًا الضغط عليه مطولًا","تم"],
'ca':["Toca un edifici per moure'l · per moure'n només un, també el pots mantenir premut","Fet"],
'cs':["Klepni na budovu, kterou chceš přesunout · jen jednu můžeš přesunout i podržením","Hotovo"],
'da':["Tryk på en bygning for at flytte den · én ad gangen kan også flyttes ved at holde fingeren på den","Færdig"],
'de':["Tippe ein Gebäude zum Versetzen an · ein einzelnes kannst du auch gedrückt halten","Fertig"],
'el':["Πάτησε ένα κτίριο για μετακίνηση · για ένα μόνο, μπορείς και να το κρατήσεις πατημένο","Τέλος"],
'fi':["Napauta siirrettävää rakennusta · yhden voi siirtää myös painamalla pitkään","Valmis"],
'fr':["Touchez un bâtiment à déplacer · pour un seul, vous pouvez aussi appuyer longuement dessus","Terminé"],
'he':["הקישו על מבנה כדי להזיז · כדי להזיז רק אחד אפשר גם ללחוץ עליו לחיצה ארוכה","סיום"],
'hi':["हटाने के लिए इमारत छुएँ · सिर्फ़ एक हटाना हो तो इमारत को देर तक दबाएँ","हो गया"],
'hr':["Dodirni zgradu za premještanje · samo jednu možeš premjestiti i dugim pritiskom","Gotovo"],
'hu':["Koppints az áthelyezendő épületre · egyet hosszan nyomva is áthelyezhetsz","Kész"],
'id':["Ketuk bangunan yang mau dipindah · untuk satu saja, bisa juga tekan lama bangunannya","Selesai"],
'it':["Tocca un edificio da spostare · per spostarne solo uno puoi anche tenerlo premuto","Fatto"],
'ms':["Ketik bangunan untuk dialih · untuk satu sahaja, boleh juga tekan lama bangunan itu","Selesai"],
'nl':["Tik op een gebouw om het te verplaatsen · voor één gebouw kun je het ook ingedrukt houden","Klaar"],
'no':["Trykk på en bygning for å flytte den · én kan også flyttes ved å holde inne","Ferdig"],
'pl':["Dotknij budynku, by go przenieść · jeden możesz też przenieść, przytrzymując go","Gotowe"],
'pt':["Toque num prédio para mover · para mover só um, você também pode segurá-lo","Pronto"],
'ro':["Atinge o clădire ca s-o muți · pentru una singură, o poți și ține apăsat","Gata"],
'ru':["Нажми на здание, чтобы переместить · одно можно переместить и долгим нажатием","Готово"],
'sk':["Ťukni na budovu, ktorú chceš presunúť · jednu môžeš presunúť aj podržaním","Hotovo"],
'sv':["Tryck på en byggnad för att flytta den · en enda kan du också flytta genom att hålla in","Klar"],
'th':["แตะอาคารที่จะย้าย · ถ้าย้ายแค่หลังเดียว กดค้างที่อาคารก็ได้","เสร็จ"],
'tr':["Taşımak için bir binaya dokun · tek bir binayı basılı tutarak da taşıyabilirsin","Bitti"],
'uk':["Торкнись будівлі, щоб перемістити · одну можна перемістити й довгим натисканням","Готово"],
'zhs':["点要移动的建筑 · 只移一个时也可以长按建筑","完成"],
'zht':["點要移動的建築 · 只移一個時也可以長按建築","完成"]}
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
print('town_1135e',len(X))
