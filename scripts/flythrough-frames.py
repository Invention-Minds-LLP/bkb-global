"""Turn the AI flythrough clips into image frames for bkgedu.in.

Reads video-clips/01.mp4, 02.mp4 ... (in order, stopping at the first missing number),
crops each frame to 16:9 (this also removes the generator's watermark in the bottom corner),
keeps every second frame (12 fps is smooth when scrubbed by scrolling) and writes WebP frames
in two sizes, projects/bkg-group/images/fly/{lg,sm}/<clip>/<frame>.webp, plus a manifest.json
the page reads (phones and small screens load the sm set).

Run from the project root:  python -I scripts/flythrough-frames.py
"""
import json
import os
import shutil
import sys

import cv2
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'video-clips')
OUT = os.path.join(ROOT, 'projects', 'bkg-group', 'images', 'fly')
SIZES = {'lg': 1280, 'sm': 720}   # output frame widths; height follows 16:9
STEP = 2              # keep every 2nd frame
QUALITY = 68

if os.path.isdir(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)

clips = []
n = 1
while os.path.exists(os.path.join(SRC, f'{n:02d}.mp4')):
    path = os.path.join(SRC, f'{n:02d}.mp4')
    cap = cv2.VideoCapture(path)
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    for s in SIZES:
        os.makedirs(os.path.join(OUT, s, f'{n:02d}'))
    kept = 0
    size = {s: 0 for s in SIZES}
    for i in range(total):
        ok, frame = cap.read()
        if not ok:
            break
        if i % STEP:
            continue
        img = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
        w, h = img.size
        ch = round(w * 9 / 16)
        # Crop to 16:9, biased upwards: the watermark sits in the bottom ~8% of the frame.
        top = max(0, round((h - ch) / 2) - round(h * 0.008))
        img = img.crop((0, top, w, top + ch))
        kept += 1
        for s, width in SIZES.items():
            fp = os.path.join(OUT, s, f'{n:02d}', f'{kept:03d}.webp')
            img.resize((width, round(width * 9 / 16)), Image.LANCZOS).save(fp, 'WEBP', quality=QUALITY, method=6)
            size[s] += os.path.getsize(fp)
    clips.append({'id': f'{n:02d}', 'frames': kept})
    print(f'{n:02d}.mp4: {total} frames -> {kept} kept, ' + ', '.join(f'{s} {v / 1e6:.1f} MB' for s, v in size.items()))
    n += 1

if not clips:
    sys.exit('No clips found in video-clips/ (expected 01.mp4, 02.mp4 ...)')

with open(os.path.join(OUT, 'manifest.json'), 'w') as f:
    json.dump({'sizes': SIZES, 'clips': clips}, f)
print('manifest:', clips)
