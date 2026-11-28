# 1.1.35 새 장식 '산호 물고기상'(voxart.js d_fishst) → i18n/en·ja·es·vi.json + lang/city_<언어>.js 끝(다시 돌려도 한 번만)
# 저장소 맨 위에서 python3 work/lang_src/town_1135g.py
import json,os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* town_1135g */'
K=['산호 물고기상']
X={'en':["Coral Fish Statue"],'ja':["サンゴの魚の像"],'es':["Estatua de pez de coral"],'vi':["Tượng cá san hô"],'ar':["تمثال سمكة مرجانية"],'ca':["Estàtua de peix de corall"],'cs':["Socha korálové ryby"],'da':["Koralfiskestatue"],'de':["Korallenfisch-Statue"],'el':["Άγαλμα κοραλλένιου ψαριού"],'fi':["Korallikalapatsas"],'fr':["Statue de poisson corail"],'he':["פסל דג אלמוגים"],'hi':["मूंगा मछली की मूर्ति"],'hr':["Kip koraljne ribe"],'hu':["Korallhal-szobor"],'id':["Patung ikan karang"],'it':["Statua del pesce corallo"],'ms':["Patung ikan karang"],'nl':["Koraalvisbeeld"],'no':["Korallfiskstatue"],'pl':["Posąg koralowej ryby"],'pt':["Estátua de peixe de coral"],'ro':["Statuie de pește de corali"],'ru':["Статуя коралловой рыбки"],'sk':["Socha koralovej ryby"],'sv':["Korallfiskstaty"],'th':["รูปปั้นปลาปะการัง"],'tr':["Mercan balığı heykeli"],'uk':["Статуя коралової рибки"],'zhs':["珊瑚鱼雕像"],'zht':["珊瑚魚雕像"]}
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
print('town_1135g',len(X))
