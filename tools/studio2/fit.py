"""Fit print-area frames to each product's real cut-out.
Sleeve frames are placed on the detected sleeves (or removed when the garment has none);
every other frame is shrunk until it sits on the garment. Returns {item_id: {area_id: [x0,y0,x1,y1] | None}}."""
import re, numpy as np
from PIL import Image
CFG = open('/home/user/productory-web/tools/studio2/sv2-config.js', encoding='utf8').read()
def areas(name):
    m = re.search(r'const ' + name + r'=\[(.*?)\];', CFG, re.S)
    return [(a[0], a[1], [float(x) for x in a[2].split(',')]) for a in re.findall(r'A\("(\w+)","[^"]*","[^"]*","(\w+)",\[([^\]]*)\]', m.group(1))]
TOP, LONG, BOTTOM, CAP = areas('TOP'), areas('LONG'), areas('BOTTOM'), areas('CAP')
def mask(path):
    a = np.array(Image.open(path).convert('RGBA'))[:, :, 3] >= 150
    return a
def cover(M, bb, r):
    H, W = M.shape; bw, bh = bb[2]-bb[0], bb[3]-bb[1]
    x0, y0 = int((bb[0]+r[0]*bw)*W), int((bb[1]+r[1]*bh)*H); x1, y1 = int((bb[0]+r[2]*bw)*W), int((bb[1]+r[3]*bh)*H)
    if x1 <= x0 or y1 <= y0: return 0
    return M[y0:y1, x0:x1].mean()
def shrink(M, bb, r, need=.96):
    """shrink a frame around its centre until it sits on the garment"""
    cx, cy = (r[0]+r[2])/2, (r[1]+r[3])/2; w, h = r[2]-r[0], r[3]-r[1]
    for k in np.linspace(1, .45, 12):
        q = [cx-w*k/2, cy-h*k/2, cx+w*k/2, cy+h*k/2]
        if cover(M, bb, q) >= need: return [round(x, 3) for x in q]
    return None
def sleeves(M, bb):
    H, W = M.shape; X0, Y0, X1, Y1 = int(bb[0]*W), int(bb[1]*H), int(bb[2]*W), int(bb[3]*H)
    sub = M[Y0:Y1, X0:X1]; h, w = sub.shape; cx = w//2
    tl, tr = [], []
    for y in range(int(h*.6), int(h*.8)):
        row = sub[y]
        if not row[cx]: continue
        l = cx
        while l > 0 and row[l-1]: l -= 1
        r = cx
        while r < w-1 and row[r+1]: r += 1
        tl.append(l); tr.append(r)
    if not tl: return {}
    L, Rr = np.median(tl), np.median(tr); mg = max(3, w*.03)
    out = {}
    for side, sel in (('rs', lambda xs: xs < L-mg), ('ls', lambda xs: xs > Rr+mg)):
        ys, xs = np.nonzero(sub[:int(h*.55)])
        k = sel(xs); ys, xs = ys[k], xs[k]
        if len(xs) < w*h*.004: out[side] = None; continue
        # upper sleeve: the top part of the sleeve, below the shoulder
        top = ys.min(); band = (ys <= top + max(12, (ys.max()-top)*.6))
        yb, xb = ys[band], xs[band]
        cxs, cys = np.median(xb), np.median(yb)
        sw = max((np.percentile(xb, 90)-np.percentile(xb, 10))*.8, w*.1); sh = sw*1.1
        r = [(cxs-sw/2)/w, (cys-sh/2)/h, (cxs+sw/2)/w, (cys+sh/2)/h]
        out[side] = shrink(M, bb, r, .9)
    return out
NOSLEEVE = re.compile(r'sleeveless|tank|camisole|cami\b|singlet|vest\b|gilet|strapless|tube top|bandeau|slip|halter|one shoulder|off shoulder|corset|strap|bustier|pinafore|apron|tabard', re.I)
def sleeve_fallback(M, bb, side):
    """long sleeves hang beside the body, so the torso scan misses them: put the frame on the upper arm, just inside the outer edge"""
    H, W = M.shape; X0, Y0, X1, Y1 = int(bb[0]*W), int(bb[1]*H), int(bb[2]*W), int(bb[3]*H)
    sub = M[Y0:Y1, X0:X1]; h, w = sub.shape
    xs = []
    for y in range(int(h*.20), int(h*.32)):
        c = np.nonzero(sub[y])[0]
        if len(c): xs.append(c.max() if side == 'ls' else c.min())
    if not xs: return None
    e = np.median(xs); sw = w*.11; cy = h*.26
    cx = e - sw*.62 if side == 'ls' else e + sw*.62
    r = [(cx-sw/2)/w, (cy-sw*.55)/h, (cx+sw/2)/w, (cy+sw*.55)/h]
    return shrink(M, bb, r, .9)
def fit(item_id, t, v, svdir='/tmp/reg/sv', name=''):
    res = {}; audit = []
    for view in ('front', 'back', 'top', 'bottom'):
        if view not in v: continue
        bb = v[view]['bb'] if isinstance(v[view], dict) else v[view][:4]
        import os
        fp = f'{svdir}/{item_id}-{view}.webp'
        M = mask(fp if os.path.exists(fp) else f'/tmp/reg/sv/{item_id}-{view}.webp')
        if view in ('top', 'bottom'):
            arr = [(a, vv, r) for a, vv, r in (TOP if view == 'top' else BOTTOM) if vv == 'front']; pre = 't' if view == 'top' else 'b'
        else:
            tt = t
            fb = v['front']['bb']
            if t == 'top' and (fb[3]-fb[1])/(fb[2]-fb[0]) > 1.55: tt = 'long'
            base = {'top': TOP, 'long': LONG, 'bottom': BOTTOM, 'cap': CAP}.get(tt)
            if not base: continue
            arr = [(a, vv, r) for a, vv, r in base if vv == view]; pre = ''
        sl = sleeves(M, bb) if any(a in ('ls', 'rs') for a, _, _ in arr) else {}
        if NOSLEEVE.search(name or ''): sl = {'ls': None, 'rs': None}
        elif sl is not None and view in ('front', 'top') and not re.search(r'dress|gown', name or '', re.I) or re.search(r'sleeve', name or '', re.I):
            for sd in ('ls', 'rs'):
                if sl.get(sd, 0) is None: sl[sd] = sleeve_fallback(M, bb, sd)
        for a, vv, r in arr:
            aid = pre + a
            if a in ('ls', 'rs') and a in sl:
                res[aid] = sl[a]; continue
            c = cover(M, bb, r)
            if c >= .93: continue
            q = shrink(M, bb, r, .93); res[aid] = q
            audit.append((item_id, view, aid, round(c, 2), 'moved' if q else 'removed'))
    return res, audit
