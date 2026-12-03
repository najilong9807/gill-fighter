# 1.1.40 화면 읽기 이름표 '단추 접기' → i18n/en·ja·es·vi.json + lang/city_<언어>.js 끝(다시 돌려도 한 번만)
# 저장소 맨 위에서 python3 work/lang_src/town_1140.py
import json,os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/';MK='/* town_1140 */'
K=['단추 접기']
X={'en':["Collapse buttons"],'ja':["ボタンをたたむ"],'es':["Plegar botones"],'vi':["Thu gọn nút"],'ar':["طي الأزرار"],'ca':["Plegar botons"],'cs':["Sbalit tlačítka"],'da':["Fold knapper sammen"],'de':["Tasten einklappen"],'el':["Σύμπτυξη κουμπιών"],'fi':["Pienennä painikkeet"],'fr':["Replier les boutons"],'he':["כיווץ כפתורים"],'hi':["बटन समेटें"],'hr':["Sklopi gumbe"],'hu':["Gombok összecsukása"],'id':["Ciutkan tombol"],'it':["Comprimi pulsanti"],'ms':["Lipat butang"],'nl':["Knoppen inklappen"],'no':["Skjul knapper"],'pl':["Zwiń przyciski"],'pt':["Recolher botões"],'ro':["Restrânge butoanele"],'ru':["Свернуть кнопки"],'sk':["Zbaliť tlačidlá"],'sv':["Fäll ihop knappar"],'th':["ย่อปุ่ม"],'tr':["Düğmeleri daralt"],'uk':["Згорнути кнопки"],'zhs':["收起按钮"],'zht':["收起按鈕"]}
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
print('town_1140',len(X))
