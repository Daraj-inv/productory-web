"""Make catalogue thumbs (all products) and studio cutouts (designable products) from the photo zips.
usage: python3 images.py thumbs | studio"""
import json, os, sys, zipfile, io, numpy as np
from PIL import Image, ImageFilter

Z = '/mnt/user-data/uploads/Claude/Productory Photos/'
OUT = '/tmp/reg'
reg = json.load(open(os.path.join(os.path.dirname(__file__) or '.', 'registry.json')))
zips = {}
def load(z, p):
    if z not in zips: zips[z] = zipfile.ZipFile(Z + z)
    return Image.open(io.BytesIO(zips[z].read(p))).convert('RGB')

def thumbs():
    os.makedirs(OUT + '/th', exist_ok=True)
    for p in reg:
        f = f"{OUT}/th/{p['id']}.webp"
        if os.path.exists(f): continue
        im = load(*p['imgs']['front'])
        bg = im.getpixel((4, 4))
        S = 360
        im.thumbnail((S, S), Image.LANCZOS)
        c = Image.new('RGB', (S, S), bg); c.paste(im, ((S - im.width) // 2, (S - im.height) // 2))
        c.save(f, quality=72, method=6)
    print('thumbs done')

def fill_holes(rgb, a):
    """Close see-through holes the AI cut-out made inside a product (pleats, white panels, canvas of a frame).
    A hole is kept open only when it really shows the photo background (bag handles, mug handles)."""
    import scipy.ndimage as nd
    opaque = a >= 128
    lab, n = nd.label(~opaque)
    H, W = a.shape
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])))
    edge = np.concatenate([rgb[:6].reshape(-1, 3), rgb[-6:].reshape(-1, 3), rgb[:, :6].reshape(-1, 3), rgb[:, -6:].reshape(-1, 3)]).astype(int)
    bg = np.median(edge, 0)
    out = a.copy()
    for i in range(1, n + 1):
        if i in border: continue
        comp = lab == i
        if comp.sum() < 30: out[comp] = 255; continue
        px = rgb[comp].astype(int)
        diff = np.abs(px.mean(0) - bg).max(); tex = px.std(0).max()
        if diff > 10 or tex > 9: out[comp] = 255
    return out

def studio():
    import onnxruntime as ort
    so = ort.SessionOptions(); so.intra_op_num_threads = 4
    sess = ort.InferenceSession('/tmp/models/isnet.onnx', so, providers=['CPUExecutionProvider'])
    inp = sess.get_inputs()[0].name
    def mask(im):
        x = np.asarray(im.resize((1024, 1024), Image.BILINEAR)).astype(np.float32) / 255.0 - 0.5
        y = sess.run(None, {inp: x.transpose(2, 0, 1)[None]})[0][0][0]
        y = (y - y.min()) / (y.max() - y.min() + 1e-8)
        m = Image.fromarray((y * 255).astype(np.uint8)).resize(im.size, Image.LANCZOS)
        a = np.asarray(m); a = np.where(a > 200, 255, np.where(a < 30, 0, a)).astype(np.uint8)
        a = fill_holes(np.asarray(im), a)
        return Image.fromarray(a).filter(ImageFilter.GaussianBlur(0.7))
    os.makedirs(OUT + '/sv', exist_ok=True)
    metaf = OUT + '/sv-meta.json'
    meta = json.load(open(metaf)) if os.path.exists(metaf) else {}
    S = 600
    n = 0
    for p in reg:
        if not p['des']: continue
        for v in ('front', 'back', 'top', 'bottom'):
            if v not in p['imgs']: continue
            k = f"{p['id']}-{v}"
            if k in meta: continue
            im = load(*p['imgs'][v])
            m = mask(im)
            a = np.asarray(m)
            ys, xs = np.where(a > 128)
            if len(xs) < 100: meta[k] = None; continue
            x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
            crop = im.crop((x0, y0, x1, y1)); mc = m.crop((x0, y0, x1, y1))
            sc = min(S * 0.9 / crop.width, S * 0.9 / crop.height)
            nw, nh = max(1, round(crop.width * sc)), max(1, round(crop.height * sc))
            crop = crop.resize((nw, nh), Image.LANCZOS); mc = mc.resize((nw, nh), Image.LANCZOS)
            ox, oy = (S - nw) // 2, (S - nh) // 2
            rgba = Image.new('RGBA', (S, S), (0, 0, 0, 0))
            rgba.paste(crop.convert('RGBA'), (ox, oy), mc)
            rgba.save(f"{OUT}/sv/{k}.webp", quality=74, method=6)
            arr = np.asarray(crop).reshape(-1, 3)[np.asarray(mc).reshape(-1) > 200]
            mean = arr.mean(0) if len(arr) else np.array([0, 0, 0])
            white = bool(mean.min() > 196 and mean.max() - mean.min() < 22)
            meta[k] = {'bb': [round(ox / S, 4), round(oy / S, 4), round((ox + nw) / S, 4), round((oy + nh) / S, 4)], 'w': white,
                       'c': '#%02x%02x%02x' % tuple(int(x) for x in mean)}
            n += 1
            if n % 25 == 0:
                json.dump(meta, open(metaf, 'w')); import time; print(n, time.strftime('%H:%M:%S'), flush=True)
    json.dump(meta, open(metaf, 'w')); print('studio done', n)

if __name__ == '__main__':
    {'thumbs': thumbs, 'studio': studio}[sys.argv[1]]()
