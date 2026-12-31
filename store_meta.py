# 1.1.13 스토어 정보 자동 등록 (Codemagic에서 실행, 키 값은 출력하지 않음)
#   1) 1.1.13 버전이 없으면 만든다
#   2) 업데이트 문구(What's New) 39개 언어 → store/whatsnew_1113.json
#   3) 스크린샷 교체: 한·영·일 아이폰 6.9/6.5형 + 아이패드 13형 (1~5번 shots_1112, 6번 shots_1113) = 54장
#   5) [STEPS에 'listing'을 넣을 때만] 키워드·홍보 문구(1.1.13용)·부제목 → store/listing_1113.json (ko · en-* · ja, 종한이 확인한 뒤에만)
#   7) [STEPS에 'name'을 넣을 때만] 앱 이름(언어별) → store/listing_1113.json 'name' (준비 중인 appInfo만, 판매 중은 읽기만)
#   6) [STEPS에 'promo_now'를 넣을 때만] 지금 판매 중인 버전의 홍보 문구만 바꿈(심사 없이 바로 반영)
#   4) Game Center 순위표 점수 범위 보고 (바꾸지는 않음)
# 환경변수: DRY=1 이면 읽기만 하고 아무것도 바꾸지 않음. STEPS=version,whatsnew,shots,gc (기본: 전부)
import os, sys, time, json, hashlib, subprocess
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'pyjwt', 'cryptography', 'requests'], check=False)
import requests

APP = os.environ.get('APP_STORE_APPLE_ID', '6816376999')
VER = os.environ.get('STORE_VERSION', '1.1.13')
DRY = os.environ.get('DRY', '0') == '1'
STEPS = set((os.environ.get('STEPS') or 'version,whatsnew,shots,gc').split(','))  # listing · promo_now · build · notes · submit 는 넣을 때만
# submit 은 이중 잠금: DRY=0 이고 SUBMIT_OK=<버전> (예: SUBMIT_OK=1.1.14) 일 때만 실제로 심사에 제출
SUBMIT_OK = os.environ.get('SUBMIT_OK', '')
ROOT = os.path.dirname(os.path.abspath(__file__))
B = 'https://api.appstoreconnect.apple.com/v1/'

# 스크린샷: (ASC 언어, 화면 종류, 파일 접두사)
SHOT_SETS = [
    ('ko', 'APP_IPHONE_67', '69_ko'), ('ko', 'APP_IPHONE_65', '65_ko'), ('ko', 'APP_IPAD_PRO_3GEN_129', 'ipad13_ko'),
    ('en-US', 'APP_IPHONE_67', '69_en'), ('en-US', 'APP_IPHONE_65', '65_en'), ('en-US', 'APP_IPAD_PRO_3GEN_129', 'ipad13_en'),
    ('ja', 'APP_IPHONE_67', '69_ja'), ('ja', 'APP_IPHONE_65', '65_ja'), ('ja', 'APP_IPAD_PRO_3GEN_129', 'ipad13_ja'),
]
def shot_files(prefix):
    # 1.1.18부터: store/shots_<버전>/ 에 6장이 다 있으면 그 버전 것을 씀
    vd = os.path.join(ROOT, 'store', 'shots_%s' % VER.replace('.', ''))
    vf = [os.path.join(vd, '%s_%d.jpg' % (prefix, n)) for n in range(1, 7)]
    if all(os.path.exists(f) for f in vf):
        f7 = os.path.join(vd, '%s_7.jpg' % prefix)  # 1.1.31부터: 7번째(마을)가 있으면 7장
        return vf + ([f7] if os.path.exists(f7) else [])
    out = []
    for n in range(1, 7):
        d = 'shots_1113' if n == 6 else 'shots_1112'
        out.append(os.path.join(ROOT, 'store', d, '%s_%d.jpg' % (prefix, n)))
    return out

class Api:
    def __init__(self, session=None):
        self.s = session or requests.Session()
        self._tok = None; self._exp = 0
    def token(self):
        if self._tok and time.time() < self._exp - 60: return self._tok
        import jwt
        kid = os.environ['APP_STORE_CONNECT_KEY_IDENTIFIER']; iss = os.environ['APP_STORE_CONNECT_ISSUER_ID']; pk = os.environ['APP_STORE_CONNECT_PRIVATE_KEY']
        self._exp = int(time.time()) + 1100
        self._tok = jwt.encode({'iss': iss, 'exp': self._exp, 'aud': 'appstoreconnect-v1'}, pk, algorithm='ES256', headers={'kid': kid, 'typ': 'JWT'})
        return self._tok
    def req(self, method, path, body=None, ok=(200, 201, 204)):
        url = path if path.startswith('http') else B + path
        for attempt in range(4):
            r = self.s.request(method, url, headers={'Authorization': 'Bearer ' + self.token(), 'Content-Type': 'application/json'},
                               data=json.dumps(body) if body is not None else None, timeout=90)
            if r.status_code in (429, 500, 502, 503, 504) and attempt < 3:
                time.sleep(3 * (attempt + 1)); continue
            break
        if r.status_code not in ok:
            msg = r.text[:3000]
            raise RuntimeError('%s %s -> %d %s' % (method, url.split('?')[0].replace(B, ''), r.status_code, msg))
        return r.json() if r.text else {}
    def get(self, p): return self.req('GET', p)
    def all(self, p):
        out = []; nxt = p
        while nxt:
            j = self.get(nxt); out += j.get('data', []); nxt = (j.get('links') or {}).get('next')
        return out

def log(*a): print(*a, flush=True)

def find_version(api, create):
    vs = api.all('apps/%s/appStoreVersions?filter[platform]=IOS&limit=50' % APP)
    for v in vs:
        if v['attributes'].get('versionString') == VER:
            log('VERSION', VER, 'exists id', v['id'], 'state', v['attributes'].get('appStoreState') or v['attributes'].get('appVersionState'))
            return v
    if not create:
        log('VERSION', VER, 'missing'); return None
    if DRY:
        log('DRY: would create version', VER); return None
    j = api.req('POST', 'appStoreVersions', {'data': {'type': 'appStoreVersions', 'attributes': {'platform': 'IOS', 'versionString': VER},
            'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})
    log('VERSION', VER, 'created id', j['data']['id']); return j['data']

def localizations(api, vid):
    return {l['attributes']['locale']: l for l in api.all('appStoreVersions/%s/appStoreVersionLocalizations?limit=50' % vid)}

def step_whatsnew(api, vid):
    wn = json.load(open(os.path.join(ROOT, 'store', 'whatsnew_%s.json' % VER.replace('.', '')), encoding='utf-8'))  # 버전별 파일 (1.1.14 → whatsnew_1114.json)
    locs = localizations(api, vid)
    log('LOCALES in ASC', len(locs), sorted(locs))
    miss = [k for k in locs if k not in wn]
    if miss: log('WARN no text for', miss, '-> en-US text used')
    done = 0
    for loc, l in sorted(locs.items()):
        txt = wn.get(loc) or wn['en-US']
        if (l['attributes'].get('whatsNew') or '') == txt: continue
        if DRY: log('DRY: whatsNew', loc, len(txt)); continue
        api.req('PATCH', 'appStoreVersionLocalizations/%s' % l['id'], {'data': {'type': 'appStoreVersionLocalizations', 'id': l['id'], 'attributes': {'whatsNew': txt}}})
        done += 1
    log('WHATSNEW updated', done)

def upload_shot(api, set_id, path):
    data = open(path, 'rb').read(); name = os.path.basename(path)
    j = api.req('POST', 'appScreenshots', {'data': {'type': 'appScreenshots', 'attributes': {'fileName': name, 'fileSize': len(data)},
            'relationships': {'appScreenshotSet': {'data': {'type': 'appScreenshotSets', 'id': set_id}}}}})
    sid = j['data']['id']
    for op in j['data']['attributes'].get('uploadOperations') or []:
        h = {x['name']: x['value'] for x in op.get('requestHeaders') or []}
        chunk = data[op['offset']:op['offset'] + op['length']]
        for attempt in range(4):
            r = api.s.request(op.get('method', 'PUT'), op['url'], headers=h, data=chunk, timeout=120)
            if r.status_code < 300: break
            time.sleep(3)
        else:
            raise RuntimeError('upload part failed %s %d' % (name, r.status_code))
    api.req('PATCH', 'appScreenshots/%s' % sid, {'data': {'type': 'appScreenshots', 'id': sid,
            'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(data).hexdigest()}}})
    return sid

def wait_done(api, ids, limit=240):
    t0 = time.time(); left = set(ids)
    while left and time.time() - t0 < limit:
        for sid in list(left):
            st = ((api.get('appScreenshots/%s' % sid)['data']['attributes'].get('assetDeliveryState') or {}).get('state'))
            if st == 'COMPLETE': left.discard(sid)
            elif st == 'FAILED': raise RuntimeError('screenshot processing failed ' + sid)
        if left: time.sleep(4)
    return not left

# 1.1.18 앱 미리보기 영상: store/previews_<버전>/preview_<언어>.mp4 (886x1920, 15~30초) → 아이폰 6.9 · 6.5 칸
# 1.1.34(11/26 종한 '출시되는 모든 언어용'): 스토어 로캘마다 그 언어 영상(preview_<게임 언어>.mp4)을 올림. 폴더에 없는 언어는 건너뜀(ko · en · ja 는 꼭 있어야 함)
PREV_SETS = [('ko', 'ko'), ('en-US', 'en'), ('ja', 'ja')]
PREV_TYPES = ['IPHONE_67', 'IPHONE_65']
def prev_lang(loc):
    if loc.startswith('zh-Hans'): return 'zhs'
    if loc.startswith('zh-Hant'): return 'zht'
    return loc.split('-')[0]
def step_previews(api, vid):
    locs = localizations(api, vid)
    d = os.path.join(ROOT, 'store', 'previews_%s' % VER.replace('.', ''))
    pend = []
    sets_all = list(PREV_SETS) + [(l, prev_lang(l)) for l in sorted(locs) if l not in dict(PREV_SETS)]
    for loc, lg in sets_all:
        f = os.path.join(d, 'preview_%s.mp4' % lg)
        if not os.path.exists(f):
            if (loc, lg) in PREV_SETS: raise RuntimeError('missing ' + f)
            log('WARN no preview file for', loc, lg); continue
        if loc not in locs: log('WARN locale missing in ASC', loc); continue
        lid = locs[loc]['id']
        sets = {x['attributes']['previewType']: x for x in api.all('appStoreVersionLocalizations/%s/appPreviewSets?limit=50' % lid)}
        for pt in PREV_TYPES:
            old = []
            if pt in sets:
                set_id = sets[pt]['id']; old = [x['id'] for x in api.all('appPreviewSets/%s/appPreviews?limit=10' % set_id)]
            else:
                set_id = None
            same = False
            if set_id and len(old) == 1:
                try:
                    at = api.get('appPreviews/%s' % old[0])['data']['attributes']
                    same = (at.get('sourceFileChecksum') or '') == hashlib.md5(open(f, 'rb').read()).hexdigest() and ((at.get('videoDeliveryState') or {}).get('state')) != 'FAILED'
                except Exception: same = False
            log('PREVIEW', loc, pt, 'old', len(old), 'new 1', 'SAME-skip' if same else '')
            if DRY or same: continue
            if not set_id:
                set_id = api.req('POST', 'appPreviewSets', {'data': {'type': 'appPreviewSets', 'attributes': {'previewType': pt},
                         'relationships': {'appStoreVersionLocalization': {'data': {'type': 'appStoreVersionLocalizations', 'id': lid}}}}})['data']['id']
            for pid in old: api.req('DELETE', 'appPreviews/%s' % pid)
            data = open(f, 'rb').read(); name = os.path.basename(f)
            j = api.req('POST', 'appPreviews', {'data': {'type': 'appPreviews', 'attributes': {'fileName': name, 'fileSize': len(data), 'mimeType': 'video/mp4', 'previewFrameTimeCode': '00:00:02:00'},
                    'relationships': {'appPreviewSet': {'data': {'type': 'appPreviewSets', 'id': set_id}}}}})
            pid = j['data']['id']
            for op in j['data']['attributes'].get('uploadOperations') or []:
                h = {x['name']: x['value'] for x in op.get('requestHeaders') or []}
                chunk = data[op['offset']:op['offset'] + op['length']]
                for attempt in range(4):
                    r = api.s.request(op.get('method', 'PUT'), op['url'], headers=h, data=chunk, timeout=300)
                    if r.status_code < 300: break
                    time.sleep(3)
                else:
                    raise RuntimeError('preview upload part failed %s %d' % (name, r.status_code))
            api.req('PATCH', 'appPreviews/%s' % pid, {'data': {'type': 'appPreviews', 'id': pid,
                    'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(data).hexdigest()}}})
            pend.append((loc, pt, pid)); log('  preview uploaded', loc, pt)
    t0 = time.time(); left = list(pend)
    while left and time.time() - t0 < 1800:
        for q in list(left):
            st = ((api.get('appPreviews/%s' % q[2])['data']['attributes'].get('videoDeliveryState') or {}).get('state'))
            if st == 'COMPLETE': left.remove(q); log('  preview ready', q[0], q[1])
            elif st == 'FAILED': raise RuntimeError('preview processing failed %s %s' % (q[0], q[1]))
        if left: time.sleep(8)
    log('PREVIEWS done', len(pend) - len(left), '/', len(pend), 'ready' + ('' if not left else ' (rest still processing at Apple)'))

def step_shots(api, vid):
    locs = localizations(api, vid)
    for loc, dtype, prefix in SHOT_SETS:
        files = shot_files(prefix)
        lack = [f for f in files if not os.path.exists(f)]
        if lack: raise RuntimeError('missing files ' + ','.join(lack))
        if loc not in locs: log('WARN locale missing in ASC', loc); continue
        lid = locs[loc]['id']
        sets = {s['attributes']['screenshotDisplayType']: s for s in api.all('appStoreVersionLocalizations/%s/appScreenshotSets?limit=50' % lid)}
        old = []
        if dtype in sets:
            set_id = sets[dtype]['id']; old = [x['id'] for x in api.all('appScreenshotSets/%s/appScreenshots?limit=50' % set_id)]
        else:
            set_id = None
        same = False
        if set_id and len(old) == len(files):
            try:
                have = [((api.get('appScreenshots/%s' % x)['data']['attributes'].get('sourceFileChecksum')) or '') for x in old]
                want = [hashlib.md5(open(f, 'rb').read()).hexdigest() for f in files]
                same = have == want
            except Exception: same = False
        log('SHOTS', loc, dtype, 'old', len(old), 'new', len(files), 'SAME-skip' if same else '')
        if DRY or same: continue
        if not set_id:
            set_id = api.req('POST', 'appScreenshotSets', {'data': {'type': 'appScreenshotSets', 'attributes': {'screenshotDisplayType': dtype},
                     'relationships': {'appStoreVersionLocalization': {'data': {'type': 'appStoreVersionLocalizations', 'id': lid}}}}})['data']['id']
        for sid in old:  # 이 버전(제출 전 초안)에 복사된 예전 스크린샷만 지운다
            api.req('DELETE', 'appScreenshots/%s' % sid)
        new = [upload_shot(api, set_id, f) for f in files]
        ok = wait_done(api, new)
        api.req('PATCH', 'appScreenshotSets/%s/relationships/appScreenshots' % set_id, {'data': [{'type': 'appScreenshots', 'id': i} for i in new]})
        log('  uploaded', len(new), 'processed' if ok else 'still processing')

def step_gc(api):
    try:
        gd = api.get('apps/%s/gameCenterDetail' % APP).get('data')
    except Exception as e:
        log('GC detail error', str(e)[:200]); return
    if not gd: log('GC no detail'); return
    for lb in api.all('gameCenterDetails/%s/gameCenterLeaderboards?limit=50' % gd['id']):
        a = lb['attributes']
        log('GC', a.get('vendorIdentifier'), '|', a.get('referenceName'), '| range', a.get('scoreRangeStart'), '~', a.get('scoreRangeEnd'),
            '| sort', a.get('scoreSortType'), '| fmt', a.get('defaultFormatter'), '| live', a.get('archived'))
    need = {'gd_camp': 29799, 'gd_surv': 20999}
    for lb in api.all('gameCenterDetails/%s/gameCenterLeaderboards?limit=50' % gd['id']):
        a = lb['attributes']; v = a.get('vendorIdentifier')
        if v in need:
            end = a.get('scoreRangeEnd')
            try: endn = int(end) if end not in (None, '') else None
            except: endn = None
            log('GC CHECK', v, 'need <=', need[v], 'range end', end, '->', 'OK' if endn is None or endn >= need[v] else 'TOO SMALL')

def listing_text(lt, loc):
    return lt.get(loc) or (lt.get('en-US') if loc.startswith('en-') else None)

def step_listing(api, vid):
    lt = json.load(open(os.path.join(ROOT, 'store', 'listing_1113.json'), encoding='utf-8'))
    locs = localizations(api, vid); done = 0
    for loc, l in sorted(locs.items()):
        t = listing_text(lt, loc)
        if not t: continue
        a = l['attributes']; attrs = {}
        kw = t.get('kw_1139') or t.get('kw'); pr = t.get('promo_1139') or t.get('promo_1113')  # 1.1.39: 영어권(en-*)은 크리스마스 마을 홍보 · 이름/부제목과 겹치는 낱말(fish·eat·grow·sea) 뺀 키워드
        if kw and (a.get('keywords') or '') != kw: attrs['keywords'] = kw
        if pr and (a.get('promotionalText') or '') != pr: attrs['promotionalText'] = pr
        if not attrs: continue
        log('LISTING', loc, sorted(attrs))
        if DRY: continue
        api.req('PATCH', 'appStoreVersionLocalizations/%s' % l['id'], {'data': {'type': 'appStoreVersionLocalizations', 'id': l['id'], 'attributes': attrs}}); done += 1
    # 부제목은 버전이 아니라 앱 정보(appInfo) 쪽
    try:
        infos = api.all('apps/%s/appInfos?limit=10' % APP)
    except Exception as e:
        log('APPINFO error', str(e)[:200]); infos = []
    for info in infos:
        st = info['attributes'].get('appStoreState') or info['attributes'].get('state') or ''
        if st in ('READY_FOR_SALE',): continue  # 판매 중인 쪽은 못 바꿈, 준비 중인 appInfo만
        for l in api.all('appInfos/%s/appInfoLocalizations?limit=50' % info['id']):
            loc = l['attributes']['locale']; t = listing_text(lt, loc)
            if not t or not t.get('sub') or (l['attributes'].get('subtitle') or '') == t['sub']: continue
            log('SUBTITLE', loc, info['id'], st)
            if DRY: continue
            api.req('PATCH', 'appInfoLocalizations/%s' % l['id'], {'data': {'type': 'appInfoLocalizations', 'id': l['id'], 'attributes': {'subtitle': t['sub']}}}); done += 1
    log('LISTING updated', done)

def step_promo_now(api):
    lt = json.load(open(os.path.join(ROOT, 'store', 'listing_1113.json'), encoding='utf-8'))
    live = [v for v in api.all('apps/%s/appStoreVersions?filter[platform]=IOS&limit=50' % APP) if (v['attributes'].get('appStoreState') or '') == 'READY_FOR_SALE']
    if not live: log('PROMO no live version'); return
    locs = localizations(api, live[0]['id']); done = 0
    for loc, l in sorted(locs.items()):
        t = listing_text(lt, loc)
        if not t or not t.get('promo') or (l['attributes'].get('promotionalText') or '') == t['promo']: continue
        log('PROMO', loc, len(t['promo']))
        if DRY: continue
        api.req('PATCH', 'appStoreVersionLocalizations/%s' % l['id'], {'data': {'type': 'appStoreVersionLocalizations', 'id': l['id'], 'attributes': {'promotionalText': t['promo']}}}); done += 1
    log('PROMO updated', done)

def step_build(api, v):
    """그 버전 번호로 올라온 빌드 중 처리 끝난(VALID) 가장 최근 것을 스토어 버전에 붙인다"""
    bs = api.all('builds?filter[app]=%s&filter[preReleaseVersion.version]=%s&filter[processingState]=VALID&sort=-uploadedDate&limit=20' % (APP, VER))
    bs = [b for b in bs if not b['attributes'].get('expired')]
    if not bs: log('BUILD none VALID for', VER); return None
    b = bs[0]; num = b['attributes'].get('version')
    cur = (api.get('appStoreVersions/%s/relationships/build' % v['id']).get('data') or {}).get('id')
    if cur == b['id']: log('BUILD already attached', num, 'uploaded', b['attributes'].get('uploadedDate')); return b
    log('BUILD attach', num, '(was %s)' % (cur or 'none'), 'uploaded', b['attributes'].get('uploadedDate'))
    if DRY: return b
    api.req('PATCH', 'appStoreVersions/%s/relationships/build' % v['id'], {'data': {'type': 'builds', 'id': b['id']}})
    return b

def step_notes(api, v):
    """store/review_notes_<버전>.txt 가 있으면 심사 메모로 넣는다"""
    f = os.path.join(ROOT, 'store', 'review_notes_%s.txt' % VER.replace('.', ''))
    if not os.path.exists(f): log('NOTES file missing', os.path.basename(f), '-> skip'); return
    txt = open(f, encoding='utf-8').read().strip()[:4000]
    d = api.get('appStoreVersions/%s/appStoreReviewDetail' % v['id']).get('data')
    if d and (d['attributes'].get('notes') or '').strip() == txt: log('NOTES same'); return
    log('NOTES set', len(txt), 'chars')
    if DRY: return
    if d:
        api.req('PATCH', 'appStoreReviewDetails/%s' % d['id'], {'data': {'type': 'appStoreReviewDetails', 'id': d['id'], 'attributes': {'notes': txt}}})
    else:
        api.req('POST', 'appStoreReviewDetails', {'data': {'type': 'appStoreReviewDetails', 'attributes': {'notes': txt},
                 'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})

def step_submit(api, v):
    """심사 제출 (reviewSubmissions). 빌드가 붙어 있어야 하고, DRY=0 + SUBMIT_OK=<버전> 일 때만 실제 제출"""
    cur = (api.get('appStoreVersions/%s/relationships/build' % v['id']).get('data') or {}).get('id')
    if not cur: log('SUBMIT stop: no build attached'); return False
    live = DRY is False and SUBMIT_OK == VER
    if not live: log('SUBMIT check ok (build attached) · not submitting (DRY=%s, SUBMIT_OK=%r)' % (int(DRY), SUBMIT_OK)); return False
    subs = api.all('reviewSubmissions?filter[app]=%s&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW&limit=10' % APP)
    if subs: sid = subs[0]['id']; log('SUBMIT reuse submission', sid)
    else:
        sid = api.req('POST', 'reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'},
                     'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']['id']; log('SUBMIT new submission', sid)
    items = api.all('reviewSubmissions/%s/items?limit=20' % sid)
    has = any(((i.get('relationships') or {}).get('appStoreVersion') or {}).get('data', {}) .get('id') == v['id'] for i in items)
    if not has:
        api.req('POST', 'reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems',
                 'relationships': {'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sid}},
                                   'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
    api.req('PATCH', 'reviewSubmissions/%s' % sid, {'data': {'type': 'reviewSubmissions', 'id': sid, 'attributes': {'submitted': True}}})
    log('SUBMITTED', VER, 'submission', sid); return True

def step_cancel(api):
    """1.1.19(10/28 종한 '지금 업데이트한 거 취소하고 다시 올려'): 심사 대기 중인 제출을 취소해서 버전을 다시 고칠 수 있게 함. DRY=0 + CANCEL_OK=<버전> 일 때만"""
    subs = []
    for st in ('WAITING_FOR_REVIEW', 'IN_REVIEW', 'UNRESOLVED_ISSUES'):
        subs += api.all('reviewSubmissions?filter[app]=%s&filter[platform]=IOS&filter[state]=%s&limit=10' % (APP, st))
    log('CANCEL found', len(subs), [x['attributes'].get('state') for x in subs])
    if DRY or (os.environ.get('CANCEL_OK') or SUBMIT_OK) != VER: log('CANCEL skip (dry or CANCEL_OK mismatch)'); return
    for x in subs:
        api.req('PATCH', 'reviewSubmissions/%s' % x['id'], {'data': {'type': 'reviewSubmissions', 'id': x['id'], 'attributes': {'canceled': True}}})
        log('CANCELED submission', x['id'])
    for _ in range(30):
        left = [y for st in ('WAITING_FOR_REVIEW', 'IN_REVIEW', 'CANCELING') for y in api.all('reviewSubmissions?filter[app]=%s&filter[platform]=IOS&filter[state]=%s&limit=10' % (APP, st))]
        if not left: break
        time.sleep(10)
    log('CANCEL done, still open', len(left))

def step_drop61(api, vid):
    """1.1.20(10/29 종한 '미리보기 안 바뀌었다'): 6.1형(APP_IPHONE_61) 칸에 남은 예전 스크린샷 8장 때문에 6.1 · 6.3형 아이폰에서 옛 화면이 보임 → 이 버전의 6.1형 칸을 비워서 6.9형 새 스크린샷 · 미리보기 영상이 대신 보이게"""
    locs = localizations(api, vid)
    for loc, L in locs.items():
        lid = L['id']
        for st in api.all('appStoreVersionLocalizations/%s/appScreenshotSets?limit=50' % lid):
            if st['attributes']['screenshotDisplayType'] != 'APP_IPHONE_61': continue
            xs = api.all('appScreenshotSets/%s/appScreenshots?limit=50' % st['id'])
            log('DROP61', loc, len(xs))
            if DRY: continue
            for x in xs: api.req('DELETE', 'appScreenshots/%s' % x['id'])
        for st in api.all('appStoreVersionLocalizations/%s/appPreviewSets?limit=50' % lid):
            if st['attributes']['previewType'] != 'IPHONE_61': continue
            xs = api.all('appPreviewSets/%s/appPreviews?limit=10' % st['id'])
            log('DROP61 preview', loc, len(xs))
            if DRY: continue
            for x in xs: api.req('DELETE', 'appPreviews/%s' % x['id'])

def step_inspect(api, vid):
    """모든 화면 크기별 스크린샷 · 미리보기 칸 현황(읽기만)"""
    locs = localizations(api, vid)
    for loc in ('ko', 'en-US', 'ja'):
        if loc not in locs: continue
        lid = locs[loc]['id']
        for st in api.all('appStoreVersionLocalizations/%s/appScreenshotSets?limit=50' % lid):
            n = len(api.all('appScreenshotSets/%s/appScreenshots?limit=50' % st['id']))
            log('INSPECT shots', loc, st['attributes']['screenshotDisplayType'], n)
        for st in api.all('appStoreVersionLocalizations/%s/appPreviewSets?limit=50' % lid):
            ps = api.all('appPreviewSets/%s/appPreviews?limit=10' % st['id'])
            log('INSPECT preview', loc, st['attributes']['previewType'], len(ps), [((x['attributes'].get('videoDeliveryState') or {}).get('state')) for x in ps])

def step_desc(api, vid):
    """[읽기만] 로캘마다 앱 설명 · 키워드 · 홍보 · 새 소식 · 부제목 · 이름이 채워졌는지와 설명 글자 수 · 앞부분"""
    locs = localizations(api, vid)
    for loc, l in sorted(locs.items()):
        a = l['attributes']; d = a.get('description') or ''
        log('INSPECT desc', loc, len(d), 'kw', len(a.get('keywords') or ''), 'promo', len(a.get('promotionalText') or ''), 'new', len(a.get('whatsNew') or ''), '|', d[:50].replace('\n', ' '))
    for info in api.all('apps/%s/appInfos?limit=10' % APP):
        st = info['attributes'].get('appStoreState') or info['attributes'].get('state') or ''
        for l in api.all('appInfos/%s/appInfoLocalizations?limit=50' % info['id']):
            a = l['attributes']; log('INSPECT info', st, a['locale'], 'name', a.get('name'), '| sub', a.get('subtitle'))

def step_terr(api):
    """[읽기만] 판매 나라(지역) — 몇 곳에서 팔리는지, 중국 본토 · 대만 · 홍콩 · 마카오 등"""
    try:
        av = api.get('apps/%s/appAvailabilityV2' % APP)
        aid = (av.get('data') or {}).get('id')
        ts = api.all('https://api.appstoreconnect.apple.com/v2/appAvailabilities/%s/territoryAvailabilities?limit=200&include=territory' % aid)
        on = [t for t in ts if t['attributes'].get('available')]
        log('INSPECT terr total', len(ts), 'available', len(on))
        for t in ts:
            tid = ((t.get('relationships') or {}).get('territory') or {}).get('data', {}).get('id')
            if tid in ('CHN', 'TWN', 'HKG', 'MAC', 'KOR', 'JPN', 'USA', 'VNM'):
                log('INSPECT terr', tid, 'available', t['attributes'].get('available'), 'state', t['attributes'].get('contentStatuses'))
    except Exception as e:
        log('INSPECT terr ERR', str(e)[:300])

OLD_NAME = 'Gulp Deep'; NEW_NAME = 'Gill Fighter'
def step_name(api):
    """앱 이름(appInfo) 바꾸기 — 판매 중 쪽은 못 바꾸고, 새 버전과 함께 준비 중인 appInfo만.
    listing_1113.json 의 'name'(ko · en-US · ja)을 쓰고, en-* 는 en-US 이름, 그 밖의 언어는 'Gulp Deep: …' 앞부분만 'Gill Fighter' 로 바꾸고 뒤 설명은 그대로(30자 넘으면 건너뜀)."""
    lt = json.load(open(os.path.join(ROOT, 'store', 'listing_1113.json'), encoding='utf-8'))
    done = 0
    for info in api.all('apps/%s/appInfos?limit=10' % APP):
        st = info['attributes'].get('appStoreState') or info['attributes'].get('state') or ''
        if st in ('READY_FOR_SALE',): log('NAME live appInfo (read only)', info['id']); continue
        for l in api.all('appInfos/%s/appInfoLocalizations?limit=50' % info['id']):
            loc = l['attributes']['locale']; cur = l['attributes'].get('name') or ''
            t = (listing_text(lt, loc) or {}).get('name') or (cur.replace(OLD_NAME, NEW_NAME, 1) if cur.startswith(OLD_NAME) else None)
            if t and len(t) > 30: log('NAME too long (>30) skip', loc, repr(t)); continue
            log('NAME', st, loc, repr(cur), '->', repr(t) if t and t != cur else '(same)')
            if not t or t == cur or st in ('READY_FOR_SALE',): continue
            if DRY: continue
            api.req('PATCH', 'appInfoLocalizations/%s' % l['id'], {'data': {'type': 'appInfoLocalizations', 'id': l['id'], 'attributes': {'name': t}}}); done += 1
    log('NAME updated', done)

# 1.1.43 뒤(12/14, 늑구 '고쳐' — 신규가 주 57명 → 23명으로 줄어 원인 확인용): 스토어 노출 · 다운로드 하루 수 읽기 (읽기 전용)
#   STEPS=stats : 이미 켜 둔 분석 보고서(Analytics Reports)에서 최근 날짜별 노출 · 페이지 조회 · 첫 다운로드 · 재다운로드를 'STATS' 줄로 출력
#   STEPS=stats_on : 분석 보고서가 아직 없을 때 한 번만 켬(ONGOING 요청 만들기). 쓰기라서 DRY=0 일 때만. 켠 뒤 1~2일 지나야 첫 자료가 나옴
STATS_REPORTS = {'App Downloads Standard': 'Download Type', 'App Store Discovery and Engagement Standard': 'Event'}
STATS_DAYS = int(os.environ.get('STATS_DAYS') or '16')

def _stats_rows(url):
    import gzip, csv, io
    r = requests.get(url, timeout=120); r.raise_for_status()
    raw = r.content
    try: raw = gzip.decompress(raw)
    except OSError: pass
    txt = raw.decode('utf-8-sig', 'replace')
    first = txt.split('\n', 1)[0]
    return list(csv.DictReader(io.StringIO(txt), delimiter='\t' if '\t' in first else ','))

def step_stats(api):
    reqs = api.all('apps/%s/analyticsReportRequests?limit=50' % APP)
    for q in reqs: log('STATS request', q['id'][:8], q['attributes'].get('accessType'), 'stopped' if q['attributes'].get('stoppedDueToInactivity') else 'active')
    q = next((q for q in reqs if q['attributes'].get('accessType') == 'ONGOING' and not q['attributes'].get('stoppedDueToInactivity')), None)
    if not q:
        log('STATS none: 분석 보고서가 꺼져 있음 → DRY=0 STEPS=stats_on 으로 한 번 켜야 함(1~2일 뒤부터 자료)'); return
    reps = [r for r in api.all('analyticsReportRequests/%s/reports?limit=200' % q['id']) if r['attributes'].get('name') in STATS_REPORTS]
    if not reps: log('STATS none: 노출/다운로드 보고서가 아직 안 만들어짐'); return
    for rep in reps:
        name = rep['attributes']['name']; key = STATS_REPORTS[name]
        inst = api.all('analyticsReports/%s/instances?filter[granularity]=DAILY&limit=200' % rep['id'])
        inst.sort(key=lambda i: i['attributes'].get('processingDate') or '')
        by_date = {}
        for i in inst[-STATS_DAYS:]:
            per = {}
            for seg in api.all('analyticsReportInstances/%s/segments' % i['id']):
                for row in _stats_rows(seg['attributes']['url']):
                    if str(row.get('App Apple Identifier') or APP) != APP: continue
                    d = row.get('Date') or i['attributes'].get('processingDate')
                    try: c = int(float(row.get('Counts') or 0))
                    except ValueError: c = 0
                    k = row.get(key) or '?'
                    per.setdefault(d, {}); per[d][k] = per[d].get(k, 0) + c
            by_date.update(per)  # 같은 날짜가 여러 번 나오면 나중 처리분이 최신
        short = 'DL' if 'Downloads' in name else 'IMP'
        for d in sorted(by_date)[-STATS_DAYS:]:
            log('STATS', short, d, ' '.join('%s=%d' % (k, v) for k, v in sorted(by_date[d].items())))
        if not by_date: log('STATS', short, 'no rows yet')

def step_stats_on(api):
    reqs = api.all('apps/%s/analyticsReportRequests?limit=50' % APP)
    if any(q['attributes'].get('accessType') == 'ONGOING' and not q['attributes'].get('stoppedDueToInactivity') for q in reqs):
        log('STATS on: 이미 켜져 있음'); return
    if DRY: log('STATS on: DRY라 켜지 않음(DRY=0 필요)'); return
    j = api.req('POST', 'analyticsReportRequests', {'data': {'type': 'analyticsReportRequests', 'attributes': {'accessType': 'ONGOING'},
        'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})
    log('STATS on: 켬', (j.get('data') or {}).get('id', '')[:8])

# 1.1.47(12/31 늑구 '이벤트 카드 등록해'): 인앱 이벤트(App Store 이벤트 카드) 만들기 · 문구 3개 언어 · 카드/상세 이미지 · 심사 제출
#   STEPS=event : store/event_<버전>.json + store/event_<버전>/card.jpg(1920x1080) · detail.jpg(1080x1920). 같은 referenceName 이 있으면 고치기만
#   실제 제출은 DRY=0 + SUBMIT_OK=event 일 때만
def _event_shot(api, loc_id, path, kind):
    data = open(path, 'rb').read(); name = os.path.basename(path)
    j = api.req('POST', 'appEventScreenshots', {'data': {'type': 'appEventScreenshots', 'attributes': {'fileName': name, 'fileSize': len(data), 'appEventAssetType': kind},
            'relationships': {'appEventLocalization': {'data': {'type': 'appEventLocalizations', 'id': loc_id}}}}})
    sid = j['data']['id']
    for op in j['data']['attributes'].get('uploadOperations') or []:
        h = {x['name']: x['value'] for x in op.get('requestHeaders') or []}
        r = api.s.request(op.get('method', 'PUT'), op['url'], headers=h, data=data[op['offset']:op['offset'] + op['length']], timeout=120)
        if r.status_code >= 300: raise RuntimeError('event upload failed %s %d' % (name, r.status_code))
    api.req('PATCH', 'appEventScreenshots/%s' % sid, {'data': {'type': 'appEventScreenshots', 'id': sid, 'attributes': {'uploaded': True}}})
    return sid

def step_event(api):
    tag = VER.replace('.', '')
    f = os.path.join(ROOT, 'store', 'event_%s.json' % tag)
    if not os.path.exists(f): log('EVENT file missing', os.path.basename(f)); return
    ev = json.load(open(f, encoding='utf-8'))
    ex = [e for e in api.all('apps/%s/appEvents?limit=50' % APP) if e['attributes'].get('referenceName') == ev['referenceName']]
    terr = [t['id'] for t in api.all('territories?limit=200')]
    attrs = {k: ev[k] for k in ('referenceName', 'badge', 'purpose', 'purchaseRequirement', 'priority', 'primaryLocale')}
    if ev.get('deepLink'): attrs['deepLink'] = ev['deepLink']
    attrs['territorySchedules'] = [{'territories': terr, 'publishStart': ev['publishStart'], 'eventStart': ev['eventStart'], 'eventEnd': ev['eventEnd']}]
    if ex: log('EVENT exists', ex[0]['id'], 'state', ex[0]['attributes'].get('eventState'))
    else: log('EVENT create', ev['referenceName'], 'territories', len(terr))
    if ex and (ex[0]['attributes'].get('eventState') or '') not in ('DRAFT', 'REJECTED'):
        log('EVENT not editable (already submitted/live) -> skip'); return
    if DRY: return
    if ex:
        eid = ex[0]['id']
        api.req('PATCH', 'appEvents/%s' % eid, {'data': {'type': 'appEvents', 'id': eid, 'attributes': {k: v for k, v in attrs.items() if k != 'referenceName'}}})
    else:
        eid = api.req('POST', 'appEvents', {'data': {'type': 'appEvents', 'attributes': attrs, 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']['id']
    locs = {l['attributes']['locale']: l for l in api.all('appEvents/%s/localizations?limit=50' % eid)}
    for loc, t in ev['loc'].items():
        if loc in locs:
            lid = locs[loc]['id']; api.req('PATCH', 'appEventLocalizations/%s' % lid, {'data': {'type': 'appEventLocalizations', 'id': lid, 'attributes': t}})
        else:
            lid = api.req('POST', 'appEventLocalizations', {'data': {'type': 'appEventLocalizations', 'attributes': dict(t, locale=loc),
                     'relationships': {'appEvent': {'data': {'type': 'appEvents', 'id': eid}}}}})['data']['id']
        have = []
        for x in api.all('appEventLocalizations/%s/appEventScreenshots?limit=10' % lid):
            if ((x['attributes'].get('assetDeliveryState') or {}).get('state')) in ('FAILED', 'AWAITING_UPLOAD', None):
                api.req('DELETE', 'appEventScreenshots/%s' % x['id']); continue  # 지난번에 깨진 업로드는 지우고 다시 올림
            have.append(x['attributes'].get('appEventAssetType'))
        for kind, fn in (('EVENT_CARD', 'card.jpg'), ('EVENT_DETAILS_PAGE', 'detail.jpg')):
            if kind in have: continue
            _event_shot(api, lid, os.path.join(ROOT, 'store', 'event_%s' % tag, fn), kind)
        log('EVENT loc', loc, 'ok')
    if SUBMIT_OK != 'event': log('EVENT ready, not submitting (SUBMIT_OK=%r)' % SUBMIT_OK); return
    t0 = time.time()
    while time.time() - t0 < 300:
        st = [((x['attributes'].get('assetDeliveryState') or {}).get('state')) for l in api.all('appEvents/%s/localizations?limit=50' % eid)
              for x in api.all('appEventLocalizations/%s/appEventScreenshots?limit=10' % l['id'])]
        if st and all(x == 'COMPLETE' for x in st): break
        time.sleep(6)
    log('EVENT images', st)
    try:
        subs = api.all('reviewSubmissions?filter[app]=%s&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW&limit=10' % APP)
        if subs:
            sid = subs[0]['id']
            other = [i for i in api.all('reviewSubmissions/%s/items?limit=20' % sid) if not ((i.get('relationships') or {}).get('appEvent') or {}).get('data')]
            if other: log('EVENT SUBMIT stop: ready submission %s already holds other items (app version?) -> not submitting' % sid); return
            log('EVENT reuse submission', sid)
        else: sid = api.req('POST', 'reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'},
                     'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']['id']
        api.req('POST', 'reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems', 'relationships': {
                 'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sid}}, 'appEvent': {'data': {'type': 'appEvents', 'id': eid}}}}})
        api.req('PATCH', 'reviewSubmissions/%s' % sid, {'data': {'type': 'reviewSubmissions', 'id': sid, 'attributes': {'submitted': True}}})
        log('EVENT SUBMITTED', eid, 'submission', sid)
    except Exception as e:
        log('EVENT SUBMIT ERR', ' '.join(str(e).split())[:3500])

def main():
    if not os.environ.get('APP_STORE_CONNECT_PRIVATE_KEY'):
        log('no ASC key env; stop'); return
    api = Api()
    log('MODE', 'DRY' if DRY else 'WRITE', 'steps', sorted(STEPS))
    if 'cancel' in STEPS: step_cancel(api)
    if 'terr' in STEPS: step_terr(api)
    v = find_version(api, create='version' in STEPS)
    if v:
        st = v['attributes'].get('appStoreState') or ''
        if st in ('READY_FOR_SALE', 'PROCESSING_FOR_APP_STORE', 'PENDING_DEVELOPER_RELEASE', 'IN_REVIEW', 'WAITING_FOR_REVIEW'):
            log('version not editable (%s) -> skip text/shots' % st)
            if 'inspect' in STEPS: step_inspect(api, v['id'])
            if 'desc' in STEPS: step_desc(api, v['id'])
        else:
            if 'drop61' in STEPS: step_drop61(api, v['id'])
            if 'inspect' in STEPS: step_inspect(api, v['id'])
            if 'whatsnew' in STEPS: step_whatsnew(api, v['id'])
            if 'shots' in STEPS: step_shots(api, v['id'])
            if 'previews' in STEPS: step_previews(api, v['id'])
            if 'listing' in STEPS: step_listing(api, v['id'])
            if 'build' in STEPS: step_build(api, v)
            if 'notes' in STEPS: step_notes(api, v)
            if 'submit' in STEPS: step_submit(api, v)
    if 'gc' in STEPS: step_gc(api)
    if 'promo_now' in STEPS: step_promo_now(api)
    if 'name' in STEPS: step_name(api)
    if 'event' in STEPS: step_event(api)
    for k, fn in (('stats_on', step_stats_on), ('stats', step_stats)):
        if k in STEPS:
            try: fn(api)
            except Exception as e: log('STATS ERR', str(e)[:300])
    log('DONE')

if __name__ == '__main__':
    main()
