# 안드로이드 빌드 준비: www/index.html 본문 스크립트 끝에 android_port/gf_android.js 를 넣는다(iOS 빌드와 무관).
# 사용: python3 ci/android_prep.py            (app.zip 풀고 apply_patch.py 돌린 뒤)
import sys,re,os
p='www/index.html'
s=open(p,encoding='utf-8').read()
js=open('android_port/gf_android.js',encoding='utf-8').read()
if 'GF_ANDROID_BACK' in s: sys.exit('already injected')
# 게임 본문은 하나의 큰 (function(){ ... })(); 안에 있어서 state · page · pauseRun 같은 이름이 밖에서 안 보인다.
# 그래서 본문 스크립트의 맨 끝 '})();' 바로 앞(같은 범위 안)에 넣는다.
end='})();\n</script>'
i=s.rfind(end)
if i<0: sys.exit('main script end not found')
# 보상형 광고 단위 ID: 저장소 변수 ADMOB_ANDROID_REWARD_ID(워크플로가 환경 변수 ADMOB_REWARD_ID 로 넘김). 없으면 게임에 든 구글 시험용 ID 그대로.
rw=os.environ.get('ADMOB_REWARD_ID','').strip()
if rw:
    if not re.fullmatch(r'ca-app-pub-\d{16}/\d{6,}',rw): sys.exit('ADMOB_REWARD_ID 모양이 맞지 않음 (ca-app-pub-숫자16자리/숫자)')
    if js.count("'__GF_ADMOB_REWARD__'")!=1: sys.exit('gf_android.js 에 광고 ID 자리표시가 정확히 한 곳이어야 함')
    js=js.replace("'__GF_ADMOB_REWARD__'","'%s'"%rw)
    if "RW='%s'"%rw not in js: sys.exit('광고 ID 가 들어가지 않음')
print('ADMOB_REWARD', 'test(sample)' if (not rw or '3940256099942544' in rw) else 'real')
s=s[:i]+'\n/* ===== android_port/gf_android.js (안드로이드 빌드 전용) ===== */\n'+js+'\n'+s[i:]
open(p,'w',encoding='utf-8').write(s)
m=re.search(r"APP_VER='([^']+)'",s)
ver=m.group(1) if m else '0.0.0'
a,b,c=(ver.split('.')+['0','0'])[:3]
print('APP_VER',ver)
open('android_ver.env','w').write('APP_VER=%s\nVER_BASE=%d\n'%(ver,int(a)*1000000+int(b)*10000+int(c)*100))
