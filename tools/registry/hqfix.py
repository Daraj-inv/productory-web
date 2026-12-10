"""Fix cut-outs where the AI mask left holes in flat white products (pouches, notebooks, white cases):
fill the product's convex hull. Usage: python3 hqfix.py key1 key2 ..."""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.spatial import ConvexHull
for k in sys.argv[1:]:
    f = f'/tmp/reg/svhq/{k}.webp'; im = Image.open(f).convert('RGBA'); a = np.array(im)[:, :, 3]
    ys, xs = np.nonzero(a > 128); pts = np.stack([xs, ys], 1)
    h = ConvexHull(pts); poly = [tuple(map(float, pts[i])) for i in h.vertices]
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon(poly, fill=255)
    m = m.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
    na = np.maximum(a, np.array(m)); arr = np.array(im); arr[:, :, 3] = na
    # pixels that were transparent show the original background colour; fill them with nearby product colour
    holes = (a < 128) & (na > 128)
    if holes.any():
        rgb = Image.fromarray(arr[:, :, :3]); bl = np.array(rgb.filter(ImageFilter.MedianFilter(9)))
        arr[holes, :3] = bl[holes]
    Image.fromarray(arr).save(f, 'WEBP', quality=86, method=6); print('fixed', k, int(holes.sum()))
