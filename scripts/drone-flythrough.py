"""Turn the real drone clips into the scroll flythrough frames for bkgedu.in.

Source clips (4K DJI footage from the 2026 photoshoot, downloaded from Drive) sit in
video-clips/drone-src/<n>.mp4, where <n> is the clip's number in the Drive listing.
For each stage below, FRAMES frames are taken evenly from the chosen time window (a
long, slow drone move becomes a short, lively one when scrubbed), colour-corrected and
sharpened, and written as WebP in two sizes:
projects/bkg-group/images/fly/{lg,sm}/<stage>/<frame>.webp, plus manifest.json.

Run from the project root:  python -I scripts/drone-flythrough.py
"""
import json
import os
import shutil

import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'video-clips', 'drone-src')
OUT = os.path.join(ROOT, 'projects', 'bkg-group', 'images', 'fly')
SIZES = {'lg': 1600, 'sm': 800}
FRAMES = 40
QUALITY = {'lg': 66, 'sm': 68}

# (source clip, start s, end s, reverse?, contrast, colour)  -- contrast/colour are applied after the auto grade
STAGES = [
    ('016', 0, 27, False, 1.0, 1.12),   # sunrise over the Sandur hills
    ('146', 10, 36.5, False, 1.0, 1.12),  # approach over the campus to the gate
    ('139', 0, 19, False, 1.0, 1.12),   # down over the BKG Global School arch
    ('036', 0, 19, True, 1.0, 1.12),    # in along the avenue to the main building
    ('010', 0, 23, False, 1.0, 1.12),   # past the BKG tower and the academic blocks
    ('084', 2, 30, False, 1.0, 1.12),   # around the morning assembly
    ('116', 0, 17.5, False, 1.0, 1.12),  # along the basketball courts
    ('045', 0, 9, False, 1.0, 1.12),    # over the swimming pool
    ('173', 0, 25, False, 1.0, 1.12),   # the campus at dusk below the hills
]


def grade_lut(samples, strength):
    """One colour correction per clip: stretch each channel between its 0.4th and 99.6th
    percentile (removes the haze and the colour cast), blended with the original by
    `strength`, then a gentle S-curve and a touch of warmth. Returns a 768-entry PIL LUT."""
    a = np.concatenate([np.asarray(s).reshape(-1, 3) for s in samples])
    x = np.arange(256, dtype=np.float32)
    lut = []
    warm = (1.03, 1.0, 0.96)
    for c in range(3):
        lo, hi = np.percentile(a[:, c], [0.4, 99.6])
        hi = max(hi, lo + 40)
        y = np.clip((x - lo) / (hi - lo) * 255, 0, 255)
        y = x + (y - x) * strength
        y = y / 255
        # S-curve
        y = np.where(y < 0.5, 0.5 * (2 * y) ** 1.12, 1 - 0.5 * (2 * (1 - y)) ** 1.12)
        lut.extend(np.clip(y * 255 * warm[c], 0, 255).astype(np.uint8).tolist())
    return lut

# How strongly to apply the auto grade per clip (hazy dawn clips get more; the sunrise keeps its glow).
GRADE = {'016': 0.45, '146': 0.85, '139': 0.7, '036': 0.7, '010': 0.85, '084': 0.8, '116': 0.8, '045': 0.6, '173': 0.8}

if os.path.isdir(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)

clips = []
for si, (src, t0, t1, rev, con, col) in enumerate(STAGES, 1):
    sid = f'{si:02d}'
    cap = cv2.VideoCapture(os.path.join(SRC, f'{src}.mp4'))
    fps = cap.get(cv2.CAP_PROP_FPS)
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    a, b = int(t0 * fps), min(total - 1, int(t1 * fps))
    want = [round(a + (b - a) * k / (FRAMES - 1)) for k in range(FRAMES)]
    if rev:
        want.reverse()
    for s in SIZES:
        os.makedirs(os.path.join(OUT, s, sid))
    # Read sequentially (seeking 4K H.264 is slow and can land on the wrong frame).
    grabbed = {}
    targets = set(want)
    for i in range(b + 1):
        ok = cap.grab()
        if not ok:
            break
        if i in targets:
            ok, frame = cap.retrieve()
            if ok:
                grabbed[i] = frame
    def prep(frame):
        img = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
        w, h = img.size
        ch = round(w * 9 / 16)
        if ch < h:
            top = (h - ch) // 2
            img = img.crop((0, top, w, top + ch))
        return img.resize((SIZES['lg'], round(SIZES['lg'] * 9 / 16)), Image.LANCZOS)

    frames = []
    for fi in want:
        frame = grabbed.get(fi)
        if frame is None:
            frame = grabbed[max(x for x in grabbed if x <= fi)]
        frames.append(prep(frame))
    lut = grade_lut([f.resize((320, 180)) for f in frames[::5]], GRADE.get(src, 0.75))
    size = {s: 0 for s in SIZES}
    for k, img in enumerate(frames, 1):
        img = img.point(lut)
        img = ImageEnhance.Color(ImageEnhance.Contrast(img).enhance(con)).enhance(col)
        img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=40, threshold=3))
        for s, width in SIZES.items():
            fp = os.path.join(OUT, s, sid, f'{k:03d}.webp')
            out = img if width == SIZES['lg'] else img.resize((width, round(width * 9 / 16)), Image.LANCZOS)
            out.save(fp, 'WEBP', quality=QUALITY[s], method=6)
            size[s] += os.path.getsize(fp)
    clips.append({'id': sid, 'frames': FRAMES})
    print(f'{sid} <- clip {src} {t0}-{t1}s{" reversed" if rev else ""}: ' + ', '.join(f'{s} {v / 1e6:.1f} MB' for s, v in size.items()), flush=True)

with open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8') as f:
    json.dump({'clips': clips}, f)
print('manifest:', len(clips), 'stages')
