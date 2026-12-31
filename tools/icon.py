#!/usr/bin/env python3
"""Draws the Time Atlas icon: the world, with its land patched in one colour for each topic.
Run from anywhere: python3 tools/icon.py. Needs numpy and Pillow. For a new topic, add a colour to COLOURS.
The country shapes are the ones in site/crowns/geo.js (Natural Earth, public domain)."""
import json, re
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
COLOURS = ['#e2452d', '#f2b632', '#4d8dff', '#8f5bff', '#2fae5f', '#ff8fb3', '#d9ff4f', '#12a594', '#c9b6ff', '#fff4e4', '#ff9a52']
OCEAN, LON, LAT, SEAM, SMOOTH = '#1d1238', -20, 22, .035, 4
# geo.js is close to the Natural Earth projection centred on 20 degrees east. These were fitted to known coastlines, to within two degrees.
CENTRE = 20


def project(lon, lat):
    p = np.radians(lat); q = p * p
    x = np.radians(lon) * (.8707 - .131979 * q + q * q * (-.013791 + q * q * (.003971 * q - .001529 * q * q)))
    return x, p * (1.007226 + q * (.015085 + q * q * (-.044475 + .028874 * q - .005916 * q * q)))


SCALE, X0, Y0 = 384.18, 1029.44, 571.52
FINE = 3


def rgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)


def land_map():
    text = (ROOT / 'site/crowns/geo.js').read_text(encoding='utf8')
    shapes, _ = json.JSONDecoder().raw_decode(text[text.index('const GEO=') + 10:])
    im = Image.new('L', (2100 * FINE, 1050 * FINE), 0); d = ImageDraw.Draw(im)
    for s in shapes.values():
        for ring in re.findall(r'M([^Z]*)', s['p']):
            p = [(float(a) * FINE, float(b) * FINE) for a, b in re.findall(r'(-?[\d.]+),(-?[\d.]+)', ring)]
            if len(p) > 2 and max(a for a, _ in p) - min(a for a, _ in p) < 1500 * FINE:
                d.polygon(p, fill=1); d.line(p + p[:1], fill=1, width=FINE)
    return np.array(im)


def patches(pts):
    """Middles of patches of about equal size on the land that can be seen (k-means, always from the same start)."""
    pts = pts[np.random.default_rng(3).choice(len(pts), 20000)]; mid = pts[:1]
    while len(mid) < len(COLOURS):
        mid = np.vstack([mid, pts[((pts[:, None] - mid[None]) ** 2).sum(2).min(1).argmax()]])
    for _ in range(80):
        near = ((pts[:, None] - mid[None]) ** 2).sum(2).argmin(1)
        mid = np.array([pts[near == i].mean(0) for i in range(len(mid))])
    return mid[np.lexsort((mid[:, 0], -mid[:, 1]))]


def globe(size, radius, background, land, mids=None):
    n = size * SMOOTH; yy, xx = np.mgrid[0:n, 0:n] + .5
    x, y = (xx - n / 2) / (radius * SMOOTH), (n / 2 - yy) / (radius * SMOOTH)
    r2 = x * x + y * y; on = r2 < 1; z = np.sqrt(np.clip(1 - r2, 0, 1)); a = np.radians(LAT)
    lat = np.degrees(np.arcsin(np.clip(z * np.sin(a) + y * np.cos(a), -1, 1)))
    lon = LON + np.degrees(np.arctan2(x, z * np.cos(a) - y * np.sin(a)))
    mx, my = project((lon - CENTRE + 180) % 360 - 180, lat)
    mx = np.clip(((SCALE * mx + X0) * FINE).astype(int), 0, land.shape[1] - 1)
    my = np.clip(((Y0 - SCALE * my) * FINE).astype(int), 0, land.shape[0] - 1)
    dry = on & (land[my, mx] > 0)
    mid = mids if mids is not None else patches(np.stack([x[dry], y[dry]], 1))
    d = np.hypot(x[..., None] - mid[:, 0], y[..., None] - mid[:, 1]); near = d.argmin(2); two = np.partition(d, 1, axis=2)
    im = np.zeros((n, n, 4))
    if background: im[...] = [*rgb(background), 255]
    im[on] = [*rgb(OCEAN), 255]
    for i, c in enumerate(COLOURS): im[dry & (near == i) & (two[..., 1] - two[..., 0] >= SEAM), :3] = rgb(c)
    a = im[..., 3:] / 255
    small = np.concatenate([im[..., :3] * a, a], 2).reshape(size, SMOOTH, size, SMOOTH, 4).mean((1, 3)); a = small[..., 3:]
    return Image.fromarray(np.concatenate([small[..., :3] / np.maximum(a, 1e-6), a * 255], 2).round().clip(0, 255).astype('uint8'), 'RGBA'), mid


if __name__ == '__main__':
    land, res = land_map(), 'app/android/res/'
    _, mids = globe(512, 190, None, land)  # once, so that every size has the same patches
    for f, size, radius, bg in [('site/icon.png', 512, 236, '#ffffff'), ('site/icon-maskable.png', 512, 190, '#ffffff'), (res + 'drawable/splash.png', 480, 100, '#ffffff'),
                                (res + 'mipmap-xxxhdpi/ic_launcher.png', 192, 88, None), (res + 'mipmap-xxxhdpi/ic_launcher_round.png', 192, 88, None), (res + 'mipmap-xxxhdpi/ic_launcher_foreground.png', 432, 128, None)]:
        im, _ = globe(size, radius, bg, land, mids); (im.convert('RGB') if bg else im).save(ROOT / f, optimize=True); print(f, im.size)
