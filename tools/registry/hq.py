"""High-quality Studio cut-outs (Mohamed 2026-12-10: images were blurry, ragged, grey, with floor shadow).
From the ORIGINAL photos: full-resolution mask, smooth anti-aliased edge, floor shadow removed,
true white for white products, light sharpening, 1000px output.
Writes /tmp/reg/svhq/<key>.webp and /tmp/reg/svhq-meta.json (same format as sv-meta.json).
usage: python3 hq.py [limit]"""
import json, os, sys, io, re, glob, base64, time, numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import images  # load(), fill_holes(), reg
import scipy.ndimage as nd

OUT = '/tmp/reg/svhq'; os.makedirs(OUT, exist_ok=True)
SH = os.environ.get('SHARD', '0/1'); SHI, SHN = map(int, SH.split('/'))
METAF = f'/tmp/reg/svhq-meta-{SHN}x{SHI}.json' if SHN > 1 else '/tmp/reg/svhq-meta.json'
S = 1000
R = '/home/user/productory-web/'
TS = '/mnt/project-files/photos/catalogue/tshirts/'

import onnxruntime as ort
so = ort.SessionOptions(); so.intra_op_num_threads = int(os.environ.get('HQT', '4'))
sess = ort.InferenceSession('/tmp/models/isnet.onnx', so, providers=['CPUExecutionProvider'])
inp = sess.get_inputs()[0].name

def prob(im):
    x = np.asarray(im.resize((1024, 1024), Image.BILINEAR)).astype(np.float32) / 255.0 - 0.5
    y = sess.run(None, {inp: x.transpose(2, 0, 1)[None]})[0][0][0]
    y = (y - y.min()) / (y.max() - y.min() + 1e-8)
    return np.asarray(Image.fromarray((y * 255).astype(np.uint8)).resize(im.size, Image.BICUBIC)).astype(np.float32) / 255

def border_bg(rgb):
    e = np.concatenate([rgb[:8].reshape(-1, 3), rgb[-8:].reshape(-1, 3), rgb[:, :8].reshape(-1, 3), rgb[:, -8:].reshape(-1, 3)]).astype(np.float32)
    return np.median(e, 0)

def remove_floor_shadow(rgb, a, bg):
    """Floor shadow = grey pixels with the background's hue, darker than it, right under the product.
    Scan each column from the bottom up; strip shadow pixels until the product starts.
    Only inside the bottom 14% of the product and only where the product is found above."""
    f = rgb.astype(np.float32)
    lum = f.mean(2); bl = bg.mean()
    chroma = f.max(2) - f.min(2)
    rel = f / (lum[..., None] + 1e-3) - bg / (bl + 1e-3)
    sh = (chroma < 14) & (lum < bl - 3) & (lum > bl * 0.42) & (np.abs(rel).max(2) < 0.06)
    # a floor shadow is smooth; shaded fabric (rib, knit, quilting, seams) has texture, so keep textured pixels
    m1 = nd.uniform_filter(lum, 5); sd = np.sqrt(np.maximum(nd.uniform_filter(lum * lum, 5) - m1 * m1, 0))
    sh &= sd < float(os.environ.get('SHSD', '1.6'))
    on = a > 0.05
    ys, xs = np.where(on)
    if not len(ys): return a
    y0, y1 = ys.min(), ys.max()
    band = int((y1 - y0) * 0.14) + 2
    out = a.copy()
    W = a.shape[1]; x_lo, x_hi = xs.min(), xs.max() + 1
    bottom = np.full(W, -1); cut = np.full(W, -1.0)
    for x in range(x_lo, x_hi):
        col = np.where(on[:, x])[0]
        if not len(col): continue
        y = col.max(); bottom[x] = y
        seg = (sh[max(y0, y - band):y + 1, x] | ~on[max(y0, y - band):y + 1, x])[::-1]
        if seg.all(): continue                      # no product found above: leave it
        run = int(np.argmin(seg))
        cut[x] = y - run                            # last product row
    ok = cut >= 0
    if ok.sum() > 10:
        cs = cut.copy(); idx = np.where(ok)[0]
        cs[~ok] = np.interp(np.where(~ok)[0], idx, cut[idx])
        # median keeps real steps (hem vs cuffs) and removes thin streaks; a light blur only softens it,
        # and the line may never rise above the median (that chopped hems diagonally)
        k = max(11, (x_hi - x_lo) // 30) | 1
        md = nd.median_filter(cs, size=k, mode='nearest')
        sm = np.maximum(md, nd.uniform_filter1d(md, size=5, mode='nearest'))
        yy = np.arange(a.shape[0])[:, None]
        ramp = np.clip((sm[None, :] + 1.5 - yy) / 2.0, 0, 1)   # soft 2px edge along the new hem line
        apply = np.zeros(W, bool); apply[x_lo:x_hi] = True
        # only lower the edge where the shadow really was (smoothed cut is above the old bottom)
        apply &= (bottom >= 0) & (sm < bottom - 1)
        out[:, apply] = out[:, apply] * ramp[:, apply]
    # drop small leftover islands under the product
    lab, n = nd.label(out > 0.5)
    if n > 1:
        sizes = nd.sum(np.ones_like(out), lab, range(1, n + 1)); keep = np.argmax(sizes) + 1
        small = (lab != keep) & (lab > 0) & (sizes[lab - 1] < sizes.max() * 0.02)
        out[small] = 0
    return out

def make(im, key):
    rgb = np.asarray(im)
    p = prob(im)
    a = np.clip((p - 0.40) / 0.25, 0, 1)                       # tight, smooth ramp: no halo, no jaggies
    a8 = images.fill_holes(rgb, (a * 255).astype(np.uint8)).astype(np.float32) / 255
    a = np.maximum(a, a8)
    bg = border_bg(rgb)
    a = remove_floor_shadow(rgb, a, bg)
    a = nd.gaussian_filter(a, 0.6)
    a = np.clip((a - 0.12) / 0.88, 0, 1)                         # pull the edge in a hair (removes light fringe)
    ys, xs = np.where(a > 0.5)
    if len(xs) < 100: return None
    x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    pad = 4; x0, y0 = max(0, x0 - pad), max(0, y0 - pad); x1, y1 = min(im.width, x1 + pad), min(im.height, y1 + pad)
    f = rgb.astype(np.float32)
    inner = a > 0.97
    m = f[inner].mean(0) if inner.any() else f.reshape(-1, 3).mean(0)
    white = bool(m.min() > 186 and m.max() - m.min() < 24)
    if white:                                                    # true white: lift the lit white to ~250
        lum = f.mean(2)[inner]; p97 = np.percentile(lum, 97) if len(lum) else 250
        g = min(1.22, 250 / max(1, p97)); f = np.clip(f * g, 0, 255)
    rgba = np.dstack([f, a * 255]).astype(np.uint8)
    c = Image.fromarray(rgba, 'RGBA').crop((x0, y0, x1, y1))
    sc = min(S * 0.9 / c.width, S * 0.9 / c.height)
    nw, nh = max(1, round(c.width * sc)), max(1, round(c.height * sc))
    rgbc = c.convert('RGB').resize((nw, nh), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.3, percent=60, threshold=2))
    al = c.split()[3].resize((nw, nh), Image.LANCZOS)
    c = rgbc.convert('RGBA'); c.putalpha(al)
    o = Image.new('RGBA', (S, S), (0, 0, 0, 0)); ox, oy = (S - nw) // 2, (S - nh) // 2
    o.paste(c, (ox, oy))
    o.save(f'{OUT}/{key}.webp', quality=82, method=6)
    arr = np.asarray(rgbc).reshape(-1, 3)[np.asarray(al).reshape(-1) > 200]; mm = arr.mean(0) if len(arr) else np.zeros(3)
    return {'bb': [round(ox / S, 4), round(oy / S, 4), round((ox + nw) / S, 4), round((oy + nh) / S, 4)],
            'w': bool(mm.min() > 196 and mm.max() - mm.min() < 22), 'c': '#%02x%02x%02x' % tuple(int(x) for x in mm)}

def jobs():
    old = {}
    for f in ('/tmp/reg/sv-meta.json', '/tmp/reg/sv-meta-tees.json'):
        old.update(json.load(open(f)))
    for p in images.reg:
        if not p['des']: continue
        for v in ('front', 'back', 'top', 'bottom'):
            k = f"{p['id']}-{v}"
            if v in p['imgs'] and old.get(k): yield k, (lambda p=p, v=v: images.load(*p['imgs'][v]))
    s = open(R + 'catalogue-data.js').read(); cat = json.loads(s[s.index('{'):s.rindex('}') + 1])
    s = open(R + 'ts-back.js').read(); bk = json.loads(s[s.index('{'):s.rindex('}') + 1])
    du = lambda d: Image.open(io.BytesIO(base64.b64decode(d.split(',', 1)[1]))).convert('RGB')
    for r in [r for c in cat['cats'] for sb in c['subs'] for r in sb.get('rich', [])]:
        c = r['c']; hero = glob.glob(f'{TS}{c}_*hero.jpg')
        if hero: yield f'tee-{c}-front', (lambda h=hero[0]: Image.open(h).convert('RGB'))
        if c in bk and old.get(f'tee-{c}-back'): yield f'tee-{c}-back', (lambda c=c: du(bk[c]['p']))

if __name__ == '__main__':
    lim = int(sys.argv[1]) if len(sys.argv) > 1 else 10 ** 9
    only = sys.argv[2].split(',') if len(sys.argv) > 2 else None
    meta = json.load(open(METAF)) if os.path.exists(METAF) else {}
    import glob as _g
    done = set()
    for f in _g.glob('/tmp/reg/svhq-meta*.json'):
        try: done |= set(json.load(open(f)))
        except Exception: pass
    n = 0
    for j, (k, get) in enumerate(jobs()):
        if j % SHN != SHI: continue
        if only and not any(k.startswith(o) for o in only): continue
        if (k in meta or k in done) and not only: continue
        meta[k] = make(get(), k); n += 1
        if n % 20 == 0: json.dump(meta, open(METAF, 'w')); print(n, time.strftime('%H:%M:%S'), flush=True)
        if n >= lim: break
    json.dump(meta, open(METAF, 'w')); print('done', n, len(meta))
