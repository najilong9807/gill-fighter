"""구글 플레이 트랙 상태 읽기 (읽기 전용, 1.1.46 · 12/28 아침 점검 '고칠 것 3')
- 임시 편집(edit)을 열어 트랙 목록만 읽고, 저장(commit) 없이 바로 지움 → 콘솔에는 아무것도 안 바뀜
- 키: Secrets PLAY_SA_JSON (Play 콘솔에서 '보기 전용' 권한을 준 구글 서비스 계정 JSON). 없으면 안내만 남기고 성공으로 끝남
- 결과: ::notice title=PLAY:: 트랙 · 버전 이름 · 버전 코드 · 상태 (아침 점검이 annotation 으로 읽음)"""
import json, os, sys
PKG = os.environ.get('PLAY_PKG', 'com.gillfighter.game')
raw = os.environ.get('PLAY_SA_JSON', '').strip()
if not raw:
    print('::notice title=PLAY::PLAY STATUS 키 없음 — Secrets PLAY_SA_JSON 을 넣으면 트랙 상태를 읽음')
    sys.exit(0)
from google.oauth2 import service_account
from google.auth.transport.requests import AuthorizedSession
cred = service_account.Credentials.from_service_account_info(
    json.loads(raw), scopes=['https://www.googleapis.com/auth/androidpublisher'])
s = AuthorizedSession(cred)
base = f'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/{PKG}/edits'
r = s.post(base, json={})
if r.status_code != 200:
    print(f'::error title=PLAY::PLAY STATUS 편집 열기 실패 {r.status_code} {r.text[:200]}')
    sys.exit(1)
eid = r.json()['id']
try:
    t = s.get(f'{base}/{eid}/tracks')
    if t.status_code != 200:
        print(f'::error title=PLAY::PLAY STATUS 트랙 읽기 실패 {t.status_code} {t.text[:200]}')
        sys.exit(1)
    tracks = t.json().get('tracks', [])
    if not tracks:
        print('::notice title=PLAY::PLAY TRACK 없음')
    for tr in tracks:
        rels = tr.get('releases') or [{}]
        for rel in rels:
            frac = f" {round(rel['userFraction']*100)}%" if 'userFraction' in rel else ''
            print(f"::notice title=PLAY::PLAY TRACK {tr.get('track')} name {rel.get('name','-')} "
                  f"codes {','.join(rel.get('versionCodes') or []) or '-'} status {rel.get('status','-')}{frac}")
finally:
    s.delete(f'{base}/{eid}')  # 저장하지 않고 버림
