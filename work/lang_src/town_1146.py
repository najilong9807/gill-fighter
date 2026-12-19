# 1.1.46 마을 '👀 구경 손님'(city_src/guest.js) 문구 — 저장소 맨 위에서 python3 work/lang_src/town_1146.py (다시 돌려도 한 번만) → python3 work/city_src/to_patch.py
#  en · ja · es · vi: city_src/i18n/<언어>.json + work/city.html 안 I18N 묶음(지금 city.html 에 build.py 밖에서 고친 줄이 있어 다시 묶지 않고 직접 넣음)
#  나머지 28개 언어: lang/city_<언어>.js 끝
import json,os,re
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/'
MK='/* town_1146 */'
K=['구경 손님','손님이 장식을 구경하러 왔어요','손님이 팁을 두고 갔어요','오늘은 팁을 다 받았어요','구경한 손님']
X={
'en':['Visitor','A visitor came to see your decorations','The visitor left you a tip','No more tips today','Visitors so far'],
'ja':['見物のお客さん','お客さんが飾りを見に来ました','お客さんがチップを置いていきました','今日のチップはもうおしまい','見に来たお客さん'],
'es':['Visitante','Un visitante vino a ver tus adornos','El visitante te dejó una propina','Hoy ya no hay más propinas','Visitantes hasta ahora'],
'vi':['Khách tham quan','Có khách đến ngắm đồ trang trí của bạn','Khách đã để lại tiền boa','Hôm nay đã nhận hết tiền boa','Số khách đã ghé xem'],
'ar':['زائر','جاء زائر ليشاهد زيناتك','ترك لك الزائر إكرامية','لا مزيد من الإكراميات اليوم','عدد الزوار حتى الآن'],
'ca':['Visitant','Un visitant ha vingut a veure les teves decoracions','El visitant t\'ha deixat una propina','Avui ja no hi ha més propines','Visitants fins ara'],
'cs':['Návštěvník','Přišel návštěvník obdivovat tvé dekorace','Návštěvník ti nechal spropitné','Dnes už žádné spropitné','Návštěvníků zatím'],
'da':['Besøgende','En besøgende kom for at se din pynt','Den besøgende gav dig drikkepenge','Ikke flere drikkepenge i dag','Besøgende indtil nu'],
'de':['Besucher','Ein Besucher bestaunt deine Deko','Der Besucher hat dir Trinkgeld dagelassen','Heute kein Trinkgeld mehr','Besucher bisher'],
'el':['Επισκέπτης','Ένας επισκέπτης ήρθε να δει τα στολίδια σου','Ο επισκέπτης σου άφησε φιλοδώρημα','Δεν υπάρχουν άλλα φιλοδωρήματα σήμερα','Επισκέπτες μέχρι τώρα'],
'fi':['Vierailija','Vierailija tuli katsomaan koristeitasi','Vierailija jätti sinulle tippiä','Ei enää tippejä tänään','Vierailijoita tähän mennessä'],
'fr':['Visiteur','Un visiteur est venu admirer tes décorations','Le visiteur t\'a laissé un pourboire','Plus de pourboires aujourd\'hui','Visiteurs jusqu\'ici'],
'he':['מבקר','מבקר בא לראות את הקישוטים שלך','המבקר השאיר לך טיפ','אין יותר טיפים היום','מבקרים עד עכשיו'],
'hi':['मेहमान','एक मेहमान आपकी सजावट देखने आया','मेहमान आपके लिए टिप छोड़ गया','आज की टिप पूरी हो गई','अब तक आए मेहमान'],
'hr':['Posjetitelj','Posjetitelj je došao vidjeti tvoje ukrase','Posjetitelj ti je ostavio napojnicu','Danas više nema napojnica','Posjetitelja do sada'],
'hu':['Látogató','Egy látogató megnézi a díszeidet','A látogató borravalót hagyott','Ma már nincs több borravaló','Látogatók eddig'],
'id':['Pengunjung','Seorang pengunjung datang melihat dekorasimu','Pengunjung meninggalkan tip untukmu','Tidak ada tip lagi hari ini','Pengunjung sejauh ini'],
'it':['Visitatore','Un visitatore è venuto ad ammirare le tue decorazioni','Il visitatore ti ha lasciato una mancia','Niente più mance per oggi','Visitatori finora'],
'ms':['Pelawat','Seorang pelawat datang melihat hiasan anda','Pelawat meninggalkan tip untuk anda','Tiada lagi tip hari ini','Pelawat setakat ini'],
'nl':['Bezoeker','Er komt een bezoeker naar je versiering kijken','De bezoeker liet een fooi achter','Vandaag geen fooien meer','Bezoekers tot nu toe'],
'no':['Besøkende','En besøkende kom for å se pynten din','Den besøkende ga deg tips','Ikke mer tips i dag','Besøkende så langt'],
'pl':['Gość','Gość przyszedł obejrzeć twoje dekoracje','Gość zostawił ci napiwek','Dziś już nie ma napiwków','Gości do tej pory'],
'pt':['Visitante','Um visitante veio ver suas decorações','O visitante deixou uma gorjeta','Sem mais gorjetas hoje','Visitantes até agora'],
'ro':['Vizitator','Un vizitator a venit să-ți vadă decorațiunile','Vizitatorul ți-a lăsat un bacșiș','Azi nu mai sunt bacșișuri','Vizitatori până acum'],
'ru':['Гость','Гость пришёл посмотреть на твои украшения','Гость оставил тебе чаевые','Сегодня чаевых больше не будет','Гостей пока'],
'sk':['Návštevník','Prišiel návštevník obdivovať tvoje dekorácie','Návštevník ti nechal prepitné','Dnes už žiadne prepitné','Návštevníkov zatiaľ'],
'sv':['Besökare','En besökare kom för att titta på din dekor','Besökaren lämnade dricks','Ingen mer dricks i dag','Besökare hittills'],
'th':['ผู้มาเยือน','มีผู้มาเยือนมาชมของตกแต่งของคุณ','ผู้มาเยือนทิ้งทิปไว้ให้คุณ','วันนี้รับทิปครบแล้ว','ผู้มาเยือนจนถึงตอนนี้'],
'tr':['Ziyaretçi','Bir ziyaretçi süslerini görmeye geldi','Ziyaretçi sana bahşiş bıraktı','Bugün başka bahşiş yok','Şimdiye kadarki ziyaretçi'],
'uk':['Гість','Гість прийшов подивитися на твої прикраси','Гість залишив тобі чайові','Сьогодні чайових більше не буде','Гостей поки'],
'zhs':['观光客','有观光客来欣赏你的装饰了','观光客留下了小费','今天的小费已经领完了','来看过的观光客'],
'zht':['觀光客','有觀光客來欣賞你的裝飾了','觀光客留下了小費','今天的小費已經領完了','來看過的觀光客'],
}
assert len(X)==32 and all(len(v)==len(K) for v in X.values())
B4=('en','ja','es','vi')
for L in B4:
    f=ROOT+'work/city_src/i18n/'+L+'.json';o=json.load(open(f,encoding='utf-8'))
    for k,v in zip(K,X[L]):o['d'][k]=v
    json.dump(o,open(f,'w',encoding='utf-8'),ensure_ascii=False)
# work/city.html 안 I18N 묶음
p=ROOT+'work/city.html';s=open(p,encoding='utf-8').read();A='var I18N=';i=s.index(A)+len(A);j=s.index(';\n',i)
o=json.loads(s[i:j].replace('<\\/','</'))
for L in B4:
    for k,v in zip(K,X[L]):o[L]['d'][k]=v
blob=json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
s=s[:i]+blob+s[j:];open(p,'w',encoding='utf-8').write(s);print('city.html I18N',len(blob))
for L,v in X.items():
    if L in B4:continue
    f=ROOT+'lang/city_'+L+'.js';s=open(f,encoding='utf-8').read()
    if MK in s:s=s[:s.index(MK)]
    add='try{'+''.join('I18N_X.d['+json.dumps(k,ensure_ascii=False)+']='+json.dumps(t,ensure_ascii=False)+';' for k,t in zip(K,v))+'}catch(e){}'
    open(f,'w',encoding='utf-8').write(s.rstrip('\n')+'\n'+MK+add+'\n')
print('town_1146',len(X))
