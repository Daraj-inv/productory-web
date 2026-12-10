"""Raglan tee (white body between dark sleeves) lost its body in the AI mask: fill each row between the outer
garment runs with the body colour sampled from the hem. Usage: python3 hqfill_rows.py key ..."""
import sys, numpy as np
from PIL import Image, ImageFilter
for k in sys.argv[1:]:
    f = f'/tmp/reg/svhq/{k}.webp'; arr = np.array(Image.open(f).convert('RGBA')); a = arr[:, :, 3]
    op = a > 128; H, W = a.shape; fill = np.zeros_like(op)
    ys = np.nonzero(op.any(1))[0]; y0, y1 = ys.min(), ys.max()
    for y in range(y0, y1 + 1):
        xs = np.nonzero(op[y])[0]
        if len(xs) < 2: continue
        gaps = np.nonzero(np.diff(xs) > 1)[0]
        if len(gaps): fill[y, xs[gaps[0]] + 1: xs[gaps[-1] + 1]] = True
    fill &= ~op
    m = Image.fromarray((fill * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8))
    body = arr[int(y1 - (y1 - y0) * .08):y1, :, :3][op[int(y1 - (y1 - y0) * .08):y1]]
    col = np.median(body.reshape(-1, 3), 0)
    arr[fill, :3] = col; arr[:, :, 3] = np.maximum(a, np.array(m))
    Image.fromarray(arr).save(f, 'WEBP', quality=86, method=6); print('filled', k, int(fill.sum()), col)
