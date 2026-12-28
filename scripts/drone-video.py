"""Make the bkgedu.in banner film from the real drone clips.

The banner plays on its own, so a real video (30 frames a second) replaces the old image
frames, which only gave about 7 pictures a second and looked jerky. Each stage takes the
same time window and colour grade as scripts/drone-flythrough.py, sped up to CLIP seconds,
and dissolves into the next stage over its last OVERLAP share; the last stage dissolves
into the first, so the film loops cleanly.

Output: projects/bkg-group/video/flight-{lg,sm}.mp4 (H.264, no sound) and flight-poster.jpg.
Needs imageio-ffmpeg (pip install imageio-ffmpeg). Run from the project root:
    python -I scripts/drone-video.py
"""
import os
import subprocess

import cv2
import imageio_ffmpeg
from PIL import Image, ImageEnhance, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'video-clips', 'drone-src')
OUT = os.path.join(ROOT, 'projects', 'bkg-group', 'video')
FPS = 30
CLIP = 6.0       # seconds per stage, must match CLIP in projects/bkg-group/fly.js
OVERLAP = 0.14   # share of each stage spent dissolving into the next, must match fly.js
SIZES = {'lg': (1600, 900, 25), 'sm': (960, 540, 27)}  # width, height, CRF

# The stages, windows and grades of the old frame script.
import importlib.util
spec = importlib.util.spec_from_file_location('fly', os.path.join(ROOT, 'scripts', 'drone-flythrough.py'))
src_text = open(spec.origin, encoding='utf-8').read()
# Take only the definitions (STAGES, GRADE, grade_lut), not the frame-writing part.
defs = src_text.split('if os.path.isdir(OUT):')[0]
ns = {'__file__': spec.origin}
exec(compile(defs, spec.origin, 'exec'), ns)
STAGES, GRADE, grade_lut = ns['STAGES'], ns['GRADE'], ns['grade_lut']

N = round(CLIP * FPS)
W, H = SIZES['lg'][:2]


def stage_frames(src, t0, t1, rev):
    cap = cv2.VideoCapture(os.path.join(SRC, f'{src}.mp4'))
    fps = cap.get(cv2.CAP_PROP_FPS)
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    a, b = int(t0 * fps), min(total - 1, int(t1 * fps))
    want = [round(a + (b - a) * k / (N - 1)) for k in range(N)]
    targets = set(want)
    grabbed = {}
    for i in range(b + 1):
        if not cap.grab():
            break
        if i in targets:
            ok, frame = cap.retrieve()
            if ok:
                img = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
                w, h = img.size
                ch = round(w * 9 / 16)
                if ch < h:
                    top = (h - ch) // 2
                    img = img.crop((0, top, w, top + ch))
                grabbed[i] = img.resize((W, H), Image.LANCZOS)
    cap.release()
    frames = []
    for fi in want:
        f = grabbed.get(fi)
        if f is None:
            f = grabbed[max(x for x in grabbed if x <= fi)]
        frames.append(f)
    if rev:
        frames.reverse()
    return frames


def graded(frames, src, con, col):
    lut = grade_lut([f.resize((320, 180)) for f in frames[::12]], GRADE.get(src, 0.75))
    out = []
    for img in frames:
        img = img.point(lut)
        img = ImageEnhance.Color(ImageEnhance.Contrast(img).enhance(con)).enhance(col)
        out.append(img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=40, threshold=3)))
    return out


os.makedirs(OUT, exist_ok=True)
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
fade_from = round(N * (1 - OVERLAP))


def ease(t):
    return 2 * t * t if t < 0.5 else 1 - (-2 * t + 2) ** 2 / 2


procs = {}
for name, (w, h, crf) in SIZES.items():
    procs[name] = subprocess.Popen([
        ffmpeg, '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w}x{h}',
        '-r', str(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf),
        '-pix_fmt', 'yuv420p', '-g', str(FPS), '-movflags', '+faststart', os.path.join(OUT, f'flight-{name}.mp4'),
    ], stdin=subprocess.PIPE)


def write(frames, nxt):
    """Write one stage to both films, dissolving its tail into the next stage's first frame."""
    for k, img in enumerate(frames):
        if k >= fade_from:
            img = Image.blend(img, nxt, ease((k - fade_from + 1) / (N - fade_from)))
        for name, (w, h, _) in SIZES.items():
            out = img if (w, h) == (W, H) else img.resize((w, h), Image.LANCZOS)
            procs[name].stdin.write(out.tobytes())


# Only two stages are held in memory at a time.
first = pending = None
for si, (src, t0, t1, rev, con, col) in enumerate(STAGES, 1):
    frames = graded(stage_frames(src, t0, t1, rev), src, con, col)
    print(f'stage {si:02d} <- clip {src}: {len(frames)} frames', flush=True)
    if pending is None:
        first = frames[0]
    else:
        write(pending, frames[0])
    pending = frames
write(pending, first)
for name, p in procs.items():
    p.stdin.close()
    p.wait()
    print(f'{name}: {os.path.getsize(os.path.join(OUT, f"flight-{name}.mp4")) / 1e6:.1f} MB', flush=True)

first.save(os.path.join(OUT, 'flight-poster.jpg'), quality=82, optimize=True, progressive=True)
print('done')
