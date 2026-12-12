# 구글 플레이 스토어용 그림 만들기 (저장소에 이미 있는 App Store 그림에서).
# 사용: python3 android_port/store/make_play_art.py   (저장소 맨 위에서 · Pillow, numpy 필요)
# 결과: android_port/store/out/  — play_icon_512.png · play_feature_1024x500.png · shots/ · shots_9x16/ 의 phone_{ko,en,ja}_1~7.jpg
import glob, os, sys
import numpy as np
from PIL import Image, ImageDraw

ICON = 'icon/AppIcon-512@2x.png'
SHOTS = sorted(glob.glob('store/shots_*'))[-1] if glob.glob('store/shots_*') else ''
OUT = 'android_port/store/out'
if len(sys.argv) > 1: SHOTS = sys.argv[1]
os.makedirs(OUT + '/shots', exist_ok=True)

art = Image.open(ICON).convert('RGB')
art.resize((512, 512), Image.LANCZOS).save(OUT + '/play_icon_512.png')

# 그래픽 이미지 1024x500: 아이콘 그림을 가운데 두고, 양옆은 그림 가장자리의 물색을 이어서 채운다
a500 = art.resize((500, 500), Image.LANCZOS)
a = np.asarray(a500).astype(np.float32)
def edge(strip, k=151):
    c = np.median(strip, axis=1)
    pad = np.pad(c, ((k // 2, k // 2), (0, 0)), mode='edge')
    return np.stack([np.convolve(pad[:, i], np.ones(k) / k, mode='valid') for i in range(3)], axis=1)
L, R = edge(a[:, 0:8, :]), edge(a[:, 470:500, :])
W, x0 = 1024, 262
bg = np.zeros((500, W, 3), np.float32)
for x in range(W):
    t = min(1.0, max(0.0, (x - x0) / 499.0))
    d = max(0, (x0 - x) / x0) if x < x0 else max(0, (x - (x0 + 500)) / (W - x0 - 500))
    bg[:, x, :] = (L * (1 - t) + R * t) * (1 - 0.25 * d)
fg = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8))
m = Image.new('L', (500, 500), 255); dr = ImageDraw.Draw(m)
for x in range(14): dr.line([(x, 0), (x, 500)], fill=int(255 * x / 14))
for x in range(90): dr.line([(499 - x, 0), (499 - x, 500)], fill=int(255 * (x / 90) ** 1.3))
fg.paste(a500, (x0, 0), m)
fg.save(OUT + '/play_feature_1024x500.png')

# 휴대전화 스크린샷: App Store 6.5형(1284x2778, 비율 2.16)은 플레이 한도(긴 변 ≤ 짧은 변 × 2)를 넘는다
# → 좌우를 가장자리 색으로 넓혀 정확히 1:2 로 만든다(그림 내용은 그대로)
def widen(im, Wd):
    w, h = im.size; l = (Wd - w) // 2; r = Wd - w - l
    c = Image.new('RGB', (Wd, h)); c.paste(im, (l, 0))
    if l: c.paste(im.crop((0, 0, 2, h)).resize((l, h), Image.BILINEAR), (0, 0))
    if r: c.paste(im.crop((w - 2, 0, w, h)).resize((r, h), Image.BILINEAR), (l + w, 0))
    return c
# shots/ = 1:2 (원본 크기 유지) · shots_9x16/ = 1080x1920 (플레이가 게임 추천 영역에 권하는 비율)
os.makedirs(OUT + '/shots_9x16', exist_ok=True)
n = 0
for f in sorted(glob.glob(SHOTS + '/65_*_*.jpg')):
    im = Image.open(f).convert('RGB'); w, h = im.size
    name = os.path.basename(f).replace('65_', 'phone_')
    widen(im, max(w, (h + 1) // 2)).save(OUT + '/shots/' + name, quality=92, subsampling=0)
    widen(im, max(w, round(h * 9 / 16))).resize((1080, 1920), Image.LANCZOS).save(OUT + '/shots_9x16/' + name, quality=92, subsampling=0); n += 1
print('icon, feature, shots:', n, 'from', SHOTS)
