"""Fuse Long360 time samples and project the real floor into a metric texture.

Run with Python, OpenCV, NumPy and ffmpeg. The source cameras are cached
beneath /tmp/long-inspect. Regenerate /tmp/worldfloor when the calibration or
source clip changes. Positive X points right and positive Z runs down the
image. The bounds are x = [-9.6, 9.6] and z = [-2, 30] metres.
"""

import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2 as cv
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "depth"))
import geometry as g

g.load_long()
cv.setNumThreads(2)
VIDEOS = Path("/tmp/long-inspect")
CACHE = Path("/tmp/worldfloor")
CACHE.mkdir(exist_ok=True)
CAMS = list(range(0, 36, 3))
TOP = 570
W, H = 2304, 3840
PX = W / 19.2


def save(path, pixels, config):
    if not cv.imwrite(path, pixels, config):
        raise OSError(f"Could not save {path}")


def background(i):
    """Median over decoded keyframes removes moving players and officials."""
    path = CACHE / f"cam{i}.png"
    if path.exists():
        return
    cmd = [
        "ffmpeg",
        "-v",
        "error",
        "-threads",
        "2",
        "-skip_frame",
        "nokey",
        "-i",
        str(VIDEOS / f"view_{i:03}.mp4"),
        "-vf",
        f"crop=3840:1480:0:{TOP}",
        "-fps_mode",
        "passthrough",
        "-pix_fmt",
        "bgr24",
        "-f",
        "rawvideo",
        "-",
    ]
    stream = subprocess.check_output(cmd)
    a = np.frombuffer(stream, dtype=np.uint8).reshape(-1, 1480, 3840, 3)
    assert len(a) >= 7
    # A small tile at a time keeps all frame planes local to the CPU cache.
    out = np.empty_like(a[0])
    for y in range(0, 1480, 36):
        stripe = a[:, y : y + 36].transpose(1, 2, 3, 0)
        k = len(a) // 2
        out[y : y + 36] = np.partition(stripe, k, axis=-1)[..., k]
    save(str(path), out, [cv.IMWRITE_PNG_COMPRESSION, 1])
    print(i, len(a), "temporal samples", flush=True)


def transform(i):
    # Bilinear interpolation of the smooth radial model on a four-pixel grid.
    # Dot centers avoid interpolation drift at the projected floor boundaries.
    xs, zs = np.meshgrid(np.arange(2, W, 4) / PX - 9.6, np.arange(2, H, 4) / PX - 2)
    pts = np.column_stack((xs.ravel(), np.zeros(xs.size), zs.ravel()))
    uv = g.pin(i, pts).reshape(*xs.shape, 2).astype(np.float32)
    uv[:, :, 1] -= TOP
    return cv.resize(uv, (W, H), interpolation=cv.INTER_LINEAR)


def project(i):
    p = CACHE / f"view{i}.png"
    if not p.exists():
        src = cv.imread(str(CACHE / f"cam{i}.png"))
        out = cv.remap(src, transform(i), None, cv.INTER_CUBIC)
        save(str(p), out, [cv.IMWRITE_PNG_COMPRESSION, 1])
    print("project", i, flush=True)
    return cv.imread(str(p))


def median(data):
    out = np.empty((H, W, 3), np.uint8)
    for y in range(0, H, 40):
        stack = np.stack([img[y : y + 40] for img in data], axis=-1)
        # Most of the atlas has 12 voters. Ignore invalid black samples on
        # the margins by selecting the median of just those inside each image.
        skip = (stack[:, :, 2] == 0).sum(-1)
        stack.sort(axis=-1)
        idx = np.minimum((len(data) + skip) // 2, len(data) - 1)
        out[y : y + 40] = np.take_along_axis(stack, idx[:, :, None, None], axis=-1)[
            :, :, :, 0
        ]
    return out


def align(view, ref):
    """Correct residual subpixel lens and floor non-planarity errors guided by paint edges."""

    def smooth(img):
        return cv.resize(
            cv.cvtColor(img, cv.COLOR_BGR2GRAY),
            (W // 2, H // 2),
            interpolation=cv.INTER_AREA,
        )

    a, b = smooth(ref), smooth(view)
    # The small flow is a parallax residual, never a substitute for court registration.
    flow = cv.calcOpticalFlowFarneback(a, b, None, 0.5, 2, 35, 3, 7, 1.5, 0)
    residual = cv.absdiff(a, b).astype("float32")
    bad = cv.boxFilter(residual, -1, (31, 31))
    flow *= np.exp(-(np.maximum(0, bad - 13) ** 2) / 95)[:, :, None]
    flow = np.clip(flow, -3, 3)
    flow = cv.GaussianBlur(flow, (0, 0), 7)
    m = cv.resize(flow, (W, H)) * 2
    m[:, :, 0] += np.arange(W, dtype="float32")
    m[:, :, 1] += np.arange(H, dtype="float32")[:, None]
    return cv.remap(view, m, None, cv.INTER_CUBIC)


def detail(views, ref):
    # Camera 30 is a good example of strong colour casts near the LED boards.
    # Preserve consensus colour while allowing each high-resolution view to
    # contribute whichever orientation of the fine grain it actually resolves.
    support = np.zeros((H, W), dtype="float32")
    delta = np.zeros((H, W, 3), dtype="float32")
    x = np.arange(W, dtype="float32") / PX - 9.6
    z = np.arange(H, dtype="float32")[:, None] / PX - 2
    for i, view in zip(CAMS, views):
        aligned = align(view, ref)
        exposure = cv.absdiff(ref, aligned)
        dist = np.max(
            cv.resize(exposure, (W // 4, H // 4), interpolation=cv.INTER_AREA), axis=2
        )
        low = cv.GaussianBlur(dist, (0, 0), 2)
        score = np.exp(
            -np.square(np.maximum(dist * 0.5 + low * 0.5 - 12, 0) / 11)
        ).astype("float32")
        score = cv.resize(score, (W, H))
        # Favour nearby cameras with more floor pixels per metre.
        cx, cy, cz = g.court(g.C[i]).astype("float32")
        radius2 = (x - cx) ** 2 + (z - cz) ** 2 + cy**2
        sharpness = (g.K[i, 0, 0] / 5700) ** 2
        score *= np.power(2500 / radius2, 2) * sharpness
        support += score
        delta += (aligned.astype("float32") - ref) * score[:, :, None]
        print("align", i, flush=True)
    base = ref.astype("float32") + delta / np.maximum(3.5, support[:, :, None])
    # Restore contrast lost during projective resampling, on luminance only.
    gray = cv.cvtColor(base, cv.COLOR_BGR2GRAY)
    fine = gray - cv.GaussianBlur(gray, (0, 0), 1.7)
    coarse = gray - cv.GaussianBlur(gray, (0, 0), 4.8)
    boost = np.clip(fine * 0.95 + coarse * 0.38, -20, 20)
    base += boost[:, :, None]
    return np.clip(base, 0, 255).astype("uint8")


def apron(src):
    """The benches and baseline photographers obscure small parts of the apron.
    Borrow the corresponding rotated motifs from the other end and nearby
    clean strips of red floor. No paint inside the lines is replaced."""
    dst = src.copy()

    def feather(x, y, width):
        return np.clip((x - y) / width, 0, 1)

    def blend(target, donor, mask):
        target[:] = np.round(
            target * (1 - mask[:, :, None]) + donor * mask[:, :, None]
        ).astype(np.uint8)

    y, x = np.mgrid[0:760, 0:260].astype(np.float32)
    # The yellow corner graphic is the same pattern in the opposite corner.
    mask = feather(355 - x - y * 0.45, 0, 28) * feather(251 - x, 0, 9)
    blend(dst[:760, :260], src[::-1, ::-1][:760, :260], mask)
    # The plain red edge at the opposite diagonal is occupied by the team bench.
    y, x = np.mgrid[0:1660, 0:248].astype(np.float32)
    clean = cv.resize(src[1660:2200, -204:], (248, 540), interpolation=cv.INTER_CUBIC)
    donor = np.concatenate([clean, clean[::-1], clean, clean[::-1]])[:1660]
    mask = feather(x, 74, 38) * feather(1660 - y, 0, 42)
    mask = np.maximum(mask, feather(x, 0, 29) * feather(335 - y, 0, 44))
    blend(dst[:1660, -248:], donor, mask)
    # Baseline corner outside the sideline, clear advertising-board reflections.
    y, x = np.mgrid[0:1740, 0:248].astype(np.float32)
    strip = clean
    donor = np.concatenate([strip, strip[::-1], strip, strip[::-1]])[:1740]
    mask = feather(248 - x, 15, 50) * feather(y, 576, 58)
    mask = np.maximum(mask, feather(248 - x, 1, 16) * feather(y, 1410, 75))
    blend(dst[-1740:, :248], donor, mask)
    # Only the outside 60 cm of the baseline is covered by camera equipment.
    y, x = np.mgrid[0:80, 0:1620].astype(np.float32)
    strip = src[1700:2240, -199:-119].transpose(1, 0, 2)
    donor = np.concatenate([strip, strip[:, ::-1], strip], axis=1)
    mask = feather(y, 6, 36) * feather(1530 - x, 27, 49)
    blend(dst[-80:, 225:1845], donor, mask)
    # Fill a narrow occluded fragment by the baseline with like-coloured red.
    y, x = np.mgrid[0:810, 0:50].astype(np.float32)
    blend(
        dst[490:1300, -156:-106],
        dst[490:1300, -101:-51],
        feather(x, 0, 15) * feather(50 - x, 0, 15),
    )
    return dst


def main():
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(background, CAMS))
        views = list(pool.map(project, CAMS))
    sharp = detail(views, median(views))
    out = apron(sharp)
    assert out.shape == (H, W, 3)
    save(str(HERE / "floor.jpg"), out, [cv.IMWRITE_JPEG_QUALITY, 95])
    cv.imwrite(
        str(CACHE / "preview.jpg"),
        cv.resize(out, (768, 1280), interpolation=cv.INTER_AREA),
        [cv.IMWRITE_JPEG_QUALITY, 94],
    )


if __name__ == "__main__":
    main()
