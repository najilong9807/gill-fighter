# 안드로이드 빌드 준비: www/index.html 본문 스크립트 끝에 android_port/gf_android.js 를 넣는다(iOS 빌드와 무관).
# 사용: python3 ci/android_prep.py            (app.zip 풀고 apply_patch.py 돌린 뒤)
import sys,re
p='www/index.html'
s=open(p,encoding='utf-8').read()
js=open('android_port/gf_android.js',encoding='utf-8').read()
if 'GF_ANDROID_BACK' in s: sys.exit('already injected')
# 게임 본문은 하나의 큰 (function(){ ... })(); 안에 있어서 state · page · pauseRun 같은 이름이 밖에서 안 보인다.
# 그래서 본문 스크립트의 맨 끝 '})();' 바로 앞(같은 범위 안)에 넣는다.
end='})();\n</script>'
i=s.rfind(end)
if i<0: sys.exit('main script end not found')
s=s[:i]+'\n/* ===== android_port/gf_android.js (안드로이드 빌드 전용) ===== */\n'+js+'\n'+s[i:]
open(p,'w',encoding='utf-8').write(s)
m=re.search(r"APP_VER='([^']+)'",s)
ver=m.group(1) if m else '0.0.0'
a,b,c=(ver.split('.')+['0','0'])[:3]
print('APP_VER',ver)
open('android_ver.env','w').write('APP_VER=%s\nVER_BASE=%d\n'%(ver,int(a)*1000000+int(b)*10000+int(c)*100))
